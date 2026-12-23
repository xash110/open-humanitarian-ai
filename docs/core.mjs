// Pure offline data operations; no DOM, storage, or network.
export const SECTORS = ['water','food','shelter','hygiene','other'];
export const UNITS = Object.freeze({water:'litres',food:'packages',shelter:'kits',hygiene:'kits'});
export const HEADERS = {assessment:['zone','sector','households_needing','households_reached'],supply:['item','target','available'],distribution:['item','opening','received','distributed']};
export const EXAMPLES = {
 assessment:[{zone:'Z01',sector:'water',households_needing:120,households_reached:65},{zone:'Z02',sector:'water',households_needing:80,households_reached:35},{zone:'Z01',sector:'shelter',households_needing:50,households_reached:30},{zone:'Z02',sector:'hygiene',households_needing:9,households_reached:3}],
 supply:[{item:'water',target:1500,available:900},{item:'shelter',target:50,available:60}],
 distribution:[{item:'water',opening:900,received:500,distributed:650},{item:'shelter',opening:60,received:20,distributed:45}]
};
const fail = code => {throw new Error(code)};
function count(value) {
 if (typeof value === 'string' && /^\d+$/.test(value)) value=Number(value);
 if (!Number.isSafeInteger(value)||value<0||value>1e9) fail('count');
 return value;
}
export function validate(mode, rows) {
 const keys=HEADERS[mode]; if(!keys||!Array.isArray(rows)||rows.length>10000) fail('size');
 const seen=new Set();
 return rows.map(r=>{
  if(!r||Object.keys(r).length!==keys.length||!keys.every(k=>Object.hasOwn(r,k))) fail('schema');
  if(mode==='assessment'){
   if(typeof r.zone!=='string'||!/^Z\d{2,6}$/.test(r.zone)||!SECTORS.includes(r.sector)) fail('schema');
   const key=r.zone+'/'+r.sector; if(seen.has(key)) fail('duplicate'); seen.add(key);
   const need=count(r.households_needing), reached=count(r.households_reached);
   if(reached>need) fail('reach');
   return {zone:r.zone,sector:r.sector,households_needing:need,households_reached:reached};
  }
  if(!Object.hasOwn(UNITS,r.item)) fail('schema');
  if(seen.has(r.item)) fail('duplicate'); seen.add(r.item);
  if(mode==='distribution'){
   const opening=count(r.opening),received=count(r.received),distributed=count(r.distributed);
   if(distributed>opening+received)fail('stock');
   return {item:r.item,opening,received,distributed};
  }
  return {item:r.item,target:count(r.target),available:count(r.available)};
 });
}
export function parseCSV(mode,text){
 if(typeof text!=='string'||new TextEncoder().encode(text).length>5e6) fail('size');
 text=text.replace(/^\uFEFF/,'');
 const rows=[];let row=[],cell='',state=0;
 const pushCell=()=>{row.push(cell);cell='';state=0};
 const pushRow=()=>{pushCell();rows.push(row);row=[];if(rows.length>10001)fail('size')};
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(state===1){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else state=2}else cell+=c;continue}
  if(c===','){pushCell();continue}
  if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;pushRow();continue}
  if(state===2)fail('csv');
  if(c==='"'){if(cell)fail('csv');state=1;continue}
  cell+=c;
 }
 if(state===1)fail('csv');
 if(cell||row.length||state===2)pushRow();
 const header=HEADERS[mode];
 if(!header||!rows.length||rows[0].length!==header.length||!header.every((h,i)=>h===rows[0][i]))fail('schema');
 return validate(mode,rows.slice(1).map(r=>{if(r.length!==header.length)fail('schema');return Object.fromEntries(header.map((h,i)=>[h,r[i]]))}));
}
export function toCSV(mode,rows){
 const data=validate(mode,rows);
 return [HEADERS[mode].join(','),...data.map(r=>HEADERS[mode].map(k=>r[k]).join(','))].join('\r\n')+'\r\n';
}
export function assess(rows){
 const totals=new Map();
 for(const r of validate('assessment',rows)){
  const t=totals.get(r.sector)||{sector:r.sector,needing:0,reached:0,gap:0};
  t.needing+=r.households_needing;t.reached+=r.households_reached;t.gap=t.needing-t.reached;totals.set(r.sector,t);
 }
 return [...totals.values()].sort((a,b)=>a.sector.localeCompare(b.sector,'en'));
}
export function supplies(rows){
 return validate('supply',rows).map(r=>({...r,unit:UNITS[r.item],shortfall:Math.max(0,r.target-r.available),surplus:Math.max(0,r.available-r.target)})).sort((a,b)=>a.item.localeCompare(b.item,'en'));
}
export function shareable(rows,minimum=10){
 if(!Number.isSafeInteger(minimum)||minimum<10)fail('threshold');
 return rows.filter(r=>r.needing>=minimum&&['needing','reached','gap'].every(k=>r[k]===0||r[k]>=minimum));
}

export function distribution(rows){
 return validate('distribution',rows).map(r=>({...r,unit:UNITS[r.item],balance:r.opening+r.received-r.distributed})).sort((a,b)=>a.item.localeCompare(b.item,'en'));
}
// Report exports accept assessment input only and apply suppression themselves.
export function reportRows(records,minimum=10){
 return shareable(assess(records),minimum).map(r=>({...r,coverage:r.needing?Math.round(1000*r.reached/r.needing)/10:0}));
}
export function reportCSV(records,minimum=10,source='user_aggregate'){
 if(!['synthetic','user_aggregate'].includes(source))fail('schema');
 const keys=['sector','needing','reached','gap','coverage'];
 return ['status,data_source,minimum_count,'+keys.join(','),...reportRows(records,minimum).map(r=>['draft',source,minimum,...keys.map(k=>r[k])].join(','))].join('\r\n')+'\r\n';
}
export const PLAN_TASKS=Object.freeze(['verify','coordinate','assessTask','stockTask','feedbackTask','reviewTask']);
export function planProgress(done){
 if(!Array.isArray(done)||new Set(done).size!==done.length||done.some(k=>!PLAN_TASKS.includes(k)))fail('schema');
 return {completed:done.length,total:PLAN_TASKS.length,remaining:PLAN_TASKS.filter(k=>!done.includes(k))};
}
// Only built-in fixtures can be included in the model handoff; never user input.
export function syntheticPrompt(language='en'){
 if(!['en','ur'].includes(language))fail('schema');
 const facts=reportRows(EXAMPLES.assessment,10).map(r=>({sector:r.sector,needing:r.needing,reached:r.reached,gap:r.gap}));
 return 'SYNTHETIC TRAINING EXAMPLE ONLY. Draft a short situation report in '+(language==='ur'?'Urdu':'English')+
  '. Use only these provided, privacy-filtered fictional aggregate figures: '+JSON.stringify(facts)+
  '. Do not invent facts, dates, places, causes or population totals. Do not infer suppressed sectors or make allocation, emergency dispatch or eligibility decisions. Distinguish observed figures from questions requiring human review. Label the output as a draft for human verification.';
}
