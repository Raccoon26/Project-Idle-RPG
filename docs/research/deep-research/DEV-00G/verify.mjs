import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmdirSync, unlinkSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const folder = new URL('./', import.meta.url);
const read = (name, base = folder) => readFileSync(new URL(name, base), 'utf8');
const splitIds = list => list.split(/\s+/).filter(Boolean);
const near = (actual, expected, error = .000015) => {
  assert.ok(Math.abs(Number(actual) - expected) <= error, `${actual} != ${expected}`);
};
function table(name, base = folder) {
  const lines = read(name, base).trimEnd().split(/\r?\n/);
  const normalized = lines.map((line, index) => {
    assert.match(line, /^"(?:[^"]|"")*"(?:,"(?:[^"]|"")*")*$/, name + ':' + (index + 1));
    return Array.from(line.matchAll(/"((?:[^"]|"")*)"/g), ([, value]) => value.replaceAll('""', '"'));
  });
  const [columns, ...rows] = normalized;
  assert.equal(new Set(columns).size, columns.length);
  return rows.map((row, i) => {
    assert.equal(row.length, columns.length, name + ':' + (i + 2));
    return Object.fromEntries(columns.map((col, j) => [col, row[j]]));
  });
}

const expectedDocuments = `MONETIZATION-OVERVIEW.md
MONETIZATION-RULE-MATRIX.csv
AD-TYPE-CATALOG.csv
AD-PLACEMENT-MATRIX.csv
AD-REWARD-MATRIX.csv
AD-RECRUITMENT-REROLL.md
AD-REROLL-PROBABILITY-ANALYSIS.md
AD-REMOVAL-PRODUCTS.md
IAP-PRODUCT-CATALOG.csv
IAP-PRICE-COMPARISON.csv
PREMIUM-CURRENCY.md
RANDOMIZED-PURCHASES.md
EVENT-ENTITLEMENTS.md
FREE-PAID-PLAYER-COMPARISON.md
MONETIZATION-MODELS.md
AD-REVENUE-MODELS.md
IAP-REVENUE-MODELS.md
AD-REMOVAL-BREAK-EVEN.md
REVENUE-SIMULATION-INPUTS.csv
REVENUE-SIMULATION-RESULTS.csv
LONG-TERM-REVENUE.md
AD-SDK-COMPARISON.md
IOS-PURCHASE-ARCHITECTURE.md
ANDROID-PURCHASE-ARCHITECTURE.md
AD-REWARD-STATE-MACHINE.md
PURCHASE-STATE-MACHINE.md
MONETIZATION-INVARIANTS.md
MONETIZATION-SERVER-COST.md
PRIVACY-AND-CONSENT.md
TIME-ATTACK-FAIRNESS.md
MODE-MONETIZATION-MATRIX.csv
MONETIZATION-REQUIREMENTS.md
SOURCE-REGISTER.csv
SOURCE-CONFLICTS.md
UNVERIFIED-MECHANICS.md
USER-VERIFICATION.md
FOLLOW-UP-RESEARCH.csv
PRELIMINARY-COMPARISON.md
COVERAGE-AUDIT.md
DEV-00G-COMPLETION.md`.split('\n');
assert.equal(expectedDocuments.length, 40);
for (const name of expectedDocuments) assert.ok(existsSync(new URL(name, folder)), name);
let localLinks = 0;
for (const name of readdirSync(folder).filter(path => path.endsWith('.md'))) {
  for (const [, link] of read(name).matchAll(/\]\(([^)]+)\)/g)) {
    if (/^https?:/.test(link)) continue;
    assert.ok(existsSync(new URL(link, folder)), name + ' ' + link);
    localLinks++;
  }
}

const sourceRows = table('SOURCE-REGISTER.csv');
const sourceIds = new Set(sourceRows.map(r => r.source_id));
const rules = table('MONETIZATION-RULE-MATRIX.csv');
const modes = table('MODE-MONETIZATION-MATRIX.csv');
const iap = table('IAP-PRODUCT-CATALOG.csv');
const prices = table('IAP-PRICE-COMPARISON.csv');
const ads = table('AD-TYPE-CATALOG.csv');
const placements = table('AD-PLACEMENT-MATRIX.csv');
const rewards = table('AD-REWARD-MATRIX.csv');
const handoffs = table('FOLLOW-UP-RESEARCH.csv');
assert.equal(sourceIds.size, sourceRows.length);
assert.equal(new Set(sourceRows.map(r => r.url)).size, sourceRows.length);
for (const r of sourceRows) {
  assert.equal(new URL(r.url).protocol, 'https:');
  assert.equal(r.checked_jst, '2026-12-17 JST');
  for (const field of ['country', 'platform', 'version_scope', 'confidence', 'origin', 'access', 'evidence']) assert.ok(r[field]);
}
for (const r of [...rules, ...modes, ...iap, ...prices, ...ads, ...placements, ...rewards]) {
  for (const id of splitIds(r.source_ids)) assert.ok(sourceIds.has(id), id);
}
const status = ['VERIFIED', 'CORROBORATED', 'ESTIMATED', 'USER_VERIFICATION_REQUIRED', 'UNVERIFIED', 'PROPOSED'];
const counts = status.map(state => rules.filter(r => r.status === state).length);
assert.deepEqual(counts, [12, 20, 3, 4, 3, 10]);
for (const r of [...rules, ...modes, ...iap, ...prices, ...ads, ...placements, ...rewards]) assert.ok(status.includes(r.status));

const legacy = [
  ['A', 'FEATURE-MATRIX.csv', 'feature_id'], ['B', 'FEATURE-ADDITIONS.csv', 'feature_id'],
  ['B', 'SCREEN-MATRIX.csv', 'screen_id'], ['C', 'COMBAT-RULE-MATRIX.csv', 'combat_rule_id'],
  ['D', 'RECRUITMENT-RULE-MATRIX.csv', 'rule_id'], ['E', 'ECONOMY-RULE-MATRIX.csv', 'rule_id'],
  ['F', 'REBIRTH-RULE-MATRIX.csv', 'rule_id']
];
const predecessorIds = new Set(legacy.flatMap(([phase, file, column]) =>
  table(file, new URL('../DEV-00' + phase + '/', folder)).map(r => r[column])));
for (const r of rules) for (const id of splitIds(r.predecessor_ids)) assert.ok(predecessorIds.has(id), r.rule_id + ' ' + id);
const modesA = table('GAME-MODES.csv', new URL('../DEV-00A/', folder));
assert.equal(modes.length, 21);
assert.deepEqual(modes.map(r => [r.mode_id, r.predecessor_name]), modesA.map(r => [r.mode_id, r.korean_description]));
const supportedAd = row => row.status === 'VERIFIED' || row.status === 'CORROBORATED';
assert.equal(ads.filter(r => r.kind === 'format' && supportedAd(r)).length, 1);
assert.equal(ads.filter(r => r.kind === 'purpose' && supportedAd(r)).length, 7);
assert.deepEqual([ads.length, placements.length, rewards.length], [16, 13, 13]);
assert.equal(placements.filter(r => r.reward_id !== 'G-RW-DAILY' && supportedAd(r)).length, 9);
for (const r of placements) {
  for (const id of splitIds(r.ad_type_ids)) assert.ok(ads.some(row => row.ad_type_id === id));
  for (const id of splitIds(r.screen_id)) assert.ok(predecessorIds.has(id), id);
  assert.ok(rewards.some(row => row.reward_id === r.reward_id), r.reward_id);
}
assert.equal(new Set(iap.map(r => r.product_record_id)).size, iap.length);
assert.ok(iap.every(r => !r.public_sku), 'No fabricated platform SKU');
assert.equal(new Set(prices.filter(r => r.platform === 'Android').map(r => r.country)).size, 8);
assert.ok(prices.every(r => r.auto_subscription === '미확인'));
const requirements = new Set(Array.from(read('MONETIZATION-REQUIREMENTS.md').matchAll(/^\| (G-REQ-\d+) /gm), ([, id]) => id));
assert.equal(requirements.size, 17);
assert.equal(handoffs.length, 10);
for (const r of handoffs) for (const id of splitIds(r.requirement_ids)) assert.ok(requirements.has(id));
const originalRequirements = read('USER-REQUIREMENTS.md', new URL('../../../requirements/', folder));
assert.equal(Array.from(originalRequirements.matchAll(/^- \*\*R\d\d\*\*/gm)).length, 25);
assert.ok(originalRequirements.includes('a221b95f7bbb9b9a3c4c50ceea444d16'));

const outputs = ['REVENUE-SIMULATION-RESULTS.csv', 'AD-REROLL-RESULTS.csv'];
const temp = new URL('../../../../.tmp/', folder);
mkdirSync(temp, { recursive: true });
const workPath = mkdtempSync(join(fileURLToPath(temp), 'dev-00g-verify-'));
const work = pathToFileURL(workPath + sep);
const canonical = text => text.replaceAll('\r\n', '\n');
try {
  execFileSync(process.execPath, [fileURLToPath(new URL('simulate.mjs', folder)), workPath], { stdio: 'inherit' });
  for (const file of outputs) assert.equal(canonical(read(file, work)), canonical(read(file)), file);
} finally {
  for (const name of outputs) {
    const file = new URL(name, work);
    if (existsSync(file)) unlinkSync(file);
  }
  rmdirSync(workPath);
}

const revenue = table(outputs[0]);
const subset = name => revenue.filter(r => r.section === name);
const [ad, markets, sales, removal, operations, server] = [
  'AD_MONTH', 'AD_MARKET_MONTH', 'IAP_MONTH', 'REMOVAL_COHORT', 'LONG_CUMULATIVE', 'SERVER_MONTH'
].map(subset);
assert.deepEqual([ad, markets, sales, removal, operations, server].map(ar => ar.length), [135, 108, 1080, 315, 96, 27]);
assert.equal(new Set(ad.map(r => r.dau + '/' + r.offers_per_viewer_day + '/' + r.ecpm_jpy)).size, 135);
assert.equal(new Set(markets.map(r => r.market + '/' + r.dau + '/' + r.ecpm_jpy)).size, 108);
assert.equal(new Set(sales.map(r => [r.mau, r.conversion, r.arppu_jpy, r.effective_fee].join('/'))).size, 1080);
assert.equal(new Set(removal.map(r => [r.price_jpy, r.retention_days, r.ecpm_jpy, r.buyer_share].join('/'))).size, 315);
assert.equal(new Set(operations.map(r => [r.model, r.case, r.month].join('/'))).size, 96);
for (const r of ad) {
  const reach = r.dau * 30 * .92 * .35 * r.offers_per_viewer_day;
  near(r.requests, reach);
  near(r.matched_requests, reach * .85);
  near(r.shown_impressions, reach * .765);
  near(r.valid_impressions, reach * .7497);
  near(r.request_path_ad_jpy, reach * .7497 * r.ecpm_jpy / 1000);
  near(r.given_valid_impressions_ad_jpy, reach * r.ecpm_jpy / 1000);
}
for (const r of markets) {
  near(r.valid_impressions, r.dau * 30 * .92 * .35 * 3 * .7497);
  near(r.request_path_ad_jpy, r.valid_impressions * r.ecpm_jpy / 1000);
}
for (const r of sales) {
  const gross = r.mau * r.conversion * r.arppu_jpy;
  near(r.iap_gross_jpy, gross);
  near(r.payers, r.mau * r.conversion);
  near(r.refund_jpy, .03 * gross);
  near(r.indirect_tax_jpy, .97 * gross / 11);
  near(r.platform_fee_jpy, .97 * gross / 1.1 * r.effective_fee);
  near(r.iap_net_jpy, gross * .97 * (1 - r.effective_fee) / 1.1);
}
for (const r of removal) {
  const net = r.price_jpy * .97 * .85 / 1.1;
  const perDay = 3 * r.ecpm_jpy / 1000;
  const contribution = net - r.retention_days * (perDay + .2);
  near(r.removal_net_jpy, net);
  near(r.break_even_days, net / (perDay + .2));
  near(r.net_vs_keep_ads_jpy_per_buyer, contribution);
  near(r.cohort_buyers, r.buyer_share * 1000);
  near(r.net_vs_keep_ads_including_retention_jpy_per_1000,
    (contribution + r.retention_days * .1 * (8 / 30 - .2)) * r.buyer_share * 1000);
}
for (const r of operations) {
  near(r.period_days, 30 * r.month);
  near(r.mau, 4 * r.dau);
  assert.ok(+r.active_removal_owners <= +r.mau && +r.cumulative_removal_sales >= +r.active_removal_owners);
  if (r.model === 'G-A') assert.ok(+r.removal_gross_jpy === 0 && +r.iap_gross_jpy === 0);
  if (r.model === 'G-B') assert.ok(+r.removal_gross_jpy > 0 && +r.iap_gross_jpy === 0);
  near(r.removal_gross_jpy, r.cumulative_removal_sales * 1980, .0011);
  near(r.all_gross_jpy, +r.ad_jpy + +r.iap_gross_jpy + +r.removal_gross_jpy);
  near(r.net_receipts_jpy, +r.all_gross_jpy - r.platform_fee_jpy - r.refund_jpy - r.indirect_tax_jpy);
  near(r.pretax_operating_jpy, +r.net_receipts_jpy - r.server_expense_jpy - r.developer_accounts_jpy - r.removal_replacement_cost_jpy);
  near(r.developer_accounts_jpy, 150 * (25 + 99 * Math.ceil(r.month / 12)));
}
assert.equal(new Set(server.map(r => r.dau + '/' + r.cpu_ms_per_request)).size, 27);
for (const r of server) {
  near(r.requests, r.requests_day * 30, .00003);
  near(r.queue_ops_day, 3 * (+r.ad_completions_day + +r.purchase_events_day));
  near(r.d1_writes_day, 4 * r.ad_completions_day + 6 * r.purchase_events_day);
  near(r.cpu_ms_month, r.requests * r.cpu_ms_per_request, .00002);
  const expectedFree = r.requests_day <= 100000 && r.d1_reads_day <= 5000000 && r.d1_writes_day <= 100000
    && r.d1_hot_gb <= .5 && r.queue_ops_day <= 10000 && r.cpu_ms_per_request <= 10;
  assert.equal(+r.free_fits_assumptions, Number(expectedFree));
  near(r.server_expense_usd, expectedFree ? 0 : Number(r.paid_quote_usd));
}
const q1 = server.find(r => r.dau === '10000' && r.cpu_ms_per_request === '5');
near(q1.server_expense_usd, 5);
const q2 = server.find(r => r.dau === '1000000' && r.cpu_ms_per_request === '5');
near(q2.server_expense_usd, 79.837375);

const reroll = table(outputs[1]);
assert.equal(reroll.length, 84);
assert.equal(new Set(reroll.map(r => [r.input_target, r.transition, r.policy].join('/'))).size, 84);
const attempts = { none: 1, one: 2, two: 3, three: 4 };
for (const r of reroll) {
  const p = +r.input_target;
  const exact = +r.target_within_day;
  assert.ok(+r.avg_ads_per_contract >= 0 && +r.absolute_sample_error < .05);
  assert.ok(+r.target_per_contract >= p && +r.target_per_contract < 1);
  near(r.ad_seconds_daily, 12 * 30 * r.avg_ads_per_contract, .000003);
  if (r.transition === 'independent' && Object.hasOwn(attempts, r.policy)) {
    const draws = attempts[r.policy];
    const q = 1 - (1 - p) ** draws;
    near(r.target_per_contract, q, .000000006);
    near(r.target_within_day, 1 - (1 - q) ** 12, .000000006);
    near(r.avg_contracts_to_target, 1 / q, .00000001);
    near(r.avg_ads_per_contract, Array.from({ length: draws - 1 }, (_, i) => (1 - p) ** (i + 1)).reduce((a, v) => a + v, 0),
      .000000006);
  }
  if (r.transition === 'exclude_previous' && r.policy === 'one') {
    const extra = [.5, .3, .19, .01].reduce((sum, w) => sum + (1 - p) * w * p / (1 - (1 - p) * w), 0);
    near(r.target_per_contract, p + extra, .000000006);
  }
  assert.ok(Math.abs(+r.sampled_target_within_day - exact) <= 6 * Math.sqrt(exact * (1 - exact) / +r.trials) + .001);
  for (const cap of [30, 50, 70]) {
    assert.ok(+r['distinct_' + cap] > 0 && +r['distinct_' + cap] <= 5);
    const rare = +r['rare_' + cap];
    assert.ok(rare >= 0 && rare <= cap);
    near(r['power_ratio_' + cap], (1 + .6 * rare / cap) / (1 + .6 * (p + .01 * (1 - p))), .000000006);
  }
}

console.log(`Verified ${expectedDocuments.length} requested files, ${localLinks} local links, ${sourceRows.length} source entries, ${modes.length} modes, ${revenue.length} revenue/cost rows, and ${reroll.length} reroll rows.`);
