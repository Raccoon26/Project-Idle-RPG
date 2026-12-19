export function missionReward(cfg, duration, support = 0) {
  return Math.floor((cfg.expeditionBaseYield + cfg.expeditionSqrtYield * Math.sqrt(duration / 5)) * (1 + support));
}

// A 30-day synthetic schedule: visits open and close, rewards may accumulate until a visit.
export function expeditionRows(cfg) {
  const rows = [];
  const horizon = cfg.expeditionDays * 1440;
  for (const minutes of cfg.minutes) for (const visits of cfg.visits) {
    const visitEvents = [];
    for (let day = 0; day < cfg.expeditionDays; day++) for (let i = 0; i < visits; i++) {
      const start = day * 1440 + Math.floor(i * 1440 / visits);
      visitEvents.push(start, start + Math.floor(minutes / visits));
    }
    for (const duration of cfg.expeditionDurations) for (const slots of cfg.expeditionSlots) {
      for (const policy of ['MANUAL', 'AUTO_DAILY_8H']) {
        let totals = { started: 0, completed: 0, claimed: 0, pending: 0, busy_minutes: 0, ongoing: 0 };
        for (let index = 0; index < slots; index++) {
          let finish = Infinity, pending = 0, i = 0, approved = -1, used = 0, time = 0;
          const start = t => {
            totals.started++;
            totals.busy_minutes += Math.min(duration, horizon - t);
            used += duration;
            finish = t + duration;
          };
          while (i < visitEvents.length || finish <= horizon) {
            const nextVisit = visitEvents[i] ?? Infinity;
            time = Math.min(nextVisit, finish);
            if (time >= horizon) { if (finish === horizon) { totals.completed++; pending++; finish = Infinity; } break; }
            const day = Math.floor(time / 1440);
            if (finish === time) { totals.completed++; pending++; finish = Infinity; }
            if (nextVisit === time) {
              while (visitEvents[i] === time) i++;
              totals.claimed += pending;
              pending = 0;
              if (approved !== day) { approved = day; used = 0; }
              if (finish === Infinity) start(time);
            } else if (policy === 'AUTO_DAILY_8H' && approved === day && finish === Infinity
              && used + duration <= cfg.autoMinutesPerDay) start(time);
          }
          totals.pending += pending;
          totals.ongoing += Number(finish < Infinity);
        }
        const reward = missionReward(cfg, duration);
        rows.push({ policy, minutes_per_day: minutes, visits_per_day: visits, duration_minutes: duration, slots,
          days: cfg.expeditionDays, team_size: cfg.expeditionTeamSize, ...totals,
          success_probability: cfg.expeditionSuccess, success_reward: reward,
          expected_claimed_reward: totals.claimed * cfg.expeditionSuccess * reward,
          expected_pending_reward: totals.pending * cfg.expeditionSuccess * reward,
          expected_xp_claimed: totals.claimed * cfg.expeditionSuccess * Math.floor(reward / 2),
          occupied_hero_minutes: totals.busy_minutes * cfg.expeditionTeamSize });
      }
    }
  }
  return rows;
}
