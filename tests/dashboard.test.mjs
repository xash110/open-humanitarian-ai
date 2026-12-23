import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {EXAMPLES,parseCSV,toCSV,validate,assess,supplies,shareable} from '../docs/core.mjs';
test('assessment matches Python CLI',()=>{
 const py=spawnSync('python',['-m','humanitarian','assess','examples/assessment.json'],{encoding:'utf8'});
 assert.equal(py.status,0,py.stderr);assert.deepEqual(assess(EXAMPLES.assessment),JSON.parse(py.stdout));
});
test('supply matches Python CLI',()=>{
 const py=spawnSync('python',['-m','humanitarian','supply','examples/supplies.json'],{encoding:'utf8'});
 assert.equal(py.status,0,py.stderr);assert.deepEqual(supplies(EXAMPLES.supply),JSON.parse(py.stdout));
});
for(const mode of ['assessment','supply']){
 test(mode+' CSV round trip',()=>assert.deepEqual(parseCSV(mode,toCSV(mode,EXAMPLES[mode])),EXAMPLES[mode]));
 test(mode+' empty template',()=>assert.deepEqual(parseCSV(mode,toCSV(mode,[])),[]));
}
test('quoted CSV, BOM and CRLF',()=>assert.deepEqual(parseCSV('supply','\uFEFFitem,target,available\r\n"water","50","10"\r\n'),[{item:'water',target:50,available:10}]));
test('reject malformed quoting',()=>assert.throws(()=>parseCSV('supply','item,target,available\n"water"x,50,10'),/csv/));
test('reject private fields',()=>assert.throws(()=>parseCSV('assessment','zone,sector,households_needing,households_reached,name\nZ01,water,50,10,secret'),/schema/));
test('reject formula inputs',()=>assert.throws(()=>parseCSV('supply','item,target,available\nwater,=5,10'),/count/));
test('reject duplicate records',()=>assert.throws(()=>validate('assessment',[EXAMPLES.assessment[0],EXAMPLES.assessment[0]]),/duplicate/));
test('reject invalid counts and gaps',()=>{
 for(const value of [-1,1.2,true,'',1e9+1])assert.throws(()=>validate('supply',[{item:'water',target:value,available:0}]),/count/);
 assert.throws(()=>validate('assessment',[{zone:'Z01',sector:'water',households_needing:5,households_reached:6}]),/reach/);
});
test('reject oversized input',()=>assert.throws(()=>parseCSV('supply','x'.repeat(5000001)),/size/));
test('suppress small sectors, small reached and small gaps',()=>{
 assert.deepEqual(shareable(assess(EXAMPLES.assessment)).map(r=>r.sector),['shelter','water']);
 for(const r of [{needing:30,reached:29,gap:1},{needing:30,reached:1,gap:29},{needing:9,reached:0,gap:9}])assert.deepEqual(shareable([r]),[]);
 assert.throws(()=>shareable([],9),/threshold/);
});
