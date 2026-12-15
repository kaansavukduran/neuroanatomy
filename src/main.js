import '@fontsource-variable/inter/wght.css'
import './style.css'
import {ico} from './icons.js'
import {regions,surface,inside,routes,tour,restore,grade} from './atlas.js'
import {library,units,anchorFor,teachingNote,search} from './library.js'
import {start,view,draw,zoom,fit,highlight,setView} from './brain.js'
import {profiles,profileStudy as study} from './profiles.js'
import {mountLab} from './lab.js'
import {routeArt} from './routeArt.js'

const $=id=>document.getElementById(id)
const panel=$('panel'),dlg=$('dialog'),atlas=$('atlas')
const labStage=document.createElement('section')
labStage.dataset.akScroll='panel';labStage.id='labStage';labStage.hidden=true
atlas.after(labStage)
const titles=['3B Atlas','Dersler','Sinir yolları','Laboratuvar']
const menuIcons=['Box','BookOpen','Route','FlaskConical']
const levelNames=['Keşif','Temel','Tıp'],levelKeys=['simple','explain','clinical']
const views={left:'Sol yan',right:'Sağ yan',top:'Üstten',front:'Önden',back:'Arkadan',free:'Serbest'}
const labels={all:'Tüm beyin',outer:'Dış bölgeler',inner:'İç yapılar',insula:'İnsula ve orta hat'}
const url='https://github.com/kaansavukduran/neuroanatomy'
let messageTimeout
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
let done=restore(read('done')).filter(id=>library.some(l=>l.id===id))
let level=[1,2].includes(+read('level'))?+read('level'):0, rate=Number(read('rate'))||1
let chapter=0,step=0,mode=0,selected=null,routeIndex=-1,lesson=null,answer=null,attempt='',tab='simple',section='outer'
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
 speech=text;voiceKey=key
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
  if(window.NeuroVoice?.speak(speech)){setTimeout(finish,Math.max(2300,speech.length*82));return}
  const v=window.speechSynthesis?.getVoices().find(v=>v.localService&&v.lang.startsWith('tr'))
  if(!v){finish();tell('Bu metin için cihazda Türkçe ses bulunamadı. Keşif düzeyinde kayıtlı sesi dinleyebilirsin.');return}
  const utter=new SpeechSynthesisUtterance(speech)
  utter.voice=v;utter.lang='tr-TR';utter.rate=rate;utter.onend=finish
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
 $('tabs').innerHTML=titles.map((name,i)=>btn(ico(menuIcons[i])+name,'mode:'+i,'',mode===i?'aria-current="page"':'')).join('')
 $('actions').innerHTML=btn(ico('Search',17)+'<span>Ara</span><kbd>Ctrl K</kbd>','search','searchButton','aria-label="Atlas ve derslerde ara"')+iconButton('Uygulamayı indir','Download','downloads')+iconButton('Ayarlar','Settings','settings')
}
function toolbar(){
 const expanded=document.body.classList.contains('expanded')
 $('atlasbar').innerHTML=btn(ico('Brain',21)+'<span>'+(profile?profile.name:'İnsan beyni')+'</span>'+ico('ChevronDown',16),'profiles','selectBtn','title="Ortak atlas ve dört araştırma grubu"')+
 '<div>'+btn(ico('Layers')+'<span>Katmanlar</span>'+ico('ChevronDown',15),'layers','selectBtn','aria-label="Katmanlar"')+btn(ico('Tags')+'<span>Etiketler</span>','tags','selectBtn','aria-label="Etiketler" '+pressed(view.tags))+iconButton(expanded?'Daralt':'Genişlet',expanded?'Minimize':'Maximize','expand')+'</div>'
 $('tools').innerHTML=view.flat?btn(ico('Layers')+' Katman seç','layers')+btn('3B tekrar dene','reload'):('<div class="dock">'+
 btn(ico('Box')+views[view.name]+ico('ChevronDown',15),'camera','dockbtn')+'<i></i>'+
 iconButton('Uzaklaştır','Minus','minus')+iconButton('Yakınlaştır','Plus','plus')+iconButton('Görünümü sıfırla','RotateCcw','reset')+'<i></i>'+
 btn(ico('Layers2')+(view.split?'Birleştir':'Ayır'),'split','dockbtn',pressed(view.split))+'</div>')
 $('hint').innerHTML=view.flat?'Sabit görünüm · Bir bölge seç':view.split?'Şematik ayrım · Gerçek dokuda bölgeler birleşiktir':view.solo?'Tek bölge · Tümünü görmek için görünümü sıfırla':view.layer!=='all'?labels[view.layer]+' · '+btn('Tüm beyni göster','layer:all','link'):ico('Orbit',16)+' Döndürmek için sürükle <em></em> '+ico('Pointer',15)+' İncelemek için bir bölge seç'
}
function regionRow(id){
 const r=regions[id]
 return btn('<span class="swatch" style="--part:'+r.color+'"></span><span>'+r.name+'</span>'+ico('ChevronRight',16),'area:'+id,'row regionrow',view.selection===id?'aria-current="true"':'')
}
function list(){
 const active=section==='outer'
 return '<section class="regionList"><div class="between"><h2>Beyin bölgeleri</h2>'+btn((active?'Dış bölgeler':'İç yapılar')+ico('ChevronDown',16),'group','link')+'</div>'+
 (active?surface:inside).map(regionRow).join('')+'</section>'
}
function showTour(){
 const t=tour[step],last=step===tour.length-1
 const feedback=attempt==='win'?'Buldun! Görme bilgisi oksipital loba ulaşır.':'Tekrar dene. Beynin en arkasındaki mor bölgeye bak.'
 return '<div class="lesson tour">'+heading('Compass','Keşif turu',count(step+1,tour.length)+btn(ico('Volume2')+'Dinle','speak','btn listen compact','title="Yapay sesle dinle"'))+
 '<div class="segments" aria-hidden="true">'+tour.map((v,i)=>'<i class="'+(i<=step?'passed':'')+'"></i>').join('')+'</div>'+
 '<h1>'+t.title+'</h1>'+
 (step<2?'<img class="vision" src="./sight.svg" width="720" height="288" alt="Kırmızı bir toptan yansıyan ışık göze geliyor.">':'')+
 '<p class="lead">'+t.text+'</p>'+
 (attempt?'<p class="feedback '+(attempt==='win'?'ok':'')+'" role="status">'+feedback+'</p>':'')+
 '<div class="controls">'+(step?iconButton('Önceki adım','ChevronLeft','prev'):'')+listen(attempt?feedback:t.title+' '+t.text,attempt||'tour'+step)+
 (last?btn(attempt==='win'?'Derslere geç':'İpucu',attempt==='win'?'mode:1':'clue','primary'):btn('Sonraki adım'+ico('ArrowRight',18),'next','primary'))+'</div></div>'+list()
}
function studyCard(id){
 if(!profile)return ''
 return '<div class="study"><h3>'+profile.name+' grubu</h3><p>'+(profile.regional[id]||'Bu yapı için uygulamada bölgesel ölçüm bulunmuyor.')+'</p><p>'+profile.summary+'</p>'+btn('Ölçümleri yorumla','profiles','link')+'</div>'
}
function detail(id){
 const d=regions[id]
 const matches=library.filter(l=>l.region===id)
 return '<div class="lesson">'+back(returnPage?'Çalışmaya dön':'Keşif turuna dön')+'<h1><span class="swatch" style="--part:'+d.color+'"></span>'+d.name+'</h1><p class="latin">'+d.latin+'</p>'+
 choice(['Görevi','Bağlantılar','Alıştırma'],['simple','links','practice'].indexOf(tab),'detail')+
 (tab==='simple'?'<p class="lead">'+d.simple+'</p><div class="controls">'+listen(d.simple,id)+(view.flat?'':btn(ico('Focus')+(view.solo?'Tümünü göster':'Tek başına'),'solo','btn',pressed(view.solo)))+'</div><h2>Nasıl çalışır?</h2><p>'+d.detail+'</p><details><summary>Etkilenirse ne olur?</summary><p>'+d.impact+'</p></details>':
 tab==='links'?'<p>'+d.detail+'</p><h2>Birlikte çalıştığı bölgeler</h2><p class="muted">Bazı yollar başka yapılardan geçer.</p>'+d.links.map(regionRow).join('')+btn(ico('Route')+'Sinir yollarını izle','mode:2','btn'):
 '<h2>Birlikte deneyelim</h2><p>'+d.practice+'</p><h3>Ne kadar gelişebilir?</h3><p>Pratik, çalıştığın beceriyi geliştirebilir. Tek bir bölge için kişisel bir büyüme yüzdesi ya da sabit bir üst sınır hesaplanamaz.</p>'+row('Öğrenmenin sınırları','lesson:m-transfer','BookOpen'))+
 studyCard(id)+(matches.length?'<h2>İlgili dersler</h2>'+matches.map(lessonRow).join(''):'')+referenceLinks()+'</div>'
}
const referenceLinks=()=>'<details><summary>Kaynaklar</summary>'+webLink('https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system','OpenStax · Merkezi sinir sistemi')+webLink('https://openbooks.lib.msu.edu/neuroscience/','Michigan State · Nörobilim')+'</details>'
function lessonRow(l){
 return row(l.title,'lesson:'+l.id,done.includes(l.id)?'CircleCheck':'BookOpen',done.includes(l.id)?'Tamamlandı':'')
}
function libraryPage(){
 const last=library.find(l=>l.id===read('last'))
 return '<div class="lesson">'+heading('BookOpen','Dersler',count(done.length,library.length))+meter(done.length,library.length)+
 '<h1>Öğrenme yolu</h1><p>Her derste üç adım ve bir soru var. Anlatım düzeyini istediğin an değiştirebilirsin.</p>'+
 choice(levelNames,level,'level')+btn((last?'Kaldığın yerden':'İlk derse başla')+ico('ArrowRight'),'lesson:'+(last||library[0]).id,'primary wide')+
 units.map((u,i)=>{
   const ls=library.filter(l=>l.unit===u)
   return '<details class="unit" '+(i===chapter?'open':'')+'><summary>'+u+count(ls.filter(l=>done.includes(l.id)).length,ls.length)+'</summary>'+ls.map(lessonRow).join('')+'</details>'
 }).join('')+'</div>'
}
function lessonPage(){
 const l=lesson,quiz=step===3,correct=answer===l.answer
 const para=quiz?l.question:l.steps[step][levelKeys[level]]
 const speechText=quiz?[para,...l.options].join('. '):para
 const n=library.indexOf(l)+1
 const note=teachingNote(l.region)||(l.id.startsWith('m-')?'İşaretli bölge örnek olarak seçildi. Bu süreç başka bölgelerde de gerçekleşebilir.':'')
 return '<div class="lesson">'+back('Tüm dersler')+heading('BookOpen',l.unit,count(step+1,4))+meter(step+1,4)+'<h1>'+l.title+'</h1>'+
 (quiz?'':choice(levelNames,level,'level'))+'<p class="lead">'+para+'</p>'+
 (quiz?l.options.map((o,i)=>btn('<b>'+(i+1)+'</b>'+o,'answer:'+i,'option '+(answer===i?correct?'ok':'error':''),pressed(answer===i)+(correct?' disabled':''))).join('')+
 (answer===null?'':'<p class="feedback '+(correct?'ok':'')+'" role="status">'+(correct?'Doğru! '+l.why:'Henüz olmadı. Önceki adımı tekrar inceleyebilir veya başka bir seçenek deneyebilirsin.')+'</p>'):'')+
 '<div class="controls">'+(step?iconButton('Önceki adım','ChevronLeft','prev'):'')+listen(speechText,quiz?l.id+'-q':level===0?l.id+'-'+step:'')+
 (!quiz?btn((step===2?'Soruyu çöz':'Sonraki adım')+ico('ArrowRight'),'next','primary'):correct?btn((n<library.length?'Sonraki ders':'Derslere dön')+ico('ArrowRight'),n<library.length?'lesson:'+library[n].id:'mode:1','primary'):'')+'</div>'+
 (note?'<p class="muted">'+note+'</p>':'')+
 '<details><summary>Ders kaynakları</summary>'+l.sources.map((s,i)=>webLink(s,(i+1)+'. '+new URL(s).hostname)).join('')+'</details></div>'
}
function pathways(){
 if(routeIndex<0)return '<div class="lesson">'+heading('Route','Sinir yolları')+'<h1>Sinyali takip et</h1><p>Bir yol seç. Sinyalin nerede başladığını ve hangi duraklardan geçtiğini izle.</p>'+
 routes.map((r,i)=>row(r.title,'route:'+i,r.icon,r.steps[0].label+' → '+r.steps.at(-1).label)).join('')+'</div>'
 const r=routes[routeIndex],s=r.steps[step]
 return '<div class="lesson">'+back('Tüm yollar')+heading(r.icon,r.title,count(step+1,r.steps.length))+meter(step+1,r.steps.length)+
 '<h1>'+s.label+'</h1>'+routeArt(routeIndex,step)+'<p>'+s.text+'</p><div class="controls">'+
 btn(ico('ChevronLeft')+'Önceki','prev','btn',!step?'disabled':'')+btn((step===r.steps.length-1?'Tüm yollar':'Sonraki durak')+ico('ArrowRight'),step===r.steps.length-1?'back':'next','primary')+'</div><h2>Duraklar</h2>'+
 r.steps.map((it,i)=>row(it.label,'go:'+i,'CircleDot','',step===i)).join('')+referenceLinks()+'</div>'
}
function render(keep=false){
 stop()
 header()
 const y=keep?panel.scrollTop:0
 labStage.hidden=mode!==3;atlas.hidden=mode===3
 panel.onclick=null
 if(mode===3){mountLab(panel,labStage,id=>{act('lesson:'+id);mobileFocus()})}
 else{
  labStage.replaceChildren()
  panel.innerHTML=mode===0?(selected?detail(selected):showTour()):mode===1?(lesson?lessonPage():libraryPage()):pathways()
  toolbar();draw()
 }
 panel.scrollTop=y
}
function focusStep(){
 const k=mode===0?selected||tour[step]?.region:mode===1&&lesson?anchorFor(lesson.region):mode===2?routes[routeIndex]?.steps[step]?.region:null
 highlight(k,true)
 section=inside.includes(k)?'inner':'outer'
}
function navigate(next){
 mode=next;step=0;answer=null;attempt='';selected=lesson=returnPage=null;routeIndex=-1
 document.body.classList.remove('expanded')
 if(mode===0)fit()
 focusStep();render()
}
function mobileFocus(){
 if(!matchMedia('(max-width:960px)').matches||dlg.open)return
 const y=panel.getBoundingClientRect().top+scrollY
 if(mode===3){scrollTo(0,0);return}
 scrollTo({top:Math.max(0,y-Math.min(innerHeight*.42,340)),behavior:'instant'})
}
function pick(k){
 if(!regions[k])return
 document.body.classList.remove('expanded')
 if(mode===0&&!selected&&step===5&&attempt!=='win'){
   attempt=k==='occipital'?'win':'retry'
   highlight(k,true);render();speak()
   return
 }
 if(mode!==0){returnPage={mode,lesson,step,routeIndex,answer};step=0}
 selected=k;tab='simple';mode=0
 highlight(k)
 render();mobileFocus()
}
function showLesson(id){
 lesson=library.find(l=>l.id===id)
 if(!lesson)return
 mode=1;selected=returnPage=answer=null;step=0
 chapter=units.indexOf(lesson.unit)
 save('last',id)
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
  const items=search($('query').value)
  $('results').innerHTML=items.length?items.map(d=>row(d.title,d.action,'Search',d.type)).join(''):'<p>Sonuç bulunamadı. Daha kısa bir sözcük dene.</p>'+btn('Aramayı temizle','clearSearch')
 }
 $('query').addEventListener('input',update);update();$('query').focus()
}
function chooseProfile(){
 modal('İnsan beyni','<p>'+study.method+'</p><p>'+study.limits+'</p><p>'+study.terms+'</p>'+row('Ortak atlas','profile:all','Brain','Grup seçmeden incele',!profile)+
 profiles.map(p=>row(p.name,'profile:'+p.id,'Users',p.summary,p===profile)).join('')+
 '<h3>Ölçüm nasıl okunur?</h3><p>'+'Kafa içi hacim gri madde, beyaz madde ve beyin omurilik sıvısını kapsar. ± işaretinden sonraki sayı standart sapmadır.'+'</p><p>'+study.network+'</p><p>'+study.review+'</p>'+
 webLink(study.source,study.title)+webLink(study.reviewSource,'ENIGMA · 803 katılımcı')+'<p class="muted">Seçim yalnızca bu oturumda geçerlidir.</p>')
}
function layerMenu(){
 modal('Katmanlar',Object.entries(labels).filter(([k])=>!view.flat||['all','inner'].includes(k)).map(([key,text])=>row(text,'layer:'+key,'Layers','',key===view.layer)).join('')+
 (view.flat?'':row('Tek doku rengi','mono','Palette','Bölgelerin renk kodunu kapat',view.mono)+(view.selection?row('Yalnız '+regions[view.selection].name,'solo','Focus','',view.solo):''))+
 '<p class="muted">Sınırlar öğretim için sadeleştirildi. Ayrılmış görünümde dokuların birbirine uzaklığı temsili.</p>')
}
function settings(){
 modal('Ayarlar','<h3>Anlatım düzeyi</h3>'+choice(levelNames,level,'level')+'<h3>Dinleme hızı</h3>'+choice(['0,8×','1×','1,2×'],[.8,1,1.2].indexOf(rate),'rate')+
 '<p class="muted">Keşif ve soru sesleri yapay sesle hazırlandı. Diğer düzeylerde cihazdaki Türkçe ses kullanılır.</p>'+
 row('Kullanım ve kısayollar','help','CircleHelp')+row('Kaynaklar ve lisanslar','credits','BookMarked')+row('Uygulamayı indir','downloads','Download')+
 '<h3>Bu cihazda</h3><p>'+done.length+' / '+library.length+' ders tamamlandı. İlerleme ve anlatım tercihleri bu tarayıcıda saklanır.</p>'+btn('İlerlemeyi sıfırla','erase','link')+'<p class="muted">Nöroanatomi 0.1.0 · Eğitim amaçlıdır.</p>','settings')
}
function credits(){
 modal('Kaynaklar ve lisanslar','<p>Model, The General Hospital Corporation (MGH) lisanslı FreeSurfer fsaverage yüzeylerinden türetildi. Desikan–Killiany bölgeleri gruplandı. Renkler ve ayrılmış görünüm öğretim amaçlıdır.</p><p>Klinik ölçüm veya tanı için kullanılmaz. İnce yapılar ve beyincik yaprakları sadeleştirildi. Tek bir ortak şablon kullanılır.</p>'+
 webLink('https://surfer.nmr.mgh.harvard.edu/fswiki/FsAverage','FreeSurfer fsaverage')+
 '<h3>Ses</h3><p>Yapay Türkçe ses, Özgür Güler’in Ahenk Cep modeliyle üretildi. PatientDesk AI Alania verisi ve EMA Lightning temel alınmıştır. Sesin hızı ve düzeyi düzenlendi.</p>'+
 webLink('https://huggingface.co/ozgurguler/ahenk-cep-tr','Ahenk Cep')+webLink('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'<h3>Lisans metinleri</h3>'+
 ['FreeSurfer','Three','Lucide','Inter','Voice'].map(name=>btn(name,'license:'+name,'btn license')).join('')+
 '<p>İçerik bağımsız tıp eğitmeni incelemesinden geçmedi. Her dersin kendi kaynak listesi var.</p>'+referenceLinks()+webLink(url+'/blob/main/CREDITS.md','Tüm katkılar ve kaynak kodu'))
}
function downloads(){
 const base=url+'/releases/download/v0.1.0/Neuroanatomy-0.1.0-'
 modal('Uygulamayı indir','<p>0.1.0 · Türkçe dersler, sesler ve 3B atlas paketlere dahildir.</p>'+
 [['Monitor','Windows · x64','Windows-x64-portable.zip','ZIP dosyasını ayıkla ve Neuroanatomy.exe dosyasını aç.'],['Laptop','Linux · x64','Linux-x86_64.AppImage','Özellikler bölümünde çalıştırma izni ver ve dosyayı aç.'],['Smartphone','Android','Android.apk','APK dosyasını aç ve uygulama kimliğini kontrol edip yükle.']].map(([i,t,f,d])=>'<a class="row" href="'+base+f+'" rel="noopener" target="_blank">'+ico(i)+'<span>'+t+'<small>'+d+'</small></span>'+ico('Download')+'</a>').join('')+
 '<h3>Telefon ve tablet</h3><p>Tarayıcıda açabilir, iPhone’da Safari paylaşım menüsünden Ana Ekrana Ekle seçeneğini kullanabilirsin.</p>'+webLink(url+'/releases/tag/v0.1.0','Sürüm ve doğrulama bilgileri'))
}
function act(cmd){
 const [a,v]=cmd.split(':'),i=Number(v),prior=dialogKind
 if(dlg.open&&!['level','rate','clearSearch','license','credits','settings','help','downloads','erase'].includes(a))dlg.close()
 switch(a){
 case 'mode':navigate(i);return
 case 'home':navigate(0);return
 case 'back':
  if(selected&&returnPage){
   ;({mode,lesson,step,answer,routeIndex}=returnPage);returnPage=selected=null
  }else{if(!selected)step=0;selected=null;lesson=null;routeIndex=-1;attempt=''}
  focusStep();render();return
 case 'next':case 'prev':case 'go':
  attempt='';answer=null
  step=clampStep(a==='go'?i:step+(a==='next'?1:-1))
  focusStep();render();return
 case 'area':pick(v);return
 case 'clue':attempt='retry';highlight('occipital',true);render();speak();return
 case 'detail':tab=['simple','links','practice'][i];render();return
 case 'lesson':showLesson(v);return
 case 'answer':
  if(!lesson||answer===lesson.answer)return
  answer=i;done=grade(done,lesson,i);save('done',JSON.stringify(done));render(true);return
 case 'route':mode=2;selected=returnPage=lesson=null;step=0;routeIndex=i;focusStep();render();return
 case 'profiles':chooseProfile();return
 case 'profile':
  profile=profiles.find(p=>p.id===v)||null
  if(profile){const target=selected||view.selection||'frontal';if(mode===0&&!selected&&step===5)step=0;pick(target);panel.querySelector('.study')?.scrollIntoView({block:'nearest'})}
  else render()
  return
 case 'layers':layerMenu();return
 case 'group':modal('Beyin bölgeleri',row('Dış bölgeler','layer:outer','Brain','Dört lob, beyincik ve beyin sapı',section==='outer')+row('İç yapılar','layer:inner','Layers','İnsula, çekirdekler ve orta hat',section==='inner'));return
 case 'layer':
  view.layer=v;view.solo=false;view.split=false
  section=['inner','insula'].includes(v)?'inner':'outer'
  if(view.selection&&((section==='inner')!==inside.includes(view.selection)||v==='insula'||view.selection==='insula'&&v==='inner'))view.selection=null
  if(mode===0&&selected&&!view.selection){selected=null;step=0;returnPage=null}
  setView();render();return
 case 'camera':modal('Bakış yönü',Object.keys(views).slice(0,-1).map(k=>row(views[k],'view:'+k,'Box','',view.name===k)).join(''));return
 case 'view':setView(v);break
 case 'plus':zoom(1.18);break
 case 'minus':zoom(1/1.18);break
 case 'reset':fit();focusStep();render(true);return
 case 'split':if(!view.flat){view.split=!view.split;view.solo=false;view.zoom=1}break
 case 'tags':view.tags=!view.tags;break
 case 'mono':if(!view.flat)view.mono=!view.mono;break
 case 'solo':if(view.selection&&!view.flat){view.solo=!view.solo;view.split=false;view.zoom=1;render(true)}return
 case 'expand':document.body.classList.toggle('expanded');break
 case 'speak':speak();return
 case 'search':searchBox();return
 case 'clearSearch':$('query').value='';$('query').dispatchEvent(new Event('input'));$('query').focus();return
 case 'level':
  level=i;save('level',i);render(true)
  if(dlg.open&&prior==='settings')settings()
  return
 case 'rate':rate=[.8,1,1.2][i];save('rate',rate);settings();return
 case 'help':
  modal('Atlası kullan','<p>Bir bölgeyi seç veya bölge listesini kullan. Modeli sürükleyerek döndür. İki parmakla ya da artı ve eksi düğmeleriyle yakınlaştır.</p><p>“Katmanlar” ile derindeki yapıları göster. “Ayır” parçaları şematik olarak uzaklaştırır. Başlangıca dönmek için Nöroanatomi adına dokun.</p><p>Klavyeyle modele odaklandığında ok tuşlarıyla döndür. E ile ayır, L ile etiketleri, C ile renkleri ve I ile tek bölgeyi açıp kapat. R ile görünümü sıfırla. Escape ile çık.</p>'+btn('Ayarlar','settings'));return
 case 'downloads':downloads();return
 case 'settings':settings();return
 case 'credits':credits();return
 case 'license':
  modal(v,'<pre id="licenseText">Yükleniyor…</pre>'+btn('Geri','credits'))
  {const pre=$('licenseText');fetch('./licenses/'+v+'.txt').then(r=>{if(!r.ok)throw Error();return r.text()}).then(t=>pre.textContent=t).catch(()=>pre.textContent='Lisans dosyası açılamadı. Yeniden dene.')}
  return
 case 'erase':modal('İlerlemeyi sıfırla','<p>Bu cihazdaki tamamlanmış ders işaretleri silinecek. Hız ve düzey tercihlerin korunacak.</p><div class="controls">'+btn('Vazgeç','settings')+btn('Sıfırla','confirm','primary')+'</div>');return
 case 'confirm':done=[];answer=null;save('done','[]');save('last','');render();tell('İlerleme sıfırlandı.');return
 case 'reload':location.reload();return
 default:return
 }
 toolbar();draw()
}
function clampStep(n){return Math.max(0,Math.min(n,mode===0?tour.length-1:mode===1?3:routes[routeIndex].steps.length-1))}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]')
 if(!b)return
 const cmd=b.dataset.action
 const byKeyboard=e.detail===0
 const stayed=b.matches('#tools *,#atlasbar *,#head *')
 act(cmd)
 if(/^(lesson|route|next|prev|back|go)(:|$)/.test(cmd)||['mode:1','mode:2'].includes(cmd))mobileFocus()
 if(cmd==='home'||cmd==='mode:0'||cmd==='mode:3')scrollTo(0,0)
 if(byKeyboard&&!dlg.open&&!b.isConnected){
   const target=[...document.querySelectorAll('button[data-action]')].find(el=>el.dataset.action===cmd&&!el.closest('dialog')&&!el.disabled)
   if(stayed&&target)target.focus()
   else (target&&panel.contains(target)?target:panel).focus({preventScroll:false})
 }
})
document.addEventListener('keydown',e=>{
 if(dlg.open)return
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchBox();return}
 if(e.ctrlKey||e.altKey||e.metaKey||mode===3||e.target.matches('input,select,textarea'))return
 if(e.key==='Escape'){
   if(document.body.classList.contains('expanded'))act('expand')
   else if(selected||lesson||routeIndex>=0)act('back')
   return
 }
 const cmd={e:'split',l:'tags',c:'mono',i:'solo',r:'reset'}[e.key.toLowerCase()]
 if(cmd)act(cmd)
})
dlg.addEventListener('click',e=>{
 if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
render()
start(pick,toolbar)
