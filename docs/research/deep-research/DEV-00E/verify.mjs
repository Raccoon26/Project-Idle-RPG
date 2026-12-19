
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const directory = new URL('./', import.meta.url);
const files = ['SIMULATION-RESULTS.csv', 'SENSITIVITY-ANALYSIS.csv'];
const read = name => readFileSync(new URL(name, directory), 'utf8');

function parseQuotedCsv(name) {
  const lines = read(name).trimEnd().split(/\r?\n/);
  const parse = line => {
    assert.match(line, /^"(?:[^"]|"")*"(?:,"(?:[^"]|"")*")*$/, name);
    return Array.from(line.matchAll(/"((?:[^"]|"")*)"/g), match => match[1].replaceAll('""', '"'));
  };
  const header = parse(lines.shift());
  assert.equal(new Set(header).size, header.length, 'unique columns');
  return lines.map(line => {
    const fields = parse(line);
    assert.equal(fields.length, header.length, name);
    return Object.fromEntries(header.map((key, index) => [key, fields[index]]));
  });
}

const before = files.map(read);
execFileSync(process.execPath, [fileURLToPath(new URL('simulate.mjs', directory))], { stdio: 'pipe' });
for (let index = 0; index < files.length; index++) {
  assert.equal(read(files[index]), before[index], files[index] + ' is reproducible');
}
const rows = parseQuotedCsv(files[0]);
const sensitivity = parseQuotedCsv(files[1]);
const input = parseQuotedCsv('SIMULATION-INPUTS.csv');
const near = (total, expected) => assert.ok(Math.abs(total - expected) < 1e-7, [total, expected].join(' / '));
const sum = (entry, columns) => columns.reduce((value, key) => value + BigInt(entry[key]), 0n);
const picks = [300, 600, 1800, 3600, 10800, 28800, 86400, 604800, 2592000, 7776000, 31536000].map(String);
const series = (name, model) => rows.filter(row => row.scenario === name && (!model || row.model === model));
const select = (cases, key, time) => {
  const chosen = cases.find(row => row.variant === key && +row.elapsed_s === time);
  assert.ok(chosen, key + ' at ' + time);
  return chosen;
};
const expect = (entry, fields) => {
  for (const [key, value] of Object.entries(fields)) assert.equal(entry[key], String(value), entry.variant + ' ' + key);
};

assert.equal(input.length, 34);
assert.equal(rows.length, 85);
assert.equal(new Set(rows.map(row => [row.scenario,row.variant,row.elapsed_s].join('/'))).size, 85);
assert.equal(sensitivity.length, 22);
for (const model of ['A','B','C']) {
  assert.deepEqual(series('BASELINE', model).map(row => row.elapsed_s), picks);
}
for (const row of rows) {
  assert.equal(BigInt(row.gold_earned), sum(row,['kill_income','quest_income','milestone_income','offline_claimed']));
  assert.equal(BigInt(row.gold_spent), sum(row,['hire_spend','quest_spend','upgrade_spend']));
  assert.equal(BigInt(row.gold), sum(row,['gold_earned','entry_gold_issued']) - sum(row,['gold_spent','gold_forfeited']));
  assert.equal(BigInt(row.permanent_balance), BigInt(row.permanent_earned) - BigInt(row.permanent_spent));
  for (const name of ['gold','gold_earned','gold_spent','permanent_balance','next_paid_hire','offline_pending']) {
    assert.match(row[name], /^(?:0|[1-9][0-9]*)$/);
  }
  assert.ok(+row.current_cap >= +row.hired_current);
  assert.ok(+row.max_hired_run >= +row.hired_current);
  assert.ok(+row.current_stage <= +row.best_stage);
  assert.ok(+row.active_s <= +row.elapsed_s && +row.latest_offline_seconds <= 28_800);
  assert.ok(+row.rare_at_least_one_current >= 0 && +row.rare_at_least_one_current <= 1);
  near(+row.rare_at_least_one_current, 1 - Math.pow(.97, +row.hired_current));
  if (row.scenario === 'TIME_ATTACK') expect(row, { rebirths: 0, permanent_level: 0, offline_pending: 0,
    offline_claimed: 0, entry_gold_issued: 240, current_cap: 20, active_s: row.elapsed_s });
}
const competition = series('TIME_ATTACK');
assert.equal(new Set(competition.map(row => row.variant)).size, 5);
for (const strategy of ['recruit','quest','upgrade','balance','late']) {
  assert.deepEqual(competition.filter(row => row.variant === strategy).map(row => +row.elapsed_s), [60,180,360,600]);
}
expect(select(competition,'balance',600), { current_stage: 24, first_stage20_s: 420, first_stage24_s: 540,
  first_cap_s: 480, gold_earned: 21812, gold_spent: 22010, gold: 42 });
expect(select(competition,'quest',600), {current_stage: 24, first_cap_s: 475, first_stage24_s: 585});
expect(select(competition,'late',600), {current_stage: 17, hired_current: 19, first_cap_s: ''});

const capacity = series('CAPACITY');
assert.equal(new Set(capacity.map(row => row.variant)).size, 8);
for (const cap of [20,30,40,50,60,69,72,'dynamic']) {
  assert.deepEqual(capacity.filter(row => row.variant === 'cap_' + cap).map(row => +row.elapsed_s), [600,1800,28800,604800]);
}
expect(select(capacity,'cap_20',604800), {max_hired_run: 20, first_cap_s: 525, best_stage: 29});
expect(select(capacity,'cap_50',604800), {max_hired_run: 34, first_cap_s: '', best_stage: 33});
expect(select(capacity,'cap_dynamic',604800), {current_cap: 50, max_hired_run: 34});

const baseline = series('BASELINE');
expect(select(baseline,'balance',28800), { active_s: 1800, offline_claimed: 0, offline_pending: 13778 });
expect(select(baseline,'balance',86400), { active_s: 1800, offline_claimed: 14696, offline_pending: 0 });
expect(select(baseline,'access',31536000), { active_s: 657000, rebirths: 720, permanent_level: 80, max_hired_run: 50 });
expect(select(baseline,'balance',31536000), { active_s: 657000, gold_earned: 68305471,
  gold_forfeited: 1652708, rebirths: 729, permanent_level: 100, max_hired_run: 41 });
expect(select(baseline,'campaign',31536000), { active_s: 657000, rebirths: 654, permanent_level: 120, max_hired_run: 34 });

const base = select(baseline,'balance',2592000);
assert.equal(new Set(sensitivity.map(row => row.variable)).size, 11);
for (const variable of new Set(sensitivity.map(row => row.variable))) {
  assert.deepEqual(sensitivity.filter(row => row.variable === variable).map(row => row.change), ['-20%', '+20%']);
}
for (const row of sensitivity) {
  assert.equal(row.base_earned, base.gold_earned);
  assert.equal(BigInt(row.earned_delta), BigInt(row.earned) - BigInt(base.gold_earned));
  assert.equal(BigInt(row.gold_delta), BigInt(row.gold) - BigInt(base.gold));
  assert.equal(+row.stage_delta, +row.best_stage - +base.best_stage);
  assert.equal(+row.hires_delta, +row.hires_lifetime - +base.hired_lifetime);
  assert.equal(+row.permanent_level_delta, +row.permanent_level - +base.permanent_level);
}
assert.equal(sensitivity.find(row => row.variable === 'questInterval' && +row.modified === 16).earned_delta,'720697');
assert.equal(sensitivity.find(row => row.variable === 'enemyGrowthBps' && +row.modified === 10960).stage_delta,'10');

// Exact independent integer arithmetic vectors and analytical examples.
const ceilRational = (numerator, denominator) => numerator / denominator + (numerator % denominator === 0n ? 0n : 1n);
let cost = 100n;
for (let index = 1; index <= 72; index++) {
  const previous = cost;
  cost = ceilRational(previous * 28n, 25n);
  assert.ok(cost > previous);
}
for (const row of competition) {
  let next = 100n;
  for (let index = 0; index < +row.hired_current; index++) next = ceilRational(next * 28n, 25n);
  assert.equal(BigInt(row.next_paid_hire), next);
}
near(110 / ((87 - 70) / 15), 97.05882352941177);
near(135 / ((86 - 75) / 20), 245.45454545454544);
near(150 / ((82 - 70) / 25), 312.5);
near(294 / ((139 - 107) / 25), 229.6875);
near(100 * (1.12 ** 50 - 1) / .12, 240001.824858334);
near(1 - .97 ** 50, .7819346246525927);
near(1 - .97 ** 2, .0591);

assert.equal(Number(9007199254740992n), Number(9007199254740993n));
assert.equal((10n ** 24n + 1n) - 10n ** 24n, 1n);
assert.equal(BigInt(JSON.parse(JSON.stringify({balance: String(10n ** 32n + 1n)})).balance), 10n ** 32n + 1n);
assert.throws(() => JSON.parse('{"amount":NaN}'), SyntaxError);
assert.throws(() => JSON.parse('{"amount":Infinity}'), SyntaxError);
assert.equal('1.00K', (1000/1000).toFixed(2) + 'K');
assert.equal('1.00K', (1001/1000).toFixed(2) + 'K');
assert.ok(1000n < 1001n);

console.log('PASS: 85 scenarios, 22 sensitivity rows, reproducibility, two ledgers, cap/clock/timer rules, ROI, probability, and exact-number boundary vectors.');
for (let i = 0; i < files.length; i++) {
  console.log(files[i] + ' ' + createHash('sha256').update(before[i]).digest('hex'));
}
