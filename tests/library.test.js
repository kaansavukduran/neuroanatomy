import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {regions,routes} from '../src/atlas.js'
import {profiles} from '../src/profiles.js'
import {library,areas,units,anchorFor,search} from '../src/library.js'
import {routeArt} from '../src/routeArt.js'
test('19 ünite, 112 tekil ders, tüm anlatımlar ve cevap seçenekleri',()=>{
 assert.equal(units.length,19)
 assert.equal(library.length,112)
 assert.equal(new Set(library.map(l=>l.id)).size,112)
 for(const l of library){
   assert.equal(l.steps.length,3)
   assert.ok(areas[anchorFor(l.region)],l.id)
   for(const step of l.steps) for(const key of ['simple','explain','clinical'])assert.ok(step[key]?.trim(),l.id)
   assert.equal(l.options.length,3)
   assert.ok(l.options[l.answer]&&l.why&&l.question,l.id)
   assert.ok(l.sources.length&&l.sources.every(u=>new URL(u).protocol==='https:'),l.id)
   for(const file of [0,1,2,'q'])assert.ok(existsSync('public/voice/'+l.id+'-'+file+'.mp3'),l.id)
 }
})
test('Türkçe harf ve bilimsel terim arama',()=>{
 for(const q of ['İNSULA','sinaps','NAD+','KREATİN','HIPOKAMPUS','ATP','plastisite'])assert.ok(search(q).length,q)
 assert.equal(search('talamus')[0].action,'area:thalamus')
 assert.equal(search('xyz1234567').length,0)
})
test('dört örneklem birlikte 94 kişiyi kapsar',()=>{
 assert.equal(profiles.length,4)
 assert.equal(profiles.reduce((n,p)=>n+p.n,0),94)
 for(const p of profiles)assert.equal(Object.keys(p.regional).length,5)
})
test('36 yol adımının çizimleri',()=>{
 let n=0
 routes.forEach((route,r)=>route.steps.forEach((item,i)=>{
   assert.ok(routeArt(r,i).includes('<svg'));n++
 }))
 assert.equal(n,36)
})
test('GLB modelindeki her yüzey öğretim verisine bağlıdır',()=>{
 const b=readFileSync('public/brain.glb')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString())
 const keys=[...new Set(g.meshes.map(m=>m.name.split('_')[0].replace('basal','striatum')))]
 assert.equal(g.meshes.length,24);assert.deepEqual(keys.sort(),Object.keys(regions).sort())
})
