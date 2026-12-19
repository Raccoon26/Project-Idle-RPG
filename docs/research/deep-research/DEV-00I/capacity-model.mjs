const round = v => Math.round(v*1e6)/1e6;
export function capacity(cfg) {
  const rows=[];
  for (const catalog of cfg.heroCatalogSizes) for (const hero of cfg.heroBattleSlots)
    for (const cap of [...cfg.heroOwnedCaps,'dynamic']) for(const model of ['A','B','C','D']) {
      const rosterCap=cap==='dynamic'?Math.min(1000,Math.max(20,Math.ceil(1.25*catalog))):cap;
      const owned=Math.floor(.8*rosterCap), support=model==='D'?Math.min(2,hero):0;
      const ordinary=model==='A'?50-hero:model==='C'?50-3*hero:50;
      const power=3.5*hero;
      rows.push({model,catalog,cap_mode:cap,roster_cap:rosterCap,owned,hero,ordinary,support,
        definition_bytes:700*catalog,account_bytes:2048+720*owned,battle_memory_bytes:3500*ordinary+5000*hero+1200*support,
        entity_evals_per_second_10hz:10*(ordinary+5*hero+support),entity_evals_per_second_20hz:20*(ordinary+5*hero+support),
        hero_power_share:round(power/(ordinary+power)),hero_replay_increment_ms:round(6000*(hero*.00035+support*.0001))});
    }
  return rows;
}
export function progression() {
  const rows=[];
  for (const model of ['A','B','C','D','E']) for(const requested of [1,10,20,40,60,80,100]){
    const L=model==='D'?Math.min(60,requested):requested;
    const skill=Math.min(10,Math.floor((L-1)/10));
    let power;
    if(model==='A') power=1+.035*(L-1);
    if(model==='B') power=1.045**(L-1);
    if(model==='C') power=1+3*(L-1)/(L+24);
    if(model==='D') power=1+.052*(L-1);
    if(model==='E') power=1+.018*(L-1)+.05*skill;
    rows.push({model,requested_level:requested,effective_level:L,power_multiplier:round(power),
      cumulative_gold:8*(L-1)+L*(L-1),cumulative_xp:20*(L-1)+2*L*(L-1),
      horizontal_choices:model==='D'||model==='E'?skill:0});
  }
  return rows;
}
export function server(cfg) {
  const rows=[];
  for(const dau of cfg.dau) for(const catalog of cfg.heroCatalogSizes) for(const profile of ['LOCAL_BACKUP','AUTHORITATIVE_D1','HYBRID']){
    const owned=Math.min(100,catalog), accountBytes=2048+720*owned, mau=dau*cfg.accountMauPerDau;
    const requests=Math.ceil(2.3*cfg.networkRetry*dau), reads=requests*(profile==='LOCAL_BACKUP'?2:profile==='HYBRID'?6:10);
    const writes=Math.ceil(requests*(profile==='LOCAL_BACKUP'?.4:profile==='HYBRID'?1:3));
    const d1Bytes=mau*(profile==='LOCAL_BACKUP'?2048:profile==='HYBRID'?Math.ceil(accountBytes*.35):accountBytes);
    const r2Bytes=profile==='AUTHORITATIVE_D1'?0:mau*accountBytes;
    const r2A=profile==='AUTHORITATIVE_D1'?0:30*dau, r2B=profile==='AUTHORITATIVE_D1'?0:60*dau;
    const reqMonth=30*requests,cpuMonth=cfg.workerCpuMs*reqMonth;
    const d1GB=d1Bytes/cfg.byteGb,r2GB=r2Bytes/cfg.byteGb;
    const free= requests<=100000 && cfg.workerCpuMs<=10 && reads<=5000000 && writes<=100000 &&
      d1GB<=5 && Math.ceil(d1GB/.5)<=10 && r2GB<=10 && r2A<=1000000 && r2B<=10000000;
    const workers=5+Math.max(0,reqMonth-10e6)/1e6*.3+Math.max(0,cpuMonth-30e6)/1e6*.02;
    const d1=Math.max(0,reads*30-25e9)/1e6*.001+Math.max(0,writes*30-50e6)/1e6+Math.max(0,d1GB-5)*.75;
    const r2=Math.ceil(Math.max(0,r2GB-10))*.015+Math.ceil(Math.max(0,r2A-1e6)/1e6)*4.5+Math.ceil(Math.max(0,r2B-10e6)/1e6)*.36;
    rows.push({profile,dau,catalog,owned,mau,account_bytes:accountBytes,api_requests_day:requests,
      cpu_ms_per_request:cfg.workerCpuMs,d1_read_rows_day:reads,d1_write_rows_day:writes,d1_gb:round(d1GB),
      d1_free_shards_min:Math.max(1,Math.ceil(d1GB/.5)),d1_paid_shards_min:Math.max(1,Math.ceil(d1GB/10)),
      r2_gb:round(r2GB),r2_class_a_month:r2A,r2_class_b_month:r2B,
      sync_bytes_day:requests*cfg.deltaBytes,free_volume_candidate:free?'YES':'NO',
      workers_paid_usd:round(workers),d1_paid_usd:round(d1),r2_paid_usd_2026:round(r2),
      combined_paid_usd:round(workers+d1+r2),estimated_minimum_usd:free?0:round(workers+d1+r2)});
  }
  return rows;
}
export function boundaries() {
  const result=[];
  const test=(id,description,actual,expected)=>result.push({id,description,actual,expected,pass:actual===expected?'PASS':'FAIL'});
  const placements=new Set(), ledger=new Set(), bank={xp:120}, mission={state:'active',award:7};
  const place=id=>{if(placements.has(id))return false;placements.add(id);return true;};
  const claim=key=>{if(mission.state!=='completed'||ledger.has(key))return 0;ledger.add(key);mission.state='claimed';return mission.award;};
  const inherit=(key,xp)=>{if(ledger.has(key)||xp>bank.xp)return 0;ledger.add(key);bank.xp-=xp;return xp;};
  test('I-BND-01','exclusive battle or expedition',place('hero')&& !place('hero'),true);
  test('I-BND-02','uncompleted mission claim',claim('mission'),0);
  mission.state='completed';
  test('I-BND-03','idempotent reward',claim('mission')+claim('mission'),7);
  test('I-BND-04','idempotent inheritance',inherit('inheritance',100)+inherit('inheritance',100),100);
  test('I-BND-05','conserved XP',bank.xp,20);
  test('I-BND-06','no overdraft',inherit('other',21),0);
  const snapshot=(rules, account)=>JSON.stringify({seed:rules.seed,hero:rules.hero,level:rules.level,skin:account.skin});
  const rules={seed:42,hero:'common',level:1};
  test('I-BND-07','fixed competition ignores account bonuses',snapshot(rules,{level:60,paid:true,skin:'standard'}),snapshot(rules,{level:1,paid:false,skin:'standard'}));
  return result;
}
