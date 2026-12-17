import {bakeAperture} from './aperture.mjs'
import {transport} from './transport.mjs'
import {bakeLamps} from "./lamps.mjs"
// Bake the geometry used by the public viewer directly, without a browser.
// Run from the repository root. No run-time ray tracing or build dependencies.
import * as T from 'three'
import {deflateSync} from 'node:zlib'
import {writeFileSync} from 'node:fs'
import {buildTomb} from '../src/tomb.js'

globalThis.innerWidth=1600
const {scene,embers}=buildTomb()
scene.updateMatrixWorld(true)
const {floor,min,max,ceil,cos}=Math
const W=250,H=90,D=400,layer=W*H,volume=layer*D
const voxels=new Uint32Array(volume)
const A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),M=new T.Matrix4()
const color=new T.Color(),origin=new T.Vector3(25,.025,40)
let triangles=0
const lights=embers.map(([x,y,z,r])=>{
 const h=r/2.75
 return [x,y,z,3.4*h*h,1,.43,.135]
})
// Conservative rasterisation at a fifth of a metre. Ignore wire details,
// transparent cards, flames and lamps' own bowls at this resolution.
function raster(a,b,c,ink){
 const ac=a.distanceToSquared(c),bc=b.distanceToSquared(c),ab=a.distanceToSquared(b)
 if(max(ac,bc,ab)<.018)return
 if(bc<ac&&bc<ab)[a,b,c]=[b,c,a]
 else if(ac<ab)[b,c]=[c,b]
 const nx=max(1,ceil(1.4*a.distanceTo(b))),ny=max(1,ceil(1.45*max(a.distanceTo(c),b.distanceTo(c))))
 for(let v=0;v<=ny;v++){
   const k=v/ny,t=1-k,n=ceil(nx*t)||1
   const x=a.x*t+c.x*k,y=a.y*t+c.y*k,z=a.z*t+c.z*k
   const dx=(b.x-a.x)*t/n,dy=(b.y-a.y)*t/n,dz=(b.z-a.z)*t/n
   for(let u=0;u<=n;u++){
     const i=floor(x+dx*u),j=floor(y+dy*u),kz=floor(z+dz*u)
     if(i>=0&&j>=0&&kz>=0&&i<W&&j<H&&kz<D)voxels[i+W*j+layer*kz]=ink
   }
 }
}
scene.traverseVisible(obj=>{
 if(obj.isPointLight||obj.isSpotLight){
   const {x,y,z}=obj.position,{r,g,b}=obj.color
   let cone=null
   if(obj.isSpotLight){
     const aim=obj.position.clone().sub(obj.target.position).normalize()
     cone=[aim.x,aim.y,aim.z,cos(obj.angle),cos(obj.angle*(1-obj.penumbra)),obj.distance]
   }
   lights.push([x,y,z,obj.intensity*.44,r,g,b,cone])
 }
 const m=obj.material
 if(!obj.isMesh||!m?.color||m.transparent||m.isMeshBasicMaterial||obj.isReflector)return
 const geo=obj.geometry,index=geo.index?.array,attr=geo.attributes.position,colors=geo.attributes.color
 const count=index?.length||attr.count
 if(geo.type==='LatheGeometry'&&geo.parameters.points.length>17)return
 function point(v,i){v.fromBufferAttribute(attr,i).applyMatrix4(M).add(origin).multiplyScalar(5)}
 for(let instance=0;instance<(obj.isInstancedMesh?obj.count:1);instance++){
   if(obj.isInstancedMesh){obj.getMatrixAt(instance,M);M.premultiply(obj.matrixWorld)}
   else M.copy(obj.matrixWorld)
   for(let k=0;k<count;k+=3){
     const ia=index?index[k]:k
     point(A,ia);point(B,index?index[k+1]:k+1);point(C,index?index[k+2]:k+2)
     if(min(A.y,B.y,C.y)>H-1.1||max(A.y,B.y,C.y)<0)continue
     if(colors)color.fromBufferAttribute(colors,ia).multiply(m.color)
     else color.copy(m.color)
     // Painted panels use a mean diffuse reflectance for the bounce only.
     if(m.map)color.multiplyScalar(.12)
     color.multiplyScalar(1-.81*m.metalness)
     const ink=0x1000000|(min(255,floor(255*color.r))<<16)|(min(255,floor(255*color.g))<<8)|min(255,floor(255*color.b))
     raster(A,B,C,ink);triangles++
   }
 }
})
console.time('bake')
console.log(triangles,'input triangles,',lights.length,'emitters')
const emitters=lights.map(([x,y,z,p,r,g,b,cone])=>[(x+25)*5,(y+.025)*5,(z+40)*5,p,r,g,b,cone])
const bytes=transport(voxels,emitters,W,H,D)
const raw=Buffer.concat([bytes,bakeAperture(scene)])
const packed=deflateSync(raw,{level:9})
writeFileSync(new URL('../docs/media/irradiance.bin',import.meta.url),packed)
console.timeEnd('bake')
console.log(raw.length,'bytes, compressed to',packed.length)

bakeLamps(scene,embers)
