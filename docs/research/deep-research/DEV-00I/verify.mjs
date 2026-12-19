import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const here=path.dirname(fileURLToPath(import.meta.url));
const repo=path.resolve(here,'../../../..');
const required=[
  "README.md",
  "PRELIMINARY-COMPARISON.md",
  "HERO-SYSTEM-RESEARCH.md",
  "HERO-RULE-MATRIX.csv",
  "HERO-FEATURE-MATRIX.csv",
  "CHARACTER-CLASSIFICATION.md",
  "NEW-HERO-SYSTEM-DESIGN.md",
  "HERO-CAPACITY-COMPARISON.md",
  "HERO-SLOT-STATE-MATRIX.csv",
  "HERO-ACQUISITION-MODELS.md",
  "HERO-SUMMON-PROBABILITY.md",
  "HERO-SUMMON-SIMULATION.csv",
  "HERO-PROGRESSION-MODELS.md",
  "HERO-ROLE-MATRIX.csv",
  "HERO-COMBAT-INTEGRATION.md",
  "HERO-SKILL-INTERACTIONS.md",
  "HERO-LIFECYCLE-MODELS.md",
  "HERO-RETIREMENT-AND-DEATH.md",
  "HERO-INHERITANCE-DESIGN.md",
  "HERO-EQUIPMENT-MODELS.md",
  "HERO-RESOURCE-ECONOMY.md",
  "EXPEDITION-DESIGN.md",
  "EXPEDITION-STATE-MACHINE.md",
  "EXPEDITION-REWARD-SIMULATION.csv",
  "HERO-RESET-PERSISTENCE-MATRIX.csv",
  "HERO-TIME-ATTACK-ISOLATION.md",
  "HERO-MONETIZATION-BOUNDARIES.md",
  "LONG-TERM-HERO-SIMULATION.md",
  "LONG-TERM-HERO-RESULTS.csv",
  "HERO-UI-REQUIREMENTS.md",
  "HERO-DATA-MODEL.md",
  "HERO-PERFORMANCE-ESTIMATION.md",
  "HERO-SERVER-COST-ESTIMATION.md",
  "HERO-INVARIANTS.md",
  "SOURCES.csv",
  "ASSUMPTIONS-AND-LIMITATIONS.md",
  "REQUIREMENTS-TRACEABILITY.csv",
  "USER-VERIFICATION.md",
  "FOLLOW-UP-RESEARCH.csv",
  "COVERAGE-AUDIT.md",
  "DEV-00I-COMPLETION.md"
];
const baseline='ca015ab6c5c20f4ea1636c2f510100b2507f3e28';
const counts={'HERO-SUMMON-SIMULATION.csv':240,'EXPEDITION-REWARD-SIMULATION.csv':672,
 'LONG-TERM-HERO-RESULTS.csv':960,'HERO-CAPACITY-RESULTS.csv':600,'HERO-PROGRESSION-RESULTS.csv':35,
 'HERO-SERVER-COST-RESULTS.csv':72,'HERO-BOUNDARY-TEST-RESULTS.csv':7};
const read=(file)=>fs.readFileSync(path.join(here,file),'utf8');
const config=JSON.parse(read('SIMULATION-INPUTS.json'));
const near=(a,b,tol=1.1e-6)=>assert(Math.abs(Number(a)-Number(b))<=tol,`expected ${a}≈${b}`);
function parse(raw,name){
  const result=[];
  let row=[],token='',quoted=false;
  for(let i=0;i<raw.length;i++){
    const c=raw[i];
    if(quoted){if(c==='"'){if(raw[i+1]==='"'){token+='"';i++;}else quoted=false;}else token+=c;}
    else if(c==='"'){assert(token==='','invalid quote '+name);quoted=true;}
    else if(c===','){row.push(token);token='';}
    else if(c==='\n'){row.push(token.replace(/\r$/,''));result.push(row);row=[];token='';}
    else if(c!=='\r')token+=c;
  }
  assert(!quoted,'unclosed quote '+name);
  if(row.length||token){row.push(token);result.push(row);}
  const keys=result.shift();
  assert(keys&&new Set(keys).size===keys.length,name+' header');
  return result.map((r,i)=>{assert.equal(r.length,keys.length,name+' row '+(i+2));return Object.fromEntries(keys.map((k,j)=>[k,r[j]]));});
}
const data={};
for(const f of fs.readdirSync(here).filter(f=>f.endsWith('.csv')))data[f]=parse(read(f),f);
const n=(r,k)=>Number(r[k]);
const unique=(rs,key)=>assert.equal(new Set(rs.map(key)).size,rs.length);
const check=(name,fn)=>{fn();console.log('PASS '+name);};
check('41 required deliverables and CSV widths',()=>{
  assert.equal(required.length,41);
  for(const f of required)assert(fs.statSync(path.join(here,f)).size>0,f);
  for(const [f,k] of Object.entries(counts))assert.equal(data[f].length,k,f);
});
check('source registry, scope, rules and links',()=>{
  const sources=data['SOURCES.csv'], rules=data['HERO-RULE-MATRIX.csv'];
  assert.equal(sources.length,30);assert.equal(rules.length,40);
  unique(sources,r=>r.id);unique(rules,r=>r.rule_id);
  for(const r of sources){assert.match(r.url,/^https:\/\//);assert(r.version_scope&&r.confidence&&r.checked_date==='2026-12-19');}
  for(const r of rules){for(const id of r.source_ids.split(' '))assert(sources.some(s=>s.id===id),id);assert(r.verification);}
  assert.equal(rules.filter(r=>r.status==='VERIFIED'||r.status==='CORROBORATED').length,30);
  let links=0,rows=0;
  for(const f of fs.readdirSync(here).filter(f=>f.endsWith('.md'))){
    for(const match of read(f).matchAll(/\]\(([^)]+)\)/g)){
      const link=match[1].split('#')[0];
      if(!link||/^https?:/.test(link))continue;
      assert(fs.existsSync(path.resolve(here,decodeURIComponent(link))),f+' missing '+link);links++;
    }
    let tableWidth=0;
    for(const line of read(f).split(/\r?\n/)){
      if(!line.startsWith('|')){tableWidth=0;continue;}
      const cols=line.split('|').slice(1,-1);
      assert(cols.every(c=>c.trim()),f+' empty table cell: '+line);
      if(tableWidth)assert.equal(cols.length,tableWidth,f+' inconsistent table width');
      tableWidth=cols.length;rows++;
    }
  }
  console.log('  local links '+links+', nonempty Markdown table rows '+rows);
});
check('legacy 25 features, 15 screens, 9 handoffs, R01–25 and OPS-CF-01',()=>{
  const readRepo=f=>fs.readFileSync(path.join(repo,f),'utf8');
  const a=readRepo('docs/research/deep-research/DEV-00A/FEATURE-MATRIX.csv');
  const b=readRepo('docs/research/deep-research/DEV-00B/SCREEN-MATRIX.csv');
  const matrix=data['HERO-FEATURE-MATRIX.csv'];
  const featureIds=new Set(matrix.map(r=>r.legacy_feature_id));
  const screenIds=new Set(matrix.flatMap(r=>r.legacy_screen_ids.split(' ')));
  for(let i=1;i<=25;i++){let id='FEATURE-HERO-'+String(i).padStart(3,'0');assert(a.includes(id)&&featureIds.has(id),id);}
  for(let i=1;i<=15;i++){let id='SCREEN-HERO-'+String(i).padStart(3,'0');assert(b.includes(id)&&screenIds.has(id),id);}
  assert.equal(featureIds.size,25);assert.equal(screenIds.size,15);
  for(const [phase,id] of [['A','I01'],['A','I02'],['B','I01'],['C','C-F06'],['D','D-F05'],['E','E-H04'],['F','F-H03'],['G','G-H02'],['H','H-H01']]){
    assert(readRepo('docs/research/deep-research/DEV-00'+phase+'/FOLLOW-UP-RESEARCH.csv').includes('"'+id+'"'));
    assert(read('PRELIMINARY-COMPARISON.md').includes(phase+' '+id),id);
  }
  const original=readRepo('docs/requirements/USER-REQUIREMENTS.md'),trace=data['REQUIREMENTS-TRACEABILITY.csv'];
  for(let i=1;i<=25;i++){let id='R'+String(i).padStart(2,'0');assert(original.includes(id)&&trace.some(r=>r.requirement_id===id),id);}
  assert(original.includes('OPS-CF-01')&&trace.some(r=>r.requirement_id==='OPS-CF-01'));
  assert(readRepo('AGENTS.md').includes('a221b95f7bbb9b9a3c4c50ceea444d16'));
  for(const r of matrix){assert(fs.existsSync(path.join(here,r.design_doc)));for(const id of r.i_rule_ids.split(' '))assert(data['HERO-RULE-MATRIX.csv'].some(x=>x.rule_id===id));}
  for(const r of trace)for(const doc of r.evidence.split(' '))assert(fs.existsSync(path.join(here,doc)),doc);
  for(const r of data['FOLLOW-UP-RESEARCH.csv'])for(const doc of r.documents.split(' '))assert(fs.existsSync(path.join(here,doc)),doc);
});
check('fixed seed results: independent probability and conservation',()=>{
  const rs=data['HERO-SUMMON-SIMULATION.csv'];unique(rs,r=>[r.model,r.base_target_probability,r.catalog,r.draws].join('/'));
  for(const r of rs){
    const p0=n(r,'base_target_probability'), catalog=n(r,'catalog'), draws=n(r,'draws');
    const p=p0/(1+(catalog-20)*(1-p0)/19);
    near(r.effective_target_probability,p);
    assert(n(r,'target_missing_observed')>=0&&n(r,'target_missing_observed')<=1);
    near(n(r,'unique_mean')+n(r,'duplicate_draws_mean')-n(r,'exchange_grants_mean'),draws,3e-6);
    near(n(r,'duplicate_draws_mean')-20*n(r,'exchange_grants_mean'),r.credit_balance_mean,15e-6);
    if(r.model==='A'){
      near(r.independent_exact_expected_draws,1/p);
      near(r.independent_exact_missing,(1-p)**draws);
      assert(Math.abs(n(r,'target_missing_observed')-(1-p)**draws)<.12,'Monte Carlo error beyond bound');
      assert(Math.abs(n(r,'target_copies_mean')-draws*p)<.75,'copies mean');
    }
    if(r.model==='C'&&draws>=100)assert.equal(n(r,'target_missing_observed'),0);
    if(r.model==='D'){assert.equal(n(r,'unique_mean'),Math.min(draws,catalog));assert.equal(n(r,'completion_p95'),catalog);}
    for(const [a,b] of [['first_target_median','first_target_p90'],['first_target_p90','first_target_p95'],['completion_median','completion_p90'],['completion_p90','completion_p95']]){
      if(r[b]!=='')assert(r[a]!==''&&n(r,a)<=n(r,b));
    }
  }
});
check('capacity, progression and slot model arithmetic',()=>{
  const rs=data['HERO-CAPACITY-RESULTS.csv'];unique(rs,r=>[r.model,r.catalog,r.cap_mode,r.hero].join('/'));
  for(const r of rs){
    const h=n(r,'hero'),s=n(r,'support'),normal=n(r,'ordinary'),m=r.model,owned=n(r,'owned');
    assert.equal(normal,m==='A'?50-h:m==='C'?50-3*h:50);
    assert.equal(n(r,'battle_memory_bytes'),normal*3500+h*5000+s*1200);
    assert.equal(n(r,'account_bytes'),2048+720*owned);
    near(r.hero_power_share,h*3.5/(normal+h*3.5));
  }
  for(const r of data['HERO-PROGRESSION-RESULTS.csv']){
    const L=n(r,'effective_level');
    assert.equal(n(r,'cumulative_gold'),8*(L-1)+L*(L-1));
    assert.equal(n(r,'cumulative_xp'),20*(L-1)+2*L*(L-1));
    if(r.model==='D')assert(L<=60);
  }
  const states=data['HERO-SLOT-STATE-MATRIX.csv'];
  for(const r of states)assert(!(r.battle_slot==='YES'&&r.expedition_slot==='YES'));
  assert.equal(data['HERO-ROLE-MATRIX.csv'].length,10);assert.equal(data['HERO-RESET-PERSISTENCE-MATRIX.csv'].length,12);
});
check('long-term acquisitions, balances, state and power shares',()=>{
  const rs=data['LONG-TERM-HERO-RESULTS.csv'];unique(rs,r=>[r.lifecycle,r.cohort,r.active_minutes,r.day].join('/'));
  for(const r of rs){
    const get=k=>n(r,k);
    assert.equal(get('acquired_total_instances'),get('initial_heroes')+get('acquired_new_instances'));
    assert.equal(get('acquired_total_instances'),get('roster_owned')+get('retirements')+get('deaths'));
    assert.equal(get('summons'),get('acquired_new_instances')+get('duplicates')+get('overflow_draws'));
    assert.equal(get('resource_balance'),get('resource_earned')-get('resource_spent'));
    for(const field of ['resource_balance','inheritance_bank_xp','exchange_credit_balance'])assert(get(field)>=0);
    assert(get('roster_owned')<=get('roster_cap'));assert(get('highest_level')<=60);
    assert(get('battle_deployed_today')<=3);assert([0,2].includes(get('expedition_assigned_today')));
    assert(get('paid_instance_deaths_stress')<=get('deaths'));assert(get('rare_acquired_instances')<=get('acquired_new_instances'));
    near(get('hero_share_of_total_power')+get('ordinary_power_share'),1);
    assert(get('codex_unique')<=get('catalog'));
    if(['I-A','I-B'].includes(r.lifecycle))assert.equal(get('retirements')+get('deaths'),0);
    if(r.lifecycle!=='I-E')assert.equal(get('inheritances'),0);
  }
});
check('expedition time, pending, loot and XP',()=>{
  const rs=data['EXPEDITION-REWARD-SIMULATION.csv'];unique(rs,r=>[r.policy,r.minutes_per_day,r.visits_per_day,r.duration_minutes,r.slots].join('/'));
  for(const r of rs){
    const get=k=>n(r,k);
    assert.equal(get('started'),get('completed')+get('ongoing'));
    assert.equal(get('completed'),get('claimed')+get('pending'));
    assert(get('busy_minutes')<=get('slots')*get('days')*1440);
    assert.equal(get('occupied_hero_minutes'),get('team_size')*get('busy_minutes'));
    const reward=Math.floor(2+1.5*Math.sqrt(get('duration_minutes')/5));
    assert.equal(get('success_reward'),reward);
    near(get('expected_claimed_reward'),get('claimed')*.85*reward);
    near(get('expected_pending_reward'),get('pending')*.85*reward);
    near(get('expected_xp_claimed'),get('claimed')*.85*Math.floor(reward/2));
  }
});
check('Free and paid volume, cost and synthetic boundary',()=>{
  const rs=data['HERO-SERVER-COST-RESULTS.csv'];unique(rs,r=>[r.profile,r.dau,r.catalog].join('/'));
  for(const r of rs){
    const get=k=>n(r,k),req=Math.ceil(2.3*1.08*get('dau')),w=get('d1_write_rows_day'),readRows=get('d1_read_rows_day');
    assert.equal(get('api_requests_day'),req);
    assert.equal(get('sync_bytes_day'),req*2048);
    let d1=0;
    if(r.profile==='LOCAL_BACKUP')d1=2048;
    if(r.profile==='AUTHORITATIVE_D1')d1=get('account_bytes');
    if(r.profile==='HYBRID')d1=Math.ceil(.35*get('account_bytes'));
    d1*=get('mau')/1e9;
    near(r.d1_gb,d1);
    const free=req<=100000&&readRows<=5e6&&w<=1e5&&d1<=5&&get('r2_gb')<=10&&get('r2_class_a_month')<=1e6&&get('r2_class_b_month')<=10e6;
    assert.equal(r.free_volume_candidate,free?'YES':'NO');
    const workers=5+Math.max(0,req*30-1e7)*.3/1e6+Math.max(0,req*90-3e7)*.02/1e6;
    const d1Cost=Math.max(0,readRows*30-25e9)*.001/1e6+Math.max(0,w*30-50e6)/1e6+Math.max(0,d1-5)*.75;
    const r2=Math.ceil(Math.max(0,get('r2_gb')-10))*.015+Math.ceil(Math.max(0,get('r2_class_a_month')-1e6)/1e6)*4.5+Math.ceil(Math.max(0,get('r2_class_b_month')-1e7)/1e6)*.36;
    near(r.combined_paid_usd,workers+d1Cost+r2);
    near(r.estimated_minimum_usd,free?0:workers+d1Cost+r2);
  }
  assert(data['HERO-BOUNDARY-TEST-RESULTS.csv'].every(r=>r.pass==='PASS'));
});
check('legacy tracked files preserved and current checkout scope',()=>{
  const changed=execFileSync('git',['diff','--name-only',baseline,'--'],{cwd:repo,encoding:'utf8'}).trim().split(/\r?\n/).filter(Boolean);
  const pending=execFileSync('git',['ls-files','--others','--exclude-standard'],{cwd:repo,encoding:'utf8'}).trim().split(/\r?\n/).filter(Boolean);
  for(const f of [...changed,...pending])assert(f.startsWith('docs/research/deep-research/DEV-00I/')||f==='docs/reports/DEV-00-DEEP-RESEARCH-STATUS.md',f);
});
check('seven CSVs reproduce canonical LF bytes in repo .tmp',()=>{
  const parent=path.join(repo,'.tmp'),hadParent=fs.existsSync(parent);
  if(!hadParent)fs.mkdirSync(parent);
  const temp=fs.mkdtempSync(path.join(parent,'dev-00i-verify-'));
  try{
    execFileSync(process.execPath,[path.join(here,'simulate.mjs'),temp],{cwd:repo,encoding:'utf8'});
    for(const f of Object.keys(counts))assert.equal(fs.readFileSync(path.join(temp,f),'utf8').replace(/\r\n/g,'\n'),fs.readFileSync(path.join(here,f),'utf8').replace(/\r\n/g,'\n'),f);
  }finally{
    for(const f of Object.keys(counts)){const target=path.join(temp,f);if(fs.existsSync(target))fs.unlinkSync(target);}
    fs.rmdirSync(temp);
    if(!hadParent&&fs.readdirSync(parent).length===0)fs.rmdirSync(parent);
  }
});
console.log('PASS independent documentation/arithmetic audit, '+Object.values(counts).reduce((a,b)=>a+b,0)+' simulated rows; live game/server checks pending.');
