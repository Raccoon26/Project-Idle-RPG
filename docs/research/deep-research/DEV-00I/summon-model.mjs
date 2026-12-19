const round = n => Math.round(n * 1e6) / 1e6;
export function rng(seed) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}
export function mix(seed, number) { return (seed ^ Math.imul(number + 1, 0x9e3779b9)) >>> 0; }

function sample(draw, p, pool) {
  return draw() < p ? 0 : 1 + Math.floor(draw() * (pool - 1));
}
function unseenPick(draw, owned, p, preferTarget = false) {
  if (preferTarget && !owned[0]) return 0;
  const ordinaryWeight = (1 - p) / (owned.length - 1);
  let total = 0;
  for (let i = 0; i < owned.length; i++) if (!owned[i]) total += i === 0 ? p : ordinaryWeight;
  let point = draw() * total;
  for (let i = 0; i < owned.length; i++) {
    if (owned[i]) continue;
    const weight = i === 0 ? p : ordinaryWeight;
    if (point < weight) return i;
    point -= weight;
  }
  return owned.findLastIndex(v => !v);
}

function oneTrial(config, model, p, pool, draw) {
  const owned = new Uint8Array(pool);
  const snapshots = [];
  let unique = 0, copies = 0, dup = 0, credit = 0, redeemed = 0, streak = 0;
  let first = null, complete = null;
  for (let n = 1; n <= config.drawHorizon; n++) {
    let id;
    if (model === 'D' && unique < pool) id = unseenPick(draw, owned, p);
    else if (model === 'C' && streak + 1 >= config.targetPity) id = 0;
    else {
      const chance = model === 'B' && streak >= config.pityIncrementAfter
        ? Math.min(config.pityMax, p + (streak - config.pityIncrementAfter + 1) * config.pityIncrement)
        : p;
      id = sample(draw, chance, pool);
    }
    streak = id === 0 ? 0 : streak + 1;
    if (id === 0) { copies++; first ??= n; }
    if (owned[id]) { dup++; credit++; }
    else { owned[id] = 1; unique++; }
    if ((model === 'E' || model === 'F') && credit >= config.exchangeCost && unique < pool) {
      const granted = unseenPick(draw, owned, p, model === 'F');
      owned[granted] = 1;
      unique++;
      redeemed++;
      credit -= config.exchangeCost;
      if (granted === 0) { copies++; first ??= n; streak = 0; }
    }
    if (unique === pool) complete ??= n;
    if (config.drawCounts.includes(n)) snapshots.push({ n, first, copies, dup, unique, redeemed, credit });
    if (n >= Math.max(...config.drawCounts) && complete !== null && first !== null) break;
  }
  return { first, complete, snapshots };
}

function quantile(values, trials, q) {
  const pos = Math.ceil(trials * q) - 1;
  return values[pos] ?? '';
}
export function summonRows(config) {
  const rows = [];
  let scenario = 0;
  for (const baseP of config.goalProbabilities) {
    for (const pool of config.pools) {
      const added = pool - config.pools[0];
      const p = baseP / (1 + added * (1 - baseP) / (config.pools[0] - 1));
      for (const model of config.summonModels) {
        const seed = mix(config.seed, scenario++);
        const trials = Array.from({ length: config.trials }, (_, t) => oneTrial(config, model, p, pool, rng(mix(seed, t))));
        const observed = key => trials.map(r => r[key]).filter(v => v !== null).sort((a,b) => a-b);
        const first = observed('first'), complete = observed('complete');
        const mean = a => a.length ? round(a.reduce((s,v) => s+v, 0) / a.length) : '';
        const q = (a, n) => quantile(a, config.trials, n);
        for (const [index, n] of config.drawCounts.entries()) {
          const all = trials.map(r => r.snapshots[index]);
          const avg = key => round(all.reduce((s,v) => s+v[key],0) / config.trials);
          rows.push({ model, base_target_probability: baseP, effective_target_probability: round(p), catalog: pool,
            draws: n, trials: config.trials, seed, horizon: config.drawHorizon,
            earliest_target_possible: 1, independent_exact_expected_draws: model === 'A' ? round(1/p) : '',
            independent_exact_missing: model === 'A' ? round((1-p)**n) : '',
            target_missing_observed: round(all.filter(s => s.first === null).length / config.trials),
            target_copies_mean: avg('copies'), duplicate_draws_mean: avg('dup'), unique_mean: avg('unique'),
            exchange_grants_mean: avg('redeemed'), credit_balance_mean: avg('credit'),
            first_target_mean_if_observed: mean(first), first_target_restricted_mean: round((first.reduce((a,b)=>a+b,0)
              + (config.trials-first.length)*config.drawHorizon)/config.trials),
            first_target_median: q(first,.5), first_target_p90: q(first,.9), first_target_p95: q(first,.95),
            target_censored: config.trials-first.length, completion_median: q(complete,.5), completion_p90: q(complete,.9),
            completion_p95: q(complete,.95), completion_censored: config.trials-complete.length,
            completion_median_days_at_3_draws: q(complete,.5)===''?'':round(q(complete,.5)/3) });
        }
      }
    }
  }
  return rows;
}
