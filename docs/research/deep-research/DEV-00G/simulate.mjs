import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rerollRows } from './reroll-model.mjs';

const root = new URL('./', import.meta.url);
const destination = process.argv[2] ?? fileURLToPath(root);
const csv = (line) => Array.from(line.matchAll(/"((?:[^"]|"")*)"/g), ([, cell]) => cell.replaceAll('""', '"'));
const inputs = new Map(readFileSync(new URL('REVENUE-SIMULATION-INPUTS.csv', root), 'utf8').trim().split(/\r?\n/).slice(1)
  .map(line => { const [section, name, value] = csv(line); return [section + '/' + name, value]; }));
const get = (section, name) => {
  const v = inputs.get(section + '/' + name);
  assert.ok(v != null, section + '/' + name);
  return v;
};
const scalar = (section, name) => Number(get(section, name));
const vector = (section, name) => get(section, name).split(' ').map(Number);
const months = vector('long', 'months');
const days = scalar('period', 'days_per_month');
const fee = vector('iap', 'effective_fee')[0];
const jpyPerUsd = scalar('long', 'jpy_per_usd_assumption');
const round = n => Number(n.toFixed(6));
const million = 1e6;
const gigabyte = 1e9;
const excess = (value, included, charge) => Math.max(0, value - included) / million * charge;
const a = name => scalar('ad', name);
const n = name => scalar('server', name);
const values = new Map();

function append(section, row) {
  const group = values.get(section) ?? [];
  group.push({ section, ...row });
  values.set(section, group);
}

function save(name, rows) {
  const columns = [...new Set(rows.flatMap(Object.keys))];
  const pack = cells => cells.map(cell => '"' + String(cell ?? '').replaceAll('"', '""') + '"').join(',');
  writeFileSync(join(destination, name), [pack(columns), ...rows.map(row => pack(columns.map(key => row[key]))), ''].join('\n'));
}

function adMetrics(dau, offers, participation, removed, ecpm) {
  const reach = dau * (1 - removed) * participation * days;
  const requests = reach * offers;
  const matched = requests * a('match');
  const shown = matched * a('show');
  const valid = shown * a('valid');
  return { requests, matched, shown, valid, ad: valid / 1000 * ecpm, alreadyValid: reach * offers / 1000 * ecpm };
}

function sale(gross, feeShare) {
  const refund = gross * scalar('iap', 'refund_ratio');
  const afterRefund = gross - refund;
  const preTax = afterRefund / (1 + scalar('iap', 'assumed_tax_in_price'));
  const tax = afterRefund - preTax;
  const platform = preTax * feeShare;
  return { gross, refund, tax, fee: platform, net: preTax - platform };
}

function server(dau, adCompletions, purchaseEvents, cpuMs) {
  const entitlementReads = dau * n('entitlement_reads_per_dau');
  const reconcile = adCompletions * n('extra_worker_read_for_ad');
  // Queue consumers run one Worker per modeled batch of 20 messages.
  const billingWorkers = (adCompletions + purchaseEvents) / 20;
  const reqDay = entitlementReads + adCompletions + reconcile + purchaseEvents + billingWorkers;
  const readDay = entitlementReads + reconcile + adCompletions * n('d1_read_rows_per_ad') + purchaseEvents * n('d1_read_rows_per_purchase');
  const writeDay = adCompletions * n('d1_write_rows_per_ad') + purchaseEvents * n('d1_write_rows_per_purchase');
  const hotGb = (adCompletions * n('hot_bytes_per_ad') + purchaseEvents * n('hot_bytes_per_purchase')) * n('hot_retention_days') / gigabyte;
  const archiveGb = reqDay * n('error_log_ratio') * n('error_log_bytes') * n('archive_days') / gigabyte;
  const queueDay = (adCompletions + purchaseEvents) * n('queue_operations_per_message');
  const requests = reqDay * days;
  const cpu = requests * cpuMs;
  const r2 = Math.max(0, archiveGb - 10) * n('r2_usd_storage_2027')
    + excess(n('r2_class_a_per_month'), 1e6, 4.5) + excess(n('r2_class_b_per_month'), 10e6, .36);
  const paid = 5 + excess(requests, 1e7, .30) + excess(cpu, 30e6, .02)
    + excess(readDay * days, 25e9, .001) + excess(writeDay * days, 50e6, 1)
    + Math.max(0, hotGb - 5) * .75 + excess(queueDay * days, 1e6, .40) + r2;
  const freeFits = reqDay <= n('limits_workers_req_free_day') && cpuMs <= n('limits_workers_cpu_free_ms')
    && readDay <= n('limits_d1_read_free_day') && writeDay <= n('limits_d1_write_free_day')
    && hotGb <= n('limits_d1_per_db_free_gb') && hotGb <= n('limits_d1_storage_free_account_gb')
    && queueDay <= n('limits_queue_free_ops_day') && r2 === 0;
  return { reqDay, requests, readDay, writeDay, hotGb, archiveGb, queueDay, cpu, freeFits,
    paid, budget: freeFits ? 0 : paid, minPaidDb: Math.max(1, Math.ceil(hotGb / n('limits_d1_per_db_paid_gb'))) };
}

const modes = ['low', 'base', 'high'];
const ecpms = vector('ad', 'ecpm_jpy');
const baseEcpm = ecpms[1];
const daus = vector('ad', 'dau');
const adCases = vector('ad', 'shows_or_requests_per_viewer_day');
for (const dau of daus) {
  for (const offers of adCases) {
    for (const [i, eCPM] of ecpms.entries()) {
      const removal = a('removed_dau_share');
      const participation = a('participation');
      const x = adMetrics(dau, offers, participation, removal, eCPM);
      append('AD_MONTH', {
        currency: 'JPY', period_days: days, case: modes[i], dau, offers_per_viewer_day: offers, participation_share: participation,
        removal_share: removal, ecpm_jpy: eCPM, match_rate: a('match'), show_rate: a('show'), valid_fraction: a('valid'),
        requests: x.requests, matched_requests: x.matched, shown_impressions: x.shown, valid_impressions: x.valid,
        request_path_ad_jpy: x.ad, given_valid_impressions_ad_jpy: x.alreadyValid
      });
    }
  }
  const x = adMetrics(dau, 3, a('participation'), a('removed_dau_share'), baseEcpm);
  for (const cpuMs of vector('server', 'cpu_ms')) {
    const purchases = dau * n('verified_purchase_events_per_dau');
    const completions = x.valid / days * n('reward_completion');
    const cost = server(dau, completions, purchases, cpuMs);
    append('SERVER_MONTH', { currency: 'USD', period_days: days, dau, ad_completions_day: completions, purchase_events_day: purchases,
      requests_day: cost.reqDay, requests: cost.requests, d1_reads_day: cost.readDay, d1_reads_month: cost.readDay * days,
      d1_writes_day: cost.writeDay, d1_writes_month: cost.writeDay * days, d1_hot_gb: cost.hotGb,
      queue_ops_day: cost.queueDay, queue_ops_month: cost.queueDay * days, cpu_ms_per_request: cpuMs, cpu_ms_month: cost.cpu,
      r2_log_gb: cost.archiveGb, free_fits_assumptions: Number(cost.freeFits), min_paid_d1_databases_capacity_only: cost.minPaidDb,
      paid_quote_usd: cost.paid, server_expense_usd: cost.budget, server_expense_jpy: cost.budget * jpyPerUsd });
  }
}

for (const market of ['JP', 'KR', 'US', 'OTHER']) {
  for (const dau of daus) {
    for (const [i, ecpm] of vector('ad', 'market_' + market + '_jpy').entries()) {
      const ads = adMetrics(dau, 3, a('participation'), a('removed_dau_share'), ecpm);
      append('AD_MARKET_MONTH', { currency: 'JPY', market, case: modes[i], dau, period_days: days, offers_per_viewer_day: 3,
        participation_share: a('participation'), removal_share: a('removed_dau_share'), ecpm_jpy: ecpm,
        valid_impressions: ads.valid, request_path_ad_jpy: ads.ad });
    }
  }
}

for (const mau of vector('iap', 'mau')) {
  for (const conversion of vector('iap', 'conversion')) {
    for (const arppu of vector('iap', 'arppu_jpy')) {
      for (const effectiveFee of vector('iap', 'effective_fee')) {
        const payers = mau * conversion;
        const iap = sale(payers * arppu, effectiveFee);
        append('IAP_MONTH', { currency: 'JPY', period_days: days, mau, conversion, arppu_jpy: arppu,
          payers, effective_fee: effectiveFee, iap_gross_jpy: iap.gross, refund_jpy: iap.refund, indirect_tax_jpy: iap.tax,
          platform_fee_jpy: iap.fee, iap_net_jpy: iap.net, assumed_tax_rate: scalar('iap', 'assumed_tax_in_price') });
      }
    }
  }
}

for (const price of vector('removal', 'price_jpy')) {
  for (const retentionDays of vector('removal', 'days')) {
    for (const [i, ecpm] of ecpms.entries()) {
      for (const buyerShare of vector('removal', 'buyer_share')) {
        const iap = sale(price, fee);
        const dailyAdsForgone = scalar('removal', 'buyers_prior_valid_ads_day') * ecpm / 1000;
        const dailyCost = scalar('removal', 'estimated_fulfillment_jpy_day');
        const lift = scalar('removal', 'extra_retention_ratio');
        const loss = dailyAdsForgone * retentionDays;
        const operatingCost = dailyCost * retentionDays;
        const addedDays = retentionDays * lift;
        const extraNet = addedDays / days * scalar('removal', 'month_extra_non_removal_net_jpy') - addedDays * dailyCost;
        const breakEven = iap.net / (dailyAdsForgone + dailyCost);
        append('REMOVAL_COHORT', { currency: 'JPY', case: modes[i], price_jpy: price, retention_days: retentionDays,
          ecpm_jpy: ecpm, buyer_share: buyerShare, cohort_users: 1000, cohort_buyers: 1000 * buyerShare,
          effective_fee: fee, refund_jpy: iap.refund, indirect_tax_jpy: iap.tax, platform_fee_jpy: iap.fee, removal_net_jpy: iap.net,
          ad_loss_jpy_per_buyer: loss, replacement_cost_jpy_per_buyer: operatingCost, break_even_days: breakEven,
          incremental_retention_days: addedDays, incremental_retention_net_jpy: extraNet,
          net_vs_keep_ads_jpy_per_buyer: iap.net - loss - operatingCost,
          net_vs_keep_ads_including_retention_jpy_per_1000: (iap.net - loss - operatingCost + extraNet) * buyerShare * 1000 });
      }
    }
  }
}

const modelNames = get('long', 'models').split(' ');
const curveNames = get('long', 'curves').split(' ');
for (const [index, model] of modelNames.entries()) {
  for (const curve of curveNames) {
    let activeOwners = 0;
    let totalRemovals = 0;
    const running = { ad: 0, other: 0, removal: 0, payout: 0, fee: 0, refund: 0, tax: 0, server: 0, account: 0, replacement: 0 };
    for (let month = 1; month <= Math.max(...months); month++) {
      const m = month - 1;
      const factors = { KEEP: 1, STABILIZE: 1.08 ** Math.min(5, m) * 1.01 ** Math.min(6, Math.max(0, m - 5)),
        DECLINE: Math.max(.18, .97 ** m), UPDATE: 1.025 ** m * (month % 6 === 0 ? 1.08 : 1) };
      const dau = Math.round(scalar('long', 'initial_dau') * factors[curve]);
      const mau = dau * scalar('long', 'mau_to_dau');
      const carry = Math.min(mau, activeOwners * scalar('long', 'existing_owner_carry'));
      const newOwners = (mau - carry) * vector('long', 'monthly_removal_sale_rate')[index];
      activeOwners = carry + newOwners;
      totalRemovals += newOwners;
      const otherPayers = mau * vector('long', 'iap_conversion')[index];
      const other = sale(otherPayers * vector('long', 'iap_arppu_jpy')[index], fee);
      const removal = sale(newOwners * 1980, fee);
      const avgRemoval = (carry + newOwners / 2) / mau;
      const ads = adMetrics(dau, vector('long', 'offer_requests')[index], vector('long', 'participation')[index], avgRemoval, baseEcpm);
      const completions = ads.valid / days * n('reward_completion');
      const serverExpense = server(dau, completions, (newOwners + otherPayers) / days * 1.1, 5).budget * jpyPerUsd;
      const accountExpense = (month % 12 === 1 ? scalar('long', 'apple_annual_usd') : 0)
        + (month === 1 ? scalar('long', 'play_once_usd') : 0);
      const monthly = { ad: ads.ad, other: other.gross, removal: removal.gross, payout: ads.ad + other.net + removal.net,
        fee: other.fee + removal.fee, refund: other.refund + removal.refund, tax: other.tax + removal.tax, server: serverExpense,
        account: accountExpense * jpyPerUsd, replacement: dau * avgRemoval * days * scalar('removal', 'estimated_fulfillment_jpy_day') };
      for (const key of Object.keys(running)) running[key] += monthly[key];
      if (!months.includes(month)) continue;
      append('LONG_CUMULATIVE', { currency: 'JPY', case: curve, model, period_days: month * days, month, dau, mau,
        active_removal_owners: activeOwners, cumulative_removal_sales: totalRemovals, removal_share: avgRemoval,
        valid_impressions_last_month: ads.valid, ad_jpy: running.ad, iap_gross_jpy: running.other, removal_gross_jpy: running.removal,
        all_gross_jpy: running.ad + running.other + running.removal, refund_jpy: running.refund, indirect_tax_jpy: running.tax,
        platform_fee_jpy: running.fee, net_receipts_jpy: running.payout, server_expense_jpy: running.server,
        developer_accounts_jpy: running.account, removal_replacement_cost_jpy: running.replacement,
        pretax_operating_jpy: running.payout - running.server - running.account - running.replacement,
        effective_fee: fee, assumed_tax_rate: scalar('iap', 'assumed_tax_in_price') });
    }
  }
}

const combined = [...values.values()].flat().map(row => Object.fromEntries(Object.entries(row).map(([k, v]) => [k, typeof v === 'number' ? round(v) : v])));
const reroll = rerollRows({ scalar, vector });
save('REVENUE-SIMULATION-RESULTS.csv', combined);
save('AD-REROLL-RESULTS.csv', reroll);
console.log('Generated ' + combined.length + ' revenue/cost and ' + reroll.length + ' reroll rows.');
