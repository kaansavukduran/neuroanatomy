import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {profiles} from '../src/profiles.js'
import {areas} from '../src/library.js'
import {structures,structureKeys,pose,volumeGroup,pair} from '../src/volumes.js'
import geometry from '../src/volumes.json' with {type:'json'}
import views from '../src/volumeViews.json' with {type:'json'}
import split from '../src/whole-split.json' with {type:'json'}

test('Her grubun on derin yapısı ölçülen hacimde çizilir',()=>{
 assert.equal(profiles.reduce((s,p)=>s+volumeGroup(p.id).n,0),207)
 assert.equal(structureKeys.length,5)
 assert.equal(Object.keys(geometry).length,10)
 assert.deepEqual(pair('tw','hippocampus'),['4,4','4,6'])
 assert.deepEqual(pair('cw','thalamus'),['6,8','6,7'])
 for(const {id} of profiles){
  const group=volumeGroup(id)
  for(const k of structureKeys){
   assert.ok(areas[structures[k].link])
   for(const side of ['L','R']){
    const key=k+'_'+side
    const {ml,center}=geometry[key]
    const {position,scale,anchor}=pose(id,k,side)
    assert.ok(Math.abs(ml*scale**3-group[key])<1e-6,key)
    center.forEach((c,i)=>assert.ok(Math.abs(c*scale+position[i]-anchor[i])<1e-6))
   }
  }
 }
})
test('Sabit görünümlerde ayrılmış gözler ve dört ölçüm katmanı seçilebilir',()=>{
 assert.equal(split.eye.length,2)
 for(const {id} of profiles){
  const key='volume-'+id
  assert.deepEqual(Object.keys(views[key]),structureKeys)
  for(const [x,y] of Object.values(views[key]))assert.ok(x>0&&x<100&&y>0&&y<100)
 }
 for(const layer of ['whole-split',...Object.keys(views)])
  for(const ext of ['.webp','-map.png'])assert.ok(existsSync('public/'+layer+ext),layer)
})
