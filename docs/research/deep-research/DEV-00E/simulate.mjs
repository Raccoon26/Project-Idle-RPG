
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const directory = new URL('./', import.meta.url);
const SCALE = 10_000n;
const TICK = 5;
const DAY = 86_400;
const YEAR = 365 * DAY;
const snapshots = [300, 600, 1800, 3600, 10800, 28800, DAY, 7 * DAY, 30 * DAY, 90 * DAY, YEAR];
const capacities = [20, 30, 40, 50, 60, 69, 72, 'dynamic'];
const strategies = ['recruit', 'quest', 'upgrade', 'balance', 'late'];
const variables = [
  'hireBase', 'hireGrowthBps', 'questBase', 'questUpgradeBase', 'questInterval',
  'unitUpgradeBase', 'rareProbabilityBps', 'cap', 'enemyGrowthBps',
  'prestigeReward', 'metaStrengthBps'
];

const csvLine = values => values.map(value => '"' + String(value ?? '').replaceAll('"', '""') + '"').join(',');
const save = (name, records) => {
  const cols = Object.keys(records[0]);
  const lines = records.map(row => csvLine(cols.map(key => row[key])));
  writeFileSync(new URL(name, directory), [csvLine(cols), ...lines, ''].join('\n'));
};
const input = readFileSync(new URL('SIMULATION-INPUTS.csv', directory), 'utf8').trimEnd().split(/\r?\n/).slice(1);
const settings = Object.fromEntries(['A', 'B', 'C'].map((label, modelIndex) => {
  const parsed = Object.fromEntries(input.map(line => {
    const [parameter, a, b, c] = Array.from(line.matchAll(/"((?:[^"]|"")*)"/g), match => match[1].replaceAll('""', '"'));
    const value = [a, b, c][modelIndex];
    return [parameter, /^\d+$/.test(value) ? Number(value) : value];
  }));
  return [label, parsed];
}));

const ceilDiv = (a, b) => (a + b - 1n) / b;
const down = (amount, bps) => amount * BigInt(bps) / SCALE;
const up = (amount, bps) => ceilDiv(amount * BigInt(bps), SCALE);
const priceTable = (base, bps, size) => {
  const prices = [BigInt(base)];
  for (let index = 1; index < size; index++) prices.push(up(prices[index - 1], bps));
  return prices;
};
const chance = (n, bps) => (1 - (1 - bps / Number(SCALE)) ** n).toFixed(8);

function makeEconomy(config) {
  const rewards = [BigInt(config.questBase)];
  for (let level = 1; level <= config.maxQuest; level++) {
    switch (config.questModel) {
      case 'linear':
        rewards.push(down(rewards[0], 10_000 + level * config.questGainBps));
        break;
      case 'geometric':
        rewards.push(up(rewards[level - 1], 10_000 + config.questGainBps));
        break;
      case 'milestone': {
        const linear = down(rewards[0], 10_000 + level * config.questGainBps);
        rewards.push(down(linear, 10_000 + 1600 * Math.floor(level / 4)));
        break;
      }
      default:
        throw new Error('Invalid quest profile');
    }
  }
  return {
    rewards,
    hireCost: priceTable(config.hireBase, config.hireGrowthBps, Math.max(72, config.cap) + 1),
    questCost: priceTable(config.questUpgradeBase, config.questCostBps, config.maxQuest + 1),
    upgradeCost: priceTable(config.unitUpgradeBase, config.unitUpgradeCostBps, config.maxUpgrade + 1),
    enemy: priceTable(config.enemyBase, config.enemyGrowthBps, 105)
  };
}

function makeRun(config) {
  return { gold: BigInt(config.seedGold), hired: 0, questLevel: 0, upgrade: 0,
    stage: 0, age: 0, questTime: 0, stagnant: 0 };
}

function seatLimit(config, account, run) {
  if (config.expansion !== 'dynamic') return config.cap;
  if (account.metaLevel >= 18 || run.stage >= 24) return 50;
  if (account.metaLevel >= 8 || run.stage >= 14) return 36;
  return 24;
}

function purchasingOrder(strategy, run) {
  switch (strategy) {
    case 'access': return run.hired < 5 ? ['hire', 'quest', 'upgrade'] : run.questLevel < 3 ? ['quest', 'hire', 'upgrade'] : ['hire', 'upgrade', 'quest'];
    case 'campaign': return run.questLevel < 7 ? ['quest', 'hire', 'upgrade'] : run.upgrade * 2 < run.hired ? ['upgrade', 'hire', 'quest'] : ['hire', 'quest', 'upgrade'];
    case 'recruit': return ['hire', 'upgrade', 'quest'];
    case 'quest': return ['quest', 'hire', 'upgrade'];
    case 'upgrade': return run.hired === 0 ? ['hire', 'upgrade', 'quest'] : ['upgrade', 'hire', 'quest'];
    case 'late': return run.age < 360 ? ['quest'] : ['hire', 'upgrade', 'quest'];
    case 'balance': {
      const actions = ['hire', 'quest', 'upgrade'];
      const start = Math.floor(run.age / TICK) % actions.length;
      return [...actions.slice(start), ...actions.slice(0, start)];
    }
    default: throw new Error('Invalid policy');
  }
}

function simulate(config, checkpoints, scenario, variant, model) {
  const economy = makeEconomy(config);
  const account = {
    resets: 0, metaLevel: 0, marks: 0n, earnedMarks: 0n, spentMarks: 0n,
    active: 0, firstReset: null, firstCap: null, bestStage: 0, longestStagnant: 0,
    sources: { entry: BigInt(config.seedGold), kill: 0n, quest: 0n, milestones: 0n, offline: 0n },
    sinks: { hire: 0n, quest: 0n, upgrade: 0n, reset: 0n },
    hiredTotal: 0, maxHired: 0, firstStage20: null, firstStage24: null
  };
  let run = makeRun(config);
  let time = 0;
  let lastOffline = 0;
  const competition = scenario === 'TIME_ATTACK';
  const incomeMultiplier = () => 10_000 + Math.floor(config.metaStrengthBps * account.metaLevel / (config.metaHalf + account.metaLevel));
  const recordIncome = (category, coins) => {
    run.gold += coins;
    account.sources[category] += coins;
  };
  const questReward = () => down(economy.rewards[run.questLevel], incomeMultiplier());
  const offlineAmount = seconds => questReward() * BigInt(Math.min(seconds, config.offlineCap)) * BigInt(config.offlineRateBps) / (BigInt(config.questInterval) * SCALE);
  const sum = object => Object.values(object).reduce((total, value) => total + value, 0n);

  function buy() {
    const cap = seatLimit(config, account, run);
    for (const action of purchasingOrder(config.policy, run)) {
      const index = { hire: run.hired, quest: run.questLevel, upgrade: run.upgrade }[action];
      const limit = { hire: cap, quest: config.maxQuest, upgrade: config.maxUpgrade }[action];
      if (index >= limit) continue;
      const price = economy[action + 'Cost'][index];
      if (run.gold < price) continue;
      run.gold -= price;
      account.sinks[action] += price;
      if (action === 'hire') {
        run.hired++;
        account.hiredTotal++;
        account.maxHired = Math.max(account.maxHired, run.hired);
        if (run.hired === cap) {
          account.firstCap ??= time;
        }
      } else if (action === 'quest') {
        run.questLevel++;
      } else {
        run.upgrade++;
      }
      break;
    }
  }

  function finishRun() {
    account.firstReset ??= time;
    account.resets++;
    const marks = BigInt(config.prestigeReward * Math.floor(run.stage / 5));
    account.earnedMarks += marks;
    account.marks += marks;
    while (account.metaLevel < config.metaCap) {
      const price = BigInt(config.metaCostBase + account.metaLevel * 2);
      if (account.marks < price) break;
      account.marks -= price;
      account.spentMarks += price;
      account.metaLevel++;
    }
    account.sinks.reset += run.gold;
    account.sources.entry += BigInt(config.seedGold);
    run = makeRun(config);
  }

  function activeTick() {
    time += TICK;
    account.active += TICK;
    run.age += TICK;
    run.stagnant += TICK;
    const kill = config.killBase + run.stage * config.stageIncome + Math.min(run.hired, 16);
    recordIncome('kill', down(BigInt(kill), incomeMultiplier()));
    run.questTime += TICK;
    while (run.questTime >= config.questInterval) {
      recordIncome('quest', questReward());
      run.questTime -= config.questInterval;
    }
    buy();
    if (run.age % 15 === 0 && run.stage < 100) {
      // Ordinary body is 24 power. An upgraded result adds 36 power in expectation.
      const normalPower = BigInt(65 + 24 * run.hired);
      const premiumPower = down(36n * BigInt(run.hired), config.rareProbabilityBps);
      const power = down(down(normalPower + premiumPower, 10_000 + config.unitEffectBps * run.upgrade), incomeMultiplier());
      const requires = run.stage % 5 === 4 ? up(economy.enemy[run.stage], config.enemyBossBps) : economy.enemy[run.stage];
      if (power >= requires) {
        run.stage++;
        if (run.stage === 20) account.firstStage20 ??= time;
        if (run.stage === 24) account.firstStage24 ??= time;
        run.stagnant = 0;
        account.bestStage = Math.max(account.bestStage, run.stage);
        if (run.stage % 5 === 0) recordIncome('milestones', BigInt(run.stage * 12));
      }
    }
    account.longestStagnant = Math.max(account.longestStagnant, run.stagnant);
    if (!competition && run.stage >= config.resetMinStage && run.age >= config.resetMinAge &&
        (run.age >= config.resetTargetAge || run.stagnant >= config.resetStall)) finishRun();
  }

  function snapshot() {
    const sources = sum(account.sources);
    const spend = account.sinks.hire + account.sinks.quest + account.sinks.upgrade;
    assert(run.gold >= 0n && run.gold === sources - sum(account.sinks));
    assert(account.marks === account.earnedMarks - account.spentMarks);
    assert(run.hired <= seatLimit(config, account, run));
    const secondsAway = Math.max(0, time % DAY - config.dailyActiveSeconds);
    return {
      scenario, model, variant, elapsed_s: time, active_s: account.active, gold: run.gold,
      gold_earned: sources - account.sources.entry, entry_gold_issued: account.sources.entry,
      gold_spent: spend, gold_forfeited: account.sinks.reset,
      kill_income: account.sources.kill, quest_income: account.sources.quest,
      milestone_income: account.sources.milestones, offline_claimed: account.sources.offline,
      offline_pending: competition ? 0n : offlineAmount(secondsAway), latest_offline_seconds: lastOffline,
      hire_spend: account.sinks.hire, quest_spend: account.sinks.quest, upgrade_spend: account.sinks.upgrade,
      hired_current: run.hired, hired_lifetime: account.hiredTotal, max_hired_run: account.maxHired, current_cap: seatLimit(config, account, run),
      next_paid_hire: economy.hireCost[run.hired], unit_upgrade: run.upgrade, quest_level: run.questLevel,
      current_stage: run.stage, best_stage: account.bestStage, first_stage20_s: account.firstStage20,
      first_stage24_s: account.firstStage24, longest_active_stall_s: account.longestStagnant,
      rebirths: account.resets, first_rebirth_s: account.firstReset, first_cap_s: account.firstCap,
      permanent_level: account.metaLevel, permanent_balance: account.marks,
      permanent_earned: account.earnedMarks, permanent_spent: account.spentMarks,
      permanent_multiplier_bps: incomeMultiplier(), expected_rare_current: (run.hired * config.rareProbabilityBps / 10000).toFixed(5),
      rare_at_least_one_current: chance(run.hired, config.rareProbabilityBps)
    };
  }

  const results = [];
  for (const checkpoint of checkpoints) {
    while (time < checkpoint) {
      const hour = time % DAY;
      if (competition || hour < config.dailyActiveSeconds) {
        activeTick();
        continue;
      }
      const returnAt = time - hour + DAY;
      time = Math.min(checkpoint, returnAt);
      if (time === returnAt) {
        lastOffline = Math.min(DAY - config.dailyActiveSeconds, config.offlineCap);
        recordIncome('offline', offlineAmount(DAY - config.dailyActiveSeconds));
      }
    }
    results.push(snapshot());
  }
  return results;
}

const results = Object.entries(settings).flatMap(([model, config]) =>
  simulate(config, snapshots, 'BASELINE', config.policy, model));
for (const cap of capacities) {
  const config = cap === 'dynamic' ? { ...settings.B, expansion: cap } : { ...settings.B, cap };
  results.push(...simulate(config, [600, 1800, 28800, 7 * DAY], 'CAPACITY', 'cap_' + cap, 'B'));
}
for (const policy of strategies) {
  const config = { ...settings.B, seedGold: 240, cap: 20, questInterval: 15, policy };
  results.push(...simulate(config, [60, 180, 360, 600], 'TIME_ATTACK', policy, 'B'));
}

const sensitivity = [];
const horizon = 30 * DAY;
const [reference] = simulate(settings.B, [horizon], 'SENSITIVITY', 'base', 'B');
const delta = (value, base) => (BigInt(value) - BigInt(base)).toString();
for (const variable of variables) {
  for (const sign of [-1, 1]) {
    const base = settings.B[variable];
    const premium = variable.endsWith('GrowthBps');
    const next = premium ? 10_000 + Math.round((base - 10_000) * (1 + sign / 5)) : Math.round(base * (1 + sign / 5));
    const [row] = simulate({ ...settings.B, [variable]: next }, [horizon], 'SENSITIVITY', variable, 'B');
    sensitivity.push({
      model: 'B', variable, change: sign < 0 ? '-20%' : '+20%', change_applied_to: premium ? 'growth above 10000 bps' : 'input value',
      base, modified: next, elapsed_s: horizon, base_earned: reference.gold_earned, earned: row.gold_earned,
      earned_delta: delta(row.gold_earned, reference.gold_earned), gold: row.gold, gold_delta: delta(row.gold, reference.gold),
      best_stage: row.best_stage, stage_delta: row.best_stage - reference.best_stage,
      hires_lifetime: row.hired_lifetime, hires_delta: row.hired_lifetime - reference.hired_lifetime,
      rebirths: row.rebirths, permanent_level: row.permanent_level,
      permanent_level_delta: row.permanent_level - reference.permanent_level,
      current_hires: row.hired_current, current_rare_chance: row.rare_at_least_one_current,
      base_rare_chance: reference.rare_at_least_one_current, longest_stall_s: row.longest_active_stall_s
    });
  }
}

save('SIMULATION-RESULTS.csv', results);
save('SENSITIVITY-ANALYSIS.csv', sensitivity);
console.log('Wrote ' + results.length + ' scenario rows and ' + sensitivity.length + ' sensitivity rows.');
