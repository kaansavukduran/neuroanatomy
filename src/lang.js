import {sandboxTranslate} from './english/sandboxDynamic.js'
import {regions,routes} from './atlas.js'
import {challenges,journey,ocular} from './discovery.js'
import {depths} from './depths.js'
import {bodyLessons} from './bodyLessons.js'
import {cortex,cortexLessons} from './cortex.js'
import {allLessons,areas} from './library.js'
import {depths as examples} from './english/depths.js'
import {nerves} from './english/nerves.js'
import {cortex as cuts,cortexLessons as lessons} from './english/cortex.js'
import * as atlas from './english/atlas.js'
import {course} from './english/course.js'
import {vision} from './english/vision.js'
import {cases} from './english/cases.js'
import {pathEnglish} from './english/path.js'
import {groupsEnglish} from './english/groups.js'
import {labEnglish} from './english/lab.js'
import {sandboxEnglish} from './english/sandbox.js'
import {ui} from './english/ui.js'

const words=new Map(), terms=new Map()
function pair(tr,en){
 if(typeof tr==='string'&&typeof en==='string'){
   if(tr!==en&&tr.trim())words.set(tr.trim(),en.trim())
 }else if(tr&&en&&typeof tr==='object'){
   for(const key of Object.keys(tr))if(Object.hasOwn(en,key))pair(tr[key],en[key])
 }
}
pair(depths,examples)
pair(cortex,cuts)
pair(cortexLessons,lessons)
for(const item of bodyLessons){
 const other=nerves[item.id]
 pair(item,other)
 words.set(`${item.name} · ${item.nerve}`,`${other.name} · ${other.nerve}`)
}
const records={...course,...vision,...cases}
for(const item of allLessons){
 const row=records[item.id]
 if(!row)continue
 const [title,latin,a,b,c,question,options,why]=row
 const steps=[a,b,c].map(([x,y,z])=>item.clinicalCase?{title:x,simple:y,clinical:z}:{simple:x,explain:y,clinical:z})
 pair(item,{title,steps,question,options,why})
 terms.set(item.id,latin)
}
pair(regions,atlas.regions)
pair(routes,atlas.routes)
pair(ocular,atlas.ocular)
pair(journey,atlas.journey)
pair(challenges,atlas.challenges)
for(const map of [pathEnglish,groupsEnglish,labEnglish,sandboxEnglish,ui]){
 for(const [key,value] of Object.entries(map))if(key.trim())words.set(key.trim(),value.trim())
}
pair(['Burun','Göz','Göz kapağı','Yüz','Mimik','İç kulak','Dil','Omurilik','Kalp','Mide','Siyatik','Omuz','Diyafram','Akciğer','Göğüs','Bağırsak','Mesane','Boyun','Dirsek','Radyal','Uyluk içi','Sabit beyin görünümü. Bir bölgeye veya etikete dokun.'],
 ['Nose','Eye','Eyelid','Face','Expression','Inner ear','Tongue','Spinal cord','Heart','Stomach','Sciatic','Shoulder','Diaphragm','Lung','Chest','Intestine','Bladder','Neck','Elbow','Radial','Inner thigh','Fixed brain view. Select a region or a label.'])
function lessonLatin(l){
 return terms.get(l.id)||areas[l.region]?.latin||'Systema nervosum'
}
let locale='tr'
try{if(localStorage.getItem('na-lang')==='en')locale='en'}catch{}
const lang=()=>locale
const t=(tr,en)=>lang()==='en'?en:tr
function translate(value){
 if(!value||locale==='tr')return value
 const key=value.trim()
 if(!key)return value
 return value.replace(key,()=>english(key))
}
function english(key){
 if(words.has(key))return words.get(key)
 const sandbox=sandboxTranslate(key,translate)
 if(sandbox!==null)return sandbox
 if(key.startsWith('Doğru! '))return 'Correct! '+translate(key.slice(7))
 if(key.startsWith('Doğru. '))return 'Correct. '+translate(key.slice(7))
 const progress=key.match(/^(\d+\s*\/\s*\d+) ders tamamlandı\. (.+)$/)
 if(progress)return progress[1]+' lessons completed. '+translate(progress[2])
 if(key.includes(' · '))return key.split(' · ').map(translate).join(' · ')
 if(key.includes(' → '))return key.split(' → ').map(translate).join(' → ')
 const numbered=key.match(/^([0-9]+[.)]?\s+)(.+)$/)
 if(numbered)return numbered[1]+translate(numbered[2])
 const suffix=key.match(/^(.+?)\s+(\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?)$/)
 if(suffix)return translate(suffix[1])+' '+suffix[2]
 if(key.includes('. ')){
   const i=key.indexOf('. ')+1
   if(words.has(key.slice(0,i)))return translate(key.slice(0,i))+' '+translate(key.slice(i+1))
   if(words.has(key.slice(0,i-1)))return translate(key.slice(0,i-1))+'. '+translate(key.slice(i+1))
 }
 const connection=key.match(/^(.+) ile bağlantı$/)
 if(connection)return 'Connection to '+translate(connection[1])
 if(key.endsWith(' bölümleri'))return translate(key.split(' bölümleri')[0])+' subdivisions'
 if(key.endsWith(' bölümlerini gör'))return 'Explore '+translate(key.split(' bölümlerini')[0])
 if(key.startsWith('Yalnız '))return 'Only '+translate(key.slice(7))
 return key
}
// The original atlas renders labels and captions separately from the lesson panel.
// Translate only text and accessible names, retaining the original nodes and event handlers.
const attributes=['aria-valuetext','aria-label','title','placeholder','alt','label']
const originals=new WeakMap()
function change(node,attr){
 const value=attr?node.getAttribute(attr):node.data
 if(!value)return
 const cache=originals.get(node)||{}
 const slot=attr||'text'
 const old=cache[slot]
 if(locale==='en'&&old?.en===value)return
 const original=old?.en===value?old.tr:value
 const next=translate(original)
 if(value===next)return
 if(locale==='en'){
   cache[slot]={tr:original,en:next}
   originals.set(node,cache)
 }else delete cache[slot]
 if(attr)node.setAttribute(attr,next)
 else node.data=next
}
const ignore='script,style,[lang="la"],.latin,.spec-lessons,.spec-stage,#light-rays,.nerve-paths,#leaders'
function localize(node){
 if(node.nodeType===3){
   if(node.parentElement&&!node.parentElement.closest(ignore))change(node)
   return
 }
 if(node.nodeType!==1||node.matches(ignore))return
 for(const attr of attributes)if(node.hasAttribute(attr))change(node,attr)
 for(const child of node.childNodes)localize(child)
}
let observer
function applyLocale(){
 if(typeof document==='undefined')return
 document.documentElement.lang=locale
 observer?.disconnect()
 localize(document.body)
 localize(document.querySelector('title'))
 const description=document.querySelector('meta[name="description"]')
 if(description)change(description,'content')
 if(locale==='en'){
   observer=new MutationObserver(records=>{
     for(const record of records){
       if(record.type==='attributes')change(record.target,record.attributeName)
       else if(record.type==='characterData')localize(record.target)
       else if(record.addedNodes.length&&!record.target.closest?.(ignore))for(const node of record.addedNodes)localize(node)
     }
   })
   observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributeFilter:attributes})
 }
}
function setLanguage(next){
 locale=next==='en'?'en':'tr'
 try{localStorage.setItem('na-lang',locale)}catch{}
 applyLocale()
}
applyLocale()
export {lang,t,setLanguage,translate,lessonLatin}
