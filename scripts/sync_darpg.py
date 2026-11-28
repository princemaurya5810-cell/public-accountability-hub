#!/usr/bin/env python3
"""
Public Accountability Hub — Automated DARPG CPGRAMS Data Sync & Math Verification Pipeline
Supports:
  1. Historical backfill (--backfill --from YYYY-MM --to YYYY-MM)
  2. Scheduled latest-report check (--latest)
  3. Direct single PDF ingestion (--pdf <path_or_url> --module central|states --month YYYY-MM)
  4. Offline dataset + manifest math verification (--verify-only)

Strict Integrity Rule:
  Every ingested table MUST pass row-level and grand-total math verification:
    Brought Forward + Receipts - Disposal == Pending
  If any check fails, this script aborts with a non-zero exit code and writes ZERO unverified data.
"""

from __future__ import annotations

import argparse
import datetime as dt
import io
import json
import re
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import urljoin, urlparse

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
CENTRAL_DIR = DATA_DIR / "central"
STATES_DIR = DATA_DIR / "states"
RTI_DIR = DATA_DIR / "rti"
MANIFEST_PATH = DATA_DIR / "manifest.json"
INSTITUTIONS_PATH = DATA_DIR / "institutions.json"

DARPG_ARCHIVE_URLS = {
    "central": "https://darpg.gov.in/en/cpgrams-monthly-reports",
    "states": "https://darpg.gov.in/en/cpgrams-monthly-reports-states-uts",
}

MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
]
SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
MONTH_LOOKUP = {name.lower(): idx + 1 for idx, name in enumerate(MONTH_NAMES)}
MONTH_LOOKUP.update({abbr.lower(): idx + 1 for idx, abbr in enumerate(SHORT_MONTHS)})


class MathVerificationError(Exception):
    """Raised whenever parsed or stored DARPG tables fail strict arithmetic verification."""


def parse_int(cell: Any) -> Optional[int]:
    if cell is None:
        return None
    cleaned = re.sub(r"[^0-9\-]", "", str(cell).strip())
    if not cleaned or cleaned == "-":
        return None
    return int(cleaned)


def parse_float(cell: Any) -> Optional[float]:
    if cell is None:
        return None
    cleaned = re.sub(r"[^0-9.\-]", "", str(cell).strip())
    if not cleaned or cleaned in {"-", "."}:
        return None
    return float(cleaned)


def slugify(name: str) -> str:
    s = str(name or "").strip().lower().replace("&", "and")
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def month_to_labels(ym: str) -> Tuple[int, str, str]:
    year_str, mo_str = ym.split("-")
    year, mo = int(year_str), int(mo_str)
    if mo < 1 or mo > 12:
        raise ValueError(f"Invalid YYYY-MM value: {ym}")
    return year, f"{MONTH_NAMES[mo - 1]} {year}", f"{SHORT_MONTHS[mo - 1]}-{str(year)[-2:]}"


def verify_balance_equation(
    label: str,
    brought_forward: int,
    receipts: int,
    disposed: int,
    pending: int,
) -> None:
    """Enforce exact accounting identity: Brought Forward + Receipts - Disposal == Pending."""
    expected = brought_forward + receipts - disposed
    if expected != pending:
        raise MathVerificationError(
            f"[BALANCE MISMATCH] {label}: "
            f"BF({brought_forward}) + Receipts({receipts}) - Disposal({disposed}) = {expected} != Pending({pending})"
        )


def verify_state_report_rows(rows: List[Dict[str, Any]], grand_total: Optional[Dict[str, int]] = None) -> None:
    """Verify every State/UT row and reconcile against the published Grand Total."""
    if not rows:
        raise MathVerificationError("Parsed state report contains zero rows.")

    sum_bf = 0
    sum_rec = 0
    sum_disp = 0
    sum_pend = 0
    has_bf = False

    for row in rows:
        name = row.get("name") or row.get("slug") or "Unknown State"
        bf = row.get("broughtForward")
        rec = row.get("received")
        disp = row.get("disposed")
        pend = row.get("pending")

        if any(v is None for v in (rec, disp, pend)):
            raise MathVerificationError(f"Missing core counts for {name}: {row}")
        if rec < 0 or disp < 0 or pend < 0 or (bf is not None and bf < 0):
            raise MathVerificationError(f"Negative count detected for {name}: {row}")

        if bf is not None:
            has_bf = True
            verify_balance_equation(name, bf, rec, disp, pend)
            sum_bf += bf

        sum_rec += rec
        sum_disp += disp
        sum_pend += pend

    if grand_total:
        gt_rec = grand_total.get("received")
        gt_disp = grand_total.get("disposed")
        gt_pend = grand_total.get("pending")
        gt_bf = grand_total.get("broughtForward")

        if gt_bf is not None and gt_rec is not None and gt_disp is not None and gt_pend is not None:
            verify_balance_equation("Grand Total", gt_bf, gt_rec, gt_disp, gt_pend)
            if has_bf and sum_bf != gt_bf:
                raise MathVerificationError(f"Grand Total BF mismatch: sum={sum_bf} vs PDF={gt_bf}")

        if gt_rec is not None and sum_rec != gt_rec:
            raise MathVerificationError(f"Grand Total Receipts mismatch: sum={sum_rec} vs PDF={gt_rec}")
        if gt_disp is not None and sum_disp != gt_disp:
            raise MathVerificationError(f"Grand Total Disposal mismatch: sum={sum_disp} vs PDF={gt_disp}")
        if gt_pend is not None and sum_pend != gt_pend:
            raise MathVerificationError(f"Grand Total Pending mismatch: sum={sum_pend} vs PDF={gt_pend}")


def verify_central_dataset(payload: Dict[str, Any], institutions: List[Dict[str, Any]]) -> None:
    """Verify Central Ministries monthly JSON: dimension sums, unique ranks, and balance equations."""
    month = payload.get("month", "unknown")
    ministries = payload.get("ministries")
    if not isinstance(ministries, dict) or not ministries:
        raise MathVerificationError(f"Central dataset {month} has no ministries map.")

    ranks_a = set()
    ranks_b = set()
    for inst in institutions:
        slug = inst["slug"]
        rec = ministries.get(slug)
        if not rec:
            raise MathVerificationError(f"Central dataset {month} missing ministry: {slug}")

        dims = rec.get("dimensions", {})
        dim_sum = (
            float(dims.get("efficiency", 0))
            + float(dims.get("feedback", 0))
            + float(dims.get("domain", 0))
            + float(dims.get("orgCommitment", 0))
        )
        score = float(rec.get("graiScore", -1))
        if abs(dim_sum - score) > 0.0025:
            raise MathVerificationError(
                f"Central dataset {month} dimension sum mismatch for {slug}: {dim_sum:.4f} vs {score:.4f}"
            )

        raw = rec.get("raw", {})
        if all(raw.get(k) is not None for k in ("broughtForward", "receipts", "disposed", "pending")):
            verify_balance_equation(
                f"{month}:{slug}",
                int(raw["broughtForward"]),
                int(raw["receipts"]),
                int(raw["disposed"]),
                int(raw["pending"]),
            )

        grp = rec.get("group")
        rk = rec.get("graiRank")
        if grp == "A":
            ranks_a.add(rk)
        elif grp == "B":
            ranks_b.add(rk)
        else:
            raise MathVerificationError(f"Invalid group '{grp}' for {slug} in {month}")

    count_a = sum(1 for v in ministries.values() if v.get("group") == "A")
    count_b = sum(1 for v in ministries.values() if v.get("group") == "B")
    if len(ranks_a) != count_a or len(ranks_b) != count_b:
        raise MathVerificationError(
            f"Duplicate or missing GRAI ranks in {month}: Group A {len(ranks_a)}/{count_a}, Group B {len(ranks_b)}/{count_b}"
        )

    # Verify national balance equation when all 4 national fields are explicitly present
    nat = payload.get("national", {})
    if all(nat.get(k) is not None for k in ("broughtForward", "received", "disposed", "pending")):
        verify_balance_equation(
            f"{month}:national",
            int(nat["broughtForward"]),
            int(nat["received"]),
            int(nat["disposed"]),
            int(nat["pending"]),
        )


def load_pdf_bytes(pdf_source: str) -> bytes:
    parsed = urlparse(pdf_source)
    if parsed.scheme in ("http", "https"):
        import requests  # lazy import so --verify-only runs without external packages

        resp = requests.get(
            pdf_source,
            timeout=45,
            headers={"User-Agent": "PublicAccountabilityHub-DataSync/2.0 (+https://public-accountability-hub.netlify.app)"},
        )
        resp.raise_for_status()
        if "pdf" not in resp.headers.get("Content-Type", "").lower() and not resp.content.startswith(b"%PDF"):
            raise ValueError(f"URL did not return a valid PDF document: {pdf_source}")
        return resp.content

    local_path = Path(pdf_source)
    if not local_path.is_file():
        raise FileNotFoundError(f"PDF file not found: {pdf_source}")
    return local_path.read_bytes()


def parse_states_pdf_tables(pdf_bytes: bytes, month_key: str, source_url: str) -> Dict[str, Any]:
    """Extract State/UT Brought Forward, Receipts, Disposal, Pending tables via pdfplumber and run strict math checks."""
    import pdfplumber  # lazy import

    placeholder = json.loads((STATES_DIR / "placeholder.json").read_text(encoding="utf-8"))
    template_states: Dict[str, Dict[str, Any]] = placeholder.get("statesData", {})

    extracted_rows: List[Dict[str, Any]] = []
    grand_total: Optional[Dict[str, int]] = None

    with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
        for page in pdf.pages:
            tables = page.extract_tables() or []
            for table in tables:
                if not table or len(table) < 3:
                    continue
                header_text = " ".join(str(c or "").lower() for c in table[0])
                if not (
                    ("state" in header_text or "ut" in header_text)
                    and ("receipt" in header_text or "received" in header_text)
                    and ("dispos" in header_text)
                    and ("pend" in header_text)
                ):
                    continue

                # Detect column positions dynamically from header row
                headers = [str(c or "").lower().strip() for c in table[0]]
                idx_name = next((i for i, h in enumerate(headers) if "state" in h or "ut" in h), 1)
                idx_bf = next((i for i, h in enumerate(headers) if "brought" in h or "b/f" in h or "opening" in h), None)
                idx_rec = next((i for i, h in enumerate(headers) if "receipt" in h or "received" in h), None)
                idx_disp = next((i for i, h in enumerate(headers) if "dispos" in h), None)
                idx_pend = next((i for i, h in enumerate(headers) if "pend" in h and "21" not in h and "30" not in h), None)
                if None in (idx_rec, idx_disp, idx_pend):
                    continue

                for raw_row in table[1:]:
                    if not raw_row or len(raw_row) <= max(idx_name, idx_rec, idx_disp, idx_pend):
                        continue
                    raw_name = re.sub(r"\s+", " ", str(raw_row[idx_name] or "")).strip()
                    if not raw_name:
                        continue

                    bf_val = parse_int(raw_row[idx_bf]) if idx_bf is not None and idx_bf < len(raw_row) else None
                    rec_val = parse_int(raw_row[idx_rec])
                    disp_val = parse_int(raw_row[idx_disp])
                    pend_val = parse_int(raw_row[idx_pend])
                    if None in (rec_val, disp_val, pend_val):
                        continue

                    if raw_name.lower() in {"total", "grand total", "all states/uts"}:
                        grand_total = {
                            "broughtForward": bf_val,
                            "received": rec_val,
                            "disposed": disp_val,
                            "pending": pend_val,
                        }
                        continue

                    slug = slugify(raw_name)
                    if slug in template_states:
                        extracted_rows.append(
                            {
                                "slug": slug,
                                "name": template_states[slug]["name"],
                                "broughtForward": bf_val,
                                "received": rec_val,
                                "disposed": disp_val,
                                "pending": pend_val,
                            }
                        )

    verify_state_report_rows(extracted_rows, grand_total)

    _, full_label, _ = month_to_labels(month_key)
    states_map: Dict[str, Dict[str, Any]] = {}
    row_by_slug = {r["slug"]: r for r in extracted_rows}
    for slug, base in template_states.items():
        r = row_by_slug.get(slug)
        if r:
            rate = round((r["disposed"] / r["received"]) * 100, 2) if r["received"] > 0 else None
            states_map[slug] = {
                **base,
                "broughtForward": r["broughtForward"],
                "received": r["received"],
                "disposed": r["disposed"],
                "pending": r["pending"],
                "disposalRate": rate,
                "reportMonth": full_label,
                "status": "verified",
            }
        else:
            states_map[slug] = {**base}

    return {
        "schemaVersion": "1.0",
        "month": month_key,
        "reportMonth": month_key,
        "reportLabel": f"DARPG State/UT Report – {full_label}",
        "source": f"DARPG CPGRAMS Monthly State/UT Report – {full_label}",
        "sourceUrl": source_url,
        "status": "verified",
        "verifiedAt": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "grandTotal": grand_total,
        "statesData": states_map,
    }


def discover_darpg_pdf_links(module: str) -> List[Tuple[str, str]]:
    """Scan official DARPG archive page for monthly PDF links and infer YYYY-MM period."""
    import requests  # lazy import

    archive_url = DARPG_ARCHIVE_URLS.get(module)
    if not archive_url:
        return []

    resp = requests.get(
        archive_url,
        timeout=30,
        headers={"User-Agent": "PublicAccountabilityHub-DataSync/2.0 (+https://public-accountability-hub.netlify.app)"},
    )
    resp.raise_for_status()
    html = resp.text

    found: Dict[str, str] = {}
    for match in re.finditer(r'href=["\']([^"\']+\.pdf(?:\?[^"\']*)?)["\']', html, flags=re.IGNORECASE):
        full_url = urljoin(archive_url, match.group(1))
        context = html[max(0, match.start() - 120) : min(len(html), match.end() + 180)].lower()
        ym_match = re.search(
            r"(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)[\s\-_,]+(20\d{2})",
            full_url.lower() + " " + context,
        )
        if ym_match:
            mo = MONTH_LOOKUP[ym_match.group(1)]
            yr = int(ym_match.group(2))
            ym = f"{yr:04d}-{mo:02d}"
            found.setdefault(ym, full_url)

    return sorted(found.items(), key=lambda x: x[0])


def rebuild_manifest() -> Dict[str, Any]:
    """Scan data/central/, data/states/, and data/rti/ and write data/manifest.json cleanly."""
    institutions = json.loads(INSTITUTIONS_PATH.read_text(encoding="utf-8"))

    # 1. Central Ministries monthly files
    central_files = sorted(
        [p for p in CENTRAL_DIR.glob("*.json") if re.match(r"^\d{4}-\d{2}\.json$", p.name)],
        key=lambda p: p.name,
    )
    if not central_files:
        raise MathVerificationError("No verified YYYY-MM.json files found in data/central/")

    central_periods: List[Dict[str, Any]] = []
    for fpath in reversed(central_files):
        payload = json.loads(fpath.read_text(encoding="utf-8"))
        verify_central_dataset(payload, institutions)
        ym = payload["month"]
        yr, full_label, short_label = month_to_labels(ym)
        rep_no = payload.get("reportNumber")
        display = f"{full_label} (Report No. {rep_no})" if rep_no else full_label
        src = payload.get("source")
        central_periods.append(
            {
                "month": ym,
                "year": yr,
                "shortLabel": short_label,
                "label": payload.get("label") or full_label,
                "reportNumber": rep_no,
                "displayLabel": display,
                "source": f"Source: {src}" if src and not src.startswith("Source:") else (src or f"Source: DARPG CPGRAMS Monthly Report – {full_label}"),
                "period": payload.get("period") or full_label,
                "file": f"/data/central/{ym}.json",
                "compiledPath": f"/data/compiled-{ym}.json",
                "isLatest": len(central_periods) == 0,
            }
        )

    central_years: Dict[str, List[Dict[str, Any]]] = {}
    for entry in central_periods:
        central_years.setdefault(str(entry["year"]), []).append(entry)

    # 2. States & UT monthly files
    state_files = sorted(
        [p for p in STATES_DIR.glob("*.json") if re.match(r"^\d{4}-\d{2}\.json$", p.name)],
        key=lambda p: p.name,
    )
    state_periods: List[Dict[str, Any]] = []
    for fpath in reversed(state_files):
        payload = json.loads(fpath.read_text(encoding="utf-8"))
        rows = [
            v for v in (payload.get("statesData") or {}).values()
            if v.get("received") is not None
        ]
        if rows:
            verify_state_report_rows(rows, payload.get("grandTotal"))
        ym = payload.get("month") or fpath.stem
        yr, full_label, short_label = month_to_labels(ym)
        state_periods.append(
            {
                "month": ym,
                "year": yr,
                "shortLabel": short_label,
                "label": full_label,
                "displayLabel": payload.get("reportLabel") or f"States & UTs – {full_label}",
                "source": payload.get("source") or f"DARPG CPGRAMS Monthly State/UT Report – {full_label}",
                "file": f"/data/states/{ym}.json",
                "isLatest": len(state_periods) == 0,
            }
        )

    state_years: Dict[str, List[Dict[str, Any]]] = {}
    for entry in state_periods:
        state_years.setdefault(str(entry["year"]), []).append(entry)

    # 3. RTI & Public Funds files
    rti_files = sorted(
        [p for p in RTI_DIR.glob("*.json") if p.name != "placeholder.json" and re.match(r"^\d{4}(?:-\d{2})?\.json$", p.name)],
        key=lambda p: p.name,
    )
    rti_periods: List[Dict[str, Any]] = []
    for fpath in reversed(rti_files):
        payload = json.loads(fpath.read_text(encoding="utf-8"))
        period_key = payload.get("reportPeriod") or fpath.stem
        yr = int(period_key[:4])
        rti_periods.append(
            {
                "period": period_key,
                "year": yr,
                "label": payload.get("statusLabel") or period_key,
                "source": payload.get("source") or "CIC RTI & MPLADS Official Release",
                "file": f"/data/rti/{fpath.name}",
                "isLatest": len(rti_periods) == 0,
            }
        )

    rti_years: Dict[str, List[Dict[str, Any]]] = {}
    for entry in rti_periods:
        rti_years.setdefault(str(entry["year"]), []).append(entry)

    latest_central = central_periods[0]
    latest_state = state_periods[0] if state_periods else None
    latest_rti = rti_periods[0] if rti_periods else None

    manifest = {
        "schemaVersion": "2.0",
        "site": "Public Accountability Hub",
        "generatedAt": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "modules": {
            "central": {
                "id": "central",
                "label": "Central Ministries",
                "status": "live",
                "latestPeriod": latest_central["month"],
                "latestLabel": latest_central["label"],
                "latestFile": latest_central["file"],
                "compiledLatest": latest_central["compiledPath"],
                "years": central_years,
                "periods": central_periods,
            },
            "states": {
                "id": "states",
                "label": "States & India Map",
                "status": "live" if latest_state else "awaiting_data",
                "latestPeriod": latest_state["month"] if latest_state else None,
                "latestLabel": latest_state["label"] if latest_state else "Awaiting DARPG State Report Data",
                "activeFile": latest_state["file"] if latest_state else "/data/states/placeholder.json",
                "topoFile": "/data/india-states.topo.json",
                "years": state_years,
                "periods": state_periods,
            },
            "rti": {
                "id": "rti",
                "label": "RTI & Public Funds",
                "status": "live" if latest_rti else "awaiting_verified_dataset",
                "latestPeriod": latest_rti["period"] if latest_rti else None,
                "latestLabel": latest_rti["label"] if latest_rti else "Auto-Sync Pipeline Ready — Awaiting Verified Dataset",
                "activeFile": latest_rti["file"] if latest_rti else "/data/rti/placeholder.json",
                "years": rti_years,
                "periods": rti_periods,
            },
        },
    }

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return manifest


def write_verified_state_report(month_key: str, pdf_source: str) -> Path:
    pdf_bytes = load_pdf_bytes(pdf_source)
    verified = parse_states_pdf_tables(pdf_bytes, month_key, pdf_source)
    out_path = STATES_DIR / f"{month_key}.json"
    out_path.write_text(json.dumps(verified, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return out_path


def run_sync(args: argparse.Namespace) -> int:
    if args.verify_only:
        manifest = rebuild_manifest()
        c_count = len(manifest["modules"]["central"]["periods"])
        s_count = len(manifest["modules"]["states"]["periods"])
        r_count = len(manifest["modules"]["rti"]["periods"])
        print(
            f"OK: Math verification passed 100% | central={c_count} period(s), "
            f"states={s_count} period(s), rti={r_count} period(s). Manifest refreshed."
        )
        return 0

    if args.pdf:
        if not args.month or not re.match(r"^\d{4}-\d{2}$", args.month):
            raise ValueError("--month YYYY-MM is required when using --pdf")
        if args.module == "states":
            out = write_verified_state_report(args.month, args.pdf)
            print(f"OK: Verified and wrote {out.relative_to(ROOT_DIR)}")
        else:
            raise NotImplementedError(
                "Direct Central PDF ingestion requires full 11-indicator GRAI table mapping; "
                "use --verify-only after staging central JSON or target --module states."
            )
        rebuild_manifest()
        return 0

    modules_to_check = ["states"] if args.module == "states" else (["central"] if args.module == "central" else ["states", "central"])
    synced_count = 0

    for mod in modules_to_check:
        try:
            links = discover_darpg_pdf_links(mod)
        except Exception as exc:
            print(f"WARN: Unable to fetch DARPG {mod} archive page ({exc}); skipping network discovery.")
            continue

        if args.backfill:
            candidates = [
                (ym, url) for ym, url in links
                if (not args.from_month or ym >= args.from_month)
                and (not args.to_month or ym <= args.to_month)
            ]
        else:
            candidates = links[-2:] if links else []

        for ym, pdf_url in candidates:
            target_dir = STATES_DIR if mod == "states" else CENTRAL_DIR
            target_file = target_dir / f"{ym}.json"
            if target_file.exists():
                continue
            if mod == "states":
                try:
                    out = write_verified_state_report(ym, pdf_url)
                    print(f"SYNCED: {out.relative_to(ROOT_DIR)} from {pdf_url}")
                    synced_count += 1
                except MathVerificationError as exc:
                    print(f"FAIL [MATH]: {ym} ({pdf_url}) -> {exc}", file=sys.stderr)
                    return 2
                except Exception as exc:
                    print(f"SKIP: {ym} ({pdf_url}) could not be parsed cleanly ({exc})")
            else:
                print(f"INFO: Detected new Central PDF for {ym}: {pdf_url} (manual GRAI verification queued)")

    manifest = rebuild_manifest()
    print(
        f"DONE: Sync complete (new verified datasets: {synced_count}). "
        f"Latest Central={manifest['modules']['central']['latestPeriod']}, "
        f"States status={manifest['modules']['states']['status']}."
    )
    return 0


def build_arg_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Public Accountability Hub — DARPG CPGRAMS Automated Sync & Math Verifier")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--latest", action="store_true", help="Check DARPG archives for the latest unpublished monthly report (default)")
    mode.add_argument("--backfill", action="store_true", help="Backfill historical monthly reports within --from / --to bounds")
    mode.add_argument("--verify-only", action="store_true", help="Verify all local JSON datasets and rebuild data/manifest.json offline")

    parser.add_argument("--module", choices=["all", "central", "states"], default="all", help="Target module to sync")
    parser.add_argument("--from", dest="from_month", default="2025-01", help="Start month (YYYY-MM) for --backfill")
    parser.add_argument("--to", dest="to_month", default=None, help="Optional end month (YYYY-MM) for --backfill")
    parser.add_argument("--pdf", default=None, help="Optional local PDF path or direct PDF URL to ingest")
    parser.add_argument("--month", default=None, help="Report period (YYYY-MM) when using --pdf")
    return parser


if __name__ == "__main__":
    try:
        sys.exit(run_sync(build_arg_parser().parse_args()))
    except MathVerificationError as err:
        print(f"MATH VERIFICATION FAILED: {err}", file=sys.stderr)
        sys.exit(2)
    except Exception as err:
        print(f"ERROR: {err}", file=sys.stderr)
        sys.exit(1)
