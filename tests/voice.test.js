import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {regions} from '../src/atlas.js'
import {library} from '../src/library.js'
import {journey,challenges,ocular} from '../src/discovery.js'

const manifest=JSON.parse(readFileSync('docs/audio/phrases.json','utf8'))
const scriptFor=k=>manifest[k]?.text??manifest[k]
test('Sesli keşif adımları ve soru seçenekleri ekrandaki sırayı izler',()=>{
 for(const l of library){
  for(const [i,s] of l.steps.entries())assert.equal(scriptFor(l.id+'-'+i),s.simple,l.id)
  const options=l.options.map((s,i)=>['Birinci','İkinci','Üçüncü'][i]+' seçenek, '+s.replace(/[.?!]+$/,'')+'.')
  assert.equal(scriptFor(l.id+'-q'),[l.question,...options].join('|'),l.id)
 }
})
test('Tur, görme yolu, lob ipuçları ve bölge sesleri güncel metinle eşleşir',()=>{
 for(const [k,r] of Object.entries(regions))assert.equal(scriptFor(k),r.name+'. '+r.simple,k)
 for(const [k,r] of Object.entries(ocular))assert.equal(scriptFor(k),r.simple,k)
 for(const [i,j] of journey.entries())assert.equal(scriptFor('journey'+i),j.title+'. '+j.text)
 for(const [i,q] of challenges.entries()){
  assert.equal(scriptFor('find'+i),q.text)
  assert.equal(scriptFor('help'+i),'Bir daha deneyelim. '+q.hint)
 }
})
test('Her ses metninin bir MP3 dosyası var',()=>{
 const files=readdirSync('public/voice').filter(k=>k.endsWith('.mp3')).sort()
 assert.deepEqual(files,Object.keys(manifest).map(k=>k+'.mp3').sort())
})
