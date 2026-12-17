const daySeconds = 86400;
const m = 1e6;
const gb = 1e9;
const days = 30;
const priced = (v, included, perMillion) => Math.max(0, v - included) / m * perMillion;
const profiles = config => [
  { profile: 'LIGHT_THIN', attempts: 1, replayFraction: 0, replayMs: 0, storage: 'best', queue: false, objects: false, poll: 1 },
  { profile: 'INDEX_SAMPLE', attempts: 2, replayFraction: .15, replayMs: config.replayCpuMs10, storage: 'best', queue: true, objects: false, poll: 1 },
  { profile: 'INDEX_FULL_10', attempts: 2, replayFraction: 1, replayMs: config.replayCpuMs10, storage: 'all', queue: true, objects: false, poll: 1 },
  { profile: 'INDEX_FULL_20', attempts: 2, replayFraction: 1, replayMs: config.replayCpuMs20, storage: 'all', queue: true, objects: false, poll: 1 },
  { profile: 'PEAK_DO_20', attempts: 3, replayFraction: 1, replayMs: config.replayCpuMsStress, storage: 'all', queue: true, objects: true, poll: 4 }
];

export function estimate(config, dau, participation, profile) {
  const { attempts, replayFraction, replayMs, storage, queue, objects, poll } = profile;
  const participants = dau * participation;
  const started = participants * attempts;
  const submits = started * config.attemptFinish;
  const claims = participants * config.rewardClaims;
  const replayed = submits * replayFraction;
  const replaysWithRetries = replayed * (1 + config.queueRetry);
  const queueMessages = queue ? replayed : 0;
  const queueOps = queueMessages * (3 + config.queueRetry);
  const consumerCalls = queue ? replaysWithRetries / 4 : 0;
  const publicViews = participants * config.listingViews * poll;
  const closeBatches = Math.ceil(participants / 500);
  const ingress = (dau * .30 + started + submits + publicViews + claims) * config.networkMultiplier;
  const requests = ingress + consumerCalls + closeBatches + 24;
  const d1Read = started * 2 + submits * 3 + publicViews * 6 + claims * 2 + participants * 2 + replayed * 2;
  const d1Write = started * 2 + submits * 4 + participants * 4 + claims * 3 + replayed * 2;
  const indexedRows = started * .18 + submits * .22 + participants * .38 + claims * .15;
  const d1Gb = indexedRows * config.dataRetentionDays * 1000 / gb;
  // The full window retains every submitted proof; best-only retains one proof per ranked player
  // plus the remainder selected for review, while preserving all attempt metadata in D1.
  const storedProofs = storage === 'best' ? Math.min(submits, participants + replayed) : submits;
  const r2Gb = storedProofs * config.proofAverageBytes * config.proofRetentionDays / gb;
  const r2A = submits * days;
  // Superseded best-only proofs are retired via lifecycle/deletion; GET counts validation reads.
  const r2B = replaysWithRetries * days;
  const cpuMsDay = requests * config.apiCpuMs + replaysWithRetries * replayMs;
  const logs = requests * config.logSample;
  const logGbDay = logs * config.logBytes / gb;
  const doRequests = objects ? started + submits + claims : 0;
  const doGbs = doRequests * .012 * .128;
  const doRowsRead = doRequests * 2;
  const doRowsWritten = doRequests;
  const doStorageGb = doRowsWritten * 30 * .000000128;
  const dbShards = Math.max(1, Math.ceil(d1Gb / .5));
  const ratios = [
    ['workers_requests', requests / 100000], ['d1_rows_read', d1Read / 5000000], ['d1_rows_written', d1Write / 100000],
    ['d1_total_storage', d1Gb / 5], ['d1_shards_capacity', dbShards / 10], ['queue_operations', queueOps / 10000],
    ['r2_storage_month', r2Gb / 10], ['r2_a_month', r2A / 1e6], ['r2_b_month', r2B / 1e7],
    ['worker_logs_ingest', logGbDay / .5],
    ['do_requests', doRequests / 100000], ['do_duration', doGbs / 13000],
    ['do_storage_reads', doRowsRead / 5000000], ['do_storage_writes', doRowsWritten / 100000], ['do_storage_total', doStorageGb / 5]
  ].sort((a, b) => b[1] - a[1]);
  const highest = ratios[0];
  const cpuOver = replayMs + config.apiCpuMs > 10;
  const worker = 5 + priced(requests * days, 1e7, .30) + priced(cpuMsDay * days, 30e6, .02);
  const d1 = priced(d1Read * days, 25e9, .001) + priced(d1Write * days, 50e6, 1) + Math.max(0, d1Gb - 5) * .75;
  const queues = priced(queueOps * days, 1e6, .40);
  const r2 = Math.max(0, Math.ceil(r2Gb) - 10) * config.r2StorageGbPrice
    + Math.max(0, Math.ceil(r2A / m) - 1) * 4.50 + Math.max(0, Math.ceil(r2B / m) - 10) * .36;
  const logsUsd = Math.max(0, logGbDay * days - 50) * .25 + Math.max(0, logGbDay * 7 - 10) * .10;
  const durableUsd = Math.ceil(Math.max(0, doRequests * days - m) / m) * .15
    + Math.ceil(Math.max(0, doGbs * days - 400000) / m) * 12.50
    + priced(doRowsRead * days, 25e9, .001) + priced(doRowsWritten * days, 50e6, 1) + Math.max(0, doStorageGb - 5) * .20;
  // A zero-use DO should accrue no duration.
  const doCost = objects ? durableUsd : 0;
  const paid = worker + d1 + queues + r2 + logsUsd + doCost;
  const peakSubmit = submits * config.peakFraction / config.peakSeconds;
  return {
    profile: profile.profile, currency: 'USD', priced_days: days, dau, participation, participants, attempts_assumed: attempts,
    storage, started_day: started, submits_day: submits, claim_day: claims, views_day: publicViews,
    replay_fraction: replayFraction, replay_ms_case: replayMs, replayed_day: replayed, requests_day: requests,
    requests_month: requests * days, avg_request_per_second: requests / daySeconds, cpu_ms_day: cpuMsDay,
    cpu_ms_month: cpuMsDay * days, d1_read_rows_day: d1Read, d1_write_rows_day: d1Write,
    d1_read_rows_month: d1Read * days, d1_write_rows_month: d1Write * days, d1_hot_gb: d1Gb,
    min_free_db_shards_capacity_only: dbShards, min_paid_db_shards_capacity_only: Math.max(1, Math.ceil(d1Gb / 10)),
    proof_avg_bytes: config.proofAverageBytes, r2_hot_gb: r2Gb, r2_a_month: r2A, r2_b_month: r2B,
    queue_ops_day: queueOps, queue_ops_month: queueOps * days, do_requests_day: doRequests, do_gbs_day: doGbs, do_storage_gb: doStorageGb,
    logs_events_day: logs, logs_gb_day: logGbDay, logs_gb_month: logGbDay * days, logs_retained_gb: logGbDay * 7,
    peak_submits_per_sec_15m: peakSubmit,
    peak_replay_cpu_cores_equivalent: peakSubmit * replayFraction * (1 + config.queueRetry) * replayMs / 1000,
    top_free_volume_constraint: highest[0], constraint_share: highest[1], free_volume_fits: Number(highest[1] <= 1),
    assumed_cpu_exceeds_free: Number(cpuOver), worker_usd: worker, d1_usd: d1, queue_usd: queues, r2_usd: r2,
    logs_usd: logsUsd, do_usd: doCost, paid_usd_month: paid, conditional_budget_usd: !cpuOver && highest[1] <= 1 ? 0 : paid
  };
}

export function serverRows(config) {
  return profiles(config).flatMap(profile => config.dau.flatMap(dau => config.participation.map(rate => estimate(config, dau, rate, profile))));
}
