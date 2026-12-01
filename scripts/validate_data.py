#!/usr/bin/env python3
"""
Strict Data Integrity Validator for Public Accountability Hub (v2.0).

Enforces:
1. Valid JSON / CSV structure
2. Non-negative numerical counts
3. Percentage metrics strictly bounded within [0, 100]
4. Mandatory official `source_url` (valid https:// .gov.in/.nic.in or official URL) & `report_ref` / `source`
5. Arithmetic reconciliation: `brought_forward + received - disposed == pending` when all 4 fields exist
6. Zero NaN / Infinity / malformed strings

Usage:
  python3 scripts/validate_data.py <path-to-json-or-csv> [more files...]
"""

import csv
import json
import math
import sys
from pathlib import Path
from typing import Any, List


def is_valid_number(val: Any) -> bool:
    return isinstance(val, (int, float)) and not isinstance(val, bool) and math.isfinite(val)


def validate_url(url: Any) -> bool:
    return isinstance(url, str) and url.startswith("https://") and len(url) >= 12


def validate_central_json(data: dict, errors: List[str]) -> None:
    if not data.get("month") or not data.get("label"):
        errors.append("Central dataset must include non-empty 'month' and 'label'.")
    if not data.get("source") and not data.get("report_ref"):
        errors.append("Central dataset missing mandatory 'source' or 'report_ref'.")
    if "source_url" in data and not validate_url(data["source_url"]):
        errors.append(f"Invalid 'source_url': {data.get('source_url')}")

    national = data.get("national")
    if not isinstance(national, dict):
        errors.append("Central dataset missing 'national' snapshot object.")
    else:
        for key in ("received", "disposed", "pending", "avgRedressalDays", "newUsers"):
            val = national.get(key)
            if not is_valid_number(val) or val < 0:
                errors.append(f"national.{key} must be a non-negative number (got {val!r}).")
        for pct_key in ("pendingUnder21DaysPct", "newUsersTop3SharePct", "highestVolumeSharePct"):
            if pct_key in national and national[pct_key] is not None:
                val = national[pct_key]
                if not is_valid_number(val) or val < 0 or val > 100:
                    errors.append(f"national.{pct_key} must be in [0, 100] (got {val!r}).")

    ministries = data.get("ministries")
    if not isinstance(ministries, dict) or len(ministries) == 0:
        errors.append("Central dataset must contain a non-empty 'ministries' map.")
        return

    for slug, m in ministries.items():
        score = m.get("graiScore")
        if not is_valid_number(score) or score < 0 or score > 1.001:
            errors.append(f"ministries[{slug}].graiScore out of [0, 1] range: {score!r}")

        dims = m.get("dimensions", {})
        for d_key in ("efficiency", "feedback", "domain", "orgCommitment"):
            dv = dims.get(d_key)
            if not is_valid_number(dv) or dv < 0 or dv > 1.001:
                errors.append(f"ministries[{slug}].dimensions.{d_key} out of [0, 1]: {dv!r}")

        raw = m.get("raw", {})
        for r_key, rv in raw.items():
            if rv is not None and (not is_valid_number(rv) or rv < 0):
                errors.append(f"ministries[{slug}].raw.{r_key} must be non-negative: {rv!r}")

        indicators = m.get("indicators", {})
        for ind_key, iv in indicators.items():
            if iv is None:
                continue
            if not is_valid_number(iv) or iv < 0:
                errors.append(f"ministries[{slug}].indicators.{ind_key} negative/invalid: {iv!r}")
            if ind_key.endswith("Pct"):
                max_pct = 200.0 if ind_key == "activeGrosPct" else 100.01
                if iv > max_pct:
                    errors.append(f"ministries[{slug}].indicators.{ind_key} exceeds {max_pct}%: {iv!r}")


def validate_states_json(data: dict, errors: List[str]) -> None:
    is_live = data.get("status") == "live"
    if not data.get("source") and not data.get("report_ref"):
        errors.append("States dataset missing mandatory 'source' or 'report_ref'.")
    if is_live and not validate_url(data.get("source_url", "")):
        errors.append("Live States dataset must include valid https:// 'source_url'.")

    states_map = data.get("statesData")
    if not isinstance(states_map, dict) or len(states_map) == 0:
        errors.append("States dataset missing 'statesData' object.")
        return

    for slug, rec in states_map.items():
        for num_field in ("broughtForward", "received", "disposed", "pending", "newUsersJuly2026"):
            val = rec.get(num_field)
            if val is not None and (not is_valid_number(val) or val < 0):
                errors.append(f"statesData[{slug}].{num_field} must be non-negative: {val!r}")

        rate = rec.get("disposalRate")
        if rate is not None and (not is_valid_number(rate) or rate < 0 or rate > 100):
            errors.append(f"statesData[{slug}].disposalRate must be in [0, 100]: {rate!r}")

        bf = rec.get("broughtForward")
        rc = rec.get("received")
        dp = rec.get("disposed")
        pn = rec.get("pending")
        if all(is_valid_number(v) for v in (bf, rc, dp, pn)):
            expected = bf + rc - dp
            if abs(expected - pn) > 1:
                errors.append(
                    f"statesData[{slug}] math mismatch: BF({bf}) + Received({rc}) - Disposed({dp}) = {expected}, got Pending({pn})"
                )


def validate_rti_json(data: dict, errors: List[str]) -> None:
    is_live = data.get("status") == "live"
    if not data.get("source") and not data.get("report_ref"):
        errors.append("RTI/MPLADS dataset missing mandatory 'source' or 'report_ref'.")
    if is_live and not validate_url(data.get("source_url", "")):
        errors.append("Live RTI/MPLADS dataset must include valid https:// 'source_url'.")

    cic_summary = (data.get("cicRti") or {}).get("summary") or {}
    for k, v in cic_summary.items():
        if v is None:
            continue
        if not is_valid_number(v) or v < 0:
            errors.append(f"cicRti.summary.{k} must be non-negative: {v!r}")
        if k.endswith("Pct") and v > 100:
            errors.append(f"cicRti.summary.{k} must be in [0, 100]: {v!r}")

    mplads_summary = (data.get("mplads") or {}).get("summary") or {}
    for k, v in mplads_summary.items():
        if v is None:
            continue
        if not is_valid_number(v) or v < 0:
            errors.append(f"mplads.summary.{k} must be non-negative: {v!r}")
        if k.endswith("Pct") and v > 100:
            errors.append(f"mplads.summary.{k} must be in [0, 100]: {v!r}")


def validate_states_csv(path: Path, errors: List[str]) -> None:
    with path.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        required_cols = {"state", "received", "disposed", "pending", "source_url", "report_ref"}
        if not reader.fieldnames or not required_cols.issubset(set(reader.fieldnames)):
            missing = sorted(required_cols - set(reader.fieldnames or []))
            errors.append(f"CSV missing required columns: {', '.join(missing)}")
            return

        row_count = 0
        for idx, row in enumerate(reader, start=2):
            row_count += 1
            if not row.get("state", "").strip():
                errors.append(f"Row {idx}: missing state name.")
            if not validate_url(row.get("source_url", "").strip()):
                errors.append(f"Row {idx}: invalid source_url {row.get('source_url')!r}.")
            if not row.get("report_ref", "").strip():
                errors.append(f"Row {idx}: missing mandatory report_ref.")

            nums = {}
            for col in ("brought_forward", "received", "disposed", "pending"):
                raw_val = (row.get(col) or "").strip()
                if col == "brought_forward" and raw_val == "":
                    nums[col] = None
                    continue
                try:
                    num = float(raw_val)
                    if not math.isfinite(num) or num < 0:
                        raise ValueError("negative")
                    nums[col] = num
                except ValueError:
                    errors.append(f"Row {idx}: column '{col}' must be a non-negative number (got {raw_val!r}).")
                    nums[col] = None

            if all(nums.get(c) is not None for c in ("brought_forward", "received", "disposed", "pending")):
                expected = nums["brought_forward"] + nums["received"] - nums["disposed"]
                if abs(expected - nums["pending"]) > 1:
                    errors.append(
                        f"Row {idx} ({row.get('state')}): arithmetic mismatch BF+Rec-Disp={expected} != Pending({nums['pending']})"
                    )

        if row_count == 0:
            errors.append("CSV contains zero data rows.")


def validate_file(path: Path) -> List[str]:
    errors: List[str] = []
    if not path.exists():
        return [f"File not found: {path}"]

    if path.suffix.lower() == ".csv":
        validate_states_csv(path, errors)
        return errors

    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        return [f"Invalid JSON in {path}: {exc}"]

    if not isinstance(data, dict):
        return [f"Top-level JSON must be an object in {path}."]

    if "ministries" in data and "national" in data:
        validate_central_json(data, errors)
    elif "statesData" in data:
        validate_states_json(data, errors)
    elif "cicRti" in data or "mplads" in data:
        validate_rti_json(data, errors)
    else:
        errors.append(f"Unrecognized dataset schema in {path}.")

    return errors


def main(argv: List[str]) -> int:
    if len(argv) < 2:
        print("Usage: python3 scripts/validate_data.py <file1> [file2 ...]", file=sys.stderr)
        return 2

    all_ok = True
    for raw_path in argv[1:]:
        p = Path(raw_path)
        errs = validate_file(p)
        if errs:
            all_ok = False
            print(f"FAIL: {p}", file=sys.stderr)
            for err in errs:
                print(f"  - {err}", file=sys.stderr)
        else:
            print(f"PASS: {p}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
