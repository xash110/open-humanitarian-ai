import {SECTORS,UNITS,HEADERS,EXAMPLES,validate,parseCSV,toCSV,assess,supplies,shareable} from './core.mjs';
const words={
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
 download:['Download draft report','مسودہ رپورٹ محفوظ کریں'],footer:['Prototype v0.2 · MIT License · No AI model or field validation','ابتدائی نمونہ v0.2 · MIT لائسنس · AI ماڈل یا عملی تصدیق نہیں'],github:['View source on GitHub','GitHub پر کوڈ دیکھیں'],
 zone:['Zone code','علاقے کا کوڈ'],sector:['Sector','شعبہ'],households_needing:['Households needing','ضرورت مند گھرانے'],households_reached:['Households reached','امداد پانے والے گھرانے'],item:['Item','سامان'],target:['Target','ہدف'],available:['Available','دستیاب'],unit:['Unit','اکائی'],shortfall:['Shortfall','کمی'],surplus:['Surplus','اضافی'],needing:['Households needing','ضرورت مند گھرانے'],reached:['Reached','امداد یافتہ'],gap:['Remaining gap','باقی ضرورت'],
 water:['Water','پانی'],food:['Food','خوراک'],shelter:['Shelter','رہائش'],hygiene:['Hygiene','صفائی'],other:['Other','دیگر'],litres:['Litres','لیٹر'],packages:['Packages','پیکج'],kits:['Kits','کٹ'],
 remove:['Remove','حذف کریں'],synthetic:['Synthetic example data','فرضی مثالی اعداد'],custom:['User-entered aggregate data','صارف کے درج کردہ مجموعی اعداد'],empty:['No records. Add a row or import CSV.','کوئی اندراج نہیں۔ قطار شامل کریں یا CSV درآمد کریں۔'],
 count:['Counts must be whole numbers from 0 to 1 billion.','تعداد صفر سے ایک ارب تک مکمل عدد ہو۔'],schema:['Check exact CSV headers, zone codes and allowed categories.','CSV کے عنوانات، علاقے کے کوڈ اور مجاز شعبے چیک کریں۔'],size:['Maximum 5 MB and 10,000 rows.','زیادہ سے زیادہ 5 MB اور 10,000 قطاریں۔'],duplicate:['Duplicate zone/sector or supply item.','علاقہ اور شعبہ یا سامان دوبارہ درج ہوا ہے۔'],reach:['Reached cannot exceed needing.','امداد پانے والوں کی تعداد ضرورت مندوں سے زیادہ نہیں ہو سکتی۔'],csv:['Invalid CSV quoting.','CSV میں اقتباس کی غلطی ہے۔'],read:['Unable to read file.','فائل پڑھنا ممکن نہیں۔'],
 thresholdError:['Threshold must be a whole number of at least 10.','کم از کم تعداد 10 یا اس سے زیادہ مکمل عدد ہو۔'],suppressed:['No reportable sectors.','رپورٹ کے قابل کوئی شعبہ نہیں۔'],draftNote:['Draft only. Verify the figures and obtain authorization before sharing. Small cells are suppressed; no cross-sector household total is calculated.','صرف مسودہ۔ شیئر کرنے سے پہلے اعداد کی تصدیق اور اجازت حاصل کریں۔ کم تعداد والے اعداد حذف ہیں؛ مختلف شعبوں کے گھرانوں کی مجموعی تعداد نہیں نکالی گئی۔'],
 next:['Next step: review gaps with affected communities and response partners. Not an allocation decision.','اگلا قدم: متاثرہ آبادی اور امدادی شراکت داروں کے ساتھ ضروریات کا جائزہ لیں۔ یہ امداد کی تقسیم کا فیصلہ نہیں۔'],
 confirmExport:['Export is internal only and may expose sensitive aggregate information. Proceed?','یہ صرف اندرونی استعمال کے لیے ہے اور حساس مجموعی معلومات ظاہر کر سکتا ہے۔ آگے بڑھیں؟'],
 confirmClear:['Replace current records?','موجودہ اندراجات تبدیل کریں؟']
};
let lang=0,mode='assessment',rows={assessment:structuredClone(EXAMPLES.assessment),supply:structuredClone(EXAMPLES.supply)},synthetic={assessment:true,supply:true},valid=false,report='';
const $=id=>document.getElementById(id), t=k=>words[k]?.[lang]??k;
const el=(tag,text)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;return x};
const numeric=k=>['households_needing','households_reached','target','available'].includes(k);
function resetReview(){$('review').checked=false}
function setLanguage(){
 document.documentElement.lang=lang?'ur':'en';document.documentElement.dir=lang?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(x=>x.textContent=t(x.dataset.t));
 $('language').textContent=lang?'English':'اردو';$('language').lang=lang?'en':'ur';
 $('csv').setAttribute('aria-label',t('import'));render();
}
function render(){
 for(const m of ['assessment','supply'])$(m).setAttribute('aria-pressed',String(mode===m));
 $('source').textContent=t(synthetic[mode]?'synthetic':'custom');
 $('schema').textContent='CSV: '+HEADERS[mode].join(', ');$('schema').dir='ltr';
 $('report-panel').hidden=mode!=='assessment';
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
function update(){
 $('error').textContent='';$('cards').replaceChildren();report='';valid=false;
 $('result-table').tHead.replaceChildren();$('result-table').tBodies[0].replaceChildren();
 $('report-preview').textContent='';$('export').disabled=true;$('download-report').disabled=true;
 try{
  const data=mode==='assessment'?assess(rows[mode]):supplies(rows[mode]);valid=true;$('export').disabled=false;
  if(!data.length)$('cards').append(el('p',t('empty')));
  const keys=mode==='assessment'?['sector','needing','reached','gap']:['item','unit','target','available','shortfall','surplus'];
  tableData($('result-table'),keys,data);
  for(const r of data){
   const card=el('article');card.className='metric';
   card.append(el('h3',t(r.sector||r.item)),el('strong',String(r.gap??r.shortfall)),el('small',t(mode==='assessment'?'gap':'shortfall')+(r.unit?' · '+t(r.unit):'')));
   if(mode==='assessment'){const meter=el('progress');meter.className='meter';meter.max=r.needing||1;meter.value=r.reached;meter.setAttribute('aria-label',t(r.sector)+' '+t('reached'));card.append(meter,el('small',r.reached+' / '+r.needing+' '+t('reached')))}
   $('cards').append(card);
  }
  if(mode==='assessment'){
   let threshold=Number($('threshold').value);
   if(!Number.isSafeInteger(threshold)||threshold<10)throw Error('thresholdError');
   const publicRows=shareable(data,threshold);
   report=[t('report'),t('draftNote'),'',
    ...(publicRows.length?publicRows.map(r=>t(r.sector)+': '+t('needing')+' '+r.needing+' | '+t('reached')+' '+r.reached+' | '+t('gap')+' '+r.gap):[t('suppressed')]),'',t('next')].join('\n');
   $('report-preview').textContent=report;$('download-report').disabled=!$('review').checked;
  }
 }catch(e){$('error').textContent=t(e.message in words?e.message:'schema');}
}
function download(name,text,type){
 const url=URL.createObjectURL(new Blob([text],{type})),a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('language').onclick=()=>{lang=1-lang;resetReview();setLanguage()};
for(const m of ['assessment','supply'])$(m).onclick=()=>{mode=m;resetReview();render()};
$('example').onclick=()=>{if(rows[mode].length&&!confirm(t('confirmClear')))return;rows[mode]=structuredClone(EXAMPLES[mode]);synthetic[mode]=true;resetReview();render()};
$('clear').onclick=()=>{if(rows[mode].length&&!confirm(t('confirmClear')))return;rows[mode]=[];synthetic[mode]=false;resetReview();render()};
$('add').onclick=()=>{if(rows[mode].length>=10000){$('error').textContent=t('size');return}rows[mode].push(mode==='assessment'?{zone:'Z01',sector:'water',households_needing:0,households_reached:0}:{item:'water',target:0,available:0});synthetic[mode]=false;resetReview();render()};
$('csv').onchange=async()=>{const file=$('csv').files[0], selected=mode;$('csv').value='';if(!file)return;
 try{if(file.size>5e6)throw Error('size');const parsed=parseCSV(selected,await file.text());if(mode!==selected)return;if(rows[mode].length&&!confirm(t('confirmClear')))return;rows[mode]=parsed;synthetic[mode]=false;resetReview();render()}catch(e){$('error').textContent=t(e.message in words?e.message:'read')}};
$('template').onclick=()=>download(mode+'-template.csv',toCSV(mode,[]),'text/csv');
$('export').onclick=()=>{if(valid&&confirm(t('confirmExport')))download(mode+'-internal.csv',toCSV(mode,rows[mode]),'text/csv')};
$('threshold').oninput=()=>{resetReview();update()};$('review').onchange=update;
$('download-report').onclick=()=>{if(report&&$('review').checked&&!$('download-report').disabled)download('draft-situation-report.txt',report,'text/plain;charset=utf-8')};
setLanguage();
