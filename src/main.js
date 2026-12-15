import '@fontsource-variable/inter/wght.css'
import './style.css'
import {mountAnatomy,findParts,clearAnatomy} from './anatomy.js'
import {lang,t,translate,setLanguage,lessonLatin} from './lang.js'
import {toggleLight,lightRunning,updateLight} from './light.js'
import {ico} from './icons.js'
import {surface,inside,routes,restore,grade} from './atlas.js'
import {ocular,cutKeys,pathKeys,journey as tour,challenges} from './discovery.js'
import {areas as regions,parcels,cortex,library,anchorFor,teachingNote,search} from './library.js'
import {start,view,draw,zoom,fit,highlight,setView,separate,flipSide,trace,inspectVolumes} from './brain.js'
import {profiles,profileStudy as study} from './profiles.js'
import {initPicker,updatePicker,measurements} from './groupUI.js'
import {structures,studyLink,pair} from './volumes.js'
import {totals,scaleInfo,comparison} from './comparison.js'
import {mountBody} from './body.js'
import {bodyLessons} from './bodyLessons.js'
import {mountLab} from './lab.js'
import {mountSandbox,linksByRegion,addScenario} from './sandbox.js'
import {sequence,institutions,textbooks} from './learningPath.js'
import {cases,blocks,caseHint} from './academy.js'
import {allLessons} from './library.js'
import {mountSlices} from './slice.js'
import {moveSlice,clearSlice,orientSlice} from './brain.js'
import {depths} from './depths.js'
import {routeArt} from './routeArt.js'

const $=id=>document.getElementById(id)
const panel=$('panel'),dlg=$('dialog'),atlas=$('atlas')
const labStage=document.createElement('section')
labStage.dataset.akScroll='panel';labStage.id='labStage';labStage.hidden=true
const report=document.createElement('section')
report.dataset.akScroll='panel';report.id='sb-report';report.setAttribute('aria-label','Deney sonuçları')
atlas.after(labStage,report)
let atlasRoute='body/all'
function setAtlasRoute(route){
 atlasRoute=route
 const [kind,...parts]=route.split('/')
 history.replaceState({},'','#'+(kind==='eye'?'goz':'anatomi')+'/'+parts.join('/'))
}
let bodyKey='cord'
function setBodyKey(key){
 bodyKey=key
 history.replaceState({},'','#vucut/'+key)
}
let catalog="path",dispose,experiment=0,sandboxRegion=null
const labRoutes=['sinaps','bariyer','enerji','plastisite']
function locateSandbox(k){
 sandboxRegion=k
 view.guide=true
 highlight(k,true)
 toolbar()
}
const titles=['3B Atlas','Dersler','Sinir yolları','Laboratuvar','Sandbox']
const menuIcons=['Box','BookOpen','Route','FlaskConical','SlidersHorizontal']
const levelNames=['Keşif','Temel','Tıp'],levelKeys=['simple','explain','clinical']
const views={measure:'Hacimler',oblique:'Genel',cut:'Göz kesiti',path:'Alttan',lobe:'Odak',left:'Sol yan',right:'Sağ yan',top:'Üstten',front:'Önden',back:'Arkadan',free:'Serbest'}
const labels={all:'Tüm beyin',outer:'Dış bölgeler',inner:'İç yapılar',insula:'İnsula ve orta hat'}
const url='https://github.com/kaansavukduran/neuroanatomy'
let messageTimeout,challenge=false,readAlong=false
function tell(text){
 $('notice').textContent=text
 clearTimeout(messageTimeout)
 messageTimeout=setTimeout(()=>$('notice').textContent='',4500)
}
function read(key){
 try{return localStorage.getItem('na-'+key)}catch{return null}
}
function save(key,val){
 try{localStorage.setItem('na-'+key,val)}catch{tell('Bu cihaz kayda izin vermedi. Bu oturumda çalışmaya devam edebilirsin.')}
}
let done=restore(read('done')).filter(id=>allLessons.some(l=>l.id===id))
let level=[1,2].includes(+read('level'))?+read('level'):0, rate=Number(read('rate'))||1
let step=0,mode=0,selected=null,routeIndex=-1,lesson=null,answer=null,attempt='',tab='simple',section='outer'
let profile=null,dialogKind='',returnPage=null
let speech='',voiceKey='',audio=null,speaking=false,serial=0
function iconButton(name,icon,action,extra=''){
 return '<button class="icon-btn" aria-label="'+name+'" title="'+name+'" data-action="'+action+'" '+extra+'>'+ico(icon,20)+'</button>'
}
const btn=(text,action,style='btn',extra='')=>'<button class="'+style+'" data-action="'+action+'" '+extra+'>'+text+'</button>'
const pressed=on=>'aria-pressed="'+!!on+'"'
const row=(text,action,icon,detail='',active=false)=>btn((icon?ico(icon,19):'')+'<span>'+text+(detail?'<small>'+detail+'</small>':'')+'</span>'+ico(active?'Check':'ChevronRight',17),action,'row',active?'aria-current="true"':'')
const heading=(icon,t,extra='')=>'<div class="row-title">'+ico(icon,19)+'<strong>'+t+'</strong>'+extra+'</div>'
const webLink=(url,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' '+ico('ArrowUpRight',14)+'</a>'
const back=(t='Geri',action='back')=>btn(ico('ChevronLeft',17)+t,action,'back')
const choice=(options,cur,cmd)=>'<div class="choice">'+options.map((v,i)=>btn(v,cmd+':'+i,'',pressed(cur===i))).join('')+'</div>'
const meter=(n,total)=>'<progress max="'+total+'" value="'+n+'" aria-label="İlerleme"></progress>'
const count=(n,total)=>'<span class="count">'+n+' / '+total+'</span>'
function listen(text,key=''){
 speech=translate(text);voiceKey=lang()==='tr'?key:''
 return btn(ico('Volume2')+'Dinle','speak','btn listen','title="Yapay sesle dinle"')
}
function speakingUI(on){
 speaking=on
 for(const b of panel.querySelectorAll('.listen'))b.innerHTML=on?ico('Pause')+'Durdur':ico('Volume2')+'Dinle'
}
function stop(){
 serial++
 if(audio){audio.pause();audio=null}
 window.speechSynthesis?.cancel()
 window.NeuroVoice?.stop()
 speakingUI(false)
}
function speak(){
 if(speaking){stop();return}
 const id=++serial
 speakingUI(true)
 const finish=()=>{if(id===serial)speakingUI(false)}
 function system(){
  if(id!==serial)return
  if(lang()==='tr'?window.NeuroVoice?.speak(speech):window.NeuroVoice?.speakEnglish?.(speech)){setTimeout(finish,Math.max(2300,speech.length*82));return}
  const v=window.speechSynthesis?.getVoices().find(v=>v.localService&&v.lang.startsWith(lang()))
  if(!v){finish();tell(t('Bu metin için cihazda Türkçe ses bulunamadı. Kayıtlı keşif sesleri ilk 112 derste var.','No English voice found. Install an English text-to-speech voice on your device.'));return}
  const utter=new SpeechSynthesisUtterance(speech)
  utter.voice=v;utter.lang=t('tr-TR','en-US');utter.rate=rate;utter.onend=finish
  utter.onerror=()=>{finish();tell('Ses oynatılamadı. Yeniden dene.')}
  window.speechSynthesis.speak(utter)
 }
 if(!voiceKey)return system()
 audio=new Audio('./voice/'+voiceKey+'.mp3')
 audio.playbackRate=rate
 audio.onended=finish
 audio.play().catch(system)
}
function header(){
 const tabs=[t('Beyin','Brain'),t('Dersler','Lessons'),t('Yollar','Paths'),t('Lab','Lab'),'Sandbox','',t('Vücut','Body')]
 $('tabs').innerHTML=[0,6,1,2,3,4].map(i=>btn(ico(i===6?'PersonStanding':menuIcons[i])+tabs[i],i===6?'anatomy:body/all':'mode:'+i,'',(mode===5?2:mode)===i?'aria-current="page"':'')).join('')
 $('actions').innerHTML=btn(t('EN','TR'),'language:'+t('en','tr'),'lang','id="language" title="'+t('English','Türkçe')+'" aria-label="'+t('English','Türkçe')+'"')+btn(ico('Search',17)+'<span>Ara</span><kbd>Ctrl K</kbd>','search','searchButton','aria-label="Atlas ve derslerde ara"')+iconButton('Uygulamayı indir','Download','downloads')+iconButton('Ayarlar','Settings','settings')
}
function toolbar(){
 const expanded=document.body.classList.contains('expanded')
 if(mode===1&&!lesson&&catalog==='mr'){
  updatePicker(profile,view,regions)
  $('atlasbar').innerHTML=btn(ico('ChevronLeft')+'Dersler','mode:1','selectBtn')+'<div>'+iconButton('Kesit açısını sıfırla','RotateCcw','orient')+iconButton(expanded?'Daralt':'Genişlet',expanded?'Minimize':'Maximize','expand')+'</div>'
  $('tools').innerHTML=''
  $('hint').textContent='Kesiti değiştir veya modeli sürükleyerek döndür.'
  return
 }
 const measuring=view.layer==='measure'
 const custom=view.lobe||view.ocular||measuring||view.diff
 updatePicker(profile,view,regions)
 const camera=views[view.name]||'Bakış'
 $('atlasbar').innerHTML=(custom?btn(ico('ChevronLeft',18)+'<span>Tüm beyin</span>','whole','selectBtn'):btn(ico('Users',19)+'<span>Gruplar</span>'+ico('Info',15),'profiles','selectBtn','title="Ortak atlas ve dört araştırma grubu"'))+
 (mode===0&&!custom?btn(ico('Activity',18)+'Sinirler','body','selectBtn body-open')+btn(ico('Eye',18)+'Göz','anatomy:eye/optics','selectBtn eye-open'):'')+
 (view.lobe?btn('<img src="./cut.webp" alt="">Göz','area:eye','lobe-eye','aria-label="Göz kesitine git"'):'')+
 '<div>'+btn(ico('Layers')+'<span>Katmanlar</span>'+ico('ChevronDown',15),'layers','selectBtn','aria-label="Katmanlar"')+(view.diff?'':btn(ico('Tags')+'<span>Etiketler</span>','tags','selectBtn','aria-label="Etiketler" '+pressed(view.tags)))+iconButton(expanded?'Daralt':'Genişlet',expanded?'Minimize':'Maximize','expand')+'</div>'
 if(mode===4){
   $('atlasbar').innerHTML=btn(ico('Brain',16)+(sandboxRegion?regions[sandboxRegion].name:'Beyin ağları'),sandboxRegion?'area:'+sandboxRegion:'mode:0','selectBtn')+'<div>'+iconButton('Görünümü sıfırla','RotateCcw','reset')+iconButton(expanded?'Daralt':'Genişlet',expanded?'Minimize':'Maximize','expand')+'</div>'
 }
 const split=btn(ico('Layers2')+(view.split?'Birleştir':'Ayır'),'split','dockbtn',pressed(view.split))
 const tools=view.flat?(view.lobe?btn('Dış yüz','view:left','dockbtn')+btn('İç yüz','view:right','dockbtn')+split:(view.layer==='all'&&!view.ocular&&!view.diff?split:'')+btn('3B tekrar dene','reload','dockbtn')):
 btn(ico('Box')+camera+ico('ChevronDown',15),'camera','dockbtn')+'<i></i>'+
 iconButton('Uzaklaştır','Minus','minus')+iconButton('Yakınlaştır','Plus','plus')+iconButton('Görünümü sıfırla','RotateCcw','reset')+
 (view.ocular||measuring||view.diff?'':'<i></i>'+split)
 $('tools').innerHTML=mode===4?'<span class="sb-legend">'+(sandboxRegion?'Görevle ilişkili örnek · Renkler etki miktarını göstermez':'Genel görünüm · Tek bir bölgeye özgü sonuç yok')+'</span>':'<div class="dock">'+tools+'</div>'
 if(view.diff){
   $('hint').innerHTML='<span class="higher">+ Büyük</span> <span class="lower">− Küçük</span> · '+(view.diff==='deep'?'Hacim':'Alan')+' · '+profiles.find(p=>p.id===view.reference).name+' grubuna göre'
   return
 }
 if(profile&&mode===0&&!selected&&!step&&!challenge&&!view.split&&view.layer==='all'){
   $('hint').textContent='Ortak şablon · '+totals[profile.id].n+' kişinin ortalaması · Ölçek temsili'
   return
 }
 const lobeTitle=view.lobe&&!view.selection?regions[view.lobe].name+' · '+parcels.lobes[view.lobe].length+' alt bölge':''
 $('hint').innerHTML=lobeTitle&&(view.split||view.flat)?lobeTitle+(view.flat?' · Sol yarımküre':' · Şematik ayrım'):measuring?'Ortak şablon · Gruba göre ölçeklenen hacimler':view.flat?(view.lobe?'Sabit görünüm · Sol yarımküre':'Sabit görünüm · Bir bölge seç'):view.split?'Şematik ayrım · Gerçekte bölgeler bitişiktir':view.solo?'Tek bölge · Tümünü görmek için görünümü sıfırla':view.layer!=='all'?labels[view.layer]+' · '+btn('Tüm beyni göster','layer:all','link'):view.lobe?(lobeTitle?lobeTitle+' · ':'')+btn(ico('RefreshCw',15)+(view.side==='L'?'Sol':'Sağ')+' yarımküre · Değiştir','side','link'):view.ocular==='path'?'<span class="key leftKey">Sol yarımküreye</span><span class="key rightKey">Sağ yarımküreye</span>':view.ocular==='cut'?'Sol göz · Şematik kesit':ico('Orbit',16)+' Sürükle ve döndür <em></em> '+ico('Pointer',15)+' Bir bölgeye dokun'
 if(view.ocular==='cut'&&(!view.selection||['cornea','iris','lens','retina'].includes(view.selection))){
   $('hint').innerHTML=btn(ico(lightRunning()?'Pause':'Play',15)+(lightRunning()?'Işığı durdur':'Işığı izle'),'light','light-toggle')+btn(ico('Eye',15)+'Göz atlası','anatomy:eye/'+(view.selection||'optics'),'link')
 }
}
function areaLink(id,body,cls='row',attr=''){
 return '<a href="#atlas/'+id+'" data-action="area:'+id+'" class="'+cls+'" '+attr+'>'+body+'</a>'
}
function regionRow(id){
 const r=regions[id]
 const number=cortex[id]?parcels.lobes[r.parent].indexOf(id)+1:0
 const swatch='<span class="swatch" style="--part:'+r.color+'"></span>'
 const amount=parcels.lobes[id]?.length
 const name=r.short||r.name
 return areaLink(id,(number?'<span class="partNo" style="--part:'+r.color+'">'+number+'</span>':swatch)+'<span>'+name+'</span>'+(amount?'<small>'+amount+' bölüm</small>':'')+ico('ChevronRight',16),'row regionrow',(number?'aria-label="'+number+' '+name+' · '+r.name+'" ':'')+(view.selection===id?'aria-current="true"':''))
}
function list(){
 const active=section==='outer'
 return '<section class="regionList"><div class="between"><h2>Keşfet</h2>'+btn((active?'Dış bölgeler':'İç yapılar')+ico('ChevronDown',16),'group','link')+'</div>'+
 (active?['eye',...surface]:inside).map(regionRow).join('')+
 (active?row('Lobu bul','challenge','Target','Dört kısa soru'):'')+'</section>'
}
function showTour(){
 const t=tour[step],last=step===tour.length-1,quiz=step===tour.length-2
 const feedback=attempt?'Bir daha deneyelim. '+challenges[0].hint:''
 const narration=listen(feedback||translate(t.title)+(/[.!?]$/.test(t.title)?' ':'. ')+translate(t.text),attempt?'help0':'journey'+step)
 const summary=step>0&&!quiz&&!last?areaLink(t.region,ico('ScanEye',16)+regions[t.region].name+ico('ChevronRight',15),'topic'):''
 return '<div class="lesson tour">'+heading('Compass','Sesli keşif',count(step+1,tour.length))+
 '<div class="segments" aria-hidden="true">'+tour.map((v,i)=>'<i class="'+(i<=step?'passed':'')+'"></i>').join('')+'</div>'+
 '<h1>'+t.title+'</h1><p lang="la" class="latin">'+(regions[t.region]?.latin.split(' · ')[0]||'Oculus · Encephalon')+'</p>'+
 (step===0?'<img class="vision" src="./sight.svg" width="720" height="288" alt="Kırmızı bir toptan yansıyan ışık göze geliyor.">':'')+
 '<p class="lead">'+t.text+'</p>'+
 (feedback?'<p class="feedback" role="status">'+feedback+'</p>':'')+
 '<div class="controls">'+(step?iconButton('Önceki adım','ChevronLeft','prev'):'')+narration+
 (last?btn('Lobu bul'+ico('Target'),'challenge','primary'):quiz?btn(ico('Lightbulb')+'İpucu','clue','primary'):btn('Sonraki adım'+ico('ArrowRight',18),'next','primary'))+'</div>'+summary+
 (last?row('Gözün derinliklerine in','lesson:e-mercek','BookOpen')+row('Baştan dinle','again','RotateCcw'):'')+'</div>'+
 (quiz?'<div class="regionList">'+surface.slice(0,4).map(regionRow).join('')+back('Turu bitir','home')+'</div>':list())
}
function practice(){
 const t=challenges[step]
 const success=attempt==='win',end=step===challenges.length-1
 const retry=attempt==='retry'
 const msg=success?(end?'Dört lobu da buldun! Şimdi istediğin bir lobu açıp parçalarına bakabilirsin.':'Buldun! Şimdi bir sonraki soruya geçebilirsin.'):retry?'Bir daha deneyelim. '+t.hint:''
 return '<div class="lesson">'+back('Atlasa dön','home')+heading('Target','Lobu bul',count(step+1,challenges.length))+meter(step+Number(success),challenges.length)+
 '<h1>'+t.title+'</h1><p class="lead">'+t.text+'</p>'+(msg?'<p role="status" class="feedback '+(success?'ok':'')+'">'+msg+'</p>':'')+
 '<div class="controls">'+listen(msg||t.text,success?(end?'finished':'found'):(retry?'help':'find')+step)+
 (success?btn((end?'Atlasa dön':'Sonraki soru')+ico('ArrowRight'),end?'home':'next','primary'):btn(ico('Lightbulb')+'İpucu','clue','btn'))+'</div>'+
 (success?areaLink(t.region,ico('Brain')+regions[t.region].name+' bölümlerini gör'+ico('ChevronRight'),'topic'):surface.slice(0,4).map(regionRow).join(''))+'</div>'
}
function crumbs(id){
 const parent=cortex[id]?.parent||(ocular[id]&&id!=='eye'?'eye':null)
 const path=['',...(parent?[parent]:[]),id]
 return '<nav class="crumbs" aria-label="Atlastaki konum"><ol>'+path.map(k=>'<li>'+areaLink(k,k?regions[k].name:'Atlas','',id===k?'aria-current="page"':'')+'</li>').join('')+'</ol></nav>'
}
function studyCard(id){
 if(!profile||ocular[id])return ''
 if(structures[id]||id==='striatum'){
  const parts=id==='striatum'?['caudate','putamen']:[id]
  return '<div class="study"><h3>'+profile.name+' · Ortalama hacim</h3>'+parts.map(k=>{
    const [l,r]=pair(profile.id,k)
    return '<p>'+structures[k].name+' · Sol '+l+' mL, sağ '+r+' mL</p>'
  }).join('')+btn('Hacimleri karşılaştır','volumes','link')+'</div>'
 }
 return '<div class="study"><h3>'+profile.name+' · Hahn araştırması</h3><p>'+(profile.regional[id]||'Bu yapı için uygulamada bölgesel ölçüm bulunmuyor.')+'</p><p>'+profile.summary+'</p>'+btn('Ölçümleri yorumla','profiles','link')+'</div>'
}
function fieldControls(){
 return '<section class="field"><h2>Top nerede?</h2><div class="choice">'+btn('Solda','field:-1','',pressed(false))+btn('Sağda','field:1','',pressed(false))+'</div><p id="fieldResult" role="status">Karşıya bakarken topu gördüğün tarafı seç. İki gözden gelen yolları izle.</p></section>'
}
function miniCase(id,stage=-1,answerIndex=-1){
 const c=depths[id]
 if(!c)return ''
 const finished=stage===3
 const title=stage<0?'Örnekle keşfet':finished?'Sıra sende':c.flow[stage][0]
 const progress=stage<0?'':count(stage+1,4)
 const opts=finished?c.options.map((t,j)=>btn(t,'caseAnswer:'+j,'option '+(answerIndex===j?j===c.answer?'ok':'error':''),pressed(answerIndex===j))).join(''):''
 const feedback=answerIndex<0?'':'<p role="status" class="feedback '+(answerIndex===c.answer?'ok':'')+'">'+(answerIndex===c.answer?c.why:'Bir kez daha düşün. '+c.flow[1][1])+'</p>'
 return '<section class="mini-case" aria-label="Örnek olay">'+heading('Route',title,progress)+
 (stage>=0?meter(stage+1,4):'')+'<p aria-live="polite">'+(stage<0?c.cue:finished?c.ask:c.flow[stage][1])+'</p>'+opts+feedback+
 '<div class="controls">'+(stage>=0?iconButton('Önceki adım','ChevronLeft','case:'+(stage-1)):'')+
 (finished?webLink(c.source,'Kaynak')+btn('Yeniden','case:-1','btn'):btn((stage<0?'Üç adımda izle':stage===2?'Kendini dene':'Sonraki adım')+ico('ArrowRight',16),'case:'+(stage+1),'btn'))+'</div>'+
 (stage===0?'<small>Bu işte birçok alan birlikte çalışır. Adımların arasında başka duraklar olabilir.</small>':'')+'</section>'
}
function appliedTopics(id){
 const activities=linksByRegion(id)
 const clinical=cases.filter(c=>c.region===id)
 return (activities.length?'<details><summary>Bu bölgeyi hangi etkinlikler kullanır?</summary><p>Birini Sandbox planına ekle. Aynı işte başka bölgeler de görev alır.</p>'+activities.map(h=>row(h.name,'simulate:'+h.id,'Plus',h.skill)).join('')+'</details>':'')+
 (clinical.length?'<details><summary>İlgili tıp vakaları · '+clinical.length+'</summary>'+clinical.map(lessonRow).join('')+'</details>':'')
}
function detail(id){
 const d=regions[id],children=parcels.lobes[id]
 const matches=library.filter(l=>l.region===id)
 const intro='<div class="lesson detail">'+(returnPage?back('Çalışmaya dön'):step>0?back('Sesli keşfe dön','toTour'):'')+crumbs(id)+'<h1><span class="swatch" style="--part:'+d.color+'"></span>'+d.name+'</h1><p class="latin">'+d.latin.split(' · ')[0]+'</p>'
 const voice=()=>listen(d.simple,cortex[id]?'c-'+id+'-0':id)
 const solo=()=>view.flat?'':btn(ico('Focus')+(view.solo?'Tümünü göster':'Tek başına'),'solo','btn',pressed(view.solo))
 const para='<p class="lead">'+d.simple+'</p>'
 const bodyLinks=bodyLessons.filter(l=>l.area===id)
 const pathwaysToBody=bodyLinks.length?'<details><summary>Vücutta nereye bağlanır?</summary>'+bodyLinks.map(l=>row(l.name,'body:'+l.id,'PersonStanding',l.nerve)).join('')+'</details>':''
 const lessonLinks=pathwaysToBody+(matches.length?'<h2>İlgili dersler</h2>'+matches.map(lessonRow).join(''):'')
 if(ocular[id]){
   const cut=view.ocular==='cut'
   const keys=cut?cutKeys:pathKeys
   return intro+para+'<div class="controls">'+voice()+btn(ico(cut?'Route':'Eye')+(cut?'Yolu izle':'Göz kesiti'),cut?'area:optic':'area:eye','primary')+'</div>'+
   row('Göz atlası','anatomy:eye/'+(cut&&id!=='eye'?id:'optics'),'Eye','Kornea, mercek ve retina')+
   row('Çubuk ve koni hücreleri','anatomy:eye/cells','Microscope','Retina')+row('Göz kasları','anatomy:eye/muscles','Move','Musculi externi bulbi oculi')+
   (id==='eye'?'<p class="muted">Retina ve görme siniri merkezi sinir sisteminin parçalarıdır.</p>':'')+(cut?'':fieldControls())+'<details><summary>Nasıl çalışır?</summary><p>'+d.detail+'</p></details><h2>'+(cut?'Gözün parçaları':'Görme yolu')+'</h2>'+
   keys.map(regionRow).join('')+(cut?'':regionRow('pericalcarine'))+
   '<details><summary>Bağlantılar</summary>'+d.links.map(regionRow).join('')+'</details>'+
   lessonLinks+row('Gözden beyne sesli tur','home','Compass')+'<details><summary>Model ve kaynaklar</summary><p>Göz, görme yolları ve liflerin konumu şematiktir. Çizgi sayısı lif sayısını göstermez.</p>'+webLink('https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work','National Eye Institute · Göz')+webLink('https://openbooks.lib.msu.edu/neuroscience/chapter/vision-central-processing/','Michigan State · Görme yolları')+'</details></div>'
 }
 if(cortex[id]){
   const peers=parcels.lobes[d.parent],ix=peers.indexOf(id)
   return intro+para+'<div class="controls">'+voice()+solo()+'</div>'+
    pathwaysToBody+miniCase(id)+'<h2>Sen de dene</h2><p>'+d.tryIt+'</p>'+btn('Üç adımda öğren'+ico('ArrowRight'),'lesson:c-'+id,'primary wide')+
    '<details><summary>Nasıl çalışır?</summary><p>'+d.explain+'</p></details><details><summary>Birlikte çalıştığı bölgeler</summary><p>Bu bölgeler aynı ağlara katılır. Arada başka duraklar olabilir.</p>'+d.links.map(regionRow).join('')+'</details><details><summary>Tıp düzeyi</summary><p>'+d.clinical+'</p></details>'+
    '<details><summary>Kaynaklar</summary>'+d.sources.map((s,i)=>webLink(s,(i+1)+'. '+new URL(s).hostname)).join('')+'</details>'+
    '<h2>Sıradaki bölge</h2>'+regionRow(peers[(ix+1)%peers.length])+back(regions[d.parent].name+' bölümleri','area:'+d.parent)+'</div>'
 }
 return intro+choice([children?'Bölümler':'Görevi','Bağlantılar','Alıştırma'],['simple','links','practice'].indexOf(tab),'detail')+
 (tab==='simple'?para+'<div class="controls">'+voice()+(children?btn(ico('Layers2')+(view.split?'Birleştir':'Ayır'),'split','btn',pressed(view.split)):solo())+'</div>'+
 (children?'<h2>'+children.length+' alt bölge</h2>'+children.map(regionRow).join('')+'<p class="muted">Renkli sınırlar kıvrımları izler. Bir işlev birden fazla bölgeye yayılabilir.</p>':'')+
 miniCase(id)+'<h2>Nasıl çalışır?</h2><p>'+d.detail+'</p><details><summary>Etkilenirse ne olur?</summary><p>'+d.impact+'</p></details>':
 tab==='links'?'<p>'+d.detail+'</p><h2>Birlikte çalıştığı bölgeler</h2><p class="muted">Bazı yollar başka yapılardan geçer.</p>'+d.links.map(regionRow).join('')+(id==='occipital'||id==='thalamus'?regionRow('lgn'):'')+btn(ico('Route')+'Sinir yollarını izle','mode:2','btn'):
 '<h2>Birlikte deneyelim</h2><p>'+d.practice+'</p>'+(children?row('Lobu bul','challenge','Target'):'')+'<h3>Ne kadar gelişebilir?</h3><p>Pratik, çalıştığın beceriyi geliştirebilir. Tek bir bölge için kişisel bir büyüme yüzdesi ya da sabit bir üst sınır hesaplanamaz.</p>'+row('Öğrenmenin sınırları','lesson:m-transfer','BookOpen'))+
 appliedTopics(id)+studyCard(id)+lessonLinks+referenceLinks()+'</div>'
}
const referenceLinks=()=>'<details><summary>Kaynaklar</summary>'+webLink('https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system','OpenStax · Merkezi sinir sistemi')+webLink('https://openbooks.lib.msu.edu/neuroscience/','Michigan State · Nörobilim')+'</details>'
function lessonRow(l){
 return row(l.title,'lesson:'+l.id,done.includes(l.id)?'CircleCheck':'BookOpen',done.includes(l.id)?'Tamamlandı':'')
}
function sources(){
 const group=(title,rows)=>'<h3>'+title+'</h3>'+rows.map(item=>'<details><summary>'+item.title+'</summary><p>'+item.scope+'</p>'+webLink(item.url,'Kaynağa git')+'</details>').join('')
 modal('Ders programları ve kitaplar','<p>Temel anatomi, hücre, duyu, hareket ve biliş sırasını izleyebilirsin. Kesitlerle yön bul, ardından vakalarda öğrendiklerini kullan.</p>'+
 group('Dersler ve laboratuvarlar',institutions)+group('Temel kaynaklar',textbooks)+
 '<p class="muted">Bağlantılar internet gerektirir. Bazı kitapların yalnız örneği veya bölüm dizini açıktır. Bu öğretim sırası uygulamaya aittir. Kurum onayı veya diploma denkliği yoktur.</p>')
}
function libraryPage(){
 if(catalog==='mr')return '<div class="lesson mr-page">'+back('Öğrenme yoluna dön','mode:1')+'<h1>MR kesitleri</h1><div id="slicePanel"></div></div>'
 const clinical=catalog==='tip'
 const last=allLessons.find(l=>l.id===read('last'))
 const next=last&&done.includes(last.id)?allLessons.slice(allLessons.indexOf(last)+1).find(l=>!done.includes(l.id))||allLessons.find(l=>!done.includes(l.id)):last
 const active=clinical?cases:library
 const completed=active.filter(l=>done.includes(l.id)).length
 const groups=clinical?blocks.map(title=>({title,lessons:cases.filter(l=>l.unit===title).map(l=>l.id)})):sequence
 const target=next&&!!next.clinicalCase===clinical?next:clinical?cases.find(l=>!done.includes(l.id))||cases[0]:allLessons.find(l=>!l.clinicalCase&&!done.includes(l.id))||allLessons[0]
 const opened=Math.max(0,groups.findIndex(g=>g.lessons.includes(target.id)))
 return '<div class="lesson curriculum">'+heading('BookOpen',clinical?'Tıp vakaları':'Dersler',count(completed,active.length))+meter(completed,active.length)+
 '<h1>'+(clinical?'Bulgudan bölgeye':'Öğrenme yolu')+'</h1>'+
 (clinical?'':row('Vücut atlası','anatomy:body/all','PersonStanding','Corpus humanum')+row('Göz atlası','anatomy:eye/optics','Eye','Oculus'))+
 (clinical?'<p>Bir vaka seç. Önce ipucunu oku, sonra tıp düzeyindeki açıklamayı aç. Her vakada üç adım ve bir soru var.</p>':'<p>İlk basamakta bir topu yakala. Sonra tek bir hücreye kadar yaklaş. Her derste üç adım ve bir soru var.</p>'+choice(levelNames,level,'level'))+
 btn((target===last?'Kaldığın yerden':clinical?'Vakaya başla':last?'Sıradaki ders':'İlk derse başla')+ico('ArrowRight'),'resume:'+target.id,'primary wide')+
 row(clinical?'Öğrenme yolu':'Tıp vakaları',clinical?'mode:1':'catalog:tip','BookMarked',clinical?sequence.length+' basamak':cases.length+' klinik örnek')+
 row('MR kesitleri','catalog:mr','Layers','Aksiyel, koronal ve sagittal')+
 row('Ders programları ve kitaplar','sources','BookOpen',institutions.length+' eğitim kaynağı · '+textbooks.length+' kitap')+
 '<h2>'+(clinical?'Klinik konular':'Sırayla öğren')+'</h2>'+
 groups.map((g,i)=>'<details class="unit" '+(opened===i?'open':'')+'><summary><span>'+(i+1)+'. '+g.title+'</span>'+count(g.lessons.filter(id=>done.includes(id)).length,g.lessons.length)+'</summary>'+
 (g.goal?'<p>'+g.goal+'</p>':'')+
 g.lessons.map(id=>lessonRow(allLessons.find(l=>l.id===id))).join('')+
 (g.task?'<div class="practice-box"><strong>Bir de sen dene</strong><p>'+g.task+'</p></div>':'')+'</details>').join('')+
 '<p class="muted">Doğru yanıtladığın dersler bu cihazda işaretlenir. Klinik örnekler eğitim içindir. Uygulama uzman denetiminden geçmemiştir.</p></div>'
}
function animatedLesson(id){
 const idx=['synapse binding balance dopamine sum spike ach gpcr rest','barrier transport glia','metabolism nad atp creatine','plasticity recall exercise transfer'].findIndex(keys=>keys.split(' ').includes(id.slice(2)))
 return id.startsWith('m-')&&idx>=0?row(['Sinapsta iletimi izle','Bariyerden geçişi izle','Enerji dönüşümünü izle','Sinapstaki değişimi izle'][idx],'experiment:'+idx,'FlaskConical','Etkileşimli deney'):''
}
function lessonPage(){
 const l=lesson,quiz=step===3,correct=answer===l.answer
 const para=quiz?l.question:l.steps[step][l.clinicalCase?"simple":levelKeys[level]]
 const speechText=quiz?[para,...l.options].map(translate).join('. '):para
 const n=allLessons.indexOf(l)+1
 const note=l.clinicalCase?caseHint(l):teachingNote(l.region)||(l.id.startsWith('m-')?'İşaretli bölge örnek olarak seçildi. Bu süreç başka bölgelerde de gerçekleşebilir.':'')
 return '<div class="lesson">'+back(l.clinicalCase?'Tıp vakaları':'Tüm dersler')+heading('BookOpen',l.unit,count(step+1,4))+meter(step+1,4)+'<h1>'+l.title+'</h1><p class="latin" lang="la">'+lessonLatin(l)+'</p>'+
 (quiz?'':l.clinicalCase?'<h2>'+l.steps[step].title+'</h2>':choice(levelNames,level,'level'))+'<p class="lead">'+para+'</p>'+
 (l.clinicalCase&&!quiz?'<details '+(level===2?'open':'')+'><summary>Tıp düzeyinde incele</summary><p>'+l.steps[step].clinical+'</p></details>':'')+
 (quiz?l.options.map((o,i)=>btn('<b>'+(i+1)+'</b>'+o,'answer:'+i,'option '+(answer===i?correct?'ok':'error':''),pressed(answer===i)+(correct?' disabled':''))).join('')+
 (answer===null?'':'<p class="feedback '+(correct?'ok':'')+'" role="status">'+(correct?'Doğru! '+l.why:'Henüz olmadı. Önceki adımı tekrar inceleyebilir veya başka bir seçenek deneyebilirsin.')+'</p>'):'')+
 '<div class="controls">'+(step?iconButton('Önceki adım','ChevronLeft','prev'):'')+listen(speechText,l.clinicalCase?'':quiz?l.id+'-q':level===0?l.id+'-'+step:'')+
 (!quiz?btn((step===2?'Soruyu çöz':'Sonraki adım')+ico('ArrowRight'),'next','primary'):correct?btn((n<allLessons.length?'Sonraki ders':'Derslere dön')+ico('ArrowRight'),n<allLessons.length?'lesson:'+allLessons[n].id:'mode:1','primary'):'')+'</div>'+
 (l.clinicalCase||l.id==='kesitler'?row('MR kesitlerini aç','catalog:mr','Layers'):'')+
 animatedLesson(l.id)+(note?'<p class="muted">'+note+'</p>':'')+
 '<details><summary>Ders kaynakları</summary>'+l.sources.map((s,i)=>webLink(s,(i+1)+'. '+new URL(s).hostname)).join('')+'</details></div>'
}
function pathways(){
 if(routeIndex<0)return '<div class="lesson">'+heading('Route','Sinir yolları')+'<h1>Sinyali takip et</h1><p>Bir yol seç. Sinyalin nerede başladığını ve hangi duraklardan geçtiğini izle.</p>'+
 row('Vücut sinir sistemi','body','PersonStanding','Beyinden organlara, ellere ve ayaklara')+
 routes.map((r,i)=>row(r.title,'route:'+i,r.icon,r.steps[0].label+' → '+r.steps.at(-1).label)).join('')+'</div>'
 const r=routes[routeIndex],s=r.steps[step]
 const latin=[
   ['Retina','Nervus opticus','Corpus geniculatum laterale','Cortex visualis primarius','Cortex temporalis inferior'],
   ['Auris','Truncus encephali','Corpus geniculatum mediale','Cortex auditorius primarius'],
   ['Digitus manus','Medulla spinalis','Medulla oblongata','Thalamus','Cortex somatosensorius primarius'],
   ['Cutis','Medulla spinalis','Tractus spinothalamicus','Thalamus','Insula · Gyrus cinguli'],
   ['Lobulus parietalis superior','Cortex premotorius','Decussatio pyramidum','Medulla spinalis','Musculi manus'],
   ['Auris interna','Nuclei vestibulares','Cerebellum','Oculus · Truncus'],
   ['Nasus','Bulbus olfactorius','Cortex piriformis','Amygdala'],
   ['Caliculus gustatorius','Truncus encephali','Thalamus','Cortex gustatorius']
 ][routeIndex][step]
 return '<div class="lesson">'+back('Tüm yollar')+heading(r.icon,r.title,count(step+1,r.steps.length))+meter(step+1,r.steps.length)+
 '<h1>'+s.label+'</h1><p class="latin" lang="la">'+latin+'</p>'+routeArt(routeIndex,step)+'<p>'+s.text+'</p><div class="controls">'+
 btn(ico('ChevronLeft')+'Önceki','prev','btn',!step?'disabled':'')+btn((step===r.steps.length-1?'Tüm yollar':'Sonraki durak')+ico('ArrowRight'),step===r.steps.length-1?'back':'next','primary')+'</div><h2>Duraklar</h2>'+
 r.steps.map((it,i)=>row(it.label,'go:'+i,'CircleDot','',step===i)).join('')+referenceLinks()+'</div>'
}
function render(keep=false){
 dispose?.();dispose=null
 stop()
 document.body.classList.toggle('sandbox',mode===4)
 const inSlices=mode===1&&!lesson&&catalog==='mr'
 document.body.classList.toggle('slicing',inSlices)
 document.body.classList.toggle('studymenu',mode===1&&!lesson&&!inSlices||mode===2&&routeIndex<0)
 report.hidden=mode!==4
 report.replaceChildren()
 header()
 const y=keep?panel.scrollTop:0
 labStage.hidden=mode!==3&&mode!==5&&mode!==6;atlas.hidden=!labStage.hidden
 if(atlas.hidden)updateLight(null)
 panel.onclick=null
 if(mode===6){
   dispose=mountAnatomy(panel,labStage,atlasRoute,setAtlasRoute,text=>{
     const pause=speaking&&text===speech
     stop()
     if(text&&!pause){speech=text;voiceKey='';speak()}
   })
 }
 else if(mode===5){
   document.title='Vücut sinir sistemi · Anatomi'
   dispose=mountBody(panel,labStage,bodyKey,setBodyKey)
 }
 else if(mode===3){document.title='Laboratuvar · Anatomi';dispose=mountLab(panel,labStage,id=>{act('lesson:'+id);mobileFocus()},experiment,i=>{
    experiment=i
    history.replaceState({},'','#lab/'+labRoutes[i])
   })}
 else if(mode===4){
   labStage.replaceChildren()
   document.title='Sandbox · Anatomi'
   dispose=mountSandbox(panel,report,modal,locateSandbox)
 }
 else{
  labStage.replaceChildren()
  panel.innerHTML=view.diff?comparison(view,regions):view.layer==='measure'?measurements(profile,view.selection):mode===0?(selected?detail(selected):challenge?practice():showTour()):mode===1?(lesson?lessonPage():libraryPage()):pathways()
  if(view.diff)$('ref-group').onchange=e=>{
    view.reference=e.target.value
    render(true)
    $('ref-group').focus({preventScroll:true})
  }
  document.title=(view.diff?profile.name+' · Farklar':view.layer==='measure'?profile.name+' · Hacimler':selected?regions[selected].name:lesson?lesson.title:titles[mode])+' · Anatomi'
  draw();toolbar()
  if(inSlices){
   const unmount=mountSlices($('slicePanel'),moveSlice)
   dispose=()=>{unmount?.();clearSlice()}
  }
 }
 panel.scrollTop=y
}
function focusStep(){
 view.diff=null
 const k=mode===0?selected||(challenge?(attempt==='win'?challenges[step].region:null):step===tour.length-2?null:tour[step]?.region):mode===1&&lesson?anchorFor(lesson.region):mode===2?routes[routeIndex]?.steps[step]?.region:null
 view.guide=mode===0&&!selected||mode===1&&!!lesson||mode===2&&routeIndex>=0
 highlight(k,true,!!selected)
 section=inside.includes(k)?'inner':'outer'
}
function clearLocation(){
 if(location.hash)history.replaceState({},'',location.pathname+location.search)
}
function navigate(next,index=0){
 view.diff=null
 clearLocation()
 catalog=next===1&&['tip','mr'].includes(index)?index:'path'
 if(next===1)history.replaceState({},'','#'+(catalog==='path'?'dersler':catalog))
 experiment=index
 if(next===3||next===4)history.replaceState({},'',next===4?'#sandbox':'#lab/'+labRoutes[index])
 mode=next;step=0;readAlong=false;answer=null;attempt='';selected=lesson=returnPage=null;routeIndex=-1;challenge=false
 document.body.classList.remove('expanded')
 if(mode===0){view.side='L';fit()}
 focusStep();render()
}
function mobileFocus(){
 if(!matchMedia('(max-width:960px)').matches||dlg.open)return
 const y=panel.getBoundingClientRect().top+scrollY
 if(mode===1&&catalog==='mr'){scrollTo(0,view.flat?0:atlas.offsetTop);return}
 if(mode===3||mode===4||mode===5||mode===6||document.body.classList.contains('studymenu')){scrollTo(0,0);return}
 const fullAtlas=mode===0&&(view.lobe||view.layer==='measure'||(profile&&!step&&!challenge))
 const visibleHeight=fullAtlas?Math.min(atlas.offsetHeight,Math.max(390,innerHeight-76)):(mode===0||mode===1&&lesson||routeIndex>=0)?Math.min(atlas.offsetHeight,Math.max(295,innerHeight-320)):Math.min(innerHeight*.34,240)
 scrollTo({top:Math.max(0,y-visibleHeight),behavior:'instant'})
}
function quizAttempt(k){
 const target=challenge?challenges[step].region:'occipital'
 const success=k===target
 if(success&&!challenge){step++;attempt='';focusStep()}
 else{
   attempt=success?'win':'retry'
   if(!success&&view.mono)view.mono=false
   highlight(success?target:null,true)
 }
 render();mobileFocus();speak()
}
function pick(k,fromHistory=false){
 view.diff=null
 if(!fromHistory&&view.layer==='measure'&&Object.hasOwn(structures,k)){
   document.body.classList.remove('expanded')
   view.selection=k;render();mobileFocus();return
 }
 if(!Object.hasOwn(regions,k))return
 document.body.classList.remove('expanded')
 if(!fromHistory&&mode===0&&!selected&&attempt!=='win'&&(challenge||step===tour.length-2)){
   quizAttempt(k);return
 }
 if(mode!==0){returnPage={mode,lesson,step,routeIndex,answer};step=0}
 challenge=false;attempt=''
 if(!fromHistory&&k!==selected){
  history.replaceState({...history.state,focus:k,step},'')
  history.pushState({id:k,step},'','#atlas/'+k)
 }
 selected=k;tab='simple';mode=0;view.guide=false
 highlight(k,false,true)
 render()
 if(!fromHistory)mobileFocus()
}
function restoreLocation(state){
 if(/^#(anatomi|goz)(\/|$)/.test(location.hash)){
   const [name,id,position]=location.hash.slice(1).split('/')
   act('anatomy:'+(name==='goz'?'eye/'+(id||'optics'):'body/'+(id||'all')+(position?'/'+position:'')))
   return
 }
 if(/^#vucut(\/|$)/.test(location.hash)){act('body:'+location.hash.split('/')[1]);return}
 if(['#dersler','#tip','#mr'].includes(location.hash)){navigate(1,location.hash.slice(1));return}
 if(location.hash==='#kaynaklar'){navigate(1);sources();return}
 if(location.hash==='#sandbox'){navigate(4);return}
 if(location.hash.startsWith('#lab/')){navigate(3,Math.max(0,labRoutes.indexOf(location.hash.slice(5))));return}
 const key=location.hash.slice(7)
 const was=selected
 if(location.hash.startsWith('#atlas/')&&Object.hasOwn(regions,key))pick(key,true)
 else if(was&&returnPage)act('back')
 else if(was){
  selected=null;step=Math.min(tour.length-1,Math.max(0,Number(state?.step)||0));attempt=''
  focusStep();render()
 }
 if(was){
   const link=panel.querySelector('[data-action="area:'+was+'"]')
   ;(link||panel).focus({preventScroll:true})
   if(link)link.scrollIntoView({block:'nearest'})
 }
}
window.addEventListener('popstate',e=>restoreLocation(e.state))
function showLesson(id,resume=false){
 lesson=allLessons.find(l=>l.id===id)
 if(!lesson)return
 clearLocation()
 mode=1;challenge=false;selected=returnPage=answer=null
 step=resume&&read('last')===id&&[1,2,3].includes(+read('position'))?+read('position'):0
 catalog=lesson.clinicalCase?"tip":"path"
 save('last',id);save('position',step)
 document.body.classList.remove('expanded')
 focusStep();render()
}
function modal(title,html,kind=''){
 stop()
 dialogKind=kind
 dlg.innerHTML='<div class="between"><h2 id="dialog-title">'+title+'</h2>'+iconButton('Kapat','X','close',kind==='search'?'':'autofocus')+'</div>'+html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function searchBox(){
 modal('Atlas ve derslerde ara','<input type="search" aria-label="Arama" id="query" placeholder="Örneğin hipokampus, ATP, görme" autofocus><div id="results"></div>','search')
 const update=()=>{
  const query=$('query').value.trim().toLocaleLowerCase(lang())
  const items=search(query)
  if(query){
    const match=s=>s.toLocaleLowerCase(lang()).includes(query)
    if(lang()==='en'){
      for(const l of allLessons)if(match(translate(l.title))&&!items.some(i=>i.action==='lesson:'+l.id))items.push({title:l.title,type:l.unit,action:'lesson:'+l.id})
      for(const [id,r] of Object.entries(regions))if(match(translate(r.name))&&!items.some(i=>i.action==='area:'+id))items.push({title:r.name,type:r.latin,action:'area:'+id})
    }
    for(const l of allLessons)if(match(lessonLatin(l))&&!items.some(i=>i.action==='lesson:'+l.id))items.push({title:l.title,type:lessonLatin(l),action:'lesson:'+l.id})
    const nerves=bodyLessons.filter(d=>[d.nerve,d.name,d.group].some(s=>match(s)||match(translate(s))))
    items.unshift(...nerves.map(d=>({title:d.nerve,type:d.name,action:'body:'+d.id})))
    const exact=items.findIndex(row=>row.action.startsWith('area:')&&translate(row.title).toLocaleLowerCase(lang())===query)
    const first=exact<0?[]:items.splice(exact,1)
    items.unshift(...first,...findParts(query))
    if('vücut sinir sistemi'.includes(query)||'nervous system'.includes(query))items.unshift({title:'Vücut sinir sistemi',type:'3B atlas',action:'body'})
  }
  $('results').innerHTML=items.length?items.map(d=>row(d.title,d.action,'Search',d.type)).join(''):'<p>Sonuç bulunamadı. Daha kısa bir sözcük dene.</p>'+btn('Aramayı temizle','clearSearch')
 }
 $('query').addEventListener('input',update);update();$('query').focus()
}
function chooseProfile(){
 modal('Araştırma grupları','<p>Bir araştırma grubu seç. Beynin tamamı ve gözler görünür. Farklar ile iki örneklemi karşılaştırabilir, İç yapılar ile beş yapıyı ayrı inceleyebilirsin.</p>'+
 row('Genel atlas','profile:all','Brain','Ölçüm katmanını kapat',!profile)+
 profiles.map(p=>row(p.name,'profile:'+p.id,'Users',totals[p.id].ml+' mL · '+totals[p.id].n+' kişi',p===profile)).join('')+
 scaleInfo+'<h3>İç yapılar · 207 kişi</h3><p>Stockholm’de 207 yetişkinin MR görüntülerinden beş yapının sağ ve sol hacimleri ölçüldü. Ortak atlasın bu yapıları, seçilen ortalama hacimle eşleşecek şekilde ölçeklenir. Çalışma dört ayrı ortalama beyin yüzeyi sağlamıyor.</p>'+
 '<p>'+study.terms+'</p><p>Cis kadın ve cis erkek grupları için 40 ve 30 kişilik iki alt grubun ortalamaları kişi sayılarıyla ağırlıklandırıldı. Trans katılımcıların görüntüleri hormon tedavisi ve ameliyat öncesinde alındı. Değerler yaklaşık ve yaş veya kafa hacmi için düzeltilmemiştir.</p>'+
 '<p>'+study.limits+'</p>'+webLink(studyLink,'Manzouri ve Savic · Tablo 4')+
 '<details><summary>Diğer çalışma · Bağlantılar</summary><p>'+study.method+'</p><p>'+study.network+'</p>'+
 '<p>Kafa içi hacme beyin omurilik sıvısı da dahildir. ± işaretinden sonraki sayı standart sapmadır.</p>'+
 profiles.map(p=>'<p>'+p.name+' · '+p.summary+'</p>').join('')+webLink(study.source,study.title)+'</details>'+
 '<p>'+study.review+'</p>'+webLink(study.reviewSource,'ENIGMA · 803 katılımcı')+
 '<p class="muted">Seçim yalnızca bu oturumda kalır.</p>')
}
function openMeasures(){
 const current=selected
 navigate(0)
 inspectVolumes()
 if(structures[current])view.selection=current
 render();mobileFocus()
}
function setProfile(id){
 const comparing=view.layer==='measure'
 profile=profiles.find(p=>p.id===id)||null
 view.group=profile?.id||null
 if(profile&&profile.id===view.reference)view.reference=profile.id==='cm'?'cw':'cm'
 if(comparing&&profile){render(true);return}
 if(profile&&view.diff){render(true);return}
 if(mode!==0||selected||step||challenge||view.split||view.layer!=='all'||view.solo||view.diff||view.zoom!==1){
   navigate(0);mobileFocus();return
 }
 toolbar();draw()
}
function toggleComparison(){
 if(!profile)return
 if(view.diff)view.diff=null
 else{
  if(mode!==0||selected||step||challenge||view.layer!=='all'||view.split||view.solo)navigate(0)
  view.mono=false
  view.diff='deep'
  view.diffKey=null
 }
 render();mobileFocus()
}
function layerMenu(){
 modal('Katmanlar',row('Vücut sinir sistemi','body','PersonStanding')+(profile?row('Ölçülen iç yapılar','volumes','Brain',profile.name,view.layer==='measure'):'')+row('Göz kesiti','area:eye','Eye','',view.ocular==='cut')+row('Görme yolu','area:optic','Route','',view.ocular==='path')+row('MR kesitleri','catalog:mr','Layers','Kesiti 3B modelde bul')+Object.entries(labels).filter(([k])=>!view.flat||['all','inner'].includes(k)).map(([key,text])=>row(text,'layer:'+key,'Layers','',!view.ocular&&!view.lobe&&key===view.layer)).join('')+
 (view.diff||view.flat||view.layer==='measure'?'':row('Tek doku rengi','mono','Palette','Bölgelerin renk kodunu kapat',view.mono)+(view.selection&&!view.ocular?row('Yalnız '+regions[view.selection].name,'solo','Focus','',view.solo):''))+
 '<p class="muted">Sınırlar öğretim için sadeleştirildi. Ayrılmış görünümde dokuların birbirine uzaklığı temsili.</p>')
}
function settings(){
 modal('Ayarlar','<h3>'+t('Dil','Language')+'</h3><div class="choice">'+btn('Türkçe','language:tr','',pressed(lang()==='tr'))+btn('English','language:en','',pressed(lang()==='en'))+'</div><h3>Anlatım düzeyi</h3>'+choice(levelNames,level,'level')+'<h3>Dinleme hızı</h3>'+choice(['0,8×','1×','1,2×'],[.8,1,1.2].indexOf(rate),'rate')+
 '<p class="muted">İlk 112 dersin keşif ve soru sesleri yapay sesle hazırlandı. Tıp vakaları ve ileri anlatım için cihazdaki Türkçe ses kullanılır.</p>'+
 row('Kullanım ve kısayollar','help','CircleHelp')+row('Kaynaklar ve lisanslar','credits','BookMarked')+row('Uygulamayı indir','downloads','Download')+
 '<h3>Bu cihazda</h3><p>'+done.length+' / '+allLessons.length+' ders tamamlandı. İlerleme ve anlatım tercihleri bu tarayıcıda saklanır.</p>'+btn('İlerlemeyi sıfırla','erase','link')+'<p class="muted">Anatomi 0.5.0 · Eğitim amaçlıdır.</p>','settings')
}
function credits(){
 modal('Kaynaklar ve lisanslar','<p>Model ve MR kesitleri, The General Hospital Corporation (MGH) lisanslı FreeSurfer fsaverage şablonundan türetildi. Desikan–Killiany bölgeleri gruplandı. Renkler ve ayrılmış görünüm öğretim amaçlıdır.</p><p>Klinik ölçüm veya tanı için kullanılmaz. İnce yapılar ve beyincik yaprakları sadeleştirildi. Tek bir ortak şablon kullanılır.</p>'+
 webLink('https://surfer.nmr.mgh.harvard.edu/fswiki/FsAverage','FreeSurfer fsaverage')+
 '<h3>Ses</h3><p>Yapay Türkçe ses, Özgür Güler’in Ahenk Cep modeliyle üretildi. PatientDesk AI Alania verisi ve EMA Lightning temel alınmıştır. Sesin hızı ve düzeyi düzenlendi.</p>'+
 webLink('https://huggingface.co/ozgurguler/ahenk-cep-tr','Ahenk Cep')+webLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'<h3>Lisans metinleri</h3>'+
 ['FreeSurfer','Three','Lucide','Inter','Voice'].map(name=>btn(name,'license:'+name,'btn license')).join('')+
 '<p>İçerik bağımsız tıp eğitmeni incelemesinden geçmedi. Her dersin kendi kaynak listesi var.</p>'+referenceLinks()+webLink(url+'/blob/main/CREDITS.md','Tüm katkılar ve kaynak kodu'))
}
function downloads(){
 const base=url+'/releases/download/v0.5.0/Neuroanatomy-0.5.0-'
 modal('Uygulamayı indir','<p>0.5.0 · '+t('Türkçe ve İngilizce dersler, Türkçe sesler ve 3B atlas paketlere dahildir.','The packages include Turkish and English lessons, Turkish audio and the 3D atlas.')+'</p>'+
 [['Monitor','Windows · x64','Windows-x64-portable.zip','ZIP dosyasını ayıkla ve Neuroanatomy.exe dosyasını aç.'],['Laptop','Linux · x64','Linux-x86_64.AppImage','Özellikler bölümünde çalıştırma izni ver ve dosyayı aç.'],['Smartphone','Android','Android.apk','APK dosyasını aç ve uygulama kimliğini kontrol edip yükle.']].map(([i,t,f,d])=>'<a class="row" href="'+base+f+'" rel="noopener" target="_blank">'+ico(i)+'<span>'+t+'<small>'+d+'</small></span>'+ico('Download')+'</a>').join('')+
 '<h3>Telefon ve tablet</h3><p>Tarayıcıda açabilir, iPhone’da Safari paylaşım menüsünden Ana Ekrana Ekle seçeneğini kullanabilirsin.</p>'+webLink(url+'/releases/tag/v0.5.0','Sürüm ve doğrulama bilgileri'))
}
function act(cmd){
 const [a,v]=cmd.split(':'),i=Number(v),prior=dialogKind,wasOpen=dlg.open
 if(dlg.open&&!['level','rate','clearSearch','license','credits','settings','help','downloads','erase'].includes(a))dlg.close()
 switch(a){
 case 'case':case 'caseAnswer':{
  const el=panel.querySelector('.mini-case')
  if(!el||!selected)return
  el.outerHTML=miniCase(selected,a==='case'?i:3,a==='caseAnswer'?i:-1)
  const active=panel.querySelector('.mini-case')
  active.scrollIntoView({block:'nearest'})
  active.querySelector('button.option,button.btn')?.focus({preventScroll:true})
  return
 }
 case 'orient':orientSlice();return
 case 'simulate':addScenario(v,selected);navigate(4);scrollTo(0,0);return
 case 'catalog':navigate(1,v);mobileFocus();return
 case 'sources':sources();return
 case 'experiment':navigate(3,i);scrollTo(0,0);return
 case 'language':
  stop()
  setLanguage(v)
  header()
  if(mode===6)dispose.refresh()
  else if(mode<3)render(true)
  if(prior==='settings'&&wasOpen)settings()
  return
 case 'light':toggleLight();toolbar();return
 case 'mode':navigate(i);return
 case 'body':
  if(v)bodyKey=bodyLessons.some(d=>d.id===v)?v:'cord'
  navigate(5);scrollTo(0,0);return
 case 'diff':toggleComparison();return
 case 'metric':
  view.diff=v;view.diffKey=null
  render(true);mobileFocus();return
 case 'compare':
  view.diffKey=v
  render(true)
  if(matchMedia('(max-width:960px)').matches)$('part-caption').scrollIntoView({block:'nearest'})
  return
 case 'home':navigate(0);return
 case 'challenge':navigate(0);challenge=true;view.mono=false;focusStep();render();mobileFocus();return
 case 'again':navigate(0);mobileFocus();readAlong=true;speak();return
 case 'toTour':
  clearLocation();selected=null;focusStep();render();mobileFocus();return
 case 'whole':
  if(mode===0){navigate(0);mobileFocus()}
  else{highlight(null,true);render(true)}
  return
 case 'back':
  if(selected&&!returnPage){
   const parent=cortex[selected]?.parent||(ocular[selected]&&selected!=='eye'?'eye':null)
   if(parent){pick(parent);return}
  }
  clearLocation()
  if(selected&&[5,6].includes(returnPage?.mode)){navigate(returnPage.mode);return}
  if(selected&&returnPage?.mode===4){navigate(4);return}
  if(selected&&returnPage){
   ;({mode,lesson,step,answer,routeIndex}=returnPage);returnPage=selected=null
  }else{if(!selected)step=0;selected=null;lesson=null;routeIndex=-1;attempt='';challenge=false}
  if(mode===1&&!lesson)history.replaceState({},'','#'+(catalog==='path'?'dersler':catalog))
  focusStep();render();return
 case 'next':case 'prev':case 'go':
  attempt='';answer=null
  step=clampStep(a==='go'?i:step+(a==='next'?1:-1))
  if(mode===1&&lesson)save('position',step)
  if(mode===0&&!selected&&(challenge||step===tour.length-2))view.mono=false
  focusStep();render();if(readAlong&&mode===0&&!selected)speak();return
 case 'area':if(!v){navigate(0);mobileFocus()}else pick(v);return
 case 'clue':quizAttempt(null);return
 case 'detail':tab=['simple','links','practice'][i];render();return
 case 'lesson':case 'resume':showLesson(v,a==='resume');return
 case 'answer':
  if(!lesson||answer===lesson.answer)return
  answer=i;done=grade(done,lesson,i);save('done',JSON.stringify(done));render(true);return
 case 'route':clearLocation();challenge=false;mode=2;selected=returnPage=lesson=null;step=0;routeIndex=i;focusStep();render();return
 case 'profiles':chooseProfile();return
 case 'profile':setProfile(v);return
 case 'volumes':if(profile)openMeasures();return
 case 'sample':pick(v);return
 case 'anatomy':
  if(v.startsWith('eye/')||v.startsWith('body/')){
    atlasRoute=v;navigate(6);scrollTo(0,0);return
  }
  navigate(0);pick(v);return
 case 'layers':layerMenu();return
 case 'group':modal('Beyin bölgeleri',row('Dış bölgeler','layer:outer','Brain','Dört lob, beyincik ve beyin sapı',section==='outer')+row('İç yapılar','layer:inner','Layers','İnsula, çekirdekler ve orta hat',section==='inner'));return
 case 'layer':
  view.diff=null
  if(mode===0){clearLocation();selected=null;step=0;returnPage=null;attempt='';challenge=false}
  highlight(null,true)
  view.layer=v;view.solo=false;view.split=false
  section=['inner','insula'].includes(v)?'inner':'outer'
  setView();render();return
 case 'camera':modal('Bakış yönü',row('Varsayılan açı','view:auto','RotateCcw')+['left','right','top','front','back'].map(k=>row(views[k],'view:'+k,'Box','',view.name===k)).join('')+(view.lobe?row('Yarımküreyi değiştir','side','RefreshCw',view.side==='L'?'Sol':'Sağ'):'') );return
 case 'view':if(view.flat)view.split=false;setView(v==='auto'?undefined:v);if(view.flat&&view.lobe){render(true);return}break
 case 'field':
  if(matchMedia('(max-width:960px)').matches){
    const y=$('scene').getBoundingClientRect().top+scrollY
    scrollTo({top:Math.max(0,y),behavior:'instant'})
  }
  trace(i)
  for(const b of panel.querySelectorAll('.field button'))b.setAttribute('aria-pressed',b.dataset.action===cmd)
  $('fieldResult').textContent=(i===1?'Sağdaki topun bilgisi turkuaz yoldan sol':'Soldaki topun bilgisi sarı yoldan sağ')+' yarımküreye gider. Mor noktalar görme alanını gösterir. '+(view.flat?'Renkli yolu gözünle takip et.':'Hız temsilidir.')
  return
 case 'side':flipSide();break
 case 'plus':zoom(1.18);break
 case 'minus':zoom(1/1.18);break
 case 'reset':if(view.diff){fit();toolbar();return}if(mode===4){fit();locateSandbox(sandboxRegion);return}fit();if(view.layer!=='measure')focusStep();render(true);return
 case 'split':separate();if(selected&&view.lobe)render(true);else toolbar();return
 case 'tags':view.tags=!view.tags;break
 case 'mono':if(!view.flat&&!view.diff)view.mono=!view.mono;break
 case 'solo':if(view.layer!=='measure'&&view.selection&&!view.flat&&!view.ocular){view.solo=!view.solo;view.split=false;setView();render(true)}return
 case 'expand':document.body.classList.toggle('expanded');break
 case 'speak':
  if(mode===0&&!selected)readAlong=!speaking
  speak();return
 case 'search':searchBox();return
 case 'clearSearch':$('query').value='';$('query').dispatchEvent(new Event('input'));$('query').focus();return
 case 'level':
  level=i;save('level',i);render(true)
  if(dlg.open&&prior==='settings')settings()
  return
 case 'rate':rate=[.8,1,1.2][i];save('rate',rate);settings();return
 case 'help':
  modal('Atlası kullan','<p>Sesli keşifte Dinle’ye dokun. Sonraki adıma geçtiğinde yeni metin okunur. Durdur ile sesi kesebilirsin.</p><p>Göze dokunarak kesiti aç. Yolu izle ile sağ ya da sol görme alanını seç. Bir loba dokunursan renkli alt bölgeler açılır. Ayır düğmesi onları birbirinden uzaklaştırır. Bir parçaya veya etiketine dokununca modelin altında adı ve görevi görünür. Lobun adına dokunarak diğer parçalara dönebilirsin.</p><p>Bir bölgeyi seç veya bölge listesini kullan. Modeli sürükleyerek döndür. İki parmakla ya da artı ve eksi düğmeleriyle yakınlaştır.</p><p>“Katmanlar” ile derindeki yapıları göster. “Ayır” parçaları şematik olarak uzaklaştırır. Tüm beyin görünümünde iki göz ve sinirleri birlikte ayrılır. Başlangıca dönmek için Anatomi adına dokun.</p><p>Bir araştırma grubuna dokununca beyin ve gözler birlikte kalır. Farklar ile ikinci grubu seç. İç yapılar ile beş yapıyı ayrıca incele. Tüm beyin düğmesi grubu korur. Genel düğmesi ölçümü kapatır.</p><p>'+t('Sinirler ile sinir sistemini aç. Bir etikete dokun ve İletimi izle düğmesine bas. Vücut ile sistemleri, Göz ile göz kesitini, retina hücrelerini ve kasları inceleyebilirsin.','Open Nerves, choose a label, then select Watch signal. Use Body to explore other systems. Open Eye to study the cross section, retinal cells and muscles.')+'</p><p>Klavyeyle modele odaklandığında ok tuşlarıyla döndür. E ile ayır, L ile etiketleri, C ile renkleri ve I ile tek bölgeyi açıp kapat. R ile görünümü sıfırla. Escape ile çık.</p>'+btn('Ayarlar','settings'));return
 case 'downloads':downloads();return
 case 'settings':settings();return
 case 'credits':credits();return
 case 'license':
  modal(v,'<pre id="licenseText">Yükleniyor…</pre>'+btn('Geri','credits'))
  {const pre=$('licenseText');fetch('./licenses/'+v+'.txt').then(r=>{if(!r.ok)throw Error();return r.text()}).then(t=>pre.textContent=t).catch(()=>pre.textContent='Lisans dosyası açılamadı. Yeniden dene.')}
  return
 case 'erase':modal('İlerlemeyi sıfırla','<p>Bu cihazdaki tamamlanmış ders işaretleri silinecek. Hız ve düzey tercihlerin korunacak.</p><div class="controls">'+btn('Vazgeç','settings')+btn('Sıfırla','confirm','primary')+'</div>');return
 case 'confirm':clearAnatomy();done=[];answer=null;save('done','[]');save('last','');save('position',0);render();tell('İlerleme sıfırlandı.');return
 case 'reload':location.reload();return
 default:return
 }
 toolbar();draw()
}
function clampStep(n){return Math.max(0,Math.min(n,mode===0?(challenge?challenges:tour).length-1:mode===1?3:routes[routeIndex].steps.length-1))}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]')
 if(!b)return
 if(b.matches('a')){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
  e.preventDefault()
 }
 const cmd=b.dataset.action
 const byKeyboard=e.detail===0
 const stayed=b.matches('#tools *,#atlasbar *,#head *')
 act(cmd)
 if(/^(lesson|resume|route|next|prev|back|go)(:|$)/.test(cmd)||['mode:1','mode:2'].includes(cmd))mobileFocus()
 if(cmd==='home'||cmd==='mode:0'||cmd==='mode:3'||cmd==='mode:4')scrollTo(0,0)
 if(byKeyboard&&!dlg.open&&!b.isConnected){
   const target=[...document.querySelectorAll('button[data-action]')].find(el=>el.dataset.action===cmd&&!el.closest('dialog')&&!el.disabled)
   if(stayed&&target)target.focus()
   else (target&&panel.contains(target)?target:panel).focus({preventScroll:true})
 }
})
document.addEventListener('keydown',e=>{
 if(dlg.open)return
 if(e.target.matches('g[data-action]')&&['Enter',' '].includes(e.key)){
   e.preventDefault()
   const cmd=e.target.dataset.action
   act(cmd)
   panel.querySelector('g[data-action="'+cmd+'"]')?.focus()
   return
 }
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchBox();return}
 if(e.ctrlKey||e.altKey||e.metaKey||mode===3||e.target.matches('input,select,textarea'))return
 if(e.key==='Escape'){
   if(mode===5||mode===6||view.diff){navigate(0);scrollTo(0,0);return}
   if(mode===1&&!lesson&&catalog!=='path'&&!document.body.classList.contains('expanded')){navigate(1);return}
   if(document.body.classList.contains('expanded'))act('expand')
   else if(view.layer==='measure')act('whole')
   else if(selected||lesson||challenge||routeIndex>=0)act('back')
   return
 }
 if(mode===4||mode===5||mode===6||document.body.classList.contains('slicing'))return
 const cmd={e:'split',l:'tags',c:'mono',i:'solo',r:'reset'}[e.key.toLowerCase()]
 if(cmd)act(cmd)
})
dlg.addEventListener('click',e=>{
 if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
initPicker(setProfile)
render()
restoreLocation(history.state)
start(k=>view.diff?act('compare:'+k):pick(k),toolbar)
