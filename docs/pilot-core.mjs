// Fictional training scenarios and aggregate-only planning calculations.
export const ACTIVITIES=['assessment','coordination','distribution','feedback'];
export const ROLES=['assessment','logistics','communication','administration'];
export const INDICATORS=['householdsReached','feedbackResponses','stockChecks','sessions'];
const scenarios={
 flood:{
  dashboard:{assessment:[{zone:'Z01',sector:'water',households_needing:220,households_reached:100},{zone:'Z02',sector:'shelter',households_needing:100,households_reached:40},{zone:'Z03',sector:'hygiene',households_needing:80,households_reached:40}],supply:[{item:'water',target:2000,available:1200},{item:'hygiene',target:80,available:50}],distribution:[{item:'water',opening:1200,received:600,distributed:900}]},
  projects:[[4,2,800,300],[3,1,500,150],[5,2,2200,900],[3,1,300,100]],volunteers:[[8,5],[12,8],[4,3],[3,3]],monitoring:[[220,100],[40,12],[8,4],[4,1]]
 },
 earthquake:{
  dashboard:{assessment:[{zone:'Z01',sector:'shelter',households_needing:180,households_reached:70},{zone:'Z02',sector:'water',households_needing:160,households_reached:80},{zone:'Z03',sector:'food',households_needing:150,households_reached:50}],supply:[{item:'shelter',target:180,available:90},{item:'food',target:150,available:70}],distribution:[{item:'shelter',opening:90,received:40,distributed:70}]},
  projects:[[5,2,1000,400],[4,2,800,400],[6,3,4500,1500],[2,0,400,0]],volunteers:[[10,6],[15,11],[5,2],[4,3]],monitoring:[[180,70],[35,10],[10,4],[6,2]]
 },
 displacement:{
  dashboard:{assessment:[{zone:'Z01',sector:'shelter',households_needing:140,households_reached:40},{zone:'Z02',sector:'food',households_needing:200,households_reached:80},{zone:'Z03',sector:'hygiene',households_needing:160,households_reached:50}],supply:[{item:'food',target:200,available:100},{item:'hygiene',target:160,available:90}],distribution:[{item:'food',opening:100,received:80,distributed:80}]},
  projects:[[3,1,600,200],[5,2,850,300],[7,3,3000,1400],[4,1,450,100]],volunteers:[[7,4],[14,8],[7,5],[4,2]],monitoring:[[200,80],[50,20],[12,5],[5,1]]
 }
};
export function scenarioFor(id){
 return typeof id==='string'&&Object.hasOwn(scenarios,id)?structuredClone(scenarios[id]):null;
}
const integer=v=>{
 if(typeof v==='string'&&/^\d+$/.test(v))v=Number(v);
 if(!Number.isSafeInteger(v)||v<0||v>1e9)throw Error('count');
 return v;
};
function rows(kind,input,width){
 if(!Array.isArray(input)||input.length!==4||input.some(r=>!Array.isArray(r)||r.length!==width))throw Error('schema');
 return input.map(r=>r.map(integer));
}
export function projectMetrics(input){
 const records=rows('project',input,4);
 return records.map(([target,completed,planned,spent],i)=>{
  if(completed>target)throw Error('completion');
  return {activity:ACTIVITIES[i],target,completed,planned,spent,remaining:planned-spent};
 });
}
export function volunteerMetrics(input){
 return rows('volunteer',input,2).map(([required,available],i)=>({role:ROLES[i],required,available,gap:Math.max(0,required-available),surplus:Math.max(0,available-required)}));
}
export function indicatorMetrics(input){
 return rows('monitoring',input,2).map(([target,actual],i)=>({indicator:INDICATORS[i],target,actual,achievement:target===0?null:Math.round(1000*actual/target)/10}));
}
export function pilotCSV(kind,input,currency='USD'){
 if(!['USD','PKR','EUR'].includes(currency))throw Error('schema');
 const config={
  project:{keys:['activity','target','completed','planned','spent','remaining'],data:()=>projectMetrics(input)},
  volunteer:{keys:['role','required','available','gap','surplus'],data:()=>volunteerMetrics(input)},
  monitoring:{keys:['indicator','target','actual','achievement'],data:()=>indicatorMetrics(input)}
 };
 if(!Object.hasOwn(config,kind))throw Error('schema');
 const {keys,data}=config[kind];
 return [keys.join(',')+(kind==='project'?',currency':''),...data().map(r=>keys.map(k=>r[k]??'').join(',')+(kind==='project'?','+currency:''))].join('\r\n')+'\r\n';
}
export function feedbackDraft(scenario,area,rating){
 if(!scenarioFor(scenario)||!['usability','reporting','translation','accessibility','other'].includes(area)||!Number.isInteger(rating)||rating<1||rating>5)throw Error('schema');
 return 'Prototype v0.4 pilot feedback\nScenario: '+scenario+' (fictional)\nArea: '+area+'\nEase of use (1–5): '+rating+'\n\nWhat worked well?\n\nWhat should improve?\n\nPlease use synthetic examples only. Do not include names, contacts, actual locations or operational data.';
}
