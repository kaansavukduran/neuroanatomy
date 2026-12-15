import {lessons} from './course.js'
import {mechanisms} from './mechanisms.js'
import {regions,routes} from './atlas.js'
export const library=[...lessons,...mechanisms]
export const units=[...new Set(library.map(v=>v.unit))]
export const anchorFor=id=>id==='spinal'?'brainstem':id==='hypothalamus'?'thalamus':id
export const teachingNote=id=>id==='spinal'?'Omurilik modelin altında devam eder. Beyin sapı yalnızca yön bulman için işaretli.':id==='hypothalamus'?'Hipotalamus modelde ayrı çizilmedi. İşaretli talamusun altındadır.':''
const normalize=s=>s.toLocaleLowerCase('tr').normalize('NFKD').replace(/\p{M}/gu,'').replaceAll('ı','i').replace(/[^a-z0-9]/g,'')
const docs=[
 ...Object.entries(regions).map(([id,r])=>({title:r.name,type:'Bölge',action:'area:'+id,body:r.latin+' '+r.detail})),
 ...routes.map((v,i)=>({title:v.title,type:'Sinir yolu',action:'route:'+i,body:JSON.stringify(v.steps)})),
 ...library.map(l=>({title:l.title,type:l.unit,action:'lesson:'+l.id,body:JSON.stringify(l.steps)+l.question}))
].map(v=>({...v,key:normalize(v.title),full:normalize(v.body)}))
export function search(q){
 const key=normalize(q.trim())
 return docs.filter(d=>d.key.includes(key)||d.full.includes(key)).sort((a,b)=>Number(b.key.includes(key))-Number(a.key.includes(key)))
}
