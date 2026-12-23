import test from 'node:test';
import assert from 'node:assert/strict';
import {scenarioFor,projectMetrics,volunteerMetrics,indicatorMetrics,pilotCSV,feedbackDraft} from '../docs/pilot-core.mjs';
import {assess,supplies,distribution} from '../docs/core.mjs';
for(const id of ['flood','earthquake','displacement']){
 test(id+' scenario is complete and valid',()=>{
  const s=scenarioFor(id);assert(s);
  assert.equal(projectMetrics(s.projects).length,4);
  assert.equal(volunteerMetrics(s.volunteers).length,4);
  assert.equal(indicatorMetrics(s.monitoring).length,4);
  assert(assess(s.dashboard.assessment).length>0);
  assert(supplies(s.dashboard.supply).length>0);
  assert(distribution(s.dashboard.distribution).length>0);
 });
}
test('invalid scenario cannot access prototype or mutate fixtures',()=>{
 assert.equal(scenarioFor('__proto__'),null);assert.equal(scenarioFor('constructor'),null);
 assert.equal(scenarioFor('unknown'),null);const s=scenarioFor('flood');s.projects[0][0]=0;assert.equal(scenarioFor('flood').projects[0][0],4);
});
test('project progress and budget arithmetic',()=>{
 const d=projectMetrics(scenarioFor('flood').projects);assert.equal(d[0].remaining,500);assert.equal(d[0].completed,2);
 const rows=scenarioFor('flood').projects;rows[0][3]=1000;assert.equal(projectMetrics(rows)[0].remaining,-200);
});
test('reject project overcompletion',()=>{
 const rows=scenarioFor('flood').projects;rows[0][1]=6;
 assert.throws(()=>projectMetrics(rows),/completion/);
});
test('volunteer shortfall and surplus',()=>{
 const rows=scenarioFor('flood').volunteers;assert.equal(volunteerMetrics(rows)[0].gap,3);
 rows[0][1]=10;assert.equal(volunteerMetrics(rows)[0].surplus,2);assert.equal(volunteerMetrics(rows)[0].gap,0);
});
test('indicator percentage, zero target, and exceeds target',()=>{
 const rows=scenarioFor('flood').monitoring;
 assert.equal(indicatorMetrics(rows)[0].achievement,45.5);
 rows[0]=[0,2];assert.equal(indicatorMetrics(rows)[0].achievement,null);
 rows[0]=[5,6];assert.equal(indicatorMetrics(rows)[0].achievement,120);
});
test('invalid numeric inputs rejected across domains',()=>{
 for(const [field,fn] of [['projects',projectMetrics],['volunteers',volunteerMetrics],['monitoring',indicatorMetrics]]){
  for(const bad of [-1,'=1',true,1.23,'',1e9+1]){
   const rows=scenarioFor('flood')[field];rows[0][0]=bad;assert.throws(()=>fn(rows),/count/);
  }
  assert.throws(()=>fn([]),/schema/);
 }
});
test('CSV project amounts and currency labels',()=>{
 const csv=pilotCSV('project',scenarioFor('flood').projects,'USD');
 assert.match(csv,/assessment,4,2,800,300,500,USD/);assert.match(csv,/currency/);
 assert.throws(()=>pilotCSV('project',scenarioFor('flood').projects,'=USD'),/schema/);
});
test('CSV monitoring zero target is blank and no fake percentage',()=>{
 const r=scenarioFor('flood').monitoring;r[0]=[0,2];assert.match(pilotCSV('monitoring',r),/householdsReached,0,2,\r\n/);
});
test('CSV volunteer data includes capacity not identities',()=>{
 const csv=pilotCSV('volunteer',scenarioFor('flood').volunteers);
 assert.match(csv,/assessment,8,5,3,0/);assert(!csv.includes('name'));
});
test('feedback draft has only enumerated fields and public privacy reminder',()=>{
 const draft=feedbackDraft('flood','reporting',4);
 assert.match(draft,/Scenario: flood \(fictional\)/);assert.match(draft,/Area: reporting/);assert.match(draft,/Ease of use \(1–5\): 4/);
 assert.match(draft,/Do not include names/);
 for(const args of [['real location','reporting',4],['flood','sensitive text',4],['flood','reporting',9],['flood','reporting',3.5]])assert.throws(()=>feedbackDraft(...args),/schema/);
});
