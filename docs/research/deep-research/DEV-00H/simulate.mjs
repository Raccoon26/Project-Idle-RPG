import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bandFor, choose, models, ranking, scoreFixtures, scoreStats, streams, topDisplay, validateScore } from './ranking-model.mjs';
import { serverRows } from './capacity-model.mjs';

const folder = new URL('./', import.meta.url);
const output = process.argv[2] ?? fileURLToPath(folder);
const cfg = JSON.parse(readFileSync(new URL('SIMULATION-INPUTS.json', folder), 'utf8'));
const r6 = v => Number(v.toFixed(6));
const pack = cells => cells.map(cell => '"' + String(cell ?? '').replaceAll('"', '""') + '"').join(',');
function write(file, rows) {
  const fields = [...new Set(rows.flatMap(Object.keys))];
  const lines = [pack(fields), ...rows.map(row => pack(fields.map(key => row[key])))];
  writeFileSync(join(output, file), lines.join('\n') + '\n');
}

function readCsv(url) {
  const [head, ...lines] = readFileSync(url, 'utf8').trimEnd().split(/\r?\n/);
  const parse = l => Array.from(l.matchAll(/"((?:[^"]|"")*)"/g), ([, v]) => v.replaceAll('""', '"'));
  const keys = parse(head);
  return lines.map(l => Object.fromEntries(parse(l).map((v, i) => [keys[i], v])));
}

const canonicalE = readCsv(new URL('../DEV-00E/SIMULATION-RESULTS.csv', folder))
  .filter(row => row.scenario === 'TIME_ATTACK' && row.elapsed_s === '600');
const eStage = ranking([4, 1]);
const scores = canonicalE.map(row => ({
  dataset: 'DEV-00E_READ_ONLY', strategy: row.variant, stage: +row.best_stage, first_24_s: row.first_stage24_s,
  initial_gold: +row.entry_gold_issued, earned_gold: +row.gold_earned, spent_gold: +row.gold_spent, remaining_gold: +row.gold,
  stage_only_rank: +row.best_stage === 24 ? eStage[0].rank : eStage[1].rank,
  stage_and_time_rank: +row.best_stage < 24 ? 5 : +row.first_stage24_s === 540 ? 1 : 4,
  partial_progress_scope: 'E CSV does not contain stage interior progress; H order cannot be derived'
}));

const players = scoreFixtures(cfg.syntheticPlayers, Math.max(...cfg.retries), cfg.seed);
for (const [model, score] of Object.entries(models)) {
  for (const attempts of cfg.retries) {
    for (const policy of ['first_valid', 'best']) {
      const selected = players.map(p => choose(p, attempts, policy, score));
      const aggregate = scoreStats(selected.map(x => score(x)));
      scores.push({ dataset: 'SYNTHETIC', model, attempts, policy, ...aggregate,
        selected_later: selected.filter(x => x.attempt > 1).length,
        avg_stage: r6(selected.reduce((sum, x) => sum + x.stage, 0) / selected.length) });
    }
  }
}

const absent = 'N/A';
function percentRow(id, groups, target, note) {
  const row = ranking(groups)[target];
  if (!row) return { case_id: id, group_sizes: 'empty', valid_n: 0, rank: absent, tail_rank: absent, dense_rank: absent,
    fractional_rank: absent, top_rank_pct: absent, group_end_pct: absent, exact_tier_bp: absent, note };
  const b = bandFor(row.n, row.tail, cfg.bandsBp);
  return {
    case_id: id, group_sizes: groups.join('/'), valid_n: row.n, rank: row.rank, tail_rank: row.tail,
    dense_rank: row.dense, fractional_rank: row.fractional, top_rank_pct: topDisplay(row.n, row.rank),
    group_end_pct: topDisplay(row.n, row.tail), exact_tier_bp: cfg.bandsBp[b],
    strict_better_pct: r6(100 * (row.rank - 1) / row.n), note
  };
}

const results = cfg.rankPopulation.flatMap(n => [
  percentRow('N_' + n + '_ALL', n ? [n] : [], 0, 'all tied'),
  ...n > 1 ? [percentRow('N_' + n + '_SOLE_FIRST', [1, n - 1], 0, 'one leader')] : []
]);
results.push(
  percentRow('TIED_FIRST', [3, 1, 6], 0, 'Ranks 1–3 tied, ranks 4 and 5–10 follow'),
  percentRow('TIED_AFTER_FIRST', [3, 1, 6], 1, 'Second score group, competition rank 4, dense rank 2'),
  percentRow('TIER_TIE_1PCT', [5, 10, 985], 1, 'Ranks 6–15 cross 1%; same top 5% grant'),
  percentRow('ROUNDING_EDGE', [10001, 1, 989998], 1, 'Rank 10002 / 1000000 exceeds 1%, 2dp ceiling gives 1.01%'),
  percentRow('ONE_PER_ACCOUNT_BEFORE', [11, 3, 86], 1, 'before removing invalid best record in top group'),
  percentRow('ONE_PER_ACCOUNT_AFTER', [10, 3, 86], 1, 'recomputed after invalid account without a backup was removed'),
  percentRow('E_MAX_TIE', [4, 1], 0, 'E 4 strategies at 24; such a tie scores ranks 1–4'),
  percentRow('E_MAX_TIMED', [3, 1, 1], 1, 'E first-at-time cohort + 585s strategy + stage 17')
);

const rewardRows = [];
// Compact groups. Spaces outside ties are unique rows, represented by their interval size.
function rankSegments(n, style) {
  if (style === 'ALL_TIED') return [{ from: 1, to: n, tied: true }];
  if (style === 'UNIQUE' || n < 4) return [{ from: 1, to: n, tied: false }];
  const from = Math.max(2, Math.floor(n * .008) + 1);
  const to = Math.max(from + 1, Math.floor(n * .012));
  return [{ from: 1, to: from - 1, tied: false }, { from, to, tied: true }, { from: to + 1, to: n, tied: false }];
}

function tiers(n, segments, tieMode) {
  const counts = cfg.bandsBp.map(() => 0);
  for (const piece of segments) {
    if (piece.tied) {
      const representative = tieMode === 'GROUP_END' ? piece.to : piece.from;
      counts[bandFor(n, representative, cfg.bandsBp)] += piece.to - piece.from + 1;
      continue;
    }
    let previous = 0;
    for (const [i, threshold] of cfg.bandsBp.entries()) {
      const boundary = Math.floor(n * threshold / 10000);
      const start = Math.max(previous + 1, piece.from);
      const end = Math.min(boundary, piece.to);
      counts[i] += Math.max(end - start + 1, 0);
      previous = boundary;
    }
  }
  assert.equal(counts.reduce((sum, n) => sum + n, 0), n);
  return counts;
}

const eBase = readCsv(new URL('../DEV-00E/SIMULATION-RESULTS.csv', folder))
  .filter(row => row.scenario === 'BASELINE' && row.elapsed_s === '31536000' && row.model === 'B')[0];
const fBase = readCsv(new URL('../DEV-00F/LONG-TERM-SIMULATION-RESULTS.csv', folder))
  .filter(row => row.model === 'F-D' && row.daily_active_min === '30' && row.elapsed_s === '31536000')[0];
for (const participants of cfg.rewardParticipants) {
  for (const subcase of ['UNIQUE', 'BOUNDARY_TIE', 'ALL_TIED']) {
    for (const method of ['GROUP_END', 'GROUP_START']) {
      const distribution = tiers(participants, rankSegments(participants, subcase), method);
      const tokenDaily = distribution.reduce((sum, v, i) => sum + v * cfg.rewardTokens[i], 0);
      const altMarks = distribution.reduce((sum, v, i) => sum + v * cfg.economicAltMarks[i], 0);
      for (const days of cfg.rewardDays) {
        rewardRows.push({
          participants, subcase, method, days, counts_by_exclusive_tier: distribution.join('/'), tokens_daily: tokenDaily,
          tokens_period: tokenDaily * days, token_base_only_period: participants * cfg.rewardTokens.at(-1) * days,
          hypothetical_convertible_marks_daily: altMarks, hypothetical_convertible_marks_period: altMarks * days,
          per_daily_participant_marks_365: r6(altMarks * 365 / participants),
          comparison_e_b_earned_365: +eBase.permanent_earned, comparison_f_d_earned_365: +fBase.permanent_earned,
          f_d_ratio_if_same_daily_account: r6(altMarks * 365 / participants / +fBase.permanent_earned)
        });
      }
    }
  }
}

const maxTicks = [6000, 12000];
const mixed = { stage: 24, progress: 7534, first: 5399, distance: 247534, kills: 756, bosses: 6 };
const rankZero = { stage: 0, progress: 0, first: 6001, distance: 0, kills: 0, bosses: 0 };
const crossTest = [];
function test(id, observed, expected) {
  assert.deepEqual(observed, expected, id);
  crossTest.push({ case_id: id, expected: String(expected), observed: String(observed), result: 'PASS' });
}

for (const hz of cfg.frequencies) {
  const total = hz * cfg.durationSeconds;
  const inRun = tick => Number.isInteger(tick) && tick >= 0 && tick < total;
  test('TICKS_' + hz, total, maxTicks[cfg.frequencies.indexOf(hz)]);
  test('LAST_INPUT_' + hz, inRun(total - 1), true);
  test('END_INPUT_' + hz, inRun(total), false);
  test('NEGATIVE_TICK_' + hz, inRun(-1), false);
}

for (const [field, value] of [['stage', -1], ['stage', 2 ** 53], ['progress', 10000], ['progress', 1.2], ['first', 6001],
  ['kills', NaN], ['distance', Infinity], ['distance', 1e40], ['bosses', -1]]) {
  test('INVALID_' + field + '_' + value, validateScore({ ...mixed, [field]: value }, 6000), false);
}
test('VALID_ZERO', validateScore(rankZero, 6000), true);
test('VALID_EVENT_BOUNDARY_LAST_STATE', validateScore({ ...mixed, first: 6000 }, 6000), true);
test('VALID_MAX', validateScore({ stage: 1000000, progress: 9999, first: 6000, distance: 10000009999, kills: 100000, bosses: 100000 }, 6000), true);
test('COMPOSITE_SAFE_MAX', Number.isSafeInteger(models.G({ stage: 1000000, progress: 9999, kills: 100000, bosses: 100000 })[0]), true);

const close = Date.parse('2026-12-18T00:00:00Z') / 1000;
const open = close - 86400;
const started = close - 1;
const canIssue = t => open <= t && t < close;
const submit = (start, received) => canIssue(start) && received >= start + cfg.durationSeconds
  && received <= start + cfg.durationSeconds + cfg.submitGraceSeconds;
test('ISSUE_ONE_SECOND_BEFORE_CLOSE', canIssue(started), true);
test('ISSUE_AT_CLOSE_TO_OLD_DAY', canIssue(close), false);
test('UTC_DAY_AT_0000', new Date(close * 1000).toISOString().slice(0, 10), '2026-12-18');
test('JST_DAY_BOUNDARY_1500_UTC', new Date(Date.parse('2026-12-17T15:00:00Z') + 9 * 3600000).toISOString().slice(0, 10), '2026-12-18');
test('SUBMIT_CROSSED_MIDNIGHT', submit(started, started + 600), true);
test('SUBMIT_GRACE_INCLUSIVE', submit(started, started + 780), true);
test('SUBMIT_TOO_LATE', submit(started, started + 781), false);
test('SUBMIT_TOO_EARLY', submit(started, started + 599), false);
test('BATCH_FREEZE_BOUNDARY', (started + 780) < (close + 780), true);

const committed = new Map();
function claim(day, participant, reward, amount) {
  const key = [day, participant, reward].join(':');
  if (committed.has(key)) return 'existing:' + committed.get(key);
  committed.set(key, amount);
  return 'new:' + amount;
}
test('GRANT_ONCE', claim('day-1', 'a', 'token', 5), 'new:5');
test('GRANT_APP_RETRY', claim('day-1', 'a', 'token', 5), 'existing:5');
test('GRANT_LATE_RULE_VERSION', claim('day-1', 'a', 'token', 12), 'existing:5');
test('GRANT_NEXT_DAY', claim('day-2', 'a', 'token', 5), 'new:5');
test('VALID_ATTEMPT_FALLBACK', choose([null, mixed, { ...mixed, progress: 9000 }], 3, 'first_valid', models.H).progress, 7534);
test('BEST_ATTEMPT_AFTER_INVALID', choose([null, mixed, { ...mixed, progress: 9000 }], 3, 'best', models.H).progress, 9000);

function sampleProof(permissions, orderedActions) {
  // Deliberately a serialisation fixture, without units, damage or engine/network code.
  void permissions;
  const rng = streams(cfg.seed ^ 151);
  const results = orderedActions.map(a => [a.tick, a.order, a.kind, Math.floor(rng() * 10000)]);
  return createHash('sha256').update(JSON.stringify(results)).digest('hex');
}
const sample = [{ tick: 1, order: 0, kind: 'hire' }, { tick: 3, order: 1, kind: 'reroll' }];
const a = sampleProof({ donated: false, ads: false }, sample);
test('CROSS_PLATFORM_CANONICAL_INPUT_FIXTURE', sampleProof({ os: 'iOS' }, sample), sampleProof({ os: 'Android' }, sample));
test('FAIRNESS_PERMISSIONS_IGNORED', sampleProof({ donated: true, ads: true, artifacts: 900, cap: 50 }, sample), a);
test('CANONICAL_INPUT_ORDER_DIFFERS', sampleProof({}, [...sample].reverse()) !== a, true);
for (const rerolls of [0, 1, 2, 3]) {
  const p = .03;
  const chooseIndependent = 1 - (1 - p) ** (rerolls + 1);
  scores.push({ dataset: 'REROLL_INDEPENDENT', model: 'first contract', attempts: rerolls + 1,
    policy: rerolls === 3 ? '3 common tokens used at one contract stress' : 'shared free per contract',
    target_probability: Number(chooseIndependent.toFixed(8)), base_p: .03, paid_effect: 'excluded' });
}

write('SCORE-SIMULATION-RESULTS.csv', scores);
write('RANKING-TEST-CASES.csv', results);
write('REWARD-ECONOMY-SIMULATION.csv', rewardRows);
write('SERVER-COST-SIMULATION.csv', serverRows(cfg).map(row => Object.fromEntries(Object.entries(row)
  .map(([k, v]) => [k, typeof v === 'number' ? r6(v) : v]))));
write('BOUNDARY-TEST-RESULTS.csv', crossTest);
console.log(`Generated ${scores.length} scores, ${results.length} rank fixtures, ${rewardRows.length} reward, and ${crossTest.length} boundary results.`);
