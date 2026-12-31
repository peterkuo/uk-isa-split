import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="GB"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msAdultVal"/);
  assert.match(html, /id="msBonusVal"/);
  assert.match(html, /id="msRemainVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: explicit LISA >£4,000 excess flagging, IFISA inclusion, & separate £9,000 JISA cap', () => {
  // Case 2: LISA £5,000 must flag £1,000 excess (NOT clamp to £4,000)
  const lisaOver = calc.computeUkIsaSplit({
    cashIsaGbp: '0.00',
    stocksSharesIsaGbp: '0.00',
    ifIsaGbp: '0.00',
    lisaGbp: '5000.00',
    jisaGbp: '0.00'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(lisaOver.ok, true);
  assert.equal(lisaOver.lisaExcessGbp, 100000, 'LISA £5,000 must explicitly flag £1,000.00 excess');
  assert.equal(lisaOver.lisaBonusGbp, 100000, 'LISA bonus caps at £1,000.00 (25% of £4,000 eligible)');
  assert.equal(lisaOver.isLisaOverCap, true);
  assert.equal(lisaOver.isAdultOverCap, false);

  // IFISA counts toward £20,000 adult cap
  const withIfisa = calc.computeUkIsaSplit({
    cashIsaGbp: '5000.00',
    stocksSharesIsaGbp: '11000.00',
    ifIsaGbp: '2500.00',
    lisaGbp: '4000.00',
    jisaGbp: '0.00'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(withIfisa.ok, true);
  assert.equal(withIfisa.adultTotalGbp, 2250000);
  assert.equal(withIfisa.adultExcessGbp, 250000);
  assert.equal(withIfisa.isAdultOverCap, true);

  // Case 5: Separate £9,000 JISA cap does NOT consume adult £20,000 allowance
  const withJisa = calc.computeUkIsaSplit({
    cashIsaGbp: '0.00',
    stocksSharesIsaGbp: '20000.00',
    ifIsaGbp: '0.00',
    lisaGbp: '0.00',
    jisaGbp: '9000.00'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(withJisa.ok, true);
  assert.equal(withJisa.adultExcessGbp, 0);
  assert.equal(withJisa.jisaExcessGbp, 0);
  assert.equal(withJisa.totalTaxFreePotGbp, 2900000);
  assert.equal(withJisa.isAnyOverCap, false);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeUkIsaSplit AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeUkIsaSplit(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects negatives, grouped/3-decimal GBP, over-max, malformed dates, and out-of-window dates', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, cashIsaGbp: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, cashIsaGbp: '5,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, cashIsaGbp: '5000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, stocksSharesIsaGbp: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, ifIsaGbp: '1000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, lisaGbp: '-100.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, lisaGbp: '4,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, jisaGbp: '9000.999' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2026-04-05'],
    [{ ...BASE_DEFAULTS }, '2027-04-06']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeUkIsaSplit(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('uk-isa-split', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/uk-isa-split/');
  assert.equal(shell.getCleanShareUrl('uk-isa-split', { protocol: 'https:', origin: 'https://example.test', pathname: '/uk-isa-split/' }), 'https://example.test/uk-isa-split/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, lisaGbp: '-5.00' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeUkIsaSplit(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
