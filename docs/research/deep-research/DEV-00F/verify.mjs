import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmdirSync, unlinkSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const folder = new URL('./', import.meta.url);
const base = new URL('../DEV-00E/', folder);
const read = (name, root = folder) => readFileSync(new URL(name, root), 'utf8');
const digest = (name, root = folder) => createHash('sha256').update(read(name, root).replaceAll('\r\n', '\n')).digest('hex');

function csv(name, root = folder) {
  const lines = read(name, root).trimEnd().split(/\r?\n/);
  const records = lines.map((line, index) => {
    assert.match(line, /^"(?:[^"]|"")*"(?:,"(?:[^"]|"")*")*$/, name + ':' + (index + 1));
    return Array.from(line.matchAll(/"((?:[^"]|"")*)"/g), match => match[1].replaceAll('""', '"'));
  });
  const [columns, ...rows] = records;
  assert.equal(new Set(columns).size, columns.length, name + ' header');
  return rows.map((cells, index) => {
    assert.equal(cells.length, columns.length, name + ':' + (index + 2));
    return Object.fromEntries(columns.map((field, i) => [field, cells[i]]));
  });
}

const artifacts = [
  'COLLECTION-SIMULATION.csv', 'LONG-TERM-SIMULATION-RESULTS.csv',
  'RETURN-STRATEGY-RESULTS.csv', 'SENSITIVITY-ANALYSIS.csv'
];
const baselineName = 'SIMULATION-RESULTS.csv';
const baselineHash = 'dc65823d2cd2589ccfc72fb06de8736fe572e5f4ca94849a155872eed9c8dc7f';
assert.equal(digest(baselineName, base), baselineHash);
const tempRoot = new URL('../../../../.tmp/', folder);
mkdirSync(tempRoot, { recursive: true });
const replayPath = mkdtempSync(join(fileURLToPath(tempRoot), 'dev-00f-verify-'));
const replayFolder = pathToFileURL(replayPath + sep);
try {
  execFileSync(process.execPath, [fileURLToPath(new URL('simulate.mjs', folder)), replayPath], { stdio: 'inherit' });
  assert.deepEqual(artifacts.map(name => digest(name, replayFolder)), artifacts.map(name => digest(name)),
    'DEV-00F replay with canonical LF endings');
} finally {
  for (const name of artifacts) {
    const file = new URL(name, replayFolder);
    if (existsSync(file)) unlinkSync(file);
  }
  rmdirSync(replayPath);
}
assert.equal(digest(baselineName, base), baselineHash);

const [collection, growth, returns, sensitivity] = artifacts.map(name => csv(name));
assert.deepEqual([collection.length, growth.length, returns.length, sensitivity.length], [18, 135, 18, 20]);
const settings = JSON.parse(read('SIMULATION-INPUTS.json'));
const originalBaseline = csv(baselineName, base).filter(row => row.scenario === 'BASELINE');
assert.equal(originalBaseline.length, 33);
const restoredElapsed = {
  '5분': 300, '10분': 600, '30분': 1800, '1시간': 3600, '3시간': 10800, '8시간': 28800,
  '24시간': 86400, '7일': 604800, '30일': 2592000, '90일': 7776000, '365일': 31536000
};
const rendered = Object.fromEntries(
  Array.from(read('LONG-TERM-SIMULATION.md', base).matchAll(/^\| ([^|]+?) \| ([^|]+?) \| ([^|]+?) \| ([^|]+?) \|$/gm))
    .filter(match => Object.hasOwn(restoredElapsed, match[1]) && match.slice(2).every(cell => cell.includes(' / ')))
    .map(match => [match[1], match.slice(2)])
);
const fields = ['gold_earned', 'best_stage', 'rebirths'];
const display = new Intl.NumberFormat('en-US');
assert.equal(Object.keys(rendered).length, 11);
for (const [name, elapsed] of Object.entries(restoredElapsed)) {
  const rows = originalBaseline.filter(row => Number(row.elapsed_s) === elapsed);
  assert.deepEqual(rows.map(row => row.model), ['A', 'B', 'C']);
  assert.deepEqual(rendered[name], rows.map(row => fields.map(field => display.format(+row[field])).join(' / ')), name);
}

const imported = growth.filter(row => row.scenario === 'E_BASELINE_IMPORTED');
const profileRows = growth.filter(row => row.scenario === 'F_MODEL');
assert.deepEqual([profileRows.length, imported.length], [132, 3]);
for (const row of imported) {
  const source = originalBaseline.find(x => 'E-' + x.model === row.model && x.elapsed_s === '31536000');
  assert.ok(source);
  for (const field of ['elapsed_s', 'active_s', 'best_stage', 'current_stage', 'rebirths', 'first_rebirth_s',
    'permanent_earned', 'permanent_spent', 'permanent_balance']) assert.equal(row[field], source[field], row.model + ' ' + field);
  assert.equal(row.vertical_level, source.permanent_level);
  assert.equal(row.cap, source.current_cap);
  assert.equal(row.max_hired_per_run, source.max_hired_run);
  assert.equal(row.combat_multiplier_bps, source.permanent_multiplier_bps);
  assert.equal(row.longest_run_stall_active_s, source.longest_active_stall_s);
  assert.equal(row.offline_gold_claimed, source.offline_claimed);
  for (const field of ['daily_active_min', 'active_s']) assert.equal(row[field], field === 'daily_active_min' ? '30' : '657000');
  assert.equal(row.avg_run_active_s, '');
  assert.equal(row.artifact_coverage, '');
}

const ledgerFields = ['permanent_balance', 'permanent_spent', 'permanent_earned'];
for (const row of [...growth, ...returns]) {
  for (const key of ledgerFields) assert.ok(Number.isSafeInteger(+row[key]) && +row[key] >= 0, key);
  assert.equal(+row.permanent_balance + +row.permanent_spent, +row.permanent_earned);
  assert.ok(+row.best_stage >= +row.current_stage);
  assert.ok(+row.cap >= +row.max_hired_per_run);
}
const profileKeys = new Set(profileRows.map(row => [row.model, row.daily_active_min, row.elapsed_s].join('/')));
for (const model of Object.keys(settings.profiles)) {
  for (const minutes of settings.budgets) {
    for (const hours of settings.hours) assert.ok(profileKeys.has([model, minutes, Math.round(hours * 3600)].join('/')));
  }
}
for (const row of [...profileRows, ...returns]) {
  const elapsed = +row.elapsed_s;
  const days = Math.floor(elapsed / 86400);
  const budget = +row.daily_active_min * 60;
  assert.equal(+row.active_s, days * budget + Math.min(elapsed % 86400, budget));
  const claims = days;
  assert.ok(+row.offline_gold_claimed <= claims * 8 * 18);
  assert.equal(+row.return_ui_actions_proxy, +row.rebirths * 3);
  assert.ok(+row.longest_new_record_stall_active_s <= +row.active_s);
  assert.ok(+row.artifacts_collected <= +row.artifact_pool);
  assert.ok(+row.artifacts_collected >= +row.artifact_chests - +row.artifact_duplicates);
  assert.equal(+row.duplicate_material_balance + +row.duplicate_material_consumed, +row.artifact_duplicates);
  assert.ok(Math.abs(+row.artifact_coverage - +row.artifacts_collected / +row.artifact_pool) <= 0.000051);
}

const strategies = new Set(returns.map(row => row.reward_model + '/' + row.policy));
for (const model of settings.rewardModels) {
  for (const strategy of settings.strategies) assert.ok(strategies.has(model + '/' + strategy));
}
const ref = profileRows.find(row => row.model === 'F-D' && row.daily_active_min === '30' && row.elapsed_s === '31536000');
assert.deepEqual([+ref.best_stage, +ref.vertical_level, +ref.permanent_balance], [24, 57, 59]);
assert.equal(new Set(sensitivity.map(row => row.parameter + '/' + row.change_pct)).size, 20);
for (const row of sensitivity) {
  for (const [key, original, delta] of [
    ['best_stage', 'best_stage', 'best_stage_delta'], ['balance', 'permanent_balance', 'balance_delta'],
    ['vertical_level', 'vertical_level', 'level_delta'], ['combat_multiplier_bps', 'combat_multiplier_bps', 'combat_delta_bps']
  ]) assert.equal(+row[key] - +ref[original], +row[delta], row.parameter + ' ' + key);
}

for (const row of collection) {
  assert.equal(+row.trials, 256);
  assert.equal(+row.max_attempts, +row.final_size * 24);
  assert.equal(+row.initial_size + +row.added, +row.final_size);
  assert.equal(+row.seed, 2778505213);
  assert.equal(+row.first_target_censored, 0);
  assert.ok(+row.p_no_target_at_100 >= +row.p_no_rare_at_100);
  for (const field of ['p_no_target_at_100', 'p_no_rare_at_100', 'coverage_after_N', 'duplicates_share_after_N', 'final_coverage']) {
    assert.ok(+row[field] >= 0 && +row[field] <= 1);
  }
  for (const point of settings.thresholds) {
    assert.equal(+row['achieved_' + point], 256);
    assert.ok(+row['p90_attempts_' + point] >= +row['median_attempts_' + point]);
    assert.ok(+row['p90_attempts_' + point] <= +row.max_attempts);
    const previous = settings.thresholds[settings.thresholds.indexOf(point) - 1];
    if (previous) assert.ok(+row['median_attempts_' + point] >= +row['median_attempts_' + previous]);
  }
  assert.ok(Math.abs(+row.final_duplicate_material_issued - +row.final_duplicate_material_balance
    - 5 * +row.final_targeted_fills) < 0.04);
  if (+row.added) {
    assert.ok(Math.abs(+row.coverage_immediately_after_expansion
      - +row.coverage_immediately_before_expansion * +row.initial_size / +row.final_size) <= 0.0001);
  }
  if (row.profile === 'C-A' && +row.added === 0) {
    const p = 0.06 / Math.ceil(0.12 * +row.final_size);
    assert.ok(Math.abs(+row.mean_target_attempts_observed - 1 / p) < 0.22 / p);
    assert.ok(Math.abs(+row.p_no_target_at_100 - (1 - p) ** 100) < 0.10);
  }
}

const directory = readdirSync(folder);
const expected = `REBIRTH-OVERVIEW.md REBIRTH-RULE-MATRIX.csv REBIRTH-STATE-MACHINE.md RESET-PERSISTENCE-MATRIX.csv
REBIRTH-REWARD-MODELS.md RETURN-STRATEGY-ANALYSIS.md PERMANENT-PROGRESSION.md PROGRESSION-CAP-ANALYSIS.md
PERMANENT-CURRENCY-SINKS.md ARTIFACT-SYSTEM.md ARTIFACT-EFFECT-CATEGORIES.csv ARTIFACT-ACQUISITION.md
ARTIFACT-DUPLICATE-MODELS.md ARTIFACT-PROBABILITY-MODELS.md ARTIFACT-STACKING.md TREASURE-CHEST-SYSTEM.md
COLLECTION-SIMULATION.csv LONG-TERM-PROGRESSION-MODELS.md LONG-TERM-SIMULATION-RESULTS.csv SENSITIVITY-ANALYSIS.csv
TIME-ATTACK-ISOLATION.md MODE-PROGRESSION-MATRIX.csv REWARD-INVARIANTS.md REBIRTH-ARTIFACT-REQUIREMENTS.md
SOURCE-REGISTER.csv SOURCE-CONFLICTS.md UNVERIFIED-MECHANICS.md USER-VERIFICATION.md FOLLOW-UP-RESEARCH.csv
PRELIMINARY-COMPARISON.md COVERAGE-AUDIT.md DEV-00F-COMPLETION.md`.split(/\s+/);
assert.equal(expected.length, 32);
for (const name of expected) assert.ok(directory.includes(name), name);
for (const name of directory.filter(name => name.endsWith('.md'))) {
  for (const match of read(name).matchAll(/\]\(([^)]+)\)/g)) {
    if (!/^https?:/.test(match[1])) assert.ok(existsSync(new URL(match[1], folder)), name + ': ' + match[1]);
  }
}
const sources = csv('SOURCE-REGISTER.csv');
const sourceIds = new Set(sources.map(row => row.source_id));
assert.equal(sourceIds.size, 56);
assert.equal(new Set(sources.map(row => row.url)).size, 56);
assert.equal(sources.filter(row => row.type === '공식').length, 11);
assert.equal(sources.filter(row => row.origin === 'DEV-00F 신규').length, 5);
for (const row of sources) {
  assert.equal(new URL(row.url).protocol, 'https:');
  assert.equal(row.checked_jst, '2026-12-17 JST');
  for (const key of ['version_scope', 'mode_or_scope', 'confidence', 'access']) assert.ok(row[key], row.source_id);
}
const ruleRows = csv('REBIRTH-RULE-MATRIX.csv');
const stateRows = csv('RESET-PERSISTENCE-MATRIX.csv');
const effects = csv('ARTIFACT-EFFECT-CATEGORIES.csv');
const modes = csv('MODE-PROGRESSION-MATRIX.csv');
const handoff = csv('FOLLOW-UP-RESEARCH.csv');
assert.deepEqual([ruleRows.length, stateRows.length, effects.length, modes.length, handoff.length], [38, 27, 15, 21, 11]);
for (const [status, count] of Object.entries({
  VERIFIED: 12, CORROBORATED: 8, ESTIMATED: 4, UNVERIFIED: 5, USER_VERIFICATION_REQUIRED: 2, PROPOSED: 7
})) assert.equal(ruleRows.filter(row => row.status === status).length, count);
for (const row of [...ruleRows, ...stateRows, ...effects, ...modes]) {
  for (const id of (row.source_ids ?? '').split(/\s+/).filter(Boolean)) assert.ok(sourceIds.has(id), id);
}
const modeBaseline = csv('GAME-MODES.csv', new URL('../DEV-00A/', folder));
assert.deepEqual(modes.map(row => [row.mode_id, row.predecessor_korean_name]),
  modeBaseline.map(row => [row.mode_id, row.korean_description]));
const predecessorSpecs = [
  ['A', 'FEATURE-MATRIX.csv', 'feature_id'], ['B', 'SCREEN-MATRIX.csv', 'screen_id'],
  ['C', 'COMBAT-RULE-MATRIX.csv', 'combat_rule_id'], ['D', 'RECRUITMENT-RULE-MATRIX.csv', 'rule_id'],
  ['E', 'ECONOMY-RULE-MATRIX.csv', 'rule_id']
];
const predecessors = new Set(predecessorSpecs.flatMap(([step, name, key]) =>
  csv(name, new URL('../DEV-00' + step + '/', folder)).map(row => row[key])));
for (const row of ruleRows) {
  for (const id of row.predecessor_ids.split(/\s+/).filter(Boolean)) assert.ok(predecessors.has(id), row.rule_id + ' ' + id);
}
const reqs = new Set(Array.from(read('REBIRTH-ARTIFACT-REQUIREMENTS.md').matchAll(/^\| (F-REQ-\d+) \|/gm), match => match[1]));
assert.equal(reqs.size, 19);
for (const row of handoff) for (const id of row.requirements.split(/\s+/)) assert.ok(reqs.has(id), id);
console.log('Verified 32 deliverables, 56 sources, 21 modes, 33 E display cells, and 191 byte-identical F result rows.');
