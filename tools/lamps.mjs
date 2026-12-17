// Rasterise six depth faces per oil lamp. Distances are in metres along
// the dominant axis. Axis selection is mirrored in src/lamps.js.
import * as T from 'three'
import {deflateSync} from 'node:zlib'
import {writeFileSync} from 'node:fs'
const {min,max,floor,ceil,abs}=Math
const S=192,W=S*3,H=2*S,near=.015,far=9
const depth=new Float32Array(W*H)
let origin=0
function triangle(x,y,z,x1,y1,z1,x2,y2,z2){
 // Perspective correct interpolation of inverse light-space depth.
 const a=S*.5/z,b=S*.5/z1,c=S*.5/z2
 x=x*a+S*.5-.5;y=y*a+S*.5-.5
 x1=x1*b+S*.5-.5;y1=y1*b+S*.5-.5
 x2=x2*c+S*.5-.5;y2=y2*c+S*.5-.5
 const left=max(0,ceil(min(x,x1,x2))),right=min(S-1,floor(max(x,x1,x2)))
 const bottom=max(0,ceil(min(y,y1,y2))),top=min(S-1,floor(max(y,y1,y2)))
 if(right<left||top<bottom)return
 const ex=x1-x,ey=y1-y,gx=x2-x,gy=y2-y,area=ex*gy-gx*ey
 if(abs(area)<1e-9)return
 const du=gy/area,dv=-ey/area,duy=-gx/area,dvy=ex/area
 const start=(left-x)*du+(bottom-y)*duy,other=(left-x)*dv+(bottom-y)*dvy
 for(let j=bottom;j<=top;j++){
   let u=start+(j-bottom)*duy,v=other+(j-bottom)*dvy
   for(let i=left,k=origin+W*j+i;i<=right;i++,k++,u+=du,v+=dv){
     if(u<-.000001||v<-.000001||u+v>1.000001)continue
     const d=(S*.5)/(a+(b-a)*u+(c-a)*v)
     if(d<depth[k])depth[k]=d
   }
 }
}
function clipped(x,y,z,a,b,c,i,j,k){
 // A large wall, floor or beam may straddle the plane of a light.
 const points=[[x,y,z],[a,b,c],[i,j,k]],poly=[]
 for(let t=0;t<3;t++){
   const p=points[t],q=points[(t+1)%3]
   if(p[2]>=near)poly.push(p)
   if((p[2]>=near)!==(q[2]>=near)){
     const f=(near-p[2])/(q[2]-p[2])
     poly.push([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,near])
   }
 }
 for(let t=2;t<poly.length;t++)triangle(...poly[0],...poly[t-1],...poly[t])
}
function face(x,y,z,a,b,c,i,j,k,axis){
 if(max(z,c,k)<near||min(z,c,k)>far||
    min(x-z,a-c,i-k)>0||max(x+z,a+c,i+k)<0||
    min(y-z,b-c,j-k)>0||max(y+z,b+c,j+k)<0)return
 origin=axis*S
 if(axis>=3)origin+=(S*W-3*S)
 if(min(z,c,k)<near)clipped(x,y,z,a,b,c,i,j,k)
 else triangle(x,y,z,a,b,c,i,j,k)
}
function draw(A,B,C){
 const x=A.x,y=A.y,z=A.z,a=B.x,b=B.y,c=B.z,i=C.x,j=C.y,k=C.z
 if(min(x,a,i)>far||max(x,a,i)<-far||min(y,b,j)>far||max(y,b,j)<-far||min(z,c,k)>far||max(z,c,k)<-far)return
 face(y,z,x,b,c,a,j,k,i,0);face(y,z,-x,b,c,-a,j,k,-i,3)
 face(z,x,y,c,a,b,k,i,j,1);face(z,x,-y,c,a,-b,k,i,-j,4)
 face(x,y,z,a,b,c,i,j,k,2);face(x,y,-z,a,b,-c,i,j,-k,5)
}
export function bakeLamps(scene,embers){
 console.time('lamp shadows')
 const batches=[],A=new T.Vector3(),B=A.clone(),C=A.clone(),light=A.clone()
 const cover=scene.getObjectByName('漆椁 · 可分离拱盖')
 scene.traverseVisible(o=>{
   if(!o.isMesh||!o.castShadow||o.material?.transparent||o.material?.isMeshBasicMaterial)return
   const g=o.geometry
   if(!g.boundingBox)g.computeBoundingBox()
   for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
     const m=new T.Matrix4()
     if(o.isInstancedMesh)o.getMatrixAt(i,m)
     m.premultiply(o.matrixWorld)
     const box=g.boundingBox.clone().applyMatrix4(m)
     if(box.max.y<0||box.min.y>12.5)continue
     batches.push({box,g,m,lid:o.parent===cover})
   }
 })
 const open=embers.filter(l=>abs(l[0])<4.1&&abs(l[2])<6)
 const layers=[...embers,...open]
 const pixels=W*H*layers.length
 const data=Buffer.alloc(pixels*2)
 for(let ix=0;ix<layers.length;ix++){
   light.fromArray(layers[ix])
   depth.fill(far)
   for(const {box,g,m,lid} of batches){
     if((lid&&ix>=embers.length)||box.distanceToPoint(light)>far)continue
     const idx=g.index?.array,pos=g.attributes.position,count=idx?.length||pos.count
     for(let j=0;j<count;j+=3){
       A.fromBufferAttribute(pos,idx?idx[j]:j).applyMatrix4(m).sub(light)
       B.fromBufferAttribute(pos,idx?idx[j+1]:j+1).applyMatrix4(m).sub(light)
       C.fromBufferAttribute(pos,idx?idx[j+2]:j+2).applyMatrix4(m).sub(light)
       draw(A,B,C)
     }
   }
   // Encode horizontal differences and compress the two byte planes together.
   let last=0
   for(let j=0,k=ix*W*H;j<depth.length;j++,k++){
     const v=T.DataUtils.toHalfFloat(depth[j]),delta=v-last
     data[k]=delta&255;data[pixels+k]=(delta>>8)&255;last=v
   }
 }
 const packed=deflateSync(data,{level:6})
 writeFileSync(new URL('../docs/media/lamps.bin',import.meta.url),packed)
 console.timeEnd('lamp shadows')
 console.log(layers.length,'sets of six faces,',packed.length,'bytes')
}
