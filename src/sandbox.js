import {recall} from './recall.js'
import {ico} from './icons.js'
import {regions} from './atlas.js'
import {duration,parts,totals,forecast,day} from './calendar.js'
import {habitsMind} from './habitsMind.js'
import {habitsHealth} from './habitsHealth.js'
import {foodMatrix,wireFood} from './food.js'
import './sandbox.css'


const habits=[...habitsMind,...habitsHealth]
const lookup=Object.fromEntries(habits.map(h=>[h.id,h]))
const example=h=>({id:h.id,days:h.days,amount:h.amount})
const tr=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:3})
const dateLabel=t=>new Date(t).toLocaleDateString('tr-TR',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'})
const start='2026-01-01'
const draft={start,days:duration(start,0,1,0),pct:100,tasks:[example(lookup.sudoku)],id:'sudoku',tab:'effects',region:null}
const task=()=>draft.tasks.find(r=>r.id===draft.id)
const info=()=>lookup[draft.id]
const shortDuration=()=>parts(draft.start,draft.days).map((v,i)=>v?v+' '+['yıl','ay','gün'][i]:'').filter(Boolean).join(' ')
const measure=(item,value)=>`${tr(value)} ${lookup[item.id].unit}`
const value=item=>totals(item,draft.days,draft.pct)
const supplements=h=>['creatine','omega'].includes(h.id)
const amount=(h,n)=>`<input aria-label="${h.name} miktarı, ${h.unit}" type="number" step="${h.step}" required value="${n}" min="${h.min}" max="${h.max}" data-n="amount">`
const pickBtn=(label,tag,action,active)=>`<button type="button" data-sb="${tag}" data-value="${action}" aria-pressed="${active}">${label}</button>`
const block=(title,items)=>`<fieldset><legend>${title}</legend>${items.map(h=>`<label><input type="checkbox" value="${h.id}" ${draft.tasks.some(t=>t.id===h.id)?'checked':''}><span>${h.name}<small>${h.skill}</small></span></label>`).join('')}</fieldset>`
function choose(modal,onApply){
 modal('Etkinlik seç',`<form class="sb-choose"><p>Birden çok etkinliği aynı plana ekleyebilirsin. Miktarları bir sonraki ekranda ayarla.</p>${block('Zihinsel etkinlikler',habitsMind)}${block('Hareket, beslenme ve sağlık',habitsHealth.filter(h=>!supplements(h)))}${block('Takviyeler · Örnek yetişkin senaryosu',habitsHealth.filter(supplements))}<p class="muted">Bu örnekler doz önerisi değildir. Çocuklar için takviye planı oluşturma.</p><div><button class="primary wide">Seçimi uygula</button></div></form>`)
 const el=document.querySelector('.sb-choose')
 const current=()=>[...el.querySelectorAll('input:checked')].map(n=>n.value)
 el.onchange=()=>{el.querySelector('button').disabled=!current().length}
 el.onsubmit=e=>{
  e.preventDefault()
  const keys=current()
  if(!keys.length)return
  const keep=draft.tasks.filter(t=>keys.includes(t.id))
  const added=keys.filter(id=>!keep.some(t=>t.id===id)).map(id=>example(lookup[id]))
  draft.tasks=[...keep,...added]
  el.closest('dialog').close()
  onApply(added[0]?.id||(keys.includes(draft.id)?draft.id:keys[0]))
 }
}
export function linksByRegion(id){
 return habits.filter(h=>h.regions.includes(id))
}
export function addScenario(id,region){
 const h=lookup[id]
 if(!h)return
 if(!draft.tasks.some(t=>t.id===id))draft.tasks.push(example(h))
 draft.id=id
 draft.region=h.regions.includes(region)?region:h.regions[0]||null
 draft.tab='effects'
}
function controlRow(item){
 const h=lookup[item.id]
 const selected=h.id===draft.id
 return `<section class="sb-task" data-id="${h.id}">
 <div>${pickBtn(`${ico(selected?'CircleDot':'Circle',17)}<strong>${h.name}</strong><span>${measure(item,value(item).total)}</span>`,'select',h.id,selected)}
 ${draft.tasks.length>1?`<button class="icon-btn" data-sb="remove" data-value="${h.id}" aria-label="${h.name} etkinliğini kaldır">${ico('X',16)}</button>`:''}</div>
 ${selected?`<div class="sb-amounts"><label>${h.id==='omega'?'Günlük EPA + DHA':'Her seferinde'}<span>${amount(h,item.amount)} ${h.unit}</span></label><label>Haftada<span><input data-n="frequency" aria-label="${h.name} haftada kaç gün" type="number" required min="1" max="7" step="1" value="${item.days}"> gün</span></label></div>
 <input aria-label="${h.name} miktarını ayarla" data-n="adjust" type="range" min="${h.min}" max="${h.max}" step="${h.step}" value="${item.amount}">
 <small class="sb-schedule"></small>
 ${supplements(h)?`<p class="sb-warn">Yetişkinler için kurgu. Doz önerisi yoktur. ${h.safety||''}</p>`:''}`:''}</section>`
}
function controls(){
 return `<div class="lesson sandbox-controls">
 <div class="row-title">${ico('SlidersHorizontal')}<strong>Sandbox</strong><button class="link" data-sb="help">${ico('CircleHelp',16)} Nasıl çalışır?</button></div>
 <h1>Alışkanlık deneyi</h1>
 <div class="sb-duration"><strong></strong><small></small></div>
 <input aria-label="Süre, gün" data-n="elapsed" type="range" min="1" max="3652" step="1">
 <div class="sb-presets">${[1,6,12,60,120].map(m=>pickBtn(m<12?m+' ay':m/12+' yıl','time',m,false)).join('')}</div>
 <fieldset class="sb-ymd"><legend class="sr-only">Takvim süresi</legend>${['Yıl','Ay','Gün'].map((k,i)=>`<label><input data-n="${['y','m','d'][i]}" type="number" required min="0" max="${[10,11,30][i]}" step="1">${k}</label>`).join('')}</fieldset>
 <label class="sb-rate">Devamlılık <output></output><input type="range" data-n="pct" min="0" max="100" value="${draft.pct}" step="1"></label>
 <div class="between"><h2>Planım</h2><button data-sb="add" class="link">${ico('Plus',16)} Etkinlik ekle</button></div>
 <div class="sb-plan">${draft.tasks.map(controlRow).join('')}</div>
 <button class="primary wide sb-jump" data-sb="show">Sonuçları gör ${ico('ArrowRight')}</button>
 <details class="sb-options"><summary>Nasıl daha iyi öğrenirim?</summary>
 <p>Önce görmek istediğin değişimi seç. Aşağıdaki örneklerden birini planına ekleyip Araştırma bölümünden kanıtları incele.</p>
 ${[['retrieval','Daha uzun süre hatırlamak','Bugün öğrendiğin bir bölgenin adını yarın bakmadan söyle. Sonra doğrula.'],['reading','Anladığımı anlatmak','Birlikte okuduğun kişiye öykünün sonunu kendi sözlerinle anlat.'],['math','Bir kuralı yeni soruda kullanmak','Çözümü ezberlemek yerine nedenini açıkla. Aynı kuralı yeni bir sayıyla dene.'],['sleep','Dikkatimi korumak','Uykudan ödün vermeden kısa çalışma araları planla.']].map(([id,name,text])=>`<button class="row" data-sb="example" data-value="${id}"><span>${name}<small>${text}</small></span>${ico('Plus')}</button>`).join('')}
 <p class="muted">Tek bir konuda hızlanmak başka işlerde aynı gelişimi garanti etmez. Başlangıçta ve sonra benzer güçlükte yeni bir görevi karşılaştır.</p></details>
 <details class="sb-options"><summary>Besin matriksi</summary>${foodMatrix()}</details>
 <details class="sb-options"><summary>Takvim ve hesaplama</summary><label>Başlangıç <input type="date" data-n="date" min="1900-01-01" max="2100-12-31" value="${draft.start}"></label>
 <p class="muted">Başlangıç günü sayılır, bitiş günü sayılmaz. Ay sonu ve artık yıllar hesaba katılır. Haftalık sıklık günlere yayılır. Eksik hafta yukarı, devam oranıyla çarpılan gün sayısı aşağı yuvarlanır. Sıfır süre yerine en az bir gün kullanılır. Miktar sınırları bu hesap aracına aittir.</p></details>
 <p class="muted">Örnek plan bu sekme açıkken korunur. Tüm miktarlar örnektir. Kişisel sağlık veya doz önerisi verilmez.</p></div>`
}

const periods={
 math:['8 hafta',56],meditation:['8 hafta',56],language:['11 hafta',77],
 sleep:['12 gün',12],creatine:['6 hafta kreatin',42],
 omega:['Ortalama 2,8 yıl ve yaklaşık 2 yıl',Math.round(365.25*2.8)],
 pressure:['Ortanca 5,11 yıl izlem',Math.round(365.25*5.11)]
}
function evidenceWindow(h,plan){
 const {days,start}=plan
 const [text,studyDays]=periods[h.id]||(h.months?[`${tr(h.months)} ay`,duration(start,0,h.months,0)]:[])
 if(!studyDays)return h.id==='sudoku'?'Bu araştırma insanları tek bir zamanda karşılaştırdı. 1 ay ve 10 yıl arasındaki değişimi ölçmedi.':'Bu çalışmadan seçtiğin miktar ve süre için kişisel bir sonuç çıkarılamaz.'
 const length=Math.max(days,studyDays)
 const bar=(caption,data,n)=>`<div><span>${caption}</span><strong>${data}</strong><i style="--length:${100*n/length}%"></i></div>`
 return `<div class="study-time">${bar('Plan',shortDuration(),days)}${bar('Araştırma',text,studyDays)}</div><p class="muted">${days>studyDays?'Plan, gösterilen araştırma süresini aşıyor. Sonucun devam edip etmediği bilinmiyor.':'Süre benzer olsa bile başlangıç koşulları, yaş ve çalışma yöntemi sonucu değiştirebilir.'} Çubuklar yalnız süreyi karşılaştırır.</p>`
}


function activityReport(){
 const h=info(), item=task()
 const {active,total,scheduled}=value(item)
 const cal=Date.parse(draft.start)+draft.days*day
 const time=draft.days>1?shortDuration():'1 gün'
 const header=`<div class="sb-lede"><div><h2>${h.name} · ${measure(item,total)}</h2><small>${dateLabel(draft.start)} → ${dateLabel(cal)} · ${active} / ${scheduled} gün</small></div><button data-sb="edit" class="link">${ico('SlidersHorizontal',16)} Planı düzenle</button></div>`
 const tabs=`<div class="sb-tabs">${[['effects','Beyinde'],['time','Zaman'],['science','Araştırma'],['together','Tüm plan']].map(([key,name])=>pickBtn(name,'tab',key,draft.tab===key)).join('')}</div>`
 let body=''
 if(draft.tab==='time'){
  const times=forecast(draft.start,item,draft.pct)
  const high=times.at(-1).total||1
  body=`<p><strong>${time} boyunca</strong> ${active} gün × ${measure(item,item.amount)} = ${measure(item,total)}.</p>
  <div class="sb-chart">${times.map(t=>`<button data-sb="time" data-value="${t.months}"><span>${t.months<12?t.months+' ay':t.months/12+' yıl'}</span><i style="--w:${t.total/high*100}%"></i><b>${measure(item,t.total)}</b></button>`).join('')}</div>
  <p class="muted">Çubuklar biriken miktarı gösterir. Öğrenme doğrusal ilerlemez. Birikmiş miktardan zekâ, hafıza ya da doku değişimi hesaplanamaz.</p>`
 }else if(draft.tab==='science'){
  body=`<p class="muted">Planında ${measure(item,item.amount)} · Haftada ${item.days} gün · ${time}</p><h3>${h.level}</h3><p>${h.evidence}</p>${evidenceWindow(h,draft)}<p class="muted">${h.safety||''}</p><a target="_blank" rel="noopener noreferrer" href="${h.source}">${h.study} ${ico('ArrowUpRight',16)}</a>`
 }else if(draft.tab==='together'){
  const associations=new Map()
  body=`<p><strong>${time} · %${draft.pct} devamlılık</strong></p>${draft.tasks.map(t=>{
   const data=lookup[t.id]
   const v=value(t)
   if(v.active)for(const k of data.regions)associations.set(k,[...(associations.get(k)||[]),data.name])
   return `<button class="row" data-sb="result" data-value="${t.id}"><span>${data.name} · ${measure(t,v.total)}<small>${v.active} gün · ${data.skill}</small></span>${ico('ChevronRight',16)}</button>`
  }).join('')}<h3>İlgili bölgeler</h3>
  ${[...associations].map(([k,names])=>`<button class="row" data-sb="map" data-value="${k}"><i class="swatch" style="--part:${regions[k].color}"></i><span>${regions[k].name}<small>${names.join(' · ')}</small></span>${ico('LocateFixed',16)}</button>`).join('')||'<p>Bu planda bölgesel eşleştirme yok.</p>'}
  <p class="muted">Ortak bir bölge farklı işlerde görev alabilir. Etkiler toplanamaz. Her satırdaki kaynak kendi koşullarıyla okunmalıdır.</p>`
 }else{
  body=`<p><strong>${h.skill}.</strong> ${active?h.simple:'Bu sürede etkinlik günü yok. Aşağıda etkinliğin nasıl çalıştığını inceleyebilirsin.'}</p>
   ${!h.regions.length?'<p class="muted">Bu çalışma tek bir beyin bölgesine özgü etki göstermiyor. Model genel görünümde.</p>':''}
   <div class="sb-links">${h.regions.map(k=>pickBtn(`<i class="swatch" style="--part:${regions[k].color}"></i>${regions[k].name}`,'map',k,draft.region===k)).join('')}</div>
   <p>${h.mechanism}</p>${draft.region?`<div class="sb-region"><strong>${regions[draft.region].name}</strong><p>${regions[draft.region].simple}</p><button class="link" data-action="area:${draft.region}">Atlasta ayrıntılı incele ${ico('ArrowRight',16)}</button></div>`:''}
   <button class="row" data-sb="recall">${ico('Target')} Üç yeri hatırla ${ico('ChevronRight')}</button>
   <h3>Nasıl deneyebilirsin?</h3><p>${h.practice}</p><p class="muted">${h.safety||''}</p>
   <button class="row" data-sb="tab" data-value="science">${ico('BookOpen')} Araştırma ne buldu? ${ico('ChevronRight')}</button>
   ${supplements(h)?`<button class="row" data-action="experiment:${h.id==='omega'?1:2}">${ico('FlaskConical')} ${h.id==='omega'?'Bariyer nasıl çalışır?':'ATP nasıl yenilenir?'} ${ico('ChevronRight')}</button>`:''}
   <button class="row" data-action="experiment:3">${ico('Network')} Sinaps nasıl değişir? ${ico('ChevronRight')}</button>`
 }
 return header+tabs+`<div class="sb-explanation">${body}</div>`
}

export function mountSandbox(panel,report,modal,locate){
 const mobile=()=>matchMedia('(max-width:960px)').matches
 const atlas=document.getElementById('atlas')
 const find=q=>panel.querySelector(q)
 const input=k=>find(`[data-n="${k}"]`)
 function bringResults(){
  if(mobile())atlas.scrollIntoView({block:'start'})
 }
 function show(){
  report.innerHTML=activityReport()
  report.scrollTop=0
 }
 function refresh(){
  const {start,days,pct}=draft
  const [y,m,d]=parts(start,days)
  const max=duration(start,10,0,0)
  input('elapsed').max=max
  input('elapsed').setAttribute('aria-valuetext',shortDuration())
  for(const [k,n] of Object.entries({y,m,d,elapsed:days,pct,amount:task().amount,adjust:task().amount,frequency:task().days})){
   if(input(k).valueAsNumber!==n)input(k).value=n
  }
  input('m').disabled=input('d').disabled=y===10
  find('.sb-duration strong').textContent=shortDuration()
  find('.sb-duration small').textContent=tr(days)+' gün'
  find('.sb-rate output').textContent='%'+pct
  for(const el of panel.querySelectorAll('.sb-presets button'))el.setAttribute('aria-pressed',duration(start,0,+el.dataset.value,0)===days)
  for(const t of draft.tasks){
   find(`[data-id="${t.id}"] [data-sb="select"] span`).textContent=measure(t,value(t).total)
  }
  const v=value(task())
  find('.sb-schedule').textContent=`${v.scheduled} planlı günden ${v.active} gün · ${measure(task(),v.total)}`
  show()
 }
 function repaint(){
  find('.sb-plan').innerHTML=draft.tasks.map(controlRow).join('')
  refresh()
  locate(draft.region)
 }
 function select(id){
  draft.id=id
  draft.region=info().regions[0]||null
  draft.tab='effects'
  repaint()
 }
 function change(e){
  const el=e.target,k=el.dataset.n
  if(!k)return
  // input already committed this value. Replacing the report on blur can
  // remove a pressed tab between pointerdown and click.
  if(e.type==='change'&&el.validity.valid&&el.dataset.applied===el.value)return
  const n=el.valueAsNumber
  if(el.type==='number'&&e.type==='input'&&(!el.validity.valid||!Number.isFinite(n)))return
  if(e.type==='change'&&!el.validity.valid){el.reportValidity();if(k==='date')el.value=draft.start;refresh();return}
  switch(k){
   case 'date':
    if(!el.value||!el.validity.valid){el.value=draft.start;return}
    draft.days=duration(el.value,...parts(draft.start,draft.days))
    draft.start=el.value
    break
   case 'y':case 'm':case 'd':
    draft.days=duration(draft.start,...['y','m','d'].map(k=>Number(input(k).value)))
    break
   case 'elapsed':draft.days=n;break
   case 'pct':draft.pct=n;break
   case 'amount':case 'adjust':task().amount=n;break
   case 'frequency':task().days=n;break
   default:return
  }
  refresh()
  el.dataset.applied=el.value
 }
 function click(e){
  const button=e.target.closest('button[data-sb]')
  if(!button)return
  const {sb,value:id}=button.dataset
  switch(sb){
   case 'tab':draft.tab=id;show();report.querySelector(`[data-value="${id}"]`)?.focus({preventScroll:true});return
   case 'time':draft.days=duration(draft.start,0,+id,0);refresh();return
   case 'show':bringResults();return
   case 'edit':panel.scrollIntoView({block:'start'});panel.scrollTop=0;return
   case 'example':addScenario(id);repaint();bringResults();return
   case 'add':choose(modal,select);return
   case 'select':if(id===draft.id)bringResults();else select(id);return
   case 'result':select(id);bringResults();return
   case 'remove':
    draft.tasks=draft.tasks.filter(t=>t.id!==id)
    if(draft.id===id)select(draft.tasks[0].id)
    else repaint()
    return
   case 'map':
    draft.region=id;locate(id)
    if(draft.tab==='together'){
     report.querySelectorAll('[data-sb="map"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.value===id))
    }else show()
    bringResults();return
   case 'recall':recall(modal);return
   case 'help':
    modal('Alışkanlıkları karşılaştır',`<p>Bir ay boyunca her gün bir Sudoku ile başla. Zamanı 10 yıla çıkar veya yıl, ay ve gün gir. Etkinlik ekle ile aynı plana kitap, yürüyüş veya beslenme de ekleyebilirsin.</p><p>Her etkinliğin miktarını ve haftada kaç gün yapıldığını ayrı seç. Devamlılık bütün planı etkiler. Sonuçlarda <strong>Zaman</strong> toplam pratiği, <strong>Araştırma</strong> ise çalışmanın kendi bulgularını gösterir.</p><p>Görünen bölge göreve katılan bir ağ örneğidir. Renklendirme bölgenin büyüdüğünü ya da bir takviyenin oraya ulaştığını göstermez. Nöroplastisite deneyimle değişebilme özelliğidir. Zekâ birçok beceriyi içerir. Bir oyunda gelişmenin her beceriye aktarılacağı söylenemez.</p><p>Bir beceriyi izlemenin yolu aynı zorlukta yeni örnekler kullanmak, hata sayısını ve gecikmeli hatırlamayı karşılaştırmaktır.</p><button class="btn wide" data-action="lesson:m-transfer">${ico('BookOpen')} Öğrenme ne zaman aktarılır?</button>`)
  }
 }
 panel.innerHTML=controls()
 wireFood(panel)
 draft.region=draft.region||info().regions[0]||null
 repaint()
 const ui=find('.sandbox-controls')
 ui.addEventListener('click',click)
 ui.addEventListener('input',change)
 ui.addEventListener('change',change)
 report.addEventListener('click',click)
 return ()=>report.removeEventListener('click',click)
}
