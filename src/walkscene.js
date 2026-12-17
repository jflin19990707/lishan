import * as T from 'three'
import {groves} from './foliage.js'
import {addSky} from './walksky.js'
import {finishes} from './walkfinish.js'

export function buildWalkWorld(geo,detail,parts,wood){
 const scene=new T.Scene()
 scene.background=new T.Color(0xe5d7bc)
 scene.fog=new T.FogExp2(0xd8cbb6,.00046)
 addSky(scene)
 const hemi=new T.HemisphereLight(0xdee9ff,0xb99d84,1.44)
 const sun=new T.DirectionalLight(0xffe3be,3.30)
 scene.add(sun,hemi,sun.target)
 sun.castShadow=true
 const shadow=sun.shadow
 shadow.mapSize.set(2048,2048);shadow.bias=-.000172;shadow.normalBias=.063
 Object.assign(shadow.camera,{left:-64,right:64,bottom:-64,top:64,near:1,far:310});shadow.camera.updateProjectionMatrix()
 const mat=finishes(geo),hero=[],tiles=new Map(),low=[]
 const [groups,pieces]=parts
 const lut=Array.from({length:256},(_,i)=>Math.round(T.ColorManagement.colorSpaceToWorking(new T.Color(i/255,0,0),T.SRGBColorSpace).r*255))
 const forest=groves(scene,wood,geo,lut)
 const positions=geo.attributes.position.array
 // The matching simplified landmarks remain visible at long range.
 const offsets=pieces.filter(p=>p[6])
 function make(g){
  const ob=new T.Mesh(g,mat);ob.receiveShadow=true;ob.castShadow=true;scene.add(ob)
  return ob
 }
 function subset(index){
   let g=new T.BufferGeometry()
   for(const k of ['position','normal','color'])g.setAttribute(k,geo.getAttribute(k))
   g.setIndex(new T.BufferAttribute(new Uint32Array(index),1))
   const box=new T.Box3(),q=new T.Vector3()
   for(let i=0;i<index.length;i++)box.expandByPoint(q.fromArray(positions,index[i]*3))
   g.boundingSphere=box.getBoundingSphere(new T.Sphere());g.boundingBox=box
   return make(g)
 }
 let start=0
 for(const [name,count] of groups){
   let hi=start+count*3
   if(name==='树木'){forest.add(start,hi);start=hi;continue}
   if(name==='底座'){start=hi;continue}
   let match=offsets.findIndex(([N,n,m,o,f,[x,y]])=>name===N && Math.hypot(positions[start*3]-x,positions[start*3+2]+y)<40)
   if(match>=0){low[match]=subset(Array.from({length:count*3},(_,i)=>start+i));start=hi;continue}
   for(let i=start;i<hi;i+=3){
     const k=i*3
     let id=Math.floor(positions[k]/130)*100+Math.floor(positions[k+2]/130)
     if(name==='DEM'||name.startsWith('门道')||name==='陵园地坪')id=10000
     let batch=tiles.get(id)
     if(!batch){batch=[];tiles.set(id,batch)}
     batch.push(i,i+1,i+2)
   }
   start=hi
 }
 const chunks=[...tiles.values()].map(subset)
 tiles.clear()
 const nTri=pieces.reduce((n,p)=>n+p[2],0),nV=pieces.reduce((n,p)=>n+p[1],0)
 const ix=new Uint32Array(detail,0,nTri*3),v=new Uint16Array(detail,nTri*12,nV*3)
 const color=new Uint8Array(detail,nTri*12+nV*6)
 let vi=0,ti=0
 for(const [name,n,f,org,step,[x,y],replace] of pieces){
    const xyz=new Float32Array(f*9),col=new Uint8Array(f*9)
    for(let j=0;j<f*3;j++){
      let s=(ix[ti*3+j]+vi)*3,d=j*3,c=(ti+Math.floor(j/3))*3
      xyz[d]=org[0]+step[0]*v[s];xyz[d+1]=org[2]+step[2]*v[s+2];xyz[d+2]=-org[1]-step[1]*v[s+1]
      col[d]=lut[color[c]];col[d+1]=lut[color[c+1]];col[d+2]=lut[color[c+2]]
    }
    const shape=new T.BufferGeometry()
    shape.setAttribute('position',new T.BufferAttribute(xyz,3))
    shape.setAttribute('color',new T.BufferAttribute(col,3,true))
    shape.computeVertexNormals();shape.computeBoundingSphere()
    const ob=make(shape);vi+=n;ti+=f
    if(replace)hero.push({ob,x,y,lo:low[hero.length]})
 }
 // Ground contact remains visible under the entrance roof, outside direct light.
 const c=document.createElement('canvas');c.width=c.height=96
 const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(48,48,0,48,48,48)
 grad.addColorStop(0,'rgba(19,12,8,.8)');grad.addColorStop(.5,'rgba(19,12,8,.38)');grad.addColorStop(1,'rgba(19,12,8,0)')
 ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
 const pad=new T.Mesh(new T.PlaneGeometry(1.14,.86),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),depthWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-1}))
 pad.rotation.x=-Math.PI/2;scene.add(pad)
 const sunVec=new T.Vector3(114,54,93)
 function center(x,y,h,angle){
    forest.refresh(x,y)
    for(const {ob,x:X,y:Y,lo} of hero){
      ob.visible=(x-X)**2+(y-Y)**2<82**2
      if(lo)lo.visible=!ob.visible
    }
    sun.target.position.set(Math.round(x*8)/8,h,Math.round(-y*8)/8)
    sun.position.copy(sun.target.position).add(sunVec)
    for(const chunk of chunks){
      let dist=chunk.geometry.boundingSphere.distanceToPoint(sun.target.position)
      chunk.castShadow=dist<150;chunk.visible=dist<1210
    }
    pad.position.set(x,h+.034,-y)
 }
 return {scene,center}
}
