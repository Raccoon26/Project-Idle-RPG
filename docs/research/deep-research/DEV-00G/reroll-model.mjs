const plans = {
  none: { perContract: 0, ads: 0, free: 0 },
  one: { perContract: 1, ads: 0, free: 0 },
  two: { perContract: 2, ads: 0, free: 0 },
  three: { perContract: 3, ads: 0, free: 0 },
  daily: { perContract: 2, ads: 3, free: 0 },
  timed: { perContract: 1, ads: 0, free: 0 },
  mixed: { perContract: 2, ads: 2, free: 1 }
};

function nextDraw(planName, slot, taken, ads, free) {
  if (taken >= plans[planName].perContract) return null;
  if (planName === 'timed' && slot % 4 !== 0) return null;
  if (planName === 'mixed' && free > 0) return { ads, free: free - 1, cost: 0 };
  if (planName === 'daily' || planName === 'mixed') return ads > 0 ? { ads: ads - 1, free, cost: 1 } : null;
  return { ads, free, cost: 1 };
}

function kernel(weights, exclusion, planName, slot, ads, free) {
  const results = [];
  function draw(taken, adRemain, freeRemain, cost, probability, previous) {
    const excluded = exclusion ? previous : -1;
    const divisor = excluded === -1 ? 1 : 1 - weights[excluded];
    const use = nextDraw(planName, slot, taken, adRemain, freeRemain);
    for (const [species, weight] of weights.entries()) {
      if (species === excluded) continue;
      const mass = probability * weight / divisor;
      if (species !== 0 && use) {
        draw(taken + 1, use.ads, use.free, cost + use.cost, mass, species);
      } else {
        results.push({ species, mass, cost, ads: adRemain, free: freeRemain });
      }
    }
  }
  draw(0, ads, free, 0, 1, -1);
  return results;
}

const keyOf = (ads, free) => ads * 2 + free;
function advance(input, slot, getKernel, excludeAccepted = -1) {
  const remaining = new Map();
  let adsUsed = 0;
  const accepted = [0, 0, 0, 0, 0];
  for (const [key, mass] of input) {
    for (const row of getKernel(slot, Math.floor(key / 2), key % 2)) {
      const weight = mass * row.mass;
      adsUsed += weight * row.cost;
      accepted[row.species] += weight;
      if (row.species === excludeAccepted) continue;
      const next = keyOf(row.ads, row.free);
      remaining.set(next, (remaining.get(next) ?? 0) + weight);
    }
  }
  return { remaining, adsUsed, accepted };
}

const massOf = map => [...map.values()].reduce((answer, v) => answer + v, 0);
const round = n => Number(n.toFixed(8));

function summary(weights, exclusion, name, day, seats, rareStrength) {
  const plan = plans[name];
  const memo = new Map();
  const getKernel = (slot, ads, free) => {
    const key = slot * 32 + keyOf(ads, free);
    if (!memo.has(key)) memo.set(key, kernel(weights, exclusion, name, slot, ads, free));
    return memo.get(key);
  };
  const startingKey = keyOf(plan.ads, plan.free);
  const reset = (mass = 1) => new Map([[startingKey, mass]]);
  let survivor = reset();
  let trialDistribution = reset();
  let firstTimeNumerator = 0;
  let firstAdsNumerator = 0;
  let allAds = 0;
  let allTargets = 0;
  for (let slot = 0; slot < day; slot++) {
    firstTimeNumerator += massOf(survivor);
    const targetAdvance = advance(survivor, slot, getKernel, 0);
    survivor = targetAdvance.remaining;
    firstAdsNumerator += targetAdvance.adsUsed;
    const regularAdvance = advance(trialDistribution, slot, getKernel);
    trialDistribution = regularAdvance.remaining;
    allAds += regularAdvance.adsUsed;
    allTargets += regularAdvance.accepted[0];
  }
  const daySuccess = 1 - massOf(survivor);

  const rosters = seats.flatMap(cap => {
    let distribution = reset();
    let absent = weights.map(() => reset());
    let rare = 0;
    let watched = 0;
    for (let selection = 0; selection < cap; selection++) {
      const slot = selection % day;
      if (slot === 0) {
        distribution = reset(massOf(distribution));
        absent = absent.map(input => reset(massOf(input)));
      }
      const row = advance(distribution, slot, getKernel);
      distribution = row.remaining;
      rare += row.accepted[0] + row.accepted[4];
      watched += row.adsUsed;
      absent = absent.map((input, species) => advance(input, slot, getKernel, species).remaining);
    }
    const distinct = weights.length - absent.reduce((sum, input) => sum + massOf(input), 0);
    const nonUserPower = 1 + (rareStrength - 1) * (weights[0] + weights[4]);
    const ratio = (1 + (rareStrength - 1) * rare / cap) / nonUserPower;
    return [[`rare_${cap}`, rare], [`distinct_${cap}`, distinct], [`power_ratio_${cap}`, ratio], [`ads_for_${cap}`, watched]];
  });
  return { target_per_contract: allTargets / day, target_within_day: daySuccess, avg_contracts_to_target: firstTimeNumerator / daySuccess,
    avg_ads_per_contract: allAds / day, avg_ads_to_target: firstAdsNumerator / daySuccess, ...Object.fromEntries(rosters) };
}

function sampleDay(weights, exclusion, name, slots, trials, initialSeed) {
  let seed = initialSeed || 1;
  function draw(previous) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const excluded = exclusion ? previous : -1;
    let roll = ((seed >>> 0) / 2 ** 32) * (excluded === -1 ? 1 : 1 - weights[excluded]);
    for (const [species, weight] of weights.entries()) {
      if (species === excluded) continue;
      roll -= weight;
      if (roll < 0) return species;
    }
    throw Error('Invalid sample mass');
  }

  const plan = plans[name];
  let dayHits = 0;
  for (let trial = 0; trial < trials; trial++) {
    let ads = plan.ads;
    let free = plan.free;
    let found = false;
    for (let slot = 0; slot < slots; slot++) {
      let species = draw(-1);
      let taken = 0;
      while (species !== 0) {
        const use = nextDraw(name, slot, taken, ads, free);
        if (!use) break;
        ads = use.ads;
        free = use.free;
        species = draw(species);
        taken++;
      }
      found ||= species === 0;
    }
    dayHits += Number(found);
  }
  return dayHits / trials;
}

export function rerollRows({ scalar, vector }) {
  const rows = [];
  const day = scalar('reroll', 'contracts_day');
  const seats = vector('reroll', 'seats');
  const others = vector('reroll', 'other_weights');
  const trials = scalar('reroll', 'trials');
  const seed = scalar('reroll', 'seed');
  for (const p of vector('reroll', 'p')) {
    for (const exclusion of [false, true]) {
      const weights = [p, ...others.map(w => w * (1 - p))];
      for (const name of Object.keys(plans)) {
        const model = summary(weights, exclusion, name, day, seats, scalar('reroll', 'rare_strength_weight'));
        const perDay = model.avg_ads_per_contract * day * scalar('reroll', 'ads_seconds');
        const trialSeed = seed ^ Math.imul(0x9e3779b9, rows.length + 1);
        const empirical = sampleDay(weights, exclusion, name, day, trials, trialSeed);
        const simulation = { ...model, ad_seconds_daily: perDay, sampled_target_within_day: empirical,
          absolute_sample_error: Math.abs(model.target_within_day - empirical) };
        rows.push({ input_target: p, transition: exclusion ? 'exclude_previous' : 'independent', policy: name,
          contracts_day: day, trials, seed, trial_seed: trialSeed >>> 0,
          ...Object.fromEntries(Object.entries(simulation).map(([k, v]) => [k, round(v)])) });
      }
    }
  }
  return rows;
}
