import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inflateSync} from 'node:zlib'
import {buildTomb} from '../src/tomb.js'
import {meshStamp,sculptureMeshes} from '../src/aperture.js'

globalThis.innerWidth=1600
const {scene,embers,stops,height,walkable}=buildTomb()
const data=key=>inflateSync(readFileSync(new URL('../docs/media/'+key+'.bin',import.meta.url)))
const lamps=data('lamps')
assert.equal(embers.length,84)
assert.equal(lamps.byteLength,94*6*192*192*2)
assert.deepEqual(embers.flatMap(([x,,z],i)=>Math.abs(x)<4.1&&Math.abs(z)<6?[i]:[]),
  Array.from({length:10},(_,i)=>66+i),'Check lid shadow indices in lamps.js')

const bytes=data('irradiance')
let offset=64*24*100*7*4
const models=sculptureMeshes(scene)
for(const g of models){
 const n=g.attributes.position.count
 assert.equal(bytes.readUInt32LE(offset),meshStamp(g),'Run npm run bake after editing the sculptures')
 assert.equal(bytes.readUInt32LE(offset+4),n)
 offset+=8
 const {position,normal}=g.attributes
 for(const a of [position,normal])assert(a.array.every(Number.isFinite))
 if(g.index)assert(g.index.array.every(i=>i<n))
 let variation=0
 for(let i=0;i<n;i++)variation+=bytes[offset+4*i+3]
 assert(variation>0&&variation<n*127)
 offset+=n*4
}
assert.equal(bytes.byteLength,offset)
assert.equal(stops.length,12)
for(const {at:[x,z],eye,name} of stops)if(!eye)assert(walkable(x,z),name+' starts behind a barrier')
// Sample more finely than a walking step to catch narrow gaps in the
// collision mask. Check both ends of all four river crossings.
for(const sign of [-1,1]){
 for(let i=520;i<2540;i++)assert(walkable(0,sign*i*.01))
 for(const side of [-1,1])for(const d of [-.45,0,.45]){
   const z=sign*(8.76+d)
   let previous=height(0,z)
   for(let i=1;i<=1218;i++){
     const x=side*i*.01
     assert(walkable(x,z),'Bridge blocked at '+x+', '+z)
     const h=height(x,z)
     assert(Math.abs(h-previous)<.015,'Step in walkway at '+x+', '+z)
     previous=h
   }
 }
}
console.log(models.length,'detailed meshes,',embers.length,'oil lamps, 12 viewpoints and 4 bridges checked')
