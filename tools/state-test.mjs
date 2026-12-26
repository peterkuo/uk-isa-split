import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const core = require('../app.js');

// 1. Tax year boundary invariants (April 5 vs April 6, including leap year 2028)
{
  const apr5 = core.getUkTaxYear(new Date(2027, 3, 5));
  assert.equal(apr5.label, '2026/27');
  assert.equal(apr5.daysRemaining, 0);

  const apr6 = core.getUkTaxYear(new Date(2027, 3, 6));
  assert.equal(apr6.label, '2027/28');
  assert.equal(apr6.endLabel, '5 Apr 2028');
  assert.equal(apr6.daysRemaining, 365); // 2028 is a leap year (29 Feb 2028)

  const jan1 = core.getUkTaxYear(new Date(2027, 0, 1));
  assert.equal(jan1.label, '2026/27');
  assert.equal(jan1.daysRemaining, 94);
}

// 2. ISA & LISA caps, bonus, and clamping invariants
{
  const clamped = core.calculateIsaPlan({ lisa: 9999, cash: -50, stocks: 25000, homePrice: -100 });
  assert.equal(clamped.lisa, 4000);
  assert.equal(clamped.cash, 0);
  assert.equal(clamped.stocks, 20000);
  assert.equal(clamped.totalUsed, 24000);
  assert.equal(clamped.overBy, 4000);
  assert.equal(clamped.remaining, 0);
  assert.equal(clamped.homePrice, null);
  assert.equal(clamped.homeStatus, 'unset');

  const trimmed = core.trimPlanToCap(clamped);
  const afterTrim = core.calculateIsaPlan(trimmed);
  assert.equal(afterTrim.totalUsed, 20000);
  assert.equal(afterTrim.overBy, 0);
  assert.equal(afterTrim.lisa, 4000);
  assert.equal(afterTrim.stocks, 16000);
}

// 3. Home cap boundary (£450,000 eligible vs £450,001 penalty)
{
  const atCap = core.calculateIsaPlan({ lisa: 4000, cash: 0, stocks: 0, homePrice: 450000 });
  assert.equal(atCap.homeStatus, 'eligible');
  assert.equal(atCap.homeDiff, 0);
  assert.equal(atCap.withdrawalCharge, 0);

  const overOne = core.calculateIsaPlan({ lisa: 4000, cash: 0, stocks: 0, homePrice: 450001 });
  assert.equal(overOne.homeStatus, 'over_cap');
  assert.equal(overOne.homeDiff, 1);
  assert.equal(overOne.withdrawalCharge, 1250);
  assert.equal(overOne.netAfterCharge, 3750);
}

// 4. URL hash roundtrip & malicious input hardening
{
  assert.equal(core.parseHashParams(''), null);
  assert.equal(core.parseHashParams('#foo=bar'), null);
  const parsed = core.parseHashParams('#lisa=5000&cash=abc&stocks=12000&home=375000');
  assert.deepEqual(parsed, { lisa: 4000, cash: 0, stocks: 12000, homePrice: 375000 });
}

console.log('PASS state-test: tax-year boundaries, caps, trim, home-cap, hash-parse invariants ok');
