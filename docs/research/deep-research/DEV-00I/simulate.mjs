import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as s from './summon-model.mjs';
import * as e from './expedition-model.mjs';
import * as l from './hero-long-term.mjs';
import { capacity, progression, server, boundaries } from './capacity-model.mjs';
const base=path.dirname(fileURLToPath(import.meta.url));
const output=process.argv[2] ? path.resolve(process.argv[2]) : base;
const config=JSON.parse(fs.readFileSync(path.join(base,'SIMULATION-INPUTS.json'),'utf8'));
fs.mkdirSync(output,{recursive:true});
const csv = rows => {
  const keys=Object.keys(rows[0]);
  const field=v=>'"'+String(v ?? '').replaceAll('"','""')+'"';
  return [keys.map(field).join(','),...rows.map(row=>keys.map(key=>field(row[key])).join(','))].join('\n')+'\n';
};
const results={
 'HERO-SUMMON-SIMULATION.csv':s.summonRows(config),
 'EXPEDITION-REWARD-SIMULATION.csv':e.expeditionRows(config),
 'LONG-TERM-HERO-RESULTS.csv':l.longTermRows(config),
 'HERO-CAPACITY-RESULTS.csv':capacity(config),
 'HERO-PROGRESSION-RESULTS.csv':progression(),
 'HERO-SERVER-COST-RESULTS.csv':server(config),
 'HERO-BOUNDARY-TEST-RESULTS.csv':boundaries()
};
for(const [name, rows] of Object.entries(results)){
 fs.writeFileSync(path.join(output,name),csv(rows),'utf8');
 console.log(name,rows.length);
}
