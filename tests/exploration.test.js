import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {areas,library,search,cortex,parcels} from '../src/library.js'
import {journey,challenges,ocular} from '../src/discovery.js'
test('29 alt bölgenin iki yarımküredeki yüzleri, dersleri ve bağlantıları',()=>{
 const data=readFileSync('public/parcels.bin')
 const ids=Object.keys(cortex)
 assert.equal(ids.length,29)
 assert.deepEqual(ids.sort(),parcels.ids.slice(1).sort())
 assert.equal(data.length,Object.values(parcels.meshes).reduce((s,p)=>s+p.count,0))
 for(const id of ids){
  const c=cortex[id]
  assert.ok(parcels.lobes[c.parent].includes(id),id)
  assert.ok(c.links.every(k=>areas[k]),id)
  const l=library.find(l=>l.id==='c-'+id)
  assert.equal(l.region,id)
  assert.deepEqual(l.steps.map(s=>s.simple),[c.simple,c.tryIt,c.recall])
  for(const side of ['L','R']){
   const mesh=parcels.meshes[c.parent+'_'+side]
   const count=data.subarray(mesh.offset,mesh.offset+mesh.count).filter(v=>v===parcels.ids.indexOf(id)).length
   assert.ok(count>0&&count===mesh.parts[id].count,id)
  }
 }
})
test('görme yolu, sesler ve WebGL olmadan kullanılabilen katmanlar',()=>{
 assert.equal(library.filter(l=>l.id.startsWith('e-')).length,15)
 assert.equal(search('retina')[0].action,'area:retina')
 assert.deepEqual(journey.slice(1,9).map(s=>s.region),['cornea','lens','retina','optic','chiasm','lgn','radiation','pericalcarine'])
 for(const d of Object.values(ocular))assert.ok(d.links.every(k=>areas[k]))
 for(const k of [...Object.keys(ocular),...journey.map((s,i)=>'journey'+i),...challenges.flatMap((s,i)=>['find'+i,'help'+i]),'found','finished'])assert.ok(existsSync('public/voice/'+k+'.mp3'),k)
 for(const layer of ['whole','path','cut',...Object.keys(parcels.lobes).flatMap(k=>['lateral','medial','split'].map(p=>k+'-'+p))])
 for(const ext of ['.webp','-map.png'])assert.ok(existsSync('public/'+layer+ext),layer)
})
