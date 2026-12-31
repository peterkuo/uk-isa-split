/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.ukIsaSplitCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('uk-isa-split: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "uk-isa-split-2026-27",
    region: "GB",
    taxYear: 2026,
    effectiveFrom: "2026-04-06",
    effectiveTo: "2027-04-05",
    reviewDue: "2027-04-01",
    authority: "HM Revenue & Customs (HMRC) — Individual Savings Account Regulations 1998 (2026–27 Tax Year)",
    officialUrl: "https://www.gov.uk/individual-savings-accounts",
    currency: "GBP",
    timeZone: "Europe/London"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'uk-isa-split-state-v2',
    mirrorV2: 'uk-isa-split-mirror-v2',
    optIn: 'uk-isa-split-optin-v2',
    optInGen: 'uk-isa-split-optingen-v2',
    lang: 'uk-isa-split-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "cashIsaGbp": "5000.00",
  "stocksSharesIsaGbp": "11000.00",
  "ifIsaGbp": "0.00",
  "lisaGbp": "4000.00",
  "jisaGbp": "0.00"
});

  const PRESETS = Object.freeze({
  "balanced20k": {
    "cashIsaGbp": "5000.00",
    "stocksSharesIsaGbp": "11000.00",
    "ifIsaGbp": "0.00",
    "lisaGbp": "4000.00",
    "jisaGbp": "0.00"
  },
  "lisaStocks20k": {
    "cashIsaGbp": "0.00",
    "stocksSharesIsaGbp": "16000.00",
    "ifIsaGbp": "0.00",
    "lisaGbp": "4000.00",
    "jisaGbp": "0.00"
  },
  "familyJisa": {
    "cashIsaGbp": "0.00",
    "stocksSharesIsaGbp": "20000.00",
    "ifIsaGbp": "0.00",
    "lisaGbp": "0.00",
    "jisaGbp": "9000.00"
  },
  "fourWaySplit": {
    "cashIsaGbp": "4000.00",
    "stocksSharesIsaGbp": "9000.00",
    "ifIsaGbp": "3000.00",
    "lisaGbp": "4000.00",
    "jisaGbp": "4500.00"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeUkIsaSplit: evaluate,
    evaluateRuntimeWithDrafts
  });
});
