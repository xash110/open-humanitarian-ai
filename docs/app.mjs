import {SECTORS,UNITS,HEADERS,EXAMPLES,validate,parseCSV,toCSV,assess,supplies,distribution,reportRows,reportCSV,PLAN_TASKS,planProgress,syntheticPrompt} from './core.mjs?v=0.4.0';
import {scenarioFor} from './pilot-core.mjs?v=0.4.0';
const words={
 floodScenario:['Fictional flood','فرضی سیلاب'],earthquakeScenario:['Fictional earthquake','فرضی زلزلہ'],displacementScenario:['Fictional displacement','فرضی نقل مکانی'],homeNav:['Home','مرکزی صفحہ'],pilotNav:['Pilot workspace','آزمائشی منصوبہ'],manualNav:['User manual','استعمال کی ہدایات'],
 subtitle:['Humanitarian planning dashboard','انسانی امداد کی منصوبہ بندی'],
 workspace:['PLANNING WORKSPACE','منصوبہ بندی'],heading:['Plan assistance with clarity.','امداد کی واضح منصوبہ بندی کریں۔'],
 intro:['Assess needs, track relief supplies and prepare privacy-conscious draft reports.','ضروریات کا جائزہ لیں، امدادی سامان کا حساب رکھیں اور رازداری کے ساتھ رپورٹ تیار کریں۔'],
 local:['Local processing · no uploads','مقامی پراسیسنگ · کوئی اپ لوڈ نہیں'],
 warning:['Use synthetic or approved aggregate figures only. Do not enter identifying information. This prototype is not for emergency dispatch or aid eligibility decisions.','صرف فرضی یا منظور شدہ مجموعی اعداد استعمال کریں۔ شناختی معلومات درج نہ کریں۔ یہ ابتدائی نمونہ ہنگامی امداد یا اہلیت کے فیصلوں کے لیے نہیں۔'],
 assessment:['Needs assessment','ضروریات کا جائزہ'],supply:['Relief supplies','امدادی سامان'],
 input:['Input records','اندراجات'],example:['Load example','مثال لوڈ کریں'],clear:['Clear','صاف کریں'],import:['Import CSV','CSV درآمد کریں'],template:['CSV template','CSV نمونہ'],add:['Add row','قطار شامل کریں'],export:['Export internal CSV','اندرونی CSV محفوظ کریں'],
 results:['Planning overview','منصوبہ بندی کا خلاصہ'],internal:['Internal working figures — verify before use.','اندرونی اعداد — استعمال سے پہلے تصدیق کریں۔'],
 report:['Draft situation report','صورتحال کی مسودہ رپورٹ'],reportHelp:['Small nonzero cells are suppressed. This does not guarantee anonymity.','کم تعداد والے غیر صفر اعداد حذف ہوتے ہیں۔ مکمل گمنامی کی ضمانت نہیں۔'],
 threshold:['Minimum reportable count (10 or more)','رپورٹ کی کم از کم تعداد (10 یا زیادہ)'],
 review:['I will review disclosure risks and obtain authorization before sharing.','شیئر کرنے سے پہلے رازداری کے خطرات کا جائزہ لے کر اجازت حاصل کروں گا۔'],
 download:['Download draft report','مسودہ رپورٹ محفوظ کریں'],footer:['Prototype v0.4 · MIT License · Not field-validated','ابتدائی نمونہ v0.4 · MIT لائسنس · عملی تصدیق نہیں'],github:['View source on GitHub','GitHub پر کوڈ دیکھیں'],
 zone:['Zone code','علاقے کا کوڈ'],sector:['Sector','شعبہ'],households_needing:['Households needing','ضرورت مند گھرانے'],households_reached:['Households reached','امداد پانے والے گھرانے'],item:['Item','سامان'],target:['Target','ہدف'],available:['Available','دستیاب'],unit:['Unit','اکائی'],shortfall:['Shortfall','کمی'],surplus:['Surplus','اضافی'],needing:['Households needing','ضرورت مند گھرانے'],reached:['Reached','امداد یافتہ'],gap:['Remaining gap','باقی ضرورت'],
 water:['Water','پانی'],food:['Food','خوراک'],shelter:['Shelter','رہائش'],hygiene:['Hygiene','صفائی'],other:['Other','دیگر'],litres:['Litres','لیٹر'],packages:['Packages','پیکج'],kits:['Kits','کٹ'],
 remove:['Remove','حذف کریں'],synthetic:['Synthetic example data','فرضی مثالی اعداد'],custom:['User-entered aggregate data','صارف کے درج کردہ مجموعی اعداد'],empty:['No records. Add a row or import CSV.','کوئی اندراج نہیں۔ قطار شامل کریں یا CSV درآمد کریں۔'],
 count:['Counts must be whole numbers from 0 to 1 billion.','تعداد صفر سے ایک ارب تک مکمل عدد ہو۔'],schema:['Check exact CSV headers, zone codes and allowed categories.','CSV کے عنوانات، علاقے کے کوڈ اور مجاز شعبے چیک کریں۔'],size:['Maximum 5 MB and 10,000 rows.','زیادہ سے زیادہ 5 MB اور 10,000 قطاریں۔'],duplicate:['Duplicate zone/sector or supply item.','علاقہ اور شعبہ یا سامان دوبارہ درج ہوا ہے۔'],reach:['Reached cannot exceed needing.','امداد پانے والوں کی تعداد ضرورت مندوں سے زیادہ نہیں ہو سکتی۔'],csv:['Invalid CSV quoting.','CSV میں اقتباس کی غلطی ہے۔'],read:['Unable to read file.','فائل پڑھنا ممکن نہیں۔'],
 thresholdError:['Threshold must be a whole number of at least 10.','کم از کم تعداد 10 یا اس سے زیادہ مکمل عدد ہو۔'],suppressed:['No reportable sectors.','رپورٹ کے قابل کوئی شعبہ نہیں۔'],draftNote:['Draft only. Verify the figures and obtain authorization before sharing. Small cells are suppressed; no cross-sector household total is calculated.','صرف مسودہ۔ شیئر کرنے سے پہلے اعداد کی تصدیق اور اجازت حاصل کریں۔ کم تعداد والے اعداد حذف ہیں؛ مختلف شعبوں کے گھرانوں کی مجموعی تعداد نہیں نکالی گئی۔'],
 next:['Next step: review gaps with affected communities and response partners. Not an allocation decision.','اگلا قدم: متاثرہ آبادی اور امدادی شراکت داروں کے ساتھ ضروریات کا جائزہ لیں۔ یہ امداد کی تقسیم کا فیصلہ نہیں۔'],
 confirmExport:['Export is internal only and may expose sensitive aggregate information. Proceed?','یہ صرف اندرونی استعمال کے لیے ہے اور حساس مجموعی معلومات ظاہر کر سکتا ہے۔ آگے بڑھیں؟'],
 confirmClear:['Replace current records?','موجودہ اندراجات تبدیل کریں؟'],
 distribution:['Distribution ledger','تقسیم کا حساب'],opening:['Opening stock','ابتدائی ذخیرہ'],received:['Received','موصول شدہ'],distributed:['Distributed','تقسیم شدہ'],balance:['Closing balance','باقی ذخیرہ'],stock:['Distributed quantity cannot exceed opening stock plus receipts.','تقسیم شدہ مقدار ابتدائی ذخیرے اور موصولہ سامان کے مجموعے سے زیادہ نہیں ہو سکتی۔'],
 assessmentHelp:['One row per zone and sector; groups must not overlap.','ہر علاقے اور شعبے کے لیے ایک قطار؛ گروہ ایک دوسرے میں شامل نہ ہوں۔'],supplyHelp:['Use consistent units and human-provided targets.','یکساں اکائیاں اور تصدیق شدہ ہدف استعمال کریں۔'],distributionHelp:['One row per item for a single period. Reconcile against physical stock; no automated allocation.','ایک مدت میں ہر سامان کے لیے ایک قطار۔ حقیقی ذخیرے سے تصدیق کریں؛ خودکار تقسیم نہیں۔'],
 reportCsv:['Report CSV (Excel)','رپورٹ CSV (Excel)'],printReport:['Print / Save PDF','پرنٹ / PDF محفوظ کریں'],coverage:['Coverage','امداد کی شرح'],reviewQuestions:['Review questions: verify reporting period, definitions, gaps and community feedback.','جائزہ: رپورٹ کی مدت، تعریف، باقی ضروریات اور کمیونٹی کی رائے کی تصدیق کریں۔'],
 plan:['Response planning checklist','امدادی منصوبہ بندی کی فہرست'],planHelp:["Record your team's review status, not an emergency response protocol or readiness rating.",'اپنی ٹیم کے جائزے کی حالت درج کریں؛ یہ ہنگامی کارروائی یا تیاری کی درجہ بندی نہیں۔'],verify:['Confirm reporting period and source of estimates','رپورٹ کی مدت اور اعداد کے ماخذ کی تصدیق کریں'],coordinate:['Coordinate with relevant response partners','متعلقہ امدادی شراکت داروں سے رابطہ کریں'],assessTask:['Review aggregate needs with communities','آبادی کے ساتھ مجموعی ضروریات کا جائزہ لیں'],stockTask:['Reconcile stock and feasible supply targets','ذخیرے اور ممکنہ اہداف کی تصدیق کریں'],feedbackTask:['Agree on accessible community feedback channels','آبادی کی رائے کے لیے قابل رسائی ذرائع طے کریں'],reviewTask:['Review disclosure risks and obtain approval','رازداری کے خطرات کا جائزہ لے کر اجازت حاصل کریں'],resetPlan:['Reset checklist','فہرست ری سیٹ کریں'],completed:['reviewed','جائزہ مکمل'],
 aiTitle:['Responsible AI drafting assistant','ذمہ دار AI مسودہ معاون'],aiHelp:['Prepare a prompt using only the built-in synthetic example. No model runs in this website and no records are sent to an AI provider.','صرف شامل کردہ فرضی مثال سے پرامپٹ بنائیں۔ ویب سائٹ پر کوئی AI ماڈل نہیں چلتا اور اعداد فراہم کنندہ کو نہیں بھیجے جاتے۔'],promptShow:['Preview synthetic AI prompt','فرضی AI پرامپٹ دیکھیں'],promptDownload:['Download synthetic AI prompt','فرضی AI پرامپٹ محفوظ کریں'],localAI:['Optional local model demo instructions','اختیاری مقامی ماڈل کی ہدایات'],aiCaution:['Model output may contain errors; verify every claim. Never use AI output to determine who receives aid.','AI کے جواب میں غلطیاں ہو سکتی ہیں؛ ہر دعوے کی تصدیق کریں۔ امداد کی اہلیت کے فیصلے کے لیے AI استعمال نہ کریں۔'],
 commTitle:['Community communication','کمیونٹی سے رابطہ'],commHelp:['Fixed message drafts for human translation and cultural review.','ترجمے اور ثقافتی جائزے کے لیے تیار مسودے۔'],feedbackTitle:['Feedback','رائے'],feedbackMessage:['Your feedback is welcome. You do not need to share personal details here.','آپ کی رائے کا خیر مقدم ہے۔ یہاں ذاتی معلومات دینا ضروری نہیں۔'],verifyTitle:['Verification','تصدیق'],verifyMessage:['Please confirm assistance details with your local response team.','براہ کرم امداد کی تفصیلات اپنی مقامی امدادی ٹیم سے تصدیق کر لیں۔'],
 founderLabel:['PROJECT FOUNDER','منصوبے کے بانی'],founderName:['Zahid Ali Shah','زاہد علی شاہ'],founderBio:['A humanitarian practitioner with experience in humanitarian coordination and disaster response. He founded Open Humanitarian AI to make transparent, accessible planning tools available to smaller organizations and volunteers.','انسانی امداد کے شعبے میں کام کرتے ہیں اور امدادی رابطہ کاری اور آفات سے نمٹنے کا تجربہ رکھتے ہیں۔ انہوں نے چھوٹی تنظیموں اور رضاکاروں کے لیے قابل رسائی اور شفاف منصوبہ بندی کے آلات بنانے کی غرض سے Open Humanitarian AI قائم کیا۔'],founderDisclaimer:['Independent open-source project. No institutional affiliation or endorsement is claimed.','آزاد اوپن سورس منصوبہ۔ کسی ادارے کی وابستگی یا توثیق کا دعویٰ نہیں۔']
};
const scenario= new URLSearchParams(location.search).get('scenario');
let lang=0,mode='assessment',rows=structuredClone(scenarioFor(scenario)?.dashboard || EXAMPLES),synthetic={assessment:true,supply:true,distribution:true},valid=false,report='',reportData='',done=[];
const $=id=>document.getElementById(id), t=k=>words[k]?.[lang]??k;
const el=(tag,text)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;return x};
const numeric=k=>['households_needing','households_reached','target','available','opening','received','distributed'].includes(k);
function resetReview(){$('review').checked=false;document.body.classList.remove('report-approved')}
function setLanguage(){
 document.documentElement.lang=lang?'ur':'en';document.documentElement.dir=lang?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(x=>x.textContent=t(x.dataset.t));
 $('language').textContent=lang?'English':'اردو';$('language').lang=lang?'en':'ur';
 $('csv').setAttribute('aria-label',t('import'));$('prompt-preview').textContent=syntheticPrompt(lang?'ur':'en');renderPlan();render();
}
function render(){
 for(const m of ['assessment','supply','distribution'])$(m).setAttribute('aria-pressed',String(mode===m));
 $('source').textContent=synthetic[mode]&&scenarioFor(scenario)?t(scenario+'Scenario'):t(synthetic[mode]?'synthetic':'custom');
 $('schema').textContent='CSV: '+HEADERS[mode].join(', ');$('schema').dir='ltr';
 $('report-panel').hidden=mode!=='assessment';$('mode-help').textContent=t(mode+'Help');
 const table=$('input-table'), head=el('tr');
 for(const k of HEADERS[mode]){const th=el('th',t(k));th.scope='col';head.append(th)}head.append(el('th',t('remove')));table.tHead.replaceChildren(head);
 table.tBodies[0].replaceChildren();
 rows[mode].forEach((r,i)=>{
  const tr=el('tr');
  for(const k of HEADERS[mode]){
   const td=el('td');let input;
   if(k==='sector'||k==='item'){input=el('select');for(const v of (k==='sector'?SECTORS:Object.keys(UNITS))){const option=el('option',t(v));option.value=v;input.append(option)}}
   else{input=el('input');input.type=numeric(k)?'number':'text';if(numeric(k)){input.min=0;input.max=1e9;input.step=1}else{input.maxLength=7;input.dir='ltr'}}
   input.value=r[k];input.setAttribute('aria-label',t(k)+' '+(i+1));
   input.addEventListener('input',()=>{r[k]=input.value;synthetic[mode]=false;$('source').textContent=t('custom');resetReview();update()});td.append(input);tr.append(td);
  }
  const td=el('td'), b=el('button',t('remove'));b.addEventListener('click',()=>{rows[mode].splice(i,1);synthetic[mode]=false;resetReview();render()});td.append(b);tr.append(td);table.tBodies[0].append(tr);
 });
 update();
}
function tableData(table,keys,data){
 const tr=el('tr');for(const k of keys){const h=el('th',t(k));h.scope='col';tr.append(h)}table.tHead.replaceChildren(tr);table.tBodies[0].replaceChildren();
 for(const r of data){const row=el('tr');for(const k of keys)row.append(el('td',typeof r[k]==='number'?String(r[k]):t(r[k])));table.tBodies[0].append(row)}
}
function renderPlan(){
 const list=$('plan-tasks');list.replaceChildren();
 for(const key of PLAN_TASKS){const label=el('label');label.className='plan-card';const input=el('input');input.type='checkbox';input.checked=done.includes(key);
 input.onchange=()=>{done=input.checked?[...done,key]:done.filter(k=>k!==key);updatePlan()};label.append(input,el('span',t(key)));list.append(label)}
 updatePlan();
}
function updatePlan(){const status=planProgress(done);$('plan-count').textContent=status.completed+' / '+status.total+' '+t('completed');$('plan-meter').value=status.completed;$('plan-meter').setAttribute('aria-label',t('plan')+' '+status.completed+' / '+status.total)}
function update(){
 $('error').textContent='';$('cards').replaceChildren();report='';reportData='';valid=false;document.body.classList.remove('report-approved');
 $('result-table').tHead.replaceChildren();$('result-table').tBodies[0].replaceChildren();
 $('report-preview').textContent='';$('export').disabled=true;$('download-report').disabled=true;$('report-csv').disabled=true;$('print-report').disabled=true;
 try{
  const data=mode==='assessment'?assess(rows[mode]):mode==='supply'?supplies(rows[mode]):distribution(rows[mode]);valid=true;$('export').disabled=false;
  if(!data.length)$('cards').append(el('p',t('empty')));
  const keys=mode==='assessment'?['sector','needing','reached','gap']:mode==='supply'?['item','unit','target','available','shortfall','surplus']:['item','unit','opening','received','distributed','balance'];
  tableData($('result-table'),keys,data);
  for(const r of data){
   const card=el('article');card.className='metric';
   card.append(el('h3',t(r.sector||r.item)),el('strong',String(r.gap??r.shortfall??r.balance)),el('small',t(mode==='assessment'?'gap':mode==='supply'?'shortfall':'balance')+(r.unit?' · '+t(r.unit):'')));
   if(mode==='assessment'){const meter=el('progress');meter.className='meter';meter.max=r.needing||1;meter.value=r.reached;meter.setAttribute('aria-label',t(r.sector)+' '+t('reached'));card.append(meter,el('small',r.reached+' / '+r.needing+' '+t('reached')))}
   if(mode!=='assessment'){const meter=el('progress');meter.className='meter';meter.max=(mode==='supply'?r.target:r.opening+r.received)||1;meter.value=Math.min(meter.max,mode==='supply'?r.available:r.distributed);meter.setAttribute('aria-label',t(r.item)+' '+t(mode==='supply'?'available':'distributed'));card.append(meter,el('small',String(mode==='supply'?r.available:r.distributed)+' / '+String(mode==='supply'?r.target:r.opening+r.received)+' '+t(mode==='supply'?'available':'distributed')))}
   $('cards').append(card);
  }
  if(mode==='assessment'){
   let threshold=Number($('threshold').value);
   if(!Number.isSafeInteger(threshold)||threshold<10)throw Error('thresholdError');
   const publicRows=reportRows(rows[mode],threshold);reportData=reportCSV(rows[mode],threshold,synthetic[mode]?'synthetic':'user_aggregate');
   report=[t('report'),t(synthetic[mode]?'synthetic':'custom'),t('draftNote'),'',
    ...(publicRows.length?publicRows.map(r=>t(r.sector)+': '+t('needing')+' '+r.needing+' | '+t('reached')+' '+r.reached+' | '+t('gap')+' '+r.gap+' | '+t('coverage')+' '+r.coverage+'%'):[t('suppressed')]), '',t('reviewQuestions'),t('next')].join('\n');
   $('report-preview').textContent=report;for(const id of ['download-report','report-csv','print-report'])$(id).disabled=!$('review').checked;document.body.classList.toggle('report-approved',$('review').checked);
  }
 }catch(e){$('error').textContent=t(e.message in words?e.message:'schema');}
}
function download(name,text,type){
 const url=URL.createObjectURL(new Blob([text],{type})),a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('language').onclick=()=>{lang=1-lang;resetReview();setLanguage()};
for(const m of ['assessment','supply','distribution'])$(m).onclick=()=>{mode=m;resetReview();render()};
$('example').onclick=()=>{if(rows[mode].length&&!confirm(t('confirmClear')))return;rows[mode]=structuredClone((scenarioFor(scenario)?.dashboard || EXAMPLES)[mode]);synthetic[mode]=true;resetReview();render()};
$('clear').onclick=()=>{if(rows[mode].length&&!confirm(t('confirmClear')))return;rows[mode]=[];synthetic[mode]=false;resetReview();render()};
$('add').onclick=()=>{if(rows[mode].length>=10000){$('error').textContent=t('size');return}rows[mode].push(mode==='assessment'?{zone:'Z01',sector:'water',households_needing:0,households_reached:0}:mode==='supply'?{item:'water',target:0,available:0}:{item:'water',opening:0,received:0,distributed:0});synthetic[mode]=false;resetReview();render()};
$('csv').onchange=async()=>{const file=$('csv').files[0], selected=mode;$('csv').value='';if(!file)return;
 try{if(file.size>5e6)throw Error('size');const parsed=parseCSV(selected,await file.text());if(mode!==selected)return;if(rows[mode].length&&!confirm(t('confirmClear')))return;rows[mode]=parsed;synthetic[mode]=false;resetReview();render()}catch(e){$('error').textContent=t(e.message in words?e.message:'read')}};
$('template').onclick=()=>download(mode+'-template.csv',toCSV(mode,[]),'text/csv');
$('export').onclick=()=>{if(valid&&confirm(t('confirmExport')))download(mode+'-internal.csv',toCSV(mode,rows[mode]),'text/csv')};
$('threshold').oninput=()=>{resetReview();update()};$('review').onchange=update;
$('download-report').onclick=()=>{if(report&&$('review').checked&&!$('download-report').disabled)download('draft-situation-report.txt',report,'text/plain;charset=utf-8')};
$('report-csv').onclick=()=>{if(reportData&&$('review').checked&&!$('report-csv').disabled)download('draft-assessment-summary.csv',reportData,'text/csv')};
$('print-report').onclick=()=>{if(report&&$('review').checked&&!$('print-report').disabled)window.print()};
$('download-prompt').onclick=()=>download('synthetic-ai-prompt.txt',syntheticPrompt(lang?'ur':'en'),'text/plain;charset=utf-8');
$('plan-reset').onclick=()=>{done=[];renderPlan()};
setLanguage();
