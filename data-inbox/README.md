# Verified Data Inbox (`data-inbox/`)

This folder powers the **Manual Verified Drop** track of **Public Accountability Hub**.
You can publish new official government datasets directly from **GitHub Mobile or Desktop** without writing any code:

1. Open GitHub on your phone or browser and navigate to `data-inbox/`.
2. Click **Add file -> Create new file** (or **Upload files**) using one of the file naming conventions below.
3. Commit your file. GitHub Actions automatically runs:
   - `python3 scripts/validate_data.py` (checks non-negative integers, 0–100% bounds, mandatory `source_url` & `report_ref`, and arithmetic consistency `BF + Receipts - Disposal == Pending`).
   - `python3 scripts/ingest_manual.py` (promotes validated files into `public/data/` & `data/` and rebuilds `public/data/manifest.json`).
   - `npm ci && npm run build` (verifies the Vite production bundle).
   - Opens a clean **Pull Request** ONLY if 100% of checks pass.

---

## Supported File Naming Patterns

| Dataset Type | File Path in `data-inbox/` | Target Output |
|---|---|---|
| Central Ministries Monthly Release | `data-inbox/central-YYYY-MM.json` | `public/data/central/YYYY-MM.json` |
| States & UTs Grievance Split (CSV or JSON) | `data-inbox/states-YYYY-MM.csv` or `.json` | `public/data/states/YYYY-MM.json` |
| CIC RTI & MPLADS Release | `data-inbox/rti-YYYY.json` | `public/data/rti/YYYY.json` |

---

## Template 1: State/UT Monthly CSV (`data-inbox/states-2026-07.csv`)

```csv
state,type,brought_forward,received,disposed,pending,source_url,report_ref
Uttar Pradesh,State,1200,15400,14800,1800,https://darpg.gov.in/,DARPG State Report July 2026
Maharashtra,State,950,9100,8850,1200,https://darpg.gov.in/,DARPG State Report July 2026
```

*Validation check:* For every row where `brought_forward` is provided, `brought_forward + received - disposed` MUST equal `pending` (within ±1 rounding tolerance).

---

## Template 2: CIC RTI & MPLADS JSON (`data-inbox/rti-2026.json`)

```json
{
  "schemaVersion": "2.1",
  "module": "rti_and_public_funds",
  "status": "live",
  "statusLabel": "Verified Annual Release",
  "reportPeriod": "2025-26",
  "report_ref": "CIC Annual Report 2025-26 & MoSPI MPLADS",
  "source": "Central Information Commission (CIC) & MoSPI",
  "source_url": "https://cic.gov.in/",
  "note": "Verified official public disclosures.",
  "cicRti": {
    "status": "live",
    "period": "2025-26",
    "summary": {
      "requestsReceived": 1650000,
      "requestsDisposed": 1590000,
      "rejectionRatePct": 4.2,
      "firstAppealsFiled": 182000,
      "secondAppealsPendingCic": 24500,
      "penaltiesImposedInr": 1250000
    },
    "publicAuthorities": []
  },
  "mplads": {
    "status": "live",
    "period": "2025-26",
    "summary": {
      "fundsAllocatedCrore": 3950,
      "fundsReleasedCrore": 3420,
      "expenditureCrore": 2980,
      "utilizationPct": 87.1,
      "worksSanctioned": 54200,
      "worksCompleted": 41800
    },
    "states": []
  }
}
```
