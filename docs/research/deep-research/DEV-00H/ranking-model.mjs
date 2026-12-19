import assert from 'node:assert/strict';

export const models = {
  A: x => [x.stage],
  B: x => [x.distance],
  C: x => [x.kills],
  D: x => [x.bosses],
  E: x => [x.stage, x.progress],
  F: x => [x.stage, -x.first],
  G: x => [x.stage * 1000000 + x.progress * 50 + x.kills * 4 + x.bosses * 300],
  H: x => [x.stage, x.progress, -x.first]
};

export function scoreCompare(a, b) {
  assert.equal(a.length, b.length);
  for (let i = 0; i < a.length; i++) {
    assert.ok(Number.isSafeInteger(a[i]) && Number.isSafeInteger(b[i]));
    if (a[i] !== b[i]) return a[i] > b[i] ? -1 : 1;
  }
  return 0;
}

export function validateScore(x, maxTick) {
  return Number.isSafeInteger(x.stage) && x.stage >= 0 && x.stage <= 1000000
    && Number.isSafeInteger(x.progress) && x.progress >= 0 && x.progress < 10000
    && Number.isSafeInteger(x.first)
    && (x.stage === 0 ? x.first === maxTick + 1 : x.first >= 1 && x.first <= maxTick)
    && Number.isSafeInteger(x.distance) && x.distance >= 0 && x.distance <= 10000009999
    && Number.isSafeInteger(x.kills) && x.kills >= 0 && x.kills <= 100000
    && Number.isSafeInteger(x.bosses) && x.bosses >= 0 && x.bosses <= x.kills;
}

export function ranking(groups) {
  const n = groups.reduce((sum, t) => sum + t, 0);
  let before = 0;
  return groups.map((size, i) => {
    assert.ok(Number.isSafeInteger(size) && size > 0 && n <= 1000000);
    const rank = before + 1;
    before += size;
    return { n, size, rank, tail: before, dense: i + 1, fractional: (rank + before) / 2 };
  });
}

export function bandFor(n, inclusiveEnd, bands) {
  if (n === 0) return null;
  return bands.findIndex(bp => 10000 * inclusiveEnd <= bp * n);
}

export function topDisplay(n, numerator) {
  if (!n) return 'N/A';
  if (numerator * 10000 < n) return '<0.01%';
  return (Math.ceil(numerator * 10000 / n) / 100).toFixed(2) + '%';
}

export function streams(seed) {
  let value = seed || 1;
  return () => {
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    return (value >>> 0) / 4294967296;
  };
}

// A fixed-size analytical run fixture. The empirical outputs describe this synthetic
// score distribution, not the behavior of a combat engine.
export function scoreFixtures(playerCount, maxAttempts, seed) {
  const pick = streams(seed);
  return Array.from({ length: playerCount }, (_, account) => {
    const skill = Math.floor(pick() * 21);
    return Array.from({ length: maxAttempts }, (_, i) => {
      const variation = Math.floor(pick() * 7);
      const stage = Math.min(24, 9 + Math.floor((skill + variation) * .7));
      const progress = Math.floor(pick() * 16) * 625;
      const first = Math.min(6000, 4200 + stage * 70 - skill * 23 + Math.floor(pick() * 8) * 15);
      return { account, attempt: i + 1, stage, progress, first, distance: stage * 10000 + progress,
        kills: stage * 4 + Math.floor(pick() * 15), bosses: Math.floor(stage / 4) };
    });
  });
}

export function choose(attempts, max, rule, score) {
  let admitted;
  for (const value of attempts.slice(0, max)) {
    if (!value) continue;
    if (!admitted || (rule === 'best' && scoreCompare(score(value), score(admitted)) < 0)) admitted = value;
  }
  return admitted;
}

export function scoreStats(scores) {
  const populations = new Map();
  for (const score of scores) {
    const key = score.join('/');
    populations.set(key, (populations.get(key) ?? 0) + 1);
  }
  const sizes = [...populations.values()];
  return { rows: scores.length, distinct: sizes.length, tied_people: sizes.filter(v => v > 1).reduce((a, b) => a + b, 0),
    largest_tie: Math.max(...sizes) };
}
