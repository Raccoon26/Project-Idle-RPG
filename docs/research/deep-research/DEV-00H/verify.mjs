import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmdirSync, unlinkSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const folder = new URL('./', import.meta.url);
const read = (name, base = folder) => readFileSync(new URL(name, base), 'utf8').replaceAll('\r\n', '\n');
const ids = string => string.split(/\s+/).filter(Boolean);
const digest = (str) => createHash('sha256').update(str).digest('hex');
const close = (a, b, epsilon = .00002) => assert.ok(Math.abs(Number(a) - b) <= epsilon, `${a} != ${b}`);

function parseCsv(name, base = folder) {
  const lines = read(name, base).trimEnd().split('\n');
  const cells = lines.map((line, i) => {
    assert.match(line, /^"(?:[^"]|"")*"(?:,"(?:[^"]|"")*")*$/, name + ':' + (i + 1));
    return Array.from(line.matchAll(/"((?:[^"]|"")*)"/g), ([, value]) => value.replaceAll('""', '"'));
  });
  const [header, ...rows] = cells;
  assert.equal(new Set(header).size, header.length, name);
  return rows.map((row, i) => {
    assert.equal(row.length, header.length, name + ':' + (i + 2));
    return Object.fromEntries(header.map((field, j) => [field, row[j]]));
  });
}

const required = `README.md
PRELIMINARY-COMPARISON.md
COMPETITIVE-MODE-RESEARCH.md
COMPETITION-RULE-MATRIX.csv
DAILY-TIME-ATTACK-DESIGN.md
TIME-ATTACK-FAIRNESS.md
COMPETITIVE-RESET-MATRIX.csv
SCORE-MODELS.md
SCORE-SIMULATION-RESULTS.csv
TIE-BREAKING-RULES.md
PERCENTILE-CALCULATION.md
RANKING-TEST-CASES.csv
RANKING-UI-REQUIREMENTS.md
COMPETITIVE-REWARD-MODELS.md
REWARD-ECONOMY-SIMULATION.csv
DAILY-RESET-AND-SESSION.md
COMPETITIVE-STATE-MACHINE.md
DETERMINISTIC-REPLAY.md
ANTI-CHEAT-THREAT-MODEL.md
SCORE-VALIDATION-ARCHITECTURE.md
COMPETITIVE-INVARIANTS.md
LEADERBOARD-DATA-MODEL.md
CLOUDFLARE-ARCHITECTURE-COMPARISON.md
SERVER-COST-ESTIMATION.md
SERVER-COST-SIMULATION.csv
LOAD-AND-STORAGE-ESTIMATION.md
PRIVACY-AND-ACCOUNT-POLICY.md
SOURCES.csv
ASSUMPTIONS-AND-LIMITATIONS.md
REQUIREMENTS-TRACEABILITY.csv
USER-VERIFICATION.md
FOLLOW-UP-RESEARCH.csv
COVERAGE-AUDIT.md
DEV-00H-COMPLETION.md`.split('\n');
assert.equal(required.length, 34);
for (const name of required) assert.ok(existsSync(new URL(name, folder)), name);
let links = 0;
let tableRows = 0;
for (const name of readdirSync(folder).filter(f => f.endsWith('.md'))) {
  const str = read(name);
  for (const [, target] of str.matchAll(/\]\(([^)]+)\)/g)) {
    if (/^https?:/.test(target)) continue;
    assert.ok(existsSync(new URL(target, folder)), name + ' ' + target);
    links++;
  }
  let width = 0;
  for (const line of str.split('\n')) {
    if (!line.startsWith('|') || !line.endsWith('|')) {
      width = 0;
      continue;
    }
    const cells = line.slice(1, -1).split('|').map(cell => cell.trim());
    assert.ok(cells.every(Boolean), name + ': blank table cell');
    if (width) assert.equal(cells.length, width, name + ' ' + line);
    width = cells.length;
    tableRows++;
  }
}

const sources = parseCsv('SOURCES.csv');
const sourceIds = new Set(sources.map(r => r.source_id));
assert.deepEqual([sources.length, sourceIds.size, new Set(sources.map(s => s.url)).size], [39, 39, 39]);
assert.equal(sources.filter(s => s.kind === '공식').length, 27);
assert.equal(sources.filter(s => s.origin === '이번 추가').length, 17);
for (const src of sources) {
  assert.equal(new URL(src.url).protocol, 'https:');
  assert.equal(src.checked_jst, '2026-12-17 JST');
  for (const field of ['kind', 'confidence', 'version_scope', 'region', 'scope']) assert.ok(src[field], src.source_id);
}

const predecessorDefinitions = [
  ['A','FEATURE-MATRIX.csv','feature_id'], ['B','SCREEN-MATRIX.csv','screen_id'], ['C','COMBAT-RULE-MATRIX.csv','combat_rule_id'],
  ['D','RECRUITMENT-RULE-MATRIX.csv','rule_id'], ['E','ECONOMY-RULE-MATRIX.csv','rule_id'],
  ['F','REBIRTH-RULE-MATRIX.csv','rule_id'], ['G','MONETIZATION-RULE-MATRIX.csv','rule_id']
];
const original = step => new URL('../DEV-00' + step + '/', folder);
const precedent = new Set(predecessorDefinitions.flatMap(([step, name, key]) => parseCsv(name, original(step)).map(row => row[key])));
for (const filename of [['F','REBIRTH-ARTIFACT-REQUIREMENTS.md'], ['G','MONETIZATION-REQUIREMENTS.md']]) {
  for (const [, id] of read(filename[1], original(filename[0])).matchAll(/^\| ([FG]-REQ-\d+)\s/gm)) precedent.add(id);
}
const rules = parseCsv('COMPETITION-RULE-MATRIX.csv');
assert.equal(new Set(rules.map(r => r.rule_id)).size, 44);
assert.deepEqual(['VERIFIED', 'CORROBORATED', 'ESTIMATED', 'USER_VERIFICATION_REQUIRED', 'UNVERIFIED', 'PROPOSED']
  .map(status => rules.filter(r => r.status === status).length), [13, 6, 8, 3, 4, 10]);
for (const row of rules) {
  for (const id of ids(row.source_ids)) assert.ok(sourceIds.has(id), row.rule_id + ' ' + id);
  if (row.status !== 'PROPOSED') assert.ok(row.source_ids, row.rule_id);
  for (const id of ids(row.predecessor_ids)) assert.ok(precedent.has(id), row.rule_id + ' ' + id);
}

const reqs = parseCsv('REQUIREMENTS-TRACEABILITY.csv');
const requirements = read('USER-REQUIREMENTS.md', new URL('../../../requirements/', folder));
const mainIds = new Set(Array.from(requirements.matchAll(/^- \*\*(R\d\d)\*\*/gm), ([, id]) => id));
assert.equal(mainIds.size, 25);
assert.ok(requirements.includes('a221b95f7bbb9b9a3c4c50ceea444d16'));
mainIds.add('OPS-CF-01');
const follow = parseCsv('FOLLOW-UP-RESEARCH.csv');
const verif = new Set(Array.from(read('USER-VERIFICATION.md').matchAll(/^\| (H-UV\d+) \|/gm), ([, id]) => id));
const requiredHandoffs = ['A/H01','A/H02','B/H01','C/C-F05','D/D-F04','E/E-H03','F/F-H02','G/G-H01'];
assert.deepEqual(reqs.slice(0, 8).map(row => row.handoff_id), requiredHandoffs);
for (const [step, handoff] of requiredHandoffs.map(s => s.split('/'))) {
  const line = read('FOLLOW-UP-RESEARCH.csv', original(step)).split('\n').find(l => l.startsWith('"' + handoff + '",'));
  assert.ok(line?.includes('"DEV-00H'), step + '/' + handoff);
}
for (const row of reqs) {
  for (const id of ids(row.user_requirements)) assert.ok(mainIds.has(id), id);
  for (const id of ids(row.predecessor_ids)) assert.ok(precedent.has(id), row.requirement_id + ' ' + id);
  for (const id of ids(row.verification_ids)) assert.ok(verif.has(id), id);
  for (const file of ids(row.deliverables)) assert.ok(required.includes(file), file);
}
assert.deepEqual(follow.map(r => r.target), ['I','J','K','L','M','N','O','P','Q'].map(c => 'DEV-00' + c));
for (const row of follow) {
  for (const id of ids(row.requirement_ids)) assert.ok(reqs.some(r => r.requirement_id === id), id);
  for (const file of ids(row.evidence)) assert.ok(required.includes(file), file);
}
assert.equal(parseCsv('COMPETITIVE-RESET-MATRIX.csv').length, 16);

const outputs = ['SCORE-SIMULATION-RESULTS.csv', 'RANKING-TEST-CASES.csv', 'REWARD-ECONOMY-SIMULATION.csv',
  'SERVER-COST-SIMULATION.csv', 'BOUNDARY-TEST-RESULTS.csv'];
const eHash = 'dc65823d2cd2589ccfc72fb06de8736fe572e5f4ca94849a155872eed9c8dc7f';
assert.equal(digest(read('SIMULATION-RESULTS.csv', original('E'))), eHash);
const tempRoot = new URL('../../../../.tmp/', folder);
mkdirSync(tempRoot, { recursive: true });
const replay = mkdtempSync(join(fileURLToPath(tempRoot), 'dev-00h-verify-'));
const replayFolder = pathToFileURL(replay + sep);
try {
  execFileSync(process.execPath, [fileURLToPath(new URL('simulate.mjs', folder)), replay], { stdio: 'inherit' });
  for (const name of outputs) assert.equal(digest(read(name, replayFolder)), digest(read(name)), name);
} finally {
  for (const name of outputs) {
    const file = new URL(name, replayFolder);
    if (existsSync(file)) unlinkSync(file);
  }
  rmdirSync(replay);
}
assert.equal(digest(read('SIMULATION-RESULTS.csv', original('E'))), eHash);

const [scores, ranking, rewards, costs, boundaries] = outputs.map(name => parseCsv(name));
assert.deepEqual([scores.length, ranking.length, rewards.length, costs.length, boundaries.length], [57, 24, 90, 160, 39]);
const imported = scores.filter(row => row.dataset === 'DEV-00E_READ_ONLY');
const originals = parseCsv('SIMULATION-RESULTS.csv', original('E')).filter(r => r.scenario === 'TIME_ATTACK' && r.elapsed_s === '600');
assert.deepEqual(imported.map(r => [r.strategy, r.stage, r.first_24_s, r.remaining_gold]),
  originals.map(r => [r.variant, r.best_stage, r.first_stage24_s, r.gold]));
assert.equal(imported.filter(r => r.stage === '24').length, 4);
assert.deepEqual(imported.map(r => r.stage_and_time_rank), ['1','4','1','1','5']);
for (const row of imported) assert.equal(+row.initial_gold + +row.earned_gold - +row.spent_gold, +row.remaining_gold);
for (const row of scores.filter(r => r.dataset === 'SYNTHETIC')) {
  assert.equal(+row.rows, 4096);
  assert.ok(+row.tied_people <= 4096 && +row.distinct <= 4096 && +row.largest_tie >= 1);
  if (row.policy === 'first_valid') assert.equal(+row.selected_later, 0);
}
assert.deepEqual(scores.filter(r => r.dataset === 'REROLL_INDEPENDENT').map(r => r.target_probability),
  ['0.03', '0.0591', '0.087327', '0.11470719']);
assert.equal(rankCase('N_0_ALL').exact_tier_bp, 'N/A');
for (const row of ranking.filter(r => +r.valid_n > 0)) {
  const n = Number(row.valid_n);
  const group = ids(row.group_sizes.replaceAll('/', ' ')).map(Number);
  assert.equal(group.reduce((sum, value) => sum + value, 0), n);
  const below = group.slice(0, +row.dense_rank - 1).reduce((sum, value) => sum + value, 0);
  assert.equal(+row.rank, below + 1);
  assert.equal(+row.tail_rank, below + group[+row.dense_rank - 1]);
  assert.equal(+row.fractional_rank, (+row.rank + +row.tail_rank) / 2);
  const cutoff = [10,100,500,1000,2500,5000,10000].find(bp => +row.tail_rank / n <= bp / 10000);
  assert.equal(+row.exact_tier_bp, cutoff);
}
function rankCase(id) { return ranking.find(row => row.case_id === id); }
assert.equal(rankCase('TIER_TIE_1PCT').exact_tier_bp, '500');
assert.equal(rankCase('ROUNDING_EDGE').group_end_pct, '1.01%');
assert.equal(rankCase('N_1000000_SOLE_FIRST').top_rank_pct, '<0.01%');
assert.equal(+rankCase('ONE_PER_ACCOUNT_BEFORE').valid_n - +rankCase('ONE_PER_ACCOUNT_AFTER').valid_n, 1);

const tokenAmounts = [12,10,8,7,5,4,3];
const rewardKeys = new Set();
for (const row of rewards) {
  const counts = row.counts_by_exclusive_tier.split('/').map(Number);
  assert.equal(counts.reduce((a, b) => a + b, 0), +row.participants);
  assert.equal(+row.tokens_daily, counts.reduce((sum, n, i) => sum + n * tokenAmounts[i], 0));
  assert.equal(+row.tokens_period, row.days * row.tokens_daily);
  rewardKeys.add([row.participants, row.subcase, row.method, row.days].join('/'));
  if (row.subcase === 'ALL_TIED') {
    const percentiles = [.1, 1, 5, 10, 25, 50, 100];
    const cutoff = row.method === 'GROUP_END' ? 100 : 100 / +row.participants;
    const reward = tokenAmounts[percentiles.findIndex(percent => cutoff <= percent)];
    assert.equal(+row.tokens_daily, +row.participants * reward);
  }
}
assert.equal(rewardKeys.size, rewards.length);
const budget = rewards.find(r => r.participants === '10000' && r.method === 'GROUP_END' && r.subcase === 'UNIQUE' && r.days === '365');
assert.equal(+budget.tokens_period, 14680300);
assert.equal(+budget.comparison_f_d_earned_365, 5157);

const costKeys = new Set();
for (const row of costs) {
  const count = row.dau * row.participation;
  assert.equal(+row.participants, count);
  close(row.submits_day, count * row.attempts_assumed * .92);
  close(row.replayed_day, row.submits_day * row.replay_fraction);
  close(row.queue_ops_day, Number(row.replayed_day) * 3.08);
  close(row.peak_submits_per_sec_15m, row.submits_day / 3600);
  close(row.d1_write_rows_day, row.started_day * 2 + row.submits_day * 4 + count * 4 + row.claim_day * 3 + row.replayed_day * 2);
  const expenses = ['worker_usd','d1_usd','queue_usd','r2_usd','logs_usd','do_usd'];
  close(row.paid_usd_month, expenses.reduce((n, field) => n + Number(row[field]), 0));
  const workers = 5 + Math.max(0, row.requests_month - 10000000) * .00000030
    + Math.max(0, row.cpu_ms_month - 30000000) * .00000002;
  close(row.worker_usd, workers);
  if (+row.free_volume_fits) assert.ok(row.queue_ops_day <= 10000 && row.requests_day <= 100000);
  if (+row.assumed_cpu_exceeds_free || !+row.free_volume_fits) close(row.conditional_budget_usd, +row.paid_usd_month);
  costKeys.add([row.profile, row.dau, row.participation].join('/'));
}
assert.equal(costKeys.size, costs.length);
const c = costs.find(row => row.profile === 'INDEX_FULL_10' && row.dau === '1000000' && row.participation === '0.3');
close(c.paid_usd_month, 286.027729);
const freeCompare = costs.find(row => row.profile === 'INDEX_FULL_10' && row.dau === '5000' && row.participation === '0.3');
assert.equal(+freeCompare.free_volume_fits, 1);
assert.equal(+freeCompare.assumed_cpu_exceeds_free, 1);
for (const row of boundaries) assert.ok(row.expected === row.observed && row.result === 'PASS');
console.log(`Verified ${required.length} required outputs, ${links} relative links, ${tableRows} table rows, ${rules.length} rules, 8 handoffs and ${outputs.length} reproducible CSVs (${scores.length + ranking.length + rewards.length + costs.length + boundaries.length} rows).`);
