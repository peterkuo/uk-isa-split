'use strict';

const ANNUAL_ISA_LIMIT = 20000;
const LISA_LIMIT = 4000;
const LISA_BONUS_RATE = 0.25;
const HOME_PRICE_CAP = 450000;
const WITHDRAWAL_PENALTY_RATE = 0.25;
const SCHEMA_VERSION = 1;
const STATE_KEY = 'uk-isa-split.state';
const LANG_KEY = 'uk-isa-split.language';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function clampInt(value, min, max) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= min) return min;
  if (num >= max) return max;
  return Math.round(num);
}

function getUkTaxYear(now = new Date()) {
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  const inNewTaxYear = m > 3 || (m === 3 && d >= 6);
  const startYear = inNewTaxYear ? y : y - 1;
  const endYear = startYear + 1;
  const todayUtc = Date.UTC(y, m, d);
  const endUtc = Date.UTC(endYear, 3, 5);
  const daysRemaining = Math.max(0, Math.round((endUtc - todayUtc) / 86400000));
  const endLabel = '5 Apr ' + endYear;
  return {
    startYear,
    endYear,
    label: startYear + '/' + String(endYear).slice(-2),
    endLabel,
    daysRemaining
  };
}

function calculateIsaPlan(input = {}) {
  const lisa = clampInt(input.lisa ?? 0, 0, LISA_LIMIT);
  const cash = clampInt(input.cash ?? 0, 0, ANNUAL_ISA_LIMIT);
  const stocks = clampInt(input.stocks ?? 0, 0, ANNUAL_ISA_LIMIT);
  const rawHome = input.homePrice === '' || input.homePrice === null || input.homePrice === undefined
    ? null
    : clampInt(input.homePrice, 0, 5000000);
  const homePrice = rawHome && rawHome > 0 ? rawHome : null;

  const totalUsed = lisa + cash + stocks;
  const remaining = Math.max(0, ANNUAL_ISA_LIMIT - totalUsed);
  const overBy = Math.max(0, totalUsed - ANNUAL_ISA_LIMIT);
  const usedPct = Math.round((totalUsed / ANNUAL_ISA_LIMIT) * 1000) / 10;
  const lisaBonus = Math.round(lisa * LISA_BONUS_RATE);
  const lisaTotal = lisa + lisaBonus;
  const totalWithBonus = totalUsed + lisaBonus;

  let homeStatus = 'unset';
  let homeDiff = 0;
  let withdrawalCharge = 0;
  let netAfterCharge = lisaTotal;
  if (homePrice !== null) {
    if (homePrice <= HOME_PRICE_CAP) {
      homeStatus = 'eligible';
      homeDiff = HOME_PRICE_CAP - homePrice;
    } else {
      homeStatus = 'over_cap';
      homeDiff = homePrice - HOME_PRICE_CAP;
      withdrawalCharge = Math.round(lisaTotal * WITHDRAWAL_PENALTY_RATE);
      netAfterCharge = lisaTotal - withdrawalCharge;
    }
  }

  return {
    lisa,
    cash,
    stocks,
    homePrice,
    totalUsed,
    remaining,
    overBy,
    usedPct,
    lisaBonus,
    lisaTotal,
    totalWithBonus,
    homeStatus,
    homeDiff,
    withdrawalCharge,
    netAfterCharge
  };
}

function trimPlanToCap(plan) {
  let excess = Math.max(0, (plan.lisa + plan.cash + plan.stocks) - ANNUAL_ISA_LIMIT);
  let stocks = plan.stocks;
  let cash = plan.cash;
  let lisa = plan.lisa;
  if (excess > 0) {
    const cutStocks = Math.min(stocks, excess);
    stocks -= cutStocks;
    excess -= cutStocks;
  }
  if (excess > 0) {
    const cutCash = Math.min(cash, excess);
    cash -= cutCash;
    excess -= cutCash;
  }
  if (excess > 0) {
    lisa = Math.max(0, lisa - excess);
  }
  return { ...plan, lisa, cash, stocks };
}

function parseHashParams(hash) {
  const clean = String(hash || '').replace(/^#/, '');
  if (!clean) return null;
  const params = new URLSearchParams(clean);
  if (!['lisa', 'cash', 'stocks', 'home'].some(k => params.has(k))) return null;
  return {
    lisa: clampInt(params.get('lisa') ?? 0, 0, LISA_LIMIT),
    cash: clampInt(params.get('cash') ?? 0, 0, ANNUAL_ISA_LIMIT),
    stocks: clampInt(params.get('stocks') ?? 0, 0, ANNUAL_ISA_LIMIT),
    homePrice: params.has('home') && params.get('home') !== ''
      ? clampInt(params.get('home'), 0, 5000000)
      : null
  };
}

function formatGbp(amount) {
  return '£' + Math.round(amount).toLocaleString('en-GB');
}

function formatPace(remaining, daysRemaining) {
  if (remaining <= 0) return 'Allowance full';
  if (daysRemaining <= 0) return formatGbp(remaining) + ' left today';
  if (daysRemaining < 14) return formatGbp(remaining) + ' left · ' + daysRemaining + 'd';
  if (daysRemaining < 45) {
    const weeks = Math.max(1, Math.ceil(daysRemaining / 7));
    return '~' + formatGbp(remaining / weeks) + '/wk to 5 Apr';
  }
  const months = Math.max(1, Math.round(daysRemaining / 30.4375));
  return '~' + formatGbp(remaining / months) + '/mo to 5 Apr';
}

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);
  const dialog = document.querySelector('dialog');
  const language = el('language');
  const toast = el('toast');
  const toastText = el('toastText');
  const toastUndo = el('toastUndo');
  let toastTimer = 0;
  let undoSnapshot = null;

  function hideToast() {
    clearTimeout(toastTimer);
    if (!toast) return;
    toast.classList.remove('show');
    if (toastUndo) toastUndo.hidden = true;
    undoSnapshot = null;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }

  function showToast(message, options = {}) {
    if (!toast || !toastText) return;
    clearTimeout(toastTimer);
    toastText.textContent = String(message ?? '');
    if (toastUndo && options.undoState) {
      undoSnapshot = options.undoState;
      toastUndo.hidden = false;
    } else if (toastUndo) {
      undoSnapshot = null;
      toastUndo.hidden = true;
    }
    if (typeof toast.showPopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      try { toast.showPopover(); } catch {}
    }
    toast.classList.add('show');
    const duration = options.durationMs ?? (options.undoState ? 4500 : 1800);
    toastTimer = setTimeout(hideToast, duration);
  }

  window.addEventListener('error', () => {
    showToast('Display recovered. Your figures are safe.');
  });
  window.addEventListener('unhandledrejection', () => {
    showToast('Action could not complete offline.');
  });

  function readSavedState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return {
        lisa: clampInt(parsed.lisa ?? 0, 0, LISA_LIMIT),
        cash: clampInt(parsed.cash ?? 0, 0, ANNUAL_ISA_LIMIT),
        stocks: clampInt(parsed.stocks ?? 0, 0, ANNUAL_ISA_LIMIT),
        homePrice: parsed.homePrice ? clampInt(parsed.homePrice, 0, 5000000) : null
      };
    } catch {
      return null;
    }
  }

  function saveState(nextState) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({
        schemaVersion: SCHEMA_VERSION,
        lisa: nextState.lisa,
        cash: nextState.cash,
        stocks: nextState.stocks,
        homePrice: nextState.homePrice
      }));
    } catch {}
  }

  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

  el('version').textContent = RELEASE + ' · Beta';
  language.add(new Option('', 'auto'));
  for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

  function translate() {
    const code = choice || detectLanguage(navigator.languages, navigator.language);
    const t = messages[code] || messages.en;
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    language.options[0].textContent = t.auto;
    language.value = choice || 'auto';
    for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
    for (const node of document.querySelectorAll('[data-text]')) {
      if (Object.hasOwn(t, node.dataset.text)) node.textContent = t[node.dataset.text];
    }
    const fb = el('feedback');
    if (fb) {
      const ver = typeof RELEASE === 'string' ? RELEASE : '';
      const params = new URLSearchParams({ app: 'uk-isa-split', v: ver, lang: code });
      fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
    }
  }

  language.onchange = () => {
    choice = matchLanguage(language.value);
    try {
      if (choice) localStorage.setItem(LANG_KEY, choice);
      else localStorage.removeItem(LANG_KEY);
    } catch {}
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    translate();
  };
  window.addEventListener('languagechange', () => { if (!choice) translate(); });

  el('help').onclick = () => dialog.showModal();
  document.addEventListener('keydown', event => {
    if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const tag = document.activeElement?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && !dialog.open) {
        event.preventDefault();
        dialog.showModal();
      }
    }
  });

  const defaultState = { lisa: 4000, cash: 6000, stocks: 10000, homePrice: 350000 };
  const fromHash = parseHashParams(location.hash);
  const fromStorage = readSavedState();
  let state = fromHash || fromStorage || { ...defaultState };

  const lisaInput = el('lisaInput');
  const lisaRange = el('lisaRange');
  const cashInput = el('cashInput');
  const cashRange = el('cashRange');
  const stocksInput = el('stocksInput');
  const stocksRange = el('stocksRange');
  const homeInput = el('homeInput');

  function syncInputs(plan) {
    if (document.activeElement !== lisaInput) lisaInput.value = String(plan.lisa);
    lisaRange.value = String(plan.lisa);
    if (document.activeElement !== cashInput) cashInput.value = String(plan.cash);
    cashRange.value = String(plan.cash);
    if (document.activeElement !== stocksInput) stocksInput.value = String(plan.stocks);
    stocksRange.value = String(plan.stocks);
    if (document.activeElement !== homeInput) {
      homeInput.value = plan.homePrice ? String(plan.homePrice) : '';
    }
  }

  function render() {
    const taxYear = getUkTaxYear(new Date());
    const plan = calculateIsaPlan(state);
    state = { lisa: plan.lisa, cash: plan.cash, stocks: plan.stocks, homePrice: plan.homePrice };
    syncInputs(plan);

    el('taxYearBadge').textContent = 'UK ' + taxYear.label + ' Tax Year';
    el('countdownBadge').textContent = taxYear.daysRemaining === 0
      ? 'Deadline day · ' + taxYear.endLabel
      : taxYear.daysRemaining === 1
        ? '1 day to ' + taxYear.endLabel
        : taxYear.daysRemaining + ' days to ' + taxYear.endLabel;

    const remEl = el('remainingValue');
    const remLabel = el('remainingLabel');
    if (plan.overBy > 0) {
      remLabel.textContent = 'Over annual allowance';
      remEl.textContent = '+' + formatGbp(plan.overBy);
      remEl.classList.add('is-over');
    } else {
      remLabel.textContent = 'Allowance remaining';
      remEl.textContent = formatGbp(plan.remaining);
      remEl.classList.remove('is-over');
    }

    el('usedSubtext').textContent = formatGbp(plan.totalUsed) + ' of £20,000 allocated (' + plan.usedPct + '%)';
    el('bonusValue').textContent = '+' + formatGbp(plan.lisaBonus);
    el('totalPotText').textContent = formatGbp(plan.totalWithBonus) + ' total pot · £1,000 max bonus';

    const denom = Math.max(ANNUAL_ISA_LIMIT, plan.totalUsed);
    el('barLisa').style.width = ((plan.lisa / denom) * 100).toFixed(2) + '%';
    el('barCash').style.width = ((plan.cash / denom) * 100).toFixed(2) + '%';
    el('barStocks').style.width = ((plan.stocks / denom) * 100).toFixed(2) + '%';
    el('barTrack').classList.toggle('is-over', plan.overBy > 0);

    el('legLisa').textContent = formatGbp(plan.lisa);
    el('legCash').textContent = formatGbp(plan.cash);
    el('legStocks').textContent = formatGbp(plan.stocks);
    el('paceNote').textContent = plan.overBy > 0 ? 'Over £20k cap' : formatPace(plan.remaining, taxYear.daysRemaining);

    const overBanner = el('overBanner');
    if (plan.overBy > 0) {
      overBanner.hidden = false;
      el('overText').textContent = 'Over the £20,000 ISA cap by ' + formatGbp(plan.overBy) + '. Reduce to avoid an HMRC breach.';
    } else {
      overBanner.hidden = true;
    }

    const homeStatusEl = el('homeStatus');
    homeStatusEl.classList.remove('is-ok', 'is-warn');
    if (plan.homeStatus === 'unset') {
      homeStatusEl.textContent = 'Enter a property price to check the £450,000 first-home cap.';
    } else if (plan.homeStatus === 'eligible') {
      homeStatusEl.classList.add('is-ok');
      homeStatusEl.textContent = 'Eligible for LISA first-home purchase (' + formatGbp(plan.homeDiff) + ' below £450,000 cap).';
    } else {
      homeStatusEl.classList.add('is-warn');
      homeStatusEl.textContent = 'Exceeds £450,000 cap by ' + formatGbp(plan.homeDiff) + ' — a 25% withdrawal charge (' +
        formatGbp(plan.withdrawalCharge) + ' on ' + formatGbp(plan.lisaTotal) + ') would apply.';
    }
  }

  function updateState(patch, persist = true) {
    state = { ...state, ...patch };
    render();
    if (persist) saveState(state);
  }

  function wireBucket(inputEl, rangeEl, key, cap, capMessage) {
    rangeEl.addEventListener('input', () => {
      updateState({ [key]: clampInt(rangeEl.value, 0, cap) });
    });
    inputEl.addEventListener('input', () => {
      const raw = inputEl.value.trim();
      if (raw === '') {
        updateState({ [key]: 0 });
        return;
      }
      const num = Number(raw);
      if (Number.isFinite(num) && num > cap && capMessage) {
        showToast(capMessage);
      }
      updateState({ [key]: clampInt(num, 0, cap) });
    });
    inputEl.addEventListener('blur', () => {
      inputEl.value = String(state[key]);
    });
  }

  wireBucket(lisaInput, lisaRange, 'lisa', LISA_LIMIT, 'LISA annual cap is £4,000');
  wireBucket(cashInput, cashRange, 'cash', ANNUAL_ISA_LIMIT);
  wireBucket(stocksInput, stocksRange, 'stocks', ANNUAL_ISA_LIMIT);

  homeInput.addEventListener('input', () => {
    const raw = homeInput.value.trim();
    if (!raw) {
      updateState({ homePrice: null });
      return;
    }
    updateState({ homePrice: clampInt(raw, 0, 5000000) });
  });

  el('fillLisa').addEventListener('click', () => {
    const otherUsed = state.cash + state.stocks;
    const maxAllowed = Math.max(0, Math.min(LISA_LIMIT, ANNUAL_ISA_LIMIT - otherUsed));
    const target = state.lisa === maxAllowed ? LISA_LIMIT : maxAllowed || LISA_LIMIT;
    updateState({ lisa: target });
    if (target + otherUsed > ANNUAL_ISA_LIMIT) {
      showToast('LISA set to £4,000 — tap Trim to fit £20k');
    }
  });

  el('fillCash').addEventListener('click', () => {
    const remaining = Math.max(0, ANNUAL_ISA_LIMIT - state.lisa - state.stocks);
    updateState({ cash: remaining });
  });

  el('fillStocks').addEventListener('click', () => {
    const remaining = Math.max(0, ANNUAL_ISA_LIMIT - state.lisa - state.cash);
    updateState({ stocks: remaining });
  });

  el('trimBtn').addEventListener('click', () => {
    const trimmed = trimPlanToCap(state);
    updateState({ lisa: trimmed.lisa, cash: trimmed.cash, stocks: trimmed.stocks });
    showToast('Trimmed to £20,000 allowance');
  });

  el('presetLisaStocks').addEventListener('click', () => {
    updateState({ lisa: 4000, cash: 0, stocks: 16000 });
  });
  el('presetLisaCash').addEventListener('click', () => {
    updateState({ lisa: 4000, cash: 16000, stocks: 0 });
  });
  el('presetFiftyFifty').addEventListener('click', () => {
    updateState({ lisa: 0, cash: 10000, stocks: 10000 });
  });

  el('reset').addEventListener('click', () => {
    const prev = { ...state };
    updateState({ lisa: 0, cash: 0, stocks: 0 });
    showToast('Allocation cleared', { undoState: prev, durationMs: 4500 });
  });

  toastUndo.addEventListener('click', () => {
    if (!undoSnapshot) return;
    const restored = { ...undoSnapshot };
    hideToast();
    updateState(restored);
    showToast('Allocation restored');
  });

  function buildShareSummary() {
    const taxYear = getUkTaxYear(new Date());
    const plan = calculateIsaPlan(state);
    const params = new URLSearchParams({
      lisa: String(plan.lisa),
      cash: String(plan.cash),
      stocks: String(plan.stocks)
    });
    if (plan.homePrice) params.set('home', String(plan.homePrice));
    const baseUrl = location.protocol === 'file:'
      ? 'https://peterkuo.github.io/uk-isa-split/'
      : location.origin + location.pathname;
    const shareUrl = baseUrl + '#' + params.toString();
    const lines = [
      'UK ' + taxYear.label + ' ISA Split (' + taxYear.daysRemaining + 'd to ' + taxYear.endLabel + ')',
      'LISA: ' + formatGbp(plan.lisa) + ' (+' + formatGbp(plan.lisaBonus) + ' bonus)',
      'Cash ISA: ' + formatGbp(plan.cash),
      'Stocks & Shares ISA: ' + formatGbp(plan.stocks),
      'Total: ' + formatGbp(plan.totalUsed) + ' / £20,000 (' + formatGbp(plan.remaining) + ' left)',
      shareUrl
    ];
    return { text: lines.join('\n'), url: shareUrl };
  }

  function fallbackCopy(text) {
    try {
      const box = document.createElement('textarea');
      box.value = text;
      box.setAttribute('readonly', '');
      box.style.position = 'fixed';
      box.style.opacity = '0';
      document.body.appendChild(box);
      box.select();
      const ok = document.execCommand('copy');
      box.remove();
      return ok;
    } catch {
      return false;
    }
  }

  el('shareBtn').addEventListener('click', async () => {
    const { text, url } = buildShareSummary();
    if (navigator.share) {
      try {
        await navigator.share({ title: 'UK £20k ISA & LISA Split', text, url });
        showToast('Split shared');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        showToast('Split summary copied');
        return;
      } catch {}
    }
    if (fallbackCopy(text)) {
      showToast('Split summary copied');
    } else {
      showToast('Copy summary manually from URL hash');
    }
  });

  translate();
  render();
}

if (typeof module !== 'undefined') {
  module.exports = {
    ANNUAL_ISA_LIMIT,
    LISA_LIMIT,
    LISA_BONUS_RATE,
    HOME_PRICE_CAP,
    WITHDRAWAL_PENALTY_RATE,
    getUkTaxYear,
    calculateIsaPlan,
    trimPlanToCap,
    parseHashParams
  };
}

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
