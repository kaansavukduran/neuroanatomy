import test from 'node:test'
import assert from 'node:assert/strict'
import { regions, routes, grade, restore } from '../src/atlas.js'
import {areas} from '../src/library.js'
import {journey as tour} from '../src/discovery.js'
test('bozuk veya eskimiş kayıt öğrenmeyi engellemez',()=>{
 assert.deepEqual(restore('{'),[])
 assert.deepEqual(restore('["a","a",4]'),['a'])
})
test('hata ve tekrar ikinci kez ilerleme kazandırmaz',()=>{
 const q={id:'goz',answer:1}
 assert.deepEqual(grade([],q,2),[])
 assert.deepEqual(grade(grade([],q,1),q,1),['goz'])
})
test('bölge ilişkileri ve yol işaretleri gerçek anahtara gider',()=>{
 assert.ok(Object.keys(regions).length>=13 && routes.length>=6)
 for(const [id,r] of Object.entries(regions)){
   assert.ok(r.links.length && r.links.every(v=>regions[v]),id)
 }
 for(const item of [...routes.flatMap(r=>r.steps),...tour]){
   if(item.region) assert.ok(areas[item.region],item.region)
 }
})
