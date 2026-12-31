'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "uk-isa-split",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "GB",
    "jurisdiction": "United Kingdom — HM Revenue & Customs (HMRC)",
    "taxYear": 2026,
    "effectiveFrom": "2026-04-06",
    "effectiveTo": "2027-04-05",
    "reviewDue": "2027-04-01",
    "authority": "HM Revenue & Customs (HMRC) — Individual Savings Account Regulations 1998 (2026–27 Tax Year)",
    "officialUrl": "https://www.gov.uk/individual-savings-accounts",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/London",
    "sources": [
      "GOV.UK (HMRC) — Individual Savings Accounts (ISAs): 2026–27 £20,000 adult annual allowance shared across Cash ISA, Stocks & Shares ISA, Innovative Finance ISA (IFISA), and Lifetime ISA (LISA).",
      "GOV.UK (HMRC) — Lifetime ISA: £4,000 annual sub-cap (counts toward £20,000 adult allowance) with 25% government bonus up to £1,000/yr (bonus does not consume £20,000 allowance).",
      "GOV.UK (HMRC) — Junior Individual Savings Accounts (JISA): separate £9,000 annual limit per eligible child under 18 (does not consume adult £20,000 allowance)."
    ],
    "exclusions": [
      "Does not model LISA age eligibility (open aged 18–39, contribute until age 50), £450,000 first-home purchase price cap, or the 25% unauthorised withdrawal charge.",
      "Does not cover Flexible ISA replacement withdrawals, ISA transfers from prior tax years, Additional Permitted Subscriptions (APS), or Help to Buy ISA legacy rules."
    ],
    "assumptions": [
      "All GBP amounts are computed in exact integer pence (1 GBP = 100 pence) with HALF_UP rounding to 2 decimal places.",
      "Excess contributions above £4,000 (LISA), £20,000 (Adult ISA), or £9,000 (JISA) are explicitly flagged rather than silently clamped; LISA 25% government bonus is calculated on min(lisaGbp, £4,000)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "uk-isa-split-2026-27",
      "from": "2026-04-06",
      "toExclusive": "2027-04-06",
      "paramsRef": "uk2026"
    }
  ],
  "format": {
    "currency": "GBP",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "cashIsaGbp",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "5000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "stocksSharesIsaGbp",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "11000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "ifIsaGbp",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "lisaGbp",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "4000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "jisaGbp",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "balanced20k",
      "kind": "official",
      "values": {
        "cashIsaGbp": "5000.00",
        "stocksSharesIsaGbp": "11000.00",
        "ifIsaGbp": "0.00",
        "lisaGbp": "4000.00",
        "jisaGbp": "0.00"
      }
    },
    {
      "id": "lisaStocks20k",
      "kind": "official",
      "values": {
        "cashIsaGbp": "0.00",
        "stocksSharesIsaGbp": "16000.00",
        "ifIsaGbp": "0.00",
        "lisaGbp": "4000.00",
        "jisaGbp": "0.00"
      }
    },
    {
      "id": "familyJisa",
      "kind": "official",
      "values": {
        "cashIsaGbp": "0.00",
        "stocksSharesIsaGbp": "20000.00",
        "ifIsaGbp": "0.00",
        "lisaGbp": "0.00",
        "jisaGbp": "9000.00"
      }
    },
    {
      "id": "fourWaySplit",
      "kind": "official",
      "values": {
        "cashIsaGbp": "4000.00",
        "stocksSharesIsaGbp": "9000.00",
        "ifIsaGbp": "3000.00",
        "lisaGbp": "4000.00",
        "jisaGbp": "4500.00"
      }
    }
  ],
  "params": {
    "uk2026": {
      "adultCapPence": "2000000",
      "lisaCapPence": "400000",
      "lisaBonusRatePct": "25",
      "jisaCapPence": "900000"
    }
  },
  "nodes": [
    {
      "id": "zero",
      "op": "const",
      "value": {
        "int": "0"
      }
    },
    {
      "id": "hundred",
      "op": "const",
      "value": {
        "int": "100"
      }
    },
    {
      "id": "tenThousand",
      "op": "const",
      "value": {
        "int": "10000"
      }
    },
    {
      "id": "cashPlusStocks",
      "op": "math.add",
      "args": [
        "$in.cashIsaGbp",
        "$in.stocksSharesIsaGbp"
      ]
    },
    {
      "id": "cashStocksIf",
      "op": "math.add",
      "args": [
        "$n.cashPlusStocks",
        "$in.ifIsaGbp"
      ]
    },
    {
      "id": "adultTotalGbp",
      "op": "math.add",
      "args": [
        "$n.cashStocksIf",
        "$in.lisaGbp"
      ]
    },
    {
      "id": "rawAdultRemaining",
      "op": "math.sub",
      "args": [
        "$p.adultCapPence",
        "$n.adultTotalGbp"
      ]
    },
    {
      "id": "adultRemainingGbp",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rawAdultRemaining"
      ]
    },
    {
      "id": "rawAdultExcess",
      "op": "math.sub",
      "args": [
        "$n.adultTotalGbp",
        "$p.adultCapPence"
      ]
    },
    {
      "id": "adultExcessGbp",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rawAdultExcess"
      ]
    },
    {
      "id": "rawLisaExcess",
      "op": "math.sub",
      "args": [
        "$in.lisaGbp",
        "$p.lisaCapPence"
      ]
    },
    {
      "id": "lisaExcessGbp",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rawLisaExcess"
      ]
    },
    {
      "id": "lisaEligibleGbp",
      "op": "math.min",
      "args": [
        "$in.lisaGbp",
        "$p.lisaCapPence"
      ]
    },
    {
      "id": "lisaBonusGbp",
      "op": "math.mulDivRound",
      "args": [
        "$n.lisaEligibleGbp",
        "$p.lisaBonusRatePct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rawJisaRemaining",
      "op": "math.sub",
      "args": [
        "$p.jisaCapPence",
        "$in.jisaGbp"
      ]
    },
    {
      "id": "jisaRemainingGbp",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rawJisaRemaining"
      ]
    },
    {
      "id": "rawJisaExcess",
      "op": "math.sub",
      "args": [
        "$in.jisaGbp",
        "$p.jisaCapPence"
      ]
    },
    {
      "id": "jisaExcessGbp",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rawJisaExcess"
      ]
    },
    {
      "id": "adultPlusBonus",
      "op": "math.add",
      "args": [
        "$n.adultTotalGbp",
        "$n.lisaBonusGbp"
      ]
    },
    {
      "id": "totalTaxFreePotGbp",
      "op": "math.add",
      "args": [
        "$n.adultPlusBonus",
        "$in.jisaGbp"
      ]
    },
    {
      "id": "adultUsedPctBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.adultTotalGbp",
        "$n.tenThousand",
        "$p.adultCapPence"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "isAdultOverCap",
      "op": "logic.gt",
      "args": [
        "$n.adultExcessGbp",
        "$n.zero"
      ]
    },
    {
      "id": "isLisaOverCap",
      "op": "logic.gt",
      "args": [
        "$n.lisaExcessGbp",
        "$n.zero"
      ]
    },
    {
      "id": "isJisaOverCap",
      "op": "logic.gt",
      "args": [
        "$n.jisaExcessGbp",
        "$n.zero"
      ]
    },
    {
      "id": "isAdultOrLisaOver",
      "op": "logic.or",
      "args": [
        "$n.isAdultOverCap",
        "$n.isLisaOverCap"
      ]
    },
    {
      "id": "isAnyOverCap",
      "op": "logic.or",
      "args": [
        "$n.isAdultOrLisaOver",
        "$n.isJisaOverCap"
      ]
    }
  ],
  "outputs": [
    {
      "id": "adultTotalGbp",
      "ref": "$n.adultTotalGbp",
      "type": "money",
      "primary": true
    },
    {
      "id": "adultRemainingGbp",
      "ref": "$n.adultRemainingGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "adultExcessGbp",
      "ref": "$n.adultExcessGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "lisaEligibleGbp",
      "ref": "$n.lisaEligibleGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "lisaExcessGbp",
      "ref": "$n.lisaExcessGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "lisaBonusGbp",
      "ref": "$n.lisaBonusGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "jisaRemainingGbp",
      "ref": "$n.jisaRemainingGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "jisaExcessGbp",
      "ref": "$n.jisaExcessGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalTaxFreePotGbp",
      "ref": "$n.totalTaxFreePotGbp",
      "type": "money",
      "primary": false
    },
    {
      "id": "adultUsedPctBps",
      "ref": "$n.adultUsedPctBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "isAdultOverCap",
      "ref": "$n.isAdultOverCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isLisaOverCap",
      "ref": "$n.isLisaOverCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isJisaOverCap",
      "ref": "$n.isJisaOverCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isAnyOverCap",
      "ref": "$n.isAnyOverCap",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
