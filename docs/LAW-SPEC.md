# LAW-SPEC: UK HMRC 2026–27 ISA, Lifetime ISA (LISA) & Junior ISA Allowances (`uk-isa-split`)

## 1. Metadata & Effective Window
- **App Slug**: `uk-isa-split`
- **Jurisdiction**: United Kingdom (UK — HM Revenue & Customs / HMRC)
- **Statute / Scheme**: Individual Savings Account Regulations 1998 (2026–27 Tax Year — £20,000 Adult ISA Cap, £4,000 LISA Sub-Cap with 25% Gov Bonus up to £1,000, & Separate £9,000 Junior ISA Cap)
- **Active Law Window**: `2026-04-06` to `2027-04-05`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: GBP (£); exact integer pence (`1 GBP = 100 pence`), rounded `HALF_UP` to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | HM Revenue & Customs (GOV.UK) | Individual Savings Accounts (ISAs) — 2026–27 £20,000 Annual Allowance & Splitting Rules | https://www.gov.uk/individual-savings-accounts |
| S2 | HM Revenue & Customs (GOV.UK) | Lifetime ISA (£4,000 Limit, 25% Bonus up to £1,000) & Junior ISA (£9,000 Separate Limit) | https://www.gov.uk/lifetime-isa |
| S3 | HM Revenue & Customs (GOV.UK) | Junior Individual Savings Accounts (JISA) — Separate £9,000 Annual Limit | https://www.gov.uk/junior-individual-savings-accounts |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `cashIsaGbp` | money (GBP) | `0.00..1000000.00` | `5000.00` | Annual deposit to Cash ISA in GBP (ungrouped, <= 2dp). |
| `stocksSharesIsaGbp` | money (GBP) | `0.00..1000000.00` | `11000.00` | Annual deposit to Stocks & Shares ISA in GBP (ungrouped, <= 2dp). |
| `ifIsaGbp` | money (GBP) | `0.00..1000000.00` | `0.00` | Annual deposit to Innovative Finance ISA (IFISA) in GBP (ungrouped, <= 2dp). |
| `lisaGbp` | money (GBP) | `0.00..1000000.00` | `4000.00` | Annual deposit to Lifetime ISA (`<= £4,000` statutory sub-cap; counts toward £20,000 total; excess > £4,000 is explicitly flagged, never silently clamped). |
| `jisaGbp` | money (GBP) | `0.00..1000000.00` | `0.00` | Junior ISA deposit for child under 18 (`<= £9,000` separate cap; does NOT count toward adult £20,000; excess > £9,000 is explicitly flagged). |

### 3.2 Core Statutory Constants (2026–27, S1, S2, S3)
1. **Adult ISA Total Limit**: **`£20,000`** (`cashIsaGbp + stocksSharesIsaGbp + ifIsaGbp + lisaGbp <= 20000`).
2. **Lifetime ISA (LISA)**: Sub-cap **`£4,000`**; government bonus = **`25%`** of eligible LISA deposit (max **`£1,000/yr`**; bonus does NOT consume the £20,000 allowance).
3. **Junior ISA (JISA)**: Separate **`£9,000`** cap per eligible child (does NOT consume the adult £20,000 allowance).

### 3.3 Exact Calculation Algorithm
```text
adultTotalGbp = round2(cashIsaGbp + stocksSharesIsaGbp + ifIsaGbp + lisaGbp)
adultRemainingGbp = round2(max(0, 20000 - adultTotalGbp))
adultExcessGbp = round2(max(0, adultTotalGbp - 20000))
lisaExcessGbp = round2(max(0, lisaGbp - 4000))
lisaBonusGbp = round2(min(lisaGbp, 4000) * 0.25)
jisaRemainingGbp = round2(max(0, 9000 - jisaGbp))
jisaExcessGbp = round2(max(0, jisaGbp - 9000))
totalTaxFreePotGbp = round2(adultTotalGbp + lisaBonusGbp + jisaGbp)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (LISA £4,000 + S&S £16,000 = £20,000 valid -> LISA bonus £1,000, remaining £0)**: `lisaGbp=4000, stocksSharesIsaGbp=16000, adultTotalGbp=20000, lisaBonusGbp=1000, adultExcessGbp=0` (S1, S2).
2. **Case 2 (LISA £5,000 > £4,000 sub-cap -> LISA excess £1,000)**: `lisaGbp=5000, lisaExcessGbp=1000, lisaBonusGbp=1000` (S2).
3. **Case 3 (Cash £12,000 + S&S £10,000 = £22,000 > £20,000 -> adult excess £2,000)**: `cashIsaGbp=12000, stocksSharesIsaGbp=10000, adultExcessGbp=2000` (S1).
4. **Case 4 (LISA £2,000 only -> 25% bonus £500, remaining adult allowance £18,000)**: `lisaGbp=2000, lisaBonusGbp=500, adultRemainingGbp=18000` (S2).
5. **Case 5 (Adult £20,000 + Child JISA £9,000 -> both within separate caps, excess £0)**: `stocksSharesIsaGbp=20000, jisaGbp=9000, adultExcessGbp=0, jisaExcessGbp=0` (S1, S2, S3).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified UK HMRC 2026-27 ISA allowances (£20,000 adult, £4,000 LISA + 25% bonus, £9,000 separate JISA) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): app.js silently clamps LISA to £4,000 instead of flagging £1,000 excess (Case 2) and omits IFISA and separate £9,000 JISA cap (Case 5). | S1, S2 |
| 2026-12-31 | t1-urgent-upgrade | `verified-enacted-in-force` | Fixed all T1 statutory discrepancies (explicit LISA >£4,000 excess flagging, IFISA input, separate £9,000 JISA cap) and upgraded to calculator-kit v1.2 (v004) with 34 independent Oracles. | S1, S2, S3 |
