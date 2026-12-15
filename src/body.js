import {nerves} from './english/nerves.js'
import './body.css'
import {ico} from './icons.js'
import {bodyLessons} from './bodyLessons.js'
import {areas} from './library.js'
import {bodyScene} from './bodyScene.js'

const groups=['Omurilik','Baş','Kol ve el','Bacak ve ayak','İç organlar']
const cameraShots=[['all','Tümü','cord'],['head','Baş','cn2'],['trunk','Gövde','heart'],['arm','Kol','median'],['leg','Bacak','sciatic']]
const find=id=>bodyLessons.find(d=>d.id===id)
const focus=d=>({cn10:'trunk',cn11:'trunk',pudendal:'trunk',cervical:'head',cord:'all'})[d.id]||
 (['trunk','head','arm','leg','trunk'][groups.indexOf(d.group)])
const cameraBtn=(action,name,icon)=>`<button data-body="${action}" title="${name}" aria-label="${name}">${ico(icon)}</button>`
const selectOptions=groups.map(group=>`<optgroup label="${group}">${bodyLessons.filter(d=>d.group===group).map(d=>`<option value="${d.id}">${d.name} · ${d.nerve}</option>`).join('')}</optgroup>`).join('')
const flowName={in:'Duyu · merkeze doğru',out:'Hareket · merkezden dışa',both:'İki yönde örnek iletim'}
function mountBody(panel,stage,key,save){
 let current=find(key)||find('cord'),step=0,answer=-1,preset='all',showTags=true
 let preview=current.id==='cord',loaded=false,flat=false
 const abort=new AbortController(),events={signal:abort.signal}
 stage.innerHTML=`<div class="nerve-stage">
 <div class="nerve-bar"><button data-action="mode:0">${ico('ChevronLeft',16)}Beyin</button>
 <div class="choice">${cameraShots.map(([key,label])=>`<button data-body="${key}" aria-pressed="${key===preset}">${label}</button>`).join('')}</div>
 ${cameraBtn('tags','Etiketler','Tags')}</div>
 <div class="nerve-scene">
 <canvas tabindex="0" id="body3d" aria-label="Vücudu döndürmek için sol ve sağ okları, yakınlaştırmak için artı ve eksi tuşlarını kullan."></canvas>
 <svg class="nerve-lines" aria-hidden="true" fill="none">
   <defs><radialGradient id="nerve-light">
     <stop offset="30%" stop-color="white"/>
     <stop offset="45%" stop-color="#fff0cb" stop-opacity=".85"/>
     <stop offset="100%" stop-color="#ff965d" stop-opacity="0"/>
   </radialGradient></defs>
   <g class="nerve-paths"></g>
   <circle class="pulse" r="15" fill="url(#nerve-light)" hidden/>
 </svg><div class="nerve-labels"></div>
 <div class="nerve-loading" role="status">Vücut modeli açılıyor…</div>
 </div>
 <div class="nerve-caption" aria-live="polite"></div>
 <div class="dock">${cameraBtn('flip','Ön ve arka görünümü değiştir','RefreshCw')}${cameraBtn('minus','Uzaklaştır','Minus')}${cameraBtn('plus','Yakınlaştır','Plus')}${cameraBtn('reset','Tüm vücudu göster','RotateCcw')}<i></i><button data-body="play" disabled></button></div>
 <div class="nerve-note"></div></div>`
 const el=key=>stage.querySelector(key)
 panel.innerHTML=`<div class="lesson nerve-lesson"><div class="nerve-picker">
 <label for="nerve-select">Vücut sinir sistemi · ${bodyLessons.length} konu</label>
 <select id="nerve-select">${selectOptions}</select></div>
 <div class="nerve-content"></div></div>`
 const picker=panel.querySelector('#nerve-select')
 const content=panel.querySelector('.nerve-content')
 const play=el('[data-body="play"]')
 const scene=bodyScene(el('.nerve-scene'),(id,side)=>choose(id,null,side),active=>{
   play.innerHTML=ico(active?'Pause':'Play',16)+(active?'Durdur':'İletimi izle')
   play.setAttribute('aria-pressed',String(active))
 },status=>{
   if(status===null){
    el('.nerve-loading').innerHTML='Model açılamadı. Derslere aşağıdan devam edebilirsin.<button class="btn" data-action="body">Tekrar dene</button>'
    return
   }
   flat=status
   el('.nerve-loading').hidden=true
   loaded=true;play.disabled=false
   note()
 })
 function note(){
   el('.nerve-note').textContent=preview?(flat?'Sabit görünüm · ':'')+'Bir sinire veya etikete dokun':flowName[current.flow]+' · Hız temsili'
 }
 function stepContent(){
  const {steps,options,question,why}=current
  const quiz=step===steps.length
  const right=answer===current.answer
  const option=(text,i)=>`<button class="option" data-answer="${i}" ${right?'disabled':''} aria-pressed="${answer===i}">${text}${answer===i?ico(right?'Check':'X',16):''}</button>`
  const part=quiz?`<h2>${question}</h2>${options.map(option).join('')}<p role="status">${right?'Doğru. '+why:answer>=0?'Bir daha dene. Önceki adıma dönebilirsin.':''}</p>`:
   `<h2>${steps[step][0]}</h2><p>${steps[step][1]}</p>
    <details><summary>Tıp düzeyi</summary><p>${steps[step][2]}</p></details>`
  return `<div class="row-title">${ico('Route',17)} ${quiz?'Kendini dene':`Adım ${step+1} / ${steps.length}`}</div>
   <div class="segments">${steps.map((s,i)=>`<i class="${i<=step?'passed':''}"></i>`).join('')}</div>
   ${part}<div class="controls"><button class="btn" data-body="prev" ${!step?'disabled':''}>${ico('ChevronLeft',17)}Önceki</button>
   <button class="primary" data-body="next">${quiz?'Başa dön':step===steps.length-1?'Soruyu çöz':'Sonraki adım'}${ico(quiz?'RotateCcw':'ArrowRight',16)}</button></div>`
 }
 function lesson(){
   const d=current
   picker.value=d.id
   el('.nerve-caption').innerHTML=preview?`<div class="nerve-key"><span>Kafa sinirleri</span><span>Spinal sinirler</span><span>Otonom dallar</span></div>`:
    `<strong>${d.name}</strong><span>${d.nerve}</span>`
   el('[data-body=tags]').setAttribute('aria-pressed',String(showTags))
   note()
   content.innerHTML=`<p class="nerve-name">${d.nerve}</p><h1>${d.name}</h1><p class="latin" lang="la">${nerves[d.id].latin}</p>
    <p class="lead">${d.simple}</p>
    <button class="link" data-body="inspect">${ico('LocateFixed',17)}${preview?'Omuriliği vurgula':'Haritada odaklan'}</button>
    <section tabindex="-1" class="nerve-step">${stepContent()}</section>
    <button class="row" data-action="area:${d.area}">${ico('Brain')}${areas[d.area].name} ile bağlantı${ico('ChevronRight')}</button>
    ${d.id==='cn2'?`<button class="row" data-action="area:eye">${ico('Eye')}Göz kesitini incele${ico('ChevronRight')}</button>`:''}
    <details><summary>Haritayı nasıl okumalı?</summary>
    <p>Başta 12 çift kafa siniri, omurilik boyunca 31 çift spinal sinir vardır. Boyun (C), göğüs (T), bel (L) ve sakral (S) düzeyleri harf ve sayılarla gösterilir.</p>
    <p>Parlayan nokta seçili yolun bir bölümündeki iletim yönünü örnekler. İki yön seçiliyse farklı liflerde gidiş ve dönüş sırayla gösterilir. Beyin ile hedef arasında başka duraklar olabilir. Otonom sinirler örneğin kalbin hızını düzenler.</p>
    <p>Bu ortak beden modeli ana dalları gösterir. Sinirler görünürlük için kalınlaştırılmıştır. Organlar, sinirlerin konumu ve iletim süresi şematiktir.</p></details>
    <a href="${d.source}" target="_blank" rel="noopener noreferrer">Ders kaynağı · ${new URL(d.source).hostname} ${ico('ArrowUpRight',15)}</a>`
 }
 function shot(name){
   preset=name
   scene.command(name)
   for(const btn of stage.querySelectorAll('.choice button'))btn.setAttribute('aria-pressed',String(btn.dataset.body===name))
 }
 function choose(id,camera,side){
   current=find(id);step=0;answer=-1
   preview=camera==='all'
   scene.select(preview?'':id,current.flow,side)
   if(camera)shot(camera)
   else if(preset!=='all'&&preset!==focus(current))shot(focus(current))
   save(id);lesson()
   panel.scrollTop=0
 }
 function action(e){
   const b=e.target.closest('button')
   if(!b)return
   const {body,nerve,answer:choice}=b.dataset
   if(nerve){choose(nerve,null,b.dataset.side);return}
   if(choice!==undefined||body==='next'||body==='prev'){
     if(choice!==undefined)answer=Number(choice)
     else{
       step=(step+(body==='next'?1:-1))%(current.steps.length+1)
       answer=-1
     }
     const target=content.querySelector('.nerve-step')
     target.innerHTML=stepContent()
     if(e.detail===0)target.focus({preventScroll:true})
     target.scrollIntoView({block:'nearest'})
     return
   }
   if(!body)return
   const shotInfo=cameraShots.find(([key])=>key===body)
   if(shotInfo){choose(shotInfo[2],body);return}
   if(body==='inspect'){
     if(preview)scene.select(current.id,current.flow)
     preview=false
     shot(focus(current))
     lesson()
     stage.scrollIntoView({block:'nearest'})
     return
   }
   if(body==='reset'){shot('all');return}
   if(body==='tags'){showTags=!showTags;b.setAttribute('aria-pressed',String(showTags))}
   if(body==='play'&&loaded&&preview){
      preview=false;scene.select(current.id,current.flow);lesson()
   }
   scene.command(body)
 }
 picker.addEventListener('change',()=>{
   choose(picker.value)
   shot(focus(current))
   if(matchMedia('(max-width:960px)').matches)stage.scrollIntoView({block:'start'})
 },events)
 panel.addEventListener('click',action,events)
 stage.addEventListener('click',action,events)
 save(current.id)
 if(!preview)shot(focus(current))
 scene.select(preview?'':key,current.flow);lesson()
 return ()=>{abort.abort();scene.dispose()}
}

export {mountBody}
