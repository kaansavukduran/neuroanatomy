import './anatomy.css'
import {basics} from './basics.js'
import {tours} from './tours.js'
import {ico} from './icons.js'
import {t,lang} from './lang.js'
import {systemsA} from './systemsA.js'
import {systemsB} from './systemsB.js'
import {eyeLessons} from './eyeLessons.js'
import {specimen} from './specimen.js'

const guides=[...basics,...tours]
const sections={
 all:['Tüm vücut','Whole body','Corpus humanum'],skin:['Deri','Skin','Integumentum commune'],bones:['İskelet','Skeleton','Systema skeletale'],joints:['Eklemler','Joints','Juncturae'],muscles:['Kaslar','Muscles','Systema musculare'],
 neural:['Sinir sistemi ve duyular','Nerves and senses','Systema nervosum · Organa sensuum'],
 circulation:['Kalp ve damarlar','Heart and vessels','Systema cardiovasculare'],lymph:['Lenf sistemi','Lymphatic system','Systema lymphoideum'],
 respiratory:['Solunum','Respiration','Systema respiratorium'],digestive:['Sindirim','Digestion','Systema digestorium'],urinary:['Üriner sistem','Urinary system','Systema urinarium'],
 endocrine:['Endokrin sistem','Endocrine system','Glandulae endocrinae'],reproductive:['Üreme sistemi','Reproductive system','Systemata genitalia'],
 optics:['Işık ve odak','Light and focus','Apparatus dioptricus'],coats:['Katmanlar ve retina','Coats and retina','Tunicae bulbi'],
 cells:['Retina hücreleri','Retinal cells','Retina'],extra:['Kapak ve gözyaşı','Eyelids and tears','Organa oculi accessoria']
}
const eyeSections=['optics','coats','cells','muscles','extra']
const partList=[...systemsA,...systemsB]
const catalog=Object.fromEntries([...partList,...eyeLessons].map(d=>[d.id,d]))
const unitNames=[['Yer ve görev','Location and role'],['Yapı','Structure'],['Bağlantılar','Connections'],['Klinik örnek','Clinical example'],['Kendini dene','Test yourself']]
const label=pair=>pair[lang()==='en'?1:0]
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i')
const locationFor=(eye,id)=>'anatomy:'+(eye?'eye/':'body/')+id
function findParts(q){
 const needle=norm(q.trim())
 return needle?[...partList,...eyeLessons].filter(d=>norm([...d.name,d.latin].join(' ')).includes(needle)).slice(0,20).map(d=>({
   title:label(d.name),type:d.latin,action:locationFor(eyeLessons.includes(d),d.id)
 })):[]
}
function readDone(){
 try{return new Set(JSON.parse(localStorage.getItem('na-anatomy-done')||'[]').filter(k=>Object.hasOwn(catalog,k)))}catch{return new Set()}
}
const completed=readDone()
function clearAnatomy(){
 completed.clear()
 try{localStorage.removeItem('na-anatomy-done')}catch{}
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const act=(action,icon,text)=>`<button data-action="${action}" class="btn">${ico(icon,17)}${text}</button>`
const ctrl=(key,icon,tr,en)=>`<button data-spec="${key}" title="${t(tr,en)}" aria-label="${t(tr,en)}">${ico(icon)}</button>`
function mountAnatomy(panel,stage,route,save,voice){
 const [kind,code,position]=route.split('/')
 const eye=kind==='eye',data=eye?eyeLessons:partList
 const systems=eye?eyeSections:['all',...new Set(data.map(d=>d.system))]
 const topic=id=>data.find(d=>d.id===id)
 const name=id=>label(topic(id).name)
 const groupName=k=>k==='muscles'&&eye?t('Göz kasları','Eye muscles'):label(sections[k])
 const latinName=k=>k==='muscles'&&eye?'Musculi externi bulbi oculi':sections[k][2]
 const classList=k=>data.filter(d=>k==='all'||d.system===k)
 const systemOf=id=>topic(id)?.system||(systems.includes(id)?id:systems[0])
 let guide=eye?null:guides.find(g=>'tour-'+g.id===code)
 let stop=guide?.steps[Number(position)]?Number(position):0
 let selected=guide?.steps[stop][0]||topic(code)?.id||'',group=systemOf(selected||code)
 function remember(){save(kind+'/'+(guide?'tour-'+guide.id+'/'+stop:(selected||group)))}
 let step=0,answer=-1,status='loading',showTags=true
 const controller=new AbortController(),events={signal:controller.signal}
 const root=stage.querySelector.bind(stage)
 const intro=()=>eye?t('Işığın yolunu izle. Sonra retinadaki hücrelere ve gözü hareket ettiren kaslara geç.','Trace the light. Then explore the cells of the retina and the muscles that move the eye.'):
 t('Bir yapıya dokun. Yerini, nasıl çalıştığını ve komşularını adım adım öğren.','Select a structure. Explore where it lies, how it works and what surrounds it.')
 const option=(id,text,selected)=>`<option value="${id}" ${selected?'selected':''}>${esc(text)}</option>`
 function pickers(){
  const ids=classList(group)
  return `<select id="atlas-system" aria-label="${t('Sistem','System')}">${systems.map(k=>option(k,groupName(k),k===group)).join('')}</select>
   <select id="atlas-structure" aria-label="${t('Yapı','Structure')}">${option('',t('Yapı seç','Select part')+' · '+ids.length,!selected)}${ids.map(d=>option(d.id,label(d.name),d.id===selected)).join('')}</select>`
 }
 stage.innerHTML=`<div class="spec-stage">
  <div class="spec-heading">
   <button data-action="${eye?'anatomy:body/eye':'mode:0'}">${ico('ChevronLeft',17)}${eye?t('Vücut','Body'):t('Beyin','Brain')}</button>
   <div class="spec-selects"></div>
   ${ctrl('tags','Tags','Etiketler','Labels')}
  </div>
  <div class="spec-scene">
   <canvas id="specimen" aria-label="${t('Modeli sürükleyerek veya ok tuşlarıyla döndür','Drag or use arrow keys to rotate the model')}" tabindex="0"></canvas>
   <svg class="spec-rays" aria-hidden="true"></svg>
   <svg class="spec-lines" aria-hidden="true"></svg>
   <div class="spec-labels"></div>
   <div class="spec-status" role="status">${t('Model yükleniyor…','Loading model…')}</div>
  </div>
  <div class="spec-caption" aria-live="polite"></div>
  <div class="spec-motion" hidden>
    ${ctrl('play','Play','İletimi oynat veya durdur','Play or pause')}
    <input id="spec-time" type="range" min="0" max="1000" step="1" value="0" aria-label="${t('Işık ve sinyalin ilerleyişi','Light and signal progress')}">
    <span></span>
  </div>
  <div class="dock">
   ${ctrl('flip','RefreshCw','Arkadan bak','See the back')}${ctrl('minus','Minus','Uzaklaştır','Zoom out')}${ctrl('plus','Plus','Yakınlaştır','Zoom in')}${ctrl('reset','RotateCcw','Bakışı sıfırla','Reset view')}
   <button data-spec="focus">${ico('Focus',17)}${t('Odakla','Focus')}</button>
  </div>
  <div class="spec-note"></div>
 </div>`
 panel.innerHTML='<div class="lesson spec-lessons"></div>'
 const lessons=panel.firstElementChild
 function paintStage(){
   const d=topic(selected)
   root('.spec-selects').innerHTML=pickers()
   root('[data-spec="tags"]').setAttribute('aria-pressed',String(showTags))
   root('.spec-caption').innerHTML=`<strong>${esc(d?label(d.name):groupName(group))}</strong> <em lang="la">${esc(d?d.latin:latinName(group))}</em>`
   root('[data-spec=focus]').hidden=!selected||status==='still'
   root('[data-spec=flip]').hidden=status==='still'
   root('.spec-motion').hidden=!(['still','ready'].includes(status)&&eye&&['optics','coats','cells'].includes(group))
   root('.spec-note').textContent=status==='still'?t('Sabit görünüm · Etiketlerden bir yapı seç','Fixed view · Select a label'):
     eye&&group==='cells'?t('Sarı ışık · Mavi sinir iletimi · Şematik','Yellow light · Blue nerve signal · Schematic'):
     t('Eğitim modeli · Boyutlar ve konumlar yaklaşık','Teaching model · Approximate size and position')
 }
 function listRow(d){
   return `<button class="row" data-part="${d.id}">${ico(completed.has(d.id)?'CircleCheck':'CircleDot',17)}<span>${esc(label(d.name))}<small lang="la">${esc(d.latin)}</small></span>${ico('ChevronRight',16)}</button>`
 }
function guidePage(d){
   const [id,tr,en]=guide.steps[stop]
   const last=stop===guide.steps.length-1
   return `<button class="back" data-system="all">${ico('ChevronLeft',17)}${t('Tüm turlar','All tours')}</button>
   <div class="row-title">${ico('Route',17)}${esc(label(guide.title))}<span class="count">${stop+1} / ${guide.steps.length}</span></div>
   <progress value="${stop+1}" max="${guide.steps.length}" aria-label="${t('Tur adımı','Tour step')}"></progress>
   <h1>${esc(label(d.name))}</h1><p class="latin" lang="la">${esc(d.latin)}</p>
   <p class="lead">${esc(t(tr,en))}</p>
   <div class="controls">
     ${stop?ctrl('earlier','ChevronLeft','Önceki adım','Previous step'):''}
     ${ctrl('narrate','Volume2','Dinle','Listen')}
     <button class="primary" data-spec="advance">${last?t('Turu bitir','Finish tour'):t('Sonraki adım','Next step')}${ico('ArrowRight',17)}</button>
   </div>
   <button class="row" data-part="${id}">${ico('BookOpen',17)}${t('Bu yapıyı ayrıntılı incele','Study this structure')}${ico('ChevronRight',16)}</button>
   <details><summary>${t('Turun durakları','Tour stops')}</summary>${guide.steps.map(([part],i)=>`<button class="row" data-tour="${guide.id}" data-stop="${i}">${i+1}. ${esc(name(part))}${ico(i===stop?'CircleDot':'ChevronRight',16)}</button>`).join('')}</details>
   <a href="${esc(guide.source)}" target="_blank" rel="noopener noreferrer">${t('Kaynak','Source')} · ${new URL(guide.source).hostname} ${ico('ArrowUpRight',15)}</a>`
 }
 function guideIndex(set,title){
   return `<details class="spec-guide"><summary>${title} · ${set.length}</summary>${set.map(g=>`<button class="row" data-tour="${g.id}">${ico('Route',17)}<span>${esc(label(g.title))}<small lang="la">${esc(g.latin)}</small></span>${ico('ChevronRight',16)}</button>`).join('')}</details>`
 }
 function openGuide(id,at){
   const item=guides.find(g=>g.id===id)
   if(!item?.steps[at])return
   guide=item;stop=at
   choose(guide.steps[stop][0],true)
 }

 function introPage(){
   const items=classList(group)
   const entries=group==='all'?systems.slice(1).map(k=>{
     const subset=classList(k)
     return `<button class="row" data-system="${k}">${ico('Layers',17)}<span>${groupName(k)}<small lang="la">${latinName(k)}</small></span><b>${subset.length}</b>${ico('ChevronRight',16)}</button>`
   }).join(''):items.map(listRow).join('')
   const done=items.filter(d=>completed.has(d.id)).length
   const home=group==='all'
   const first=items.find(d=>!completed.has(d.id))||items[0]
   return `<div class="row-title">${ico(eye?'Eye':'PersonStanding')}${eye?t('Göz atlası','Eye atlas'):t('Sistematik anatomi','Systematic anatomy')}<span class="count">${done} / ${items.length}</span></div>
   <progress value="${done}" max="${items.length}" aria-label="${t('Doğru yanıtlanan konular','Correctly answered topics')}"></progress>
   <h1>${groupName(group)}</h1><p class="latin" lang="la">${latinName(group)}</p>
   <p>${intro()}</p>
   <div class="controls"><button class="primary" ${home?'data-tour="'+basics[0].id+'"':'data-part="'+first.id+'"'}>${t('Adım adım başla','Learn step by step')}${ico('ArrowRight',16)}</button>
   ${eye?act('area:optic','Route',t('Beyne giden yol','To the brain')):act('anatomy:eye/optics','Eye',t('Göz atlası','Eye atlas'))}</div>
   ${home?guideIndex(basics,t('Anatomide ilk adımlar','First steps in anatomy'))+guideIndex(tours,t('Vücutta bir yolculuk','Journeys through the body')):''}
   ${eye&&group==='optics'?eyeSections.slice(1).map(k=>`<button class="row" data-system="${k}">${ico('Layers',17)}<span>${groupName(k)}<small lang="la">${latinName(k)}</small></span>${ico('ChevronRight',16)}</button>`).join(''):''}
   <h2>${group==='all'?t('Sistemler','Systems'):t('Yapılar','Structures')}</h2>${entries}
   ${!eye?act('body','Network',t('Sinir iletimini izle','Trace a nerve signal')):''}`
 }
 function lessonPage(d){
   const quiz=step===4,correct=answer===d.answer
   const next=data[(data.indexOf(d)+1)%data.length]
   const content=quiz?`<p class="lead">${esc(label(d.question))}</p>${d.options.map((o,i)=>`<button class="option ${answer===i?correct?'ok':'error':''}" data-check="${i}" ${correct?'disabled':''}>${esc(label(o))}${answer===i?ico(correct?'Check':'X',17):''}</button>`).join('')}
   <p role="status">${correct?t('Doğru. ','Correct. ')+esc(label(d.why)):answer>=0?t('Bir daha dene. Önceki adıma dönebilirsin.','Try again. You can revisit the previous step.'):''}</p>`:
   `<p class="lead">${esc(label(d.steps[step]))}</p>`
   let link=''
   if(d.id==='eye')link=act('anatomy:eye/optics','Eye',t('Gözün içine gir','Enter the eye'))
   if(d.id==='brain')link=act('mode:0','Brain',t('Beyin atlasına git','Open the brain atlas'))
   if(d.id==='cord')link=act('body:cord','Network',t('Sinir iletimini izle','Trace a nerve signal'))
   if(eye&&['cornea','pupil','lens','retina','fovea'].includes(d.id))link+=`<button class="row" data-system="cells">${ico('Microscope',17)}${t('Retina hücrelerine yaklaş','Zoom in on retinal cells')}${ico('ChevronRight',16)}</button>`
   if(eye&&['optic','retina','ganglion'].includes(d.id))link+=act('area:optic','Route',t('Beyne giden yol','To the brain'))
   return `<button class="back" data-system="${group==='skin'?'all':group}">${ico('ChevronLeft',17)}${groupName(group==='skin'?'all':group)}</button>
    <h1>${esc(label(d.name))}</h1>
    <p class="latin" lang="la">${esc(d.latin)}</p>
    <div class="row-title">${label(unitNames[step])}<span class="count">${step+1} / 5</span></div>
    <div class="segments" aria-hidden="true">${unitNames.map((_,i)=>`<i class="${i<=step?'passed':''}"></i>`).join('')}</div>
    <div class="spec-text">${content}</div>
    <div class="controls">
    ${step?ctrl('prev','ChevronLeft','Önceki adım','Previous step'):''}
    ${ctrl('speak','Volume2','Dinle','Listen')}
    ${!quiz||correct?`<button class="primary" data-spec="next">${quiz?t('Sonraki yapı','Next structure'):step===3?t('Soruyu çöz','Take the quiz'):t('Sonraki adım','Next step')}${ico('ArrowRight',17)}</button>`:''}
    </div>
    ${link}
    <details><summary>${t('Aynı sistemde','Same system')}</summary>${classList(group).map(listRow).join('')}</details>
    <a href="${esc(d.source)}" target="_blank" rel="noopener noreferrer">${t('Ders kaynağı','Source')} · ${new URL(d.source).hostname} ${ico('ArrowUpRight',15)}</a>
    ${correct?`<button class="row" data-part="${next.id}">${esc(label(next.name))}${ico('ChevronRight',17)}</button>`:''}`
 }
 function paint(){
   const d=topic(selected)
   lessons.innerHTML=guide?guidePage(d):d?lessonPage(d):introPage()
   document.title=(d?label(d.name):groupName(group))+' · '+t('Anatomi','Anatomy')
 }
 function note(value,playing){
   const play=root('[data-spec=play]')
   if(play.getAttribute('aria-pressed')!==String(playing)){
     play.innerHTML=ico(playing?'Pause':'Play',18)
     play.setAttribute('aria-pressed',String(playing))
   }
   root('#spec-time').value=Math.round(value*1000)
   const caption=group==='cells'?
     value<.49?t('Işık','Light'):t('Sinir sinyali','Neural signal'):
     value<.14?'Cornea':value<.24?'Pupilla':value<.43?'Lens':value<.94?'Corpus vitreum':'Retina'
   const el=root('.spec-motion span')
   if(el.textContent!==caption)el.textContent=caption
 }
 function report(next){
   status=next
   const statusEl=root('.spec-status')
   statusEl.hidden=next!=='error'
   if(!statusEl.hidden)statusEl.innerHTML=t('Model yüklenemedi.','Model could not load.')+act(locationFor(eye,selected||group),'RotateCcw',t('Tekrar dene','Retry'))
   paintStage()
 }
 const scene=specimen(root('.spec-scene'),eye,name,choose,report,note)
 function choose(key,guided=false){
   if(!guided)guide=null
   voice()
   selected=topic(key)?.id||''
   group=systemOf(key)
   step=0;answer=-1
   remember()
   paintStage();paint()
   scene.choose(selected,group,guided)
   panel.scrollTop=0
   if(matchMedia('(max-width:960px)').matches){
     if(guided)window.scrollTo(0,Math.max(stage.offsetTop,panel.getBoundingClientRect().top+scrollY+Math.min(410,innerHeight*.55)-innerHeight))
     else stage.scrollIntoView({block:'start'})
   }
 }
 function action(e){
   const b=e.target.closest('button')
   if(!b)return
   const {part,system,spec,check}=b.dataset
   if(b.dataset.tour){openGuide(b.dataset.tour,Number(b.dataset.stop)||0);return}
   if(guide&&spec==='narrate'){
     const [,tr,en]=guide.steps[stop]
     voice(name(selected)+'. '+t(tr,en));return
   }
   if(guide&&(spec==='advance'||spec==='earlier')){
     if(spec==='advance'&&stop+1===guide.steps.length)choose('all')
     else openGuide(guide.id,stop+(spec==='advance'?1:-1))
     return
   }
   if(part||system){choose(part||system);return}
   if(spec==='speak'){
     const d=topic(selected)
     voice(label(d.name)+'. '+label(step===4?d.question:d.steps[step]))
     return
   }
   if(check!==undefined||spec==='prev'||spec==='next'){
     const d=topic(selected)
     voice()
     if(check!==undefined){
       answer=Number(check)
       if(answer===d.answer){
         completed.add(selected)
         try{localStorage.setItem('na-anatomy-done',JSON.stringify([...completed]))}catch{}
       }
     }else if(step===4&&spec==='next'){
       choose(data[(data.indexOf(d)+1)%data.length].id);return
     }else{
       step+=spec==='next'?1:-1;answer=-1
     }
     paint()
     lessons.querySelector('.spec-text').scrollIntoView({block:'nearest'})
     if(!e.detail)lessons.querySelector('[data-spec=next],.option')?.focus({preventScroll:true})
     return
   }
   if(!spec)return
   if(spec==='tags'){showTags=!showTags;b.setAttribute('aria-pressed',String(showTags))}
   scene.command(spec)
 }
 panel.addEventListener('click',action,events)
 stage.addEventListener('click',action,events)
 stage.addEventListener('change',e=>{
    if(e.target.id==='atlas-system')choose(e.target.value)
    if(e.target.id==='atlas-structure')choose(e.target.value||group)
 },events)
 root('#spec-time').addEventListener('input',e=>scene.seek(+e.target.value/1000),events)
 paintStage();paint();remember()
 scene.choose(selected,group,true)
 const dispose=()=>{controller.abort();scene.dispose()}
 dispose.refresh=()=>{
   paintStage();paint();scene.redraw()
   for(const [selector,tr,en] of [
     ['[data-spec=tags]','Etiketler','Labels'],['[data-spec=play]','İletimi oynat veya durdur','Play or pause'],
     ['[data-spec=flip]','Arkadan bak','See the back'],['[data-spec=minus]','Uzaklaştır','Zoom out'],
     ['[data-spec=plus]','Yakınlaştır','Zoom in'],['[data-spec=reset]','Bakışı sıfırla','Reset view'],
     ['#spec-time','Işık ve sinyalin ilerleyişi','Light and signal progress']
   ]){
     const el=root(selector)
     el.setAttribute('aria-label',t(tr,en))
     if(el.title)el.title=t(tr,en)
   }
   if(group==='cells')root('.spec-motion span').textContent=root('#spec-time').value<490?t('Işık','Light'):t('Sinir sinyali','Neural signal')
   root('.spec-heading button').lastChild.nodeValue=eye?t('Vücut','Body'):t('Beyin','Brain')
   root('[data-spec=focus]').lastChild.nodeValue=t('Odakla','Focus')
   root('#specimen').setAttribute('aria-label',t('Modeli sürükleyerek veya ok tuşlarıyla döndür','Drag or use arrow keys to rotate the model'))
 }
 return dispose
}
export {mountAnatomy,findParts,clearAnatomy}
