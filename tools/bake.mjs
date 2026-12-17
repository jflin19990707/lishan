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
const {abs,floor,min,max,sqrt,ceil,cos,sin,exp}=Math
const W=250,H=75,D=400,layer=W*H,volume=layer*D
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
 if(obj.isPointLight){
   const {x,y,z}=obj.position,{r,g,b}=obj.color
   lights.push([x,y,z,obj.intensity*.44,r,g,b])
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
     const ink=0x1000000|(min(255,floor(255*color.r))<<16)|(min(255,floor(255*color.g))<<8)|min(255,floor(255*color.b))
     raster(A,B,C,ink);triangles++
   }
 }
})
console.time('bake')
console.log(triangles,'input triangles,',lights.length,'emitters')
const nearest=new Float32Array(volume*3)
// Shadow ray through the solid cells. Light sources are finite, so stop at
// the bowl and use an offset for rays leaving a reflecting surface.
function visible(x,y,z,dx,dy,dz,len,first){
 const n=ceil(len*5.7)
 for(let j=first;j<n-2;j++){
    const t=j/n
    const i=floor(x+dx*t)+W*floor(y+dy*t)+layer*floor(z+dz*t)
    if(voxels[i])return false
 }
 return true
}
const emitters=lights.map(([x,y,z,p,r,g,b])=>[(x+25)*5,(y+.025)*5,(z+40)*5,p,r,g,b])
const light=[0,0,0]
function illuminate(x,y,z,ambient){
 let red=0,green=0,blue=0
 for(let l=0;l<emitters.length;l++){
   const e=emitters[l],dx=e[0]-x,dy=e[1]-y,dz=e[2]-z
   const d2=.04*(dx*dx+dy*dy+dz*dz)
   if(d2>196)continue
   const len=sqrt(d2)
   if(!visible(x,y,z,dx,dy,dz,len,ambient?1:2))continue
   const value=e[3]*(1-len/14)/(.32+d2)
   red+=value*e[4];green+=value*e[5];blue+=value*e[6]
 }
 light[0]=red;light[1]=green;light[2]=blue
}
for(let i=0;i<volume;i++)if(voxels[i]){
 const v=voxels[i]
 illuminate(i%W+.5,floor(i/W)%H+.5,floor(i/layer)+.5,false)
 // Isotropic scattering approximation within solid voxels. Keep pigments.
 const f=.62
 nearest[i*3]=(.17+light[0]*f)*(.036+((v>>16)&255)/255)
 nearest[i*3+1]=(.179+light[1]*f)*(.032+((v>>8)&255)/255)
 nearest[i*3+2]=(.204+light[2]*f)*(.028+(v&255)/255)
}
console.timeLog('bake','direct done')
const sx=64,sy=20,sz=100,planes=7,bytes=Buffer.alloc(sx*sy*sz*4*planes)
const samples=256
const dirs=Array.from({length:samples},(_,j)=>{
 const y=2*(j+.5)/samples-1,u=sqrt(1-y*y),a=j*2.39996323
 return [u*cos(a),y,u*sin(a)]
})
// Integrate incident light over six cosine lobes. Alpha stores the fraction
// of unoccluded ambient light at a local scale, for directional ambient occlusion.
const lobes=new Float32Array(24)
const enc=v=>min(255,Math.round(sqrt(max(v,0))*255))
for(let k=0;k<sz;k++)for(let j=0;j<sy;j++)for(let i=0;i<sx;i++){
 const x=(i+.5)*W/sx,y=(j+.5)*H/sy,z=(k+.5)*D/sz
 const start=4*(i+sx*(j+sy*planes*k))
 lobes.fill(0)
 for(const [a,b,c] of dirs){
   let r=.024,g=.034,h=.044,t=1.32
   for(;t<91;t+=.93){
     const ix=floor(x+a*t),iy=floor(y+b*t),iz=floor(z+c*t)
     if(ix<0||ix>=W||iy<0||iy>=H||iz<0||iz>=D){
       if(iy>=H){r=.021;g=.04;h=.08}
       else {r=.009;g=.007;h=.006}
       break
     }
     const hit=ix+W*iy+layer*iz
     if(voxels[hit]){
       r=nearest[3*hit];g=nearest[3*hit+1];h=nearest[3*hit+2];break
     }
   }
   const open=1-exp(-t*.143)
   for(let axis=0;axis<3;axis++){
     const d=axis===0?a:axis===1?b:c,w=abs(d)*(4/samples),o=axis*8+(d>0?4:0)
     lobes[o]+=r*w;lobes[o+1]+=g*w;lobes[o+2]+=h*w;lobes[o+3]+=open*w
   }
 }
 for(let l=0;l<6;l++){
   const p=start+l*sx*sy*4
   for(let q=0;q<3;q++)bytes[p+q]=enc(lobes[l*4+q])
   bytes[p+3]=min(255,Math.round(255*lobes[l*4+3]))
 }
 // Final layer contains the incident energy available for scattering in air.
 illuminate(x,y,z,true)
 const p=start+6*sx*sy*4
 for(let q=0;q<3;q++)bytes[p+q]=enc(light[q]/6)
 bytes[p+3]=voxels[floor(x)+W*floor(y)+layer*floor(z)]?0:255
}
const packed=deflateSync(bytes,{level:9})
writeFileSync(new URL('../docs/media/irradiance.bin',import.meta.url),packed)
console.timeEnd('bake')
console.log(bytes.length,'bytes, compressed to',packed.length)

bakeLamps(scene,embers)
