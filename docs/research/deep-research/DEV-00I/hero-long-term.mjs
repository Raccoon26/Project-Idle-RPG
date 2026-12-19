import { mix, rng } from './summon-model.mjs';
import { missionReward } from './expedition-model.mjs';

const round = n => Math.round(n * 1e6) / 1e6;
const cost = level => 8 + 2 * level;
const requiredXp = level => 20 + 4 * level;
const cohorts = {
  new_free: { initial: 1, level: 1, extraCredit: 0, paidCredit: 0, training: 1, expedition: true, focus: 'balanced' },
  veteran_free: { initial: 10, level: 5, extraCredit: 0, paidCredit: 0, training: 1, expedition: true, focus: 'balanced' },
  optional_ad: { initial: 1, level: 1, extraCredit: .4, paidCredit: 0, training: 1, expedition: true, focus: 'balanced' },
  paying: { initial: 1, level: 1, extraCredit: 0, paidCredit: .8, training: 1.25, expedition: true, focus: 'balanced' },
  collector: { initial: 1, level: 1, extraCredit: .5, paidCredit: 0, training: .85, expedition: true, focus: 'breadth' },
  optimizer: { initial: 1, level: 1, extraCredit: 0, paidCredit: 0, training: 1.2, expedition: false, focus: 'power' }
};
function rare(id) { return id % 5 === 4; }
function strength(unit) { return (rare(unit.type) ? 1.15 : 1) * (1.5 + Math.min(unit.level - 1, 59) * .052); }
function sum(a, f) { return a.reduce((s, x) => s + f(x), 0); }

export function longTermRows(cfg) {
  const rows = [];
  for (const life of cfg.lifecycle) for (const [u, type] of cfg.types.entries()) for (const minutes of cfg.minutes) {
    const policy = cohorts[type];
    const rand = rng(mix(cfg.seed, u * 1000 + minutes));
    const missionRand = rng(mix(cfg.seed, u * 1000 + minutes + 50000));
    const all = [];
    const codex = new Set();
    let nextId = 0, pool = cfg.startCatalog;
    let draws = 0, newUnits = 0, acquiredRare = 0, rareDraws = 0, duplicate = 0, unclaimedCapacity = 0;
    let freeCredit = 0, paidCredit = 0, material = 0;
    let earned = 0, spent = 0, wallet = 0, retired = 0, deaths = 0, lostPaid = 0, inherited = 0, bank = 0, usedInheritance = 0;
    let retiredSupport = 0, expClaims = 0, expRewards = 0, expFailed = 0, injuries = 0;
    let firstCap = null, firstRareDay = null, maxLevelDay = null, bestPower = -1, bestDay = 0, bestStage = 0, maxInactive = 0;
    let lastNewDay = 0, longestNoNew = 0;
    function make(typeId, level, paid, initial = false) {
      const grant = life === 'I-E' && !initial ? Math.min(bank, 120) : 0;
      if (grant) { bank -= grant; inherited++; usedInheritance += grant; }
      const h = { id: nextId++, type: typeId, level, xp: grant, xpSpent: 0, tenure: 0, restUntil: 0, state: 'owned', paid };
      all.push(h); codex.add(typeId);
      return h;
    }
    for (let i = 0; i < policy.initial; i++) make(i, policy.level, false, true);
    function live() { return all.filter(h => h.state === 'owned'); }
    function drawHero(isPaid, day) {
      draws++;
      const rareTypes = [], normal = [];
      for (let id = 0; id < pool; id++) (rare(id) ? rareTypes : normal).push(id);
      const group = rand() < cfg.rareProbability ? rareTypes : normal;
      const picked = group[Math.floor(rand() * group.length)];
      if (rare(picked)) rareDraws++;
      const current = live();
      if (current.some(h => h.type === picked)) { duplicate++; material++; return; }
      if (current.length >= cfg.rosterCap) { unclaimedCapacity++; material++; return; }
      make(picked, 1, isPaid);
      newUnits++;
      lastNewDay = day;
      if (rare(picked)) { acquiredRare++; firstRareDay ??= day; }
    }
    for (let day = 1; day <= cfg.days.at(-1); day++) {
      if (day === cfg.expansionDay) pool = cfg.expandedCatalog;
      freeCredit += minutes / 30 + policy.extraCredit;
      paidCredit += policy.paidCredit;
      while (freeCredit + 1e-8 >= cfg.drawCost) { freeCredit -= cfg.drawCost; drawHero(false, day); }
      while (paidCredit + 1e-8 >= cfg.drawCost) { paidCredit -= cfg.drawCost; drawHero(true, day); }
      const active = live();
      if (active.length >= cfg.rosterCap) firstCap ??= day;
      const ready = active.filter(h => h.restUntil <= day);
      const combat = ready.sort((a,b) => {
        if (policy.focus === 'breadth') return a.level - b.level || a.tenure - b.tenure || a.id-b.id;
        if (policy.focus === 'power') return strength(b)-strength(a) || a.id-b.id;
        return b.level-a.level || Number(rare(b.type))-Number(rare(a.type)) || a.tenure-b.tenure || a.id-b.id;
      }).slice(0,cfg.battleSlots);
      const selected = new Set(combat.map(h => h.id));
      const candidates = policy.expedition ? ready.filter(h => !selected.has(h.id)).sort((a,b)=>a.level-b.level || a.id-b.id)
        .slice(0,cfg.expeditionTeamSize) : [];
      const expedition = candidates.length === cfg.expeditionTeamSize ? candidates : [];
      const produced = Math.floor(minutes * policy.training);
      wallet += produced; earned += produced;
      if (expedition.length === cfg.expeditionTeamSize) {
        expClaims++;
        if (missionRand() < cfg.expeditionSuccess) {
          const reward = missionReward(cfg,480,life === 'I-E' ? Math.min(4,retiredSupport)*.02 : 0);
          expRewards += reward; earned += reward; wallet += reward;
          for (const h of expedition) h.xp += Math.floor(reward/2);
        } else expFailed++;
      }
      for (const h of combat) { h.xp += Math.floor(minutes * 3 / Math.max(1,combat.length)); h.tenure++; }
      for (const h of [...combat,...expedition]) {
        while (h.level < cfg.maxLevel && h.xp >= requiredXp(h.level) && wallet >= cost(h.level)) {
          h.xp -= requiredXp(h.level);
          h.xpSpent += requiredXp(h.level);
          wallet -= cost(h.level); spent += cost(h.level); h.level++;
          if (h.level === cfg.maxLevel) maxLevelDay ??= day;
        }
      }
      for (const h of combat) {
        if (life === 'I-B' && h.tenure % 12 === 0) { h.restUntil = day + 3; injuries++; }
        if ((life === 'I-C' || life === 'I-D' || life === 'I-E') && h.tenure >= cfg.lifespanServiceDays) {
          if (life === 'I-D') { h.state = 'dead'; deaths++; lostPaid += Number(h.paid); }
          else {
            h.state = 'retired'; retired++;
            if (life === 'I-E') {
              retiredSupport++;
              const donated = Math.min(h.xp,120);
              h.xp -= donated;
              bank += donated;
            }
          }
        }
      }
      // Current day combat power was delivered before end-of-day retirement, next day selection excludes retirees.
      const combatPower = sum(combat,strength);
      const denominator = cfg.normalPower + combatPower;
      const stage = Math.max(0,Math.floor(Math.log(denominator/cfg.normalPower)/Math.log(1.035)));
      if (combatPower > bestPower + 1e-9) { bestPower = combatPower; bestDay = day; }
      bestStage = Math.max(bestStage,stage);
      longestNoNew = Math.max(longestNoNew,day-lastNewDay);
      maxInactive = Math.max(maxInactive,active.length-ready.length);
      if (cfg.days.includes(day)) {
        const remaining = live();
        rows.push({ lifecycle: life, cohort: type, active_minutes: minutes, day, initial_heroes: policy.initial,
          initial_level: policy.level, catalog: pool, summons: draws, acquired_new_instances: newUnits,
          acquired_total_instances: newUnits+policy.initial, roster_owned: remaining.length,
          ready_heroes: remaining.filter(h=>h.restUntil<=day).length, battle_deployed_today: combat.length, expedition_assigned_today: expedition.length,
          codex_unique: codex.size, average_level: remaining.length ? round(sum(remaining,h=>h.level)/remaining.length) : 0,
          highest_level: Math.max(0,...remaining.map(h=>h.level)), first_new_rare_day: firstRareDay ?? '', rare_acquired_instances: acquiredRare,
          rare_draw_fraction: draws ? round(rareDraws/draws) : 0, roster_cap: cfg.rosterCap, first_cap_day: firstCap ?? '',
          resource_earned: earned, resource_spent: spent, resource_balance: wallet, duplicates: duplicate,
          overflow_draws: unclaimedCapacity, exchange_credit_balance: material, retirements: retired, deaths, paid_instance_deaths_stress: lostPaid,
          injury_events: injuries, inheritances: inherited, inheritance_xp_spent: usedInheritance, inheritance_bank_xp: bank,
          expedition_claims: expClaims, expedition_failures: expFailed, expedition_reward: expRewards,
          hero_combat_power: round(combatPower), hero_share_of_total_power: round(combatPower/denominator),
          ordinary_power_share: round(cfg.normalPower/denominator), best_hero_power: round(bestPower), proxy_progress_index: stage,
          best_proxy_progress: bestStage, days_since_best_power: day-bestDay, first_level_cap_day: maxLevelDay ?? '',
          longest_days_without_new_instance: longestNoNew, max_resting_roster: maxInactive,
          horizontal_retired_support_slots: life === 'I-E' ? Math.min(4,retiredSupport) : 0 });
      }
    }
  }
  return rows;
}
