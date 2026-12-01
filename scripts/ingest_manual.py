#!/usr/bin/env python3
"""
Manual Verified Drop Ingestion Pipeline (`scripts/ingest_manual.py`).

Scans `data-inbox/` for verified official datasets:
  - `central-YYYY-MM.json` -> `public/data/central/YYYY-MM.json` (+ mirror `data/central/`)
  - `states-YYYY-MM.csv` or `.json` -> `public/data/states/YYYY-MM.json` (+ mirror `data/states/`)
  - `rti-YYYY.json` -> `public/data/rti/YYYY.json` (+ mirror `data/rti/`)

Every file is validated strictly with `scripts/validate_data.py` before promotion.
Automatically rebuilds `public/data/manifest.json` (and mirrors to `data/manifest.json`).
"""

import csv
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List

from validate_data import validate_file

ROOT = Path(__file__).resolve().parent.parent
INBOX = ROOT / "data-inbox"
PUBLIC_DATA = ROOT / "public" / "data"
MIRROR_DATA = ROOT / "data"


def slugify_state(name: str) -> str:
    s = name.lower().replace("&", " and ")
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return re.sub(r"-+", "-", s)


def convert_states_csv(csv_path: Path, period: str) -> dict:
    states_data: Dict[str, dict] = {}
    source_url = "https://darpg.gov.in/"
    report_ref = f"DARPG State Report ({period})"

    with csv_path.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            name = row["state"].strip()
            slug = slugify_state(name)
            st_type = row.get("type", "State").strip() or "State"
            received = int(float(row["received"]))
            disposed = int(float(row["disposed"]))
            pending = int(float(row["pending"]))
            bf_raw = (row.get("brought_forward") or "").strip()
            bf = int(float(bf_raw)) if bf_raw else None
            denom = (bf or 0) + received
            rate = round((disposed / denom) * 100, 1) if denom > 0 else 0.0
            source_url = row.get("source_url", source_url).strip() or source_url
            report_ref = row.get("report_ref", report_ref).strip() or report_ref

            states_data[slug] = {
                "id": slug,
                "slug": slug,
                "name": name,
                "nameHi": name,
                "type": st_type,
                "broughtForward": bf,
                "received": received,
                "disposed": disposed,
                "pending": pending,
                "disposalRate": rate,
                "status": "live",
            }

    return {
        "schemaVersion": "2.1",
        "reportMonth": period,
        "reportLabel": report_ref,
        "source": report_ref,
        "source_url": source_url,
        "status": "live",
        "note": "Verified DARPG State/UT CPGRAMS monthly grievance dataset.",
        "statesData": states_data,
    }


def write_dual(rel_path: str, payload: dict) -> None:
    text = json.dumps(payload, indent=2, ensure_ascii=False) + "\n"
    for base in (PUBLIC_DATA, MIRROR_DATA):
        target = base / rel_path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8")


def rebuild_manifest() -> None:
    manifest_path = PUBLIC_DATA / "manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    manifest["generatedAt"] = now_iso

    # Scan Central periods
    central_dir = PUBLIC_DATA / "central"
    periods: List[dict] = []
    years: Dict[str, List[dict]] = {}
    for p_file in sorted(central_dir.glob("*.json"), reverse=True):
        if not re.match(r"^\d{4}-\d{2}\.json$", p_file.name):
            continue
        payload = json.loads(p_file.read_text(encoding="utf-8"))
        period = payload.get("month", p_file.stem)
        yr = int(period.split("-")[0])
        rep_no = payload.get("reportNumber")
        entry = {
            "period": period,
            "year": yr,
            "shortLabel": period,
            "label": payload.get("label", period),
            "reportNumber": rep_no,
            "displayLabel": f"{payload.get('label', period)} (Report No. {rep_no})" if rep_no else payload.get("label", period),
            "source": payload.get("source", "DARPG CPGRAMS Monthly Report"),
            "sourceUrl": payload.get("source_url", "https://darpg.gov.in/"),
            "file": f"/data/central/{p_file.name}",
            "recordCount": len(payload.get("ministries", {})),
            "lastUpdated": now_iso,
            "isLatest": False,
        }
        periods.append(entry)
        years.setdefault(str(yr), []).append(entry)

    if periods:
        periods[0]["isLatest"] = True
        manifest["modules"]["central"]["latestPeriod"] = periods[0]["period"]
        manifest["modules"]["central"]["latestLabel"] = periods[0]["label"]
        manifest["modules"]["central"]["latestFile"] = periods[0]["file"]
        manifest["modules"]["central"]["recordCount"] = periods[0]["recordCount"]
        manifest["modules"]["central"]["periods"] = periods
        manifest["modules"]["central"]["years"] = years

    # Scan live States releases
    states_files = sorted(
        [f for f in (PUBLIC_DATA / "states").glob("*.json") if f.name != "placeholder.json"],
        reverse=True,
    )
    if states_files:
        latest_st = states_files[0]
        st_payload = json.loads(latest_st.read_text(encoding="utf-8"))
        manifest["modules"]["states"]["status"] = "live"
        manifest["modules"]["states"]["latestPeriod"] = st_payload.get("reportMonth", latest_st.stem)
        manifest["modules"]["states"]["latestLabel"] = st_payload.get("reportLabel", latest_st.stem)
        manifest["modules"]["states"]["activeFile"] = f"/data/states/{latest_st.name}"
        manifest["modules"]["states"]["recordCount"] = len(st_payload.get("statesData", {}))

    # Scan live RTI/MPLADS releases
    rti_files = sorted(
        [f for f in (PUBLIC_DATA / "rti").glob("*.json") if f.name != "placeholder.json"],
        reverse=True,
    )
    if rti_files:
        latest_rti = rti_files[0]
        rti_payload = json.loads(latest_rti.read_text(encoding="utf-8"))
        manifest["modules"]["rti"]["status"] = "live"
        manifest["modules"]["rti"]["latestPeriod"] = rti_payload.get("reportPeriod", latest_rti.stem)
        manifest["modules"]["rti"]["latestLabel"] = rti_payload.get("statusLabel", "Live Verified Dataset")
        manifest["modules"]["rti"]["activeFile"] = f"/data/rti/{latest_rti.name}"
        manifest["modules"]["mplads"]["status"] = "live"
        manifest["modules"]["mplads"]["latestPeriod"] = rti_payload.get("reportPeriod", latest_rti.stem)
        manifest["modules"]["mplads"]["activeFile"] = f"/data/rti/{latest_rti.name}"

    write_dual("manifest.json", manifest)
    print("Rebuilt manifest.json cleanly.")


def main() -> int:
    if not INBOX.exists():
        print("No data-inbox/ directory present; nothing to ingest.")
        return 0

    candidates = [
        p for p in sorted(INBOX.iterdir())
        if p.is_file() and p.suffix.lower() in {".json", ".csv"}
    ]

    if not candidates:
        print("data-inbox/ has no pending JSON/CSV files.")
        return 0

    ingested_count = 0
    for file_path in candidates:
        errs = validate_file(file_path)
        if errs:
            print(f"REJECTED {file_path.name}:", file=sys.stderr)
            for e in errs:
                print(f"  - {e}", file=sys.stderr)
            return 1

        name = file_path.name
        m_central = re.match(r"^central-(\d{4}-\d{2})\.json$", name)
        m_states = re.match(r"^states-(\d{4}-\d{2})\.(csv|json)$", name)
        m_rti = re.match(r"^rti-(\d{4}(?:-\d{2})?)\.json$", name)

        if m_central:
            period = m_central.group(1)
            payload = json.loads(file_path.read_text(encoding="utf-8"))
            write_dual(f"central/{period}.json", payload)
            ingested_count += 1
            print(f"Ingested central release: {period}")
        elif m_states:
            period, ext = m_states.group(1), m_states.group(2)
            payload = (
                convert_states_csv(file_path, period)
                if ext == "csv"
                else json.loads(file_path.read_text(encoding="utf-8"))
            )
            write_dual(f"states/{period}.json", payload)
            ingested_count += 1
            print(f"Ingested states release: {period}")
        elif m_rti:
            period = m_rti.group(1)
            payload = json.loads(file_path.read_text(encoding="utf-8"))
            write_dual(f"rti/{period}.json", payload)
            ingested_count += 1
            print(f"Ingested RTI/MPLADS release: {period}")
        else:
            print(f"Skipping unrecognized inbox file naming pattern: {name}", file=sys.stderr)
            return 1

    if ingested_count > 0:
        rebuild_manifest()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
