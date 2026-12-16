import assert from 'node:assert/strict';

export function rng(seed) {
  let state = seed >>> 0 || 1;
  return bound => {
    assert(Number.isInteger(bound) && bound > 0 && bound <= 0x100000000);
    const threshold = Math.floor(0x100000000 / bound) * bound;
    do {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
    } while ((state >>> 0) >= threshold);
    return (state >>> 0) % bound;
  };
}

export function collectionModel(initial, strategy, settings, seed) {
  const random = rng(seed);
  const items = { common: [], rare: [] };
  const missing = { common: [], rare: [] };
  const found = [];
  let count = 0;
  let drought = 0;
  const result = { draws: 0, duplicates: 0, rareDraws: 0, rareTargetHits: 0,
    distinct: 0, materialBalance: 0, materialIssued: 0, materialConsumed: 0,
    fills: 0, firstRare: null, firstTarget: null };

  function add(size) {
    const rareCount = Math.ceil(size * settings.rareShareBps / 10_000);
    for (let offset = 0; offset < size; offset++) {
      const tier = offset < rareCount ? 'rare' : 'common';
      items[tier].push(count);
      missing[tier].push(count);
      found.push(false);
      count++;
    }
  }
  function discover(id) {
    found[id] = true;
    result.distinct++;
  }
  add(initial);

  function draw() {
    result.draws++;
    const randomRare = random(10_000) < settings.rareBps;
    const isRare = randomRare || (strategy === 'B' && drought + 1 >= settings.pityDraws);
    const tier = isRare ? 'rare' : 'common';
    drought = isRare ? 0 : drought + 1;

    // Protection B selects a new item within the drawn rarity. Otherwise use the full tier.
    let id;
    if (strategy === 'B' && missing[tier].length > 0) {
      const index = random(missing[tier].length);
      id = missing[tier][index];
      missing[tier][index] = missing[tier].at(-1);
      missing[tier].pop();
    } else {
      id = items[tier][random(items[tier].length)];
    }
    if (isRare) {
      result.rareDraws++;
      result.firstRare ??= result.draws;
      if (id === 0) result.rareTargetHits++;
    }
    if (found[id]) {
      result.duplicates++;
      result.materialBalance++;
      result.materialIssued++;
    } else {
      discover(id);
    }

    // C trades five duplicate credits for a missing item. Prefer the rare tier.
    if (strategy === 'C' && result.distinct < count && result.materialBalance >= settings.targetShardPrice) {
      const nextTier = items.rare.some(key => !found[key]) ? 'rare' : 'common';
      const remaining = items[nextTier].filter(key => !found[key]);
      if (remaining.length > 0) {
        discover(remaining[random(remaining.length)]);
        result.materialBalance -= settings.targetShardPrice;
        result.materialConsumed += settings.targetShardPrice;
        result.fills++;
      }
    }
    if (found[0]) result.firstTarget ??= result.draws;
  }

  return { result, draw, add, size: () => count, drought: () => drought };
}
