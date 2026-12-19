import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectionModel } from './collection-model.mjs';

const folder = new URL('./', import.meta.url);
const outputDirectory = process.argv[2] ?? fileURLToPath(folder);
const settings = JSON.parse(readFileSync(new URL('SIMULATION-INPUTS.json', folder), 'utf8'));
const baseFolder = new URL('../DEV-00E/', folder);
const day = 86_400;
const scale = 10_000;
const round = (value, digits = 4) => Number(value.toFixed(digits));
const pack = cells => cells.map(cell => '"' + String(cell ?? '').replaceAll('"', '""') + '"').join(',');
function save(name, rows) {
  const header = Object.keys(rows[0]);
  writeFileSync(join(outputDirectory, name), [pack(header), ...rows.map(row => pack(header.map(key => row[key]))), ''].join('\n'));
}
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
const quantileWithCensoring = (observations, total, quantile) => {
  const observed = observations.filter(value => value != null).sort((a, b) => a - b);
  return observed[Math.ceil(total * quantile) - 1] ?? null;
};

function collectionScenarios() {
  const sizes = settings.collectionSizes.map(size => ({ initial: size, added: 0, atDraw: 0 }));
  sizes.push(settings.collectionExpansion);
  const rows = [];
  for (const [sizeIndex, scenario] of sizes.entries()) {
    for (const strategy of ['A', 'B', 'C']) {
      const finalSize = scenario.initial + scenario.added;
      const horizon = finalSize * settings.collectionLimitPerItem;
      const targets = settings.thresholds.map(percent => Math.ceil(finalSize * percent / 100));
      const trajectories = [];
      for (let trial = 0; trial < settings.trials; trial++) {
        const trialSeed = (settings.seed + sizeIndex * 131_071 + trial * 2_654_435_761) >>> 0;
        const model = collectionModel(scenario.initial, strategy, {
          ...settings, rareBps: settings.collectionRareBps
        }, trialSeed);
        const r = model.result;
        const reached = targets.map(() => null);
        let duplicateAtSize = 0;
        let coverageAtSize = 0;
        let noRareBy100 = false;
        let noTargetBy100 = false;
        let preExpansion = null;
        let afterExpansion = null;
        for (let draw = 1; draw <= horizon; draw++) {
          if (draw === scenario.atDraw) {
            preExpansion = r.distinct / model.size();
            model.add(scenario.added);
            afterExpansion = r.distinct / model.size();
          }
          model.draw();
          for (const [index, target] of targets.entries()) {
            if (r.distinct >= target) reached[index] ??= draw;
          }
          if (draw === finalSize) {
            duplicateAtSize = r.duplicates;
            coverageAtSize = r.distinct;
          }
          if (draw === 100) {
            noRareBy100 = r.firstRare == null;
            noTargetBy100 = r.firstTarget == null;
          }
        }
        trajectories.push({ ...r, reached, duplicateAtSize, coverageAtSize, noRareBy100, noTargetBy100,
          preExpansion, afterExpansion });
      }
      const q = (values, p) => quantileWithCensoring(values, settings.trials, p);
      const row = {
        kind: 'SYNTHETIC', profile: 'C-' + strategy, initial_size: scenario.initial, added: scenario.added,
        add_at_draw: scenario.atDraw || '', final_size: finalSize, max_attempts: horizon, trials: settings.trials,
        seed: settings.seed, minutes_per_attempt: settings.minutesPerChest,
        mean_first_item_minutes: settings.minutesPerChest,
        mean_first_rare_attempts_observed: round(mean(trajectories.filter(x => x.firstRare != null).map(x => x.firstRare))),
        mean_target_attempts_observed: round(mean(trajectories.filter(x => x.firstTarget != null).map(x => x.firstTarget))),
        first_target_censored: trajectories.filter(x => x.firstTarget == null).length,
        p_no_rare_at_100: round(mean(trajectories.map(x => Number(x.noRareBy100)))),
        p_no_target_at_100: round(mean(trajectories.map(x => Number(x.noTargetBy100)))),
        coverage_after_N: round(mean(trajectories.map(x => x.coverageAtSize)) / finalSize),
        duplicates_share_after_N: round(mean(trajectories.map(x => x.duplicateAtSize)) / finalSize),
        final_coverage: round(mean(trajectories.map(x => x.distinct)) / finalSize),
        final_duplicate_material_issued: round(mean(trajectories.map(x => x.materialIssued)), 2),
        final_duplicate_material_balance: round(mean(trajectories.map(x => x.materialBalance)), 2),
        final_targeted_fills: round(mean(trajectories.map(x => x.fills)), 2),
        coverage_immediately_before_expansion: scenario.added ? round(mean(trajectories.map(x => x.preExpansion))) : '',
        coverage_immediately_after_expansion: scenario.added ? round(mean(trajectories.map(x => x.afterExpansion))) : ''
      };
      for (const [index, threshold] of settings.thresholds.entries()) {
        const hits = trajectories.map(x => x.reached[index]);
        row['achieved_' + threshold] = hits.filter(x => x != null).length;
        row['median_attempts_' + threshold] = q(hits, .5);
        row['p90_attempts_' + threshold] = q(hits, .9);
      }
      rows.push(row);
    }
  }
  return rows;
}

function priceTable(base, rate, count) {
  const rows = [base];
  for (let index = 1; index < count; index++) rows.push(Math.ceil(rows[index - 1] * rate / scale));
  return rows;
}
const hirePrices = priceTable(settings.hireBase, settings.hirePriceBps, 75);
const trainingPrices = priceTable(settings.trainingBase, settings.trainingPriceBps, settings.trainingCap + 1);

function simulate(profile, minutes, checkpoints, metadata, options = {}) {
  const tick = settings.tickSeconds;
  const activePerDay = minutes * 60;
  const rewardModel = options.rewardModel ?? profile.rewardModel;
  const policy = options.policy ?? profile.returnPolicy;
  const enemies = priceTable(settings.enemyBase, options.enemyGrowthBps ?? settings.enemyGrowthBps, 131);
  const artifacts = collectionModel(profile.catalog, profile.collection, { ...settings, rareBps: profile.rareBps }, settings.seed);
  const acc = { stage: 0, active: 0, returns: 0, firstReturn: null, activeRun: 0, wallet: 0, issued: 0,
    verticalSpent: 0, horizontalSpent: 0, level: 0, tracks: 0, projects: 0, maxHired: 0,
    lastRecordActive: 0, longestRecordStall: 0, idleCombat: 0, returnClicks: 0, refine: 0,
    offlineGold: 0, longestRunStall: 0, expanded: false };
  let time = 0;
  let cooldown = 0;
  const fresh = () => ({ stage: 0, gold: settings.firstGold, hired: 0, training: 0, ticks: 0, stalled: 0, oldBest: acc.stage });
  let run = fresh();

  function multiplierBps() {
    const vertical = scale + Math.floor(profile.metaMaxBps * acc.level / (acc.level + profile.half));
    // Existing collected power stays intact when a content update expands the denominator of collection percentage.
    const collection = scale + Math.floor(profile.artifactPowerBps * Math.min(artifacts.result.distinct, profile.catalog) / profile.catalog);
    const refine = scale + Math.floor(profile.dupPowerBps * acc.refine / (acc.refine + 40));
    return Math.floor(Math.floor(vertical * collection / scale) * refine / scale);
  }

  function unscaledReward() {
    const bosses = Math.floor(run.stage / 5);
    const improvement = Math.max(0, run.stage - run.oldBest);
    switch (rewardModel) {
      case 'distance': return Math.floor(run.stage / 2);
      case 'activity': return 2 * bosses + Math.min(4, Math.floor(run.ticks / 8)) + (acc.returns === 0 ? 2 : 0);
      case 'hybrid': return Math.floor(run.stage / 4) + bosses + Math.min(5, improvement) + (acc.returns === 0 ? 3 : 0);
      default: throw new Error('Unknown reward curve');
    }
  }

  function shouldReturn() {
    if (run.stage < 6 || run.ticks < settings.minReturnTicks) return false;
    const force = run.ticks >= 60;
    switch (policy) {
      case 'fixed': return run.ticks >= 24;
      case 'stall': return run.stalled >= 6 || force;
      case 'boss': return (run.stage >= 10 && run.stage % 5 === 0 && run.stalled === 0) || force;
      case 'target': return unscaledReward() >= 9 || force;
      case 'record': return (run.stage > run.oldBest && run.stage >= Math.max(9, run.oldBest + 2)) || run.stalled >= 10 || force;
      case 'dynamic': {
        const paceFloor = run.ticks >= 28 && unscaledReward() * 4 < run.ticks;
        return (run.stage > run.oldBest && run.stage % 5 === 0 && run.stage >= 15) || run.stalled >= 8 || paceFloor || force;
      }
      default: throw new Error('Unknown return policy');
    }
  }

  function returnHome() {
    const award = Math.floor(unscaledReward() * profile.rewardBps / scale);
    acc.firstReturn ??= time;
    acc.returns++;
    acc.returnClicks += 3; // Preview, confirm, restart.
    acc.activeRun += run.ticks * tick;
    acc.issued += award;
    acc.wallet += award;
    while (acc.level < profile.levelCap) {
      const cost = profile.costBase + Math.ceil(profile.costSlope * acc.level * profile.costGrowthBps / scale);
      if (acc.wallet < cost) break;
      acc.wallet -= cost;
      acc.verticalSpent += cost;
      acc.level++;
    }
    // Capped horizontal choices, then a bounded number of repeat cosmetic projects.
    if (profile.horizontal && acc.level >= (metadata.model === 'F-A' ? profile.levelCap : 55)) {
      while (acc.tracks < 24 && acc.wallet >= 22) {
        acc.wallet -= 22;
        acc.horizontalSpent += 22;
        acc.tracks++;
      }
      if (acc.tracks === 24 && acc.wallet >= 28 && acc.projects < 365 && acc.returns % 4 === 0) {
        acc.wallet -= 28;
        acc.horizontalSpent += 28;
        acc.projects++;
      }
    }
    const drops = Math.floor(run.ticks / profile.dropEveryTicks) + (run.stage >= 15 ? 1 : 0);
    for (let index = 0; index < drops; index++) artifacts.draw();
    const store = artifacts.result;
    while (acc.refine < profile.refineCap && store.materialBalance >= profile.shardPrice) {
      store.materialBalance -= profile.shardPrice;
      store.materialConsumed += profile.shardPrice;
      acc.refine++;
    }
    run = fresh();
    cooldown = settings.returnDelayTicks;
  }

  function tickBattle() {
    acc.active += tick;
    acc.longestRecordStall = Math.max(acc.longestRecordStall, acc.active - acc.lastRecordActive);
    if (cooldown > 0) {
      cooldown--;
      return;
    }
    run.ticks++;
    const bps = multiplierBps();
    run.gold += 10 + Math.floor((run.stage + run.hired) * bps / (2 * scale));
    const affordableHire = run.hired < profile.cap && run.gold >= hirePrices[run.hired];
    const affordableTraining = run.training < settings.trainingCap && run.gold >= trainingPrices[run.training];
    if (affordableHire && (run.hired * 2 <= run.training * 3 + 4 || !affordableTraining)) {
      run.gold -= hirePrices[run.hired];
      run.hired++;
      acc.maxHired = Math.max(acc.maxHired, run.hired);
    } else if (affordableTraining) {
      run.gold -= trainingPrices[run.training];
      run.training++;
    }

    const power = Math.floor((60 + run.hired * 8 + run.training * 5) * bps / scale);
    const enemy = Math.ceil(enemies[run.stage] * (run.stage % 5 === 4 ? settings.bossExtraBps : scale) / scale);
    if (run.stage < 130 && power >= enemy) {
      run.stage++;
      run.stalled = 0;
      if (run.stage % 5 === 0) run.gold += 12 + run.stage;
      if (run.stage > acc.stage) {
        acc.stage = run.stage;
        acc.lastRecordActive = acc.active;
      }
    } else {
      acc.idleCombat += tick;
      run.stalled++;
      acc.longestRunStall = Math.max(acc.longestRunStall, run.stalled * tick);
    }
    if (shouldReturn()) returnHome();
  }

  const outcomes = [];
  for (const checkpoint of checkpoints) {
    while (time < checkpoint) {
      if (time % day < activePerDay) {
        time += tick;
        tickBattle();
      } else {
        const nextDay = time - (time % day) + day;
        time = Math.min(checkpoint, nextDay);
        if (time === nextDay) {
          const earned = Math.floor(Math.min(day - activePerDay, settings.offlineCapSeconds) * settings.offlineGoldPerHour / 3600);
          acc.offlineGold += earned;
          run.gold += earned;
          if (profile.expansionDay > 0 && time >= profile.expansionDay * day && !acc.expanded) {
            artifacts.add(profile.expansionItems);
            acc.expanded = true;
          }
        }
      }
    }
    const a = artifacts.result;
    assert.equal(acc.wallet, acc.issued - acc.verticalSpent - acc.horizontalSpent);
    assert.equal(a.materialBalance, a.materialIssued - a.materialConsumed);
    assert.equal(a.distinct, a.draws - a.duplicates + a.fills);
    assert(run.gold >= 0 && run.hired <= profile.cap);
    const activeHours = acc.active / 3600;
    outcomes.push({
      ...metadata, policy, reward_model: rewardModel, elapsed_s: time, daily_active_min: minutes,
      active_s: acc.active, best_stage: acc.stage, current_stage: run.stage, rebirths: acc.returns,
      first_rebirth_s: acc.firstReturn, avg_run_active_s: acc.returns ? round(acc.activeRun / acc.returns, 2) : '',
      longest_new_record_stall_active_s: acc.longestRecordStall, longest_run_stall_active_s: acc.longestRunStall,
      no_progress_combat_active_s: acc.idleCombat, return_ui_actions_proxy: acc.returnClicks,
      permanent_earned: acc.issued, permanent_spent: acc.verticalSpent + acc.horizontalSpent,
      permanent_balance: acc.wallet, vertical_level: acc.level, horizontal_unlocks: acc.tracks,
      cosmetic_projects: acc.projects, artifact_pool: artifacts.size(), artifacts_collected: a.distinct,
      artifact_coverage: round(a.distinct / artifacts.size()), artifact_chests: a.draws,
      artifact_duplicates: a.duplicates, duplicate_material_balance: a.materialBalance,
      duplicate_material_consumed: a.materialConsumed, artifact_refine_level: acc.refine,
      combat_multiplier_bps: multiplierBps(), cap: profile.cap, max_hired_per_run: acc.maxHired,
      offline_gold_claimed: acc.offlineGold, permanent_per_active_hour: round(acc.issued / activeHours, 2),
      levels_per_active_hour: round(acc.level / activeHours, 4)
    });
  }
  return outcomes;
}

// Read the committed E comparator verbatim. Do not run or rewrite the E program.
function baselineRows() {
  const [header, ...rows] = readFileSync(new URL('SIMULATION-RESULTS.csv', baseFolder), 'utf8').trimEnd().split(/\r?\n/);
  const split = line => Array.from(line.matchAll(/"((?:[^"]|"")*)"/g), match => match[1].replaceAll('""', '"'));
  const cols = split(header);
  return rows.map(line => Object.fromEntries(split(line).map((cell, index) => [cols[index], cell])))
    .filter(row => row.scenario === 'BASELINE' && row.elapsed_s === '31536000');
}

const results = [];
for (const [model, profile] of Object.entries(settings.profiles)) {
  for (const minutes of settings.budgets) {
    const checkpoints = settings.hours.map(hours => Math.round(hours * 3600));
    results.push(...simulate(profile, minutes, checkpoints, { scenario: 'F_MODEL', model }));
  }
}
for (const row of baselineRows()) {
  const activeHours = +row.active_s / 3600;
  results.push({
    scenario: 'E_BASELINE_IMPORTED', model: 'E-' + row.model, policy: row.variant, reward_model: 'DEV-00E canonical',
    elapsed_s: row.elapsed_s, daily_active_min: 30, active_s: row.active_s, best_stage: row.best_stage,
    current_stage: row.current_stage, rebirths: row.rebirths, first_rebirth_s: row.first_rebirth_s, avg_run_active_s: '',
    longest_new_record_stall_active_s: '', longest_run_stall_active_s: row.longest_active_stall_s,
    no_progress_combat_active_s: '', return_ui_actions_proxy: '', permanent_earned: row.permanent_earned,
    permanent_spent: row.permanent_spent, permanent_balance: row.permanent_balance, vertical_level: row.permanent_level,
    horizontal_unlocks: '', cosmetic_projects: '', artifact_pool: '', artifacts_collected: '', artifact_coverage: '',
    artifact_chests: '', artifact_duplicates: '', duplicate_material_balance: '', duplicate_material_consumed: '',
    artifact_refine_level: '', combat_multiplier_bps: row.permanent_multiplier_bps, cap: row.current_cap,
    max_hired_per_run: row.max_hired_run, offline_gold_claimed: row.offline_claimed,
    permanent_per_active_hour: round(+row.permanent_earned / activeHours, 2), levels_per_active_hour: round(+row.permanent_level / activeHours, 4)
  });
}

const fD = settings.profiles['F-D'];
const returns = [];
for (const rewardModel of settings.rewardModels) {
  for (const policy of settings.strategies) {
    returns.push(...simulate(fD, settings.comparisonMinutes, [settings.comparisonDays * day],
      { scenario: 'RETURN_COMPARISON', model: 'F-D' }, { rewardModel, policy }));
  }
}

const reference = results.find(row => row.model === 'F-D' && row.daily_active_min === 30 && row.elapsed_s === 365 * day);
const sensitivityInputs = {
  rewardBps: fD.rewardBps, costGrowthBps: fD.costGrowthBps, metaMaxBps: fD.metaMaxBps, half: fD.half,
  chestFrequency: fD.dropEveryTicks, rareBps: fD.rareBps, dupPowerBps: fD.dupPowerBps,
  shardEfficiency: fD.shardPrice, enemyGrowthBps: settings.enemyGrowthBps, cap: fD.cap
};
const sensitivity = [];
for (const [parameter, prior] of Object.entries(sensitivityInputs)) {
  for (const delta of [-.2, .2]) {
    const isReciprocal = parameter === 'chestFrequency' || parameter === 'shardEfficiency';
    const next = parameter === 'enemyGrowthBps' ? scale + Math.round((prior - scale) * (1 + delta)) :
      isReciprocal ? Math.max(1, Math.round(prior / (1 + delta))) : Math.round(prior * (1 + delta));
    const config = { ...fD };
    const options = {};
    if (parameter === 'enemyGrowthBps') options.enemyGrowthBps = next;
    else if (parameter === 'chestFrequency') config.dropEveryTicks = next;
    else if (parameter === 'shardEfficiency') config.shardPrice = next;
    else config[parameter] = next;
    const [row] = simulate(config, 30, [365 * day], { scenario: 'SENSITIVITY', model: 'F-D' }, options);
    sensitivity.push({
      model: 'F-D', elapsed_days: 365, daily_active_min: 30, parameter, change_pct: delta * 100,
      previous_input: prior, next_input: next, effective_change_pct: round(100 * (isReciprocal ? prior / next - 1 :
        parameter === 'enemyGrowthBps' ? (next - scale) / (prior - scale) - 1 : next / prior - 1), 2),
      best_stage: row.best_stage, best_stage_delta: row.best_stage - reference.best_stage,
      balance: row.permanent_balance, balance_delta: row.permanent_balance - reference.permanent_balance,
      vertical_level: row.vertical_level, level_delta: row.vertical_level - reference.vertical_level,
      coverage: row.artifact_coverage, coverage_delta: round(row.artifact_coverage - reference.artifact_coverage),
      combat_multiplier_bps: row.combat_multiplier_bps, combat_delta_bps: row.combat_multiplier_bps - reference.combat_multiplier_bps,
      max_hired: row.max_hired_per_run, longest_record_stall_active_s: row.longest_new_record_stall_active_s,
      rebirths: row.rebirths
    });
  }
}

save('COLLECTION-SIMULATION.csv', collectionScenarios());
save('LONG-TERM-SIMULATION-RESULTS.csv', results);
save('RETURN-STRATEGY-RESULTS.csv', returns);
save('SENSITIVITY-ANALYSIS.csv', sensitivity);
console.log('Generated 18 collection, ' + results.length + ' growth, ' + returns.length + ' return and ' + sensitivity.length + ' sensitivity rows.');
