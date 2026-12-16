import * as T from 'three'
import {groves} from './foliage.js'
import {addSky} from './walksky.js'

// A seamless grain map, sampled at three world-space scales in the surface shader.
function finishes(){
 let seed=173,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const n=512,texels=new Uint8Array(n*n*4)
 for(let i=0;i<n*n;i++){let v=rand();texels.set([255*v,255*rand(),255*rand(),255],4*i)}
 const tex=new T.DataTexture(texels,n,n,T.RGBAFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
   shader.uniforms.stipple={value:tex}
   shader.vertexShader='varying vec3 vPt;varying vec3 vFace;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPt=position;vFace=normal;')
   shader.fragmentShader='varying vec3 vPt;varying vec3 vFace; uniform sampler2D stipple;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 f=abs(vFace);
    bool ground=f.y>.84;
    vec2 p=ground?vPt.xz:vec2(f.x>f.z?vPt.z:vPt.x,vPt.y);
    vec3 base=diffuseColor.rgb;
    bool straw=base.g>base.b*1.59 && base.r<base.g*1.36;
    bool red=base.r>base.g*2.4;
    bool eave=base.b>=base.r;
    vec2 grain=ground?p:(red?p*vec2(1.9,.17):p*vec2(1.,3.));
    vec3 a=texture2D(stipple,grain*.162).rgb-.5;
    vec3 b=texture2D(stipple,grain*.018).rgb-.5;
    vec3 c=texture2D(stipple,p*.00145).rgb-.5;
    float m=1.+dot(a,vec3(.26,.15,.09))+b.r*.15+c.g*.095;
    if(ground){
      m+=a.y*.29+b.g*.19+c.b*.12+texture2D(stipple,p*.00026).r*.22-.11;
      if(straw){m+=a.z*.36+b.b*.38+c.r*.30; base*=vec3(.69,.71,.63);}
      else if(!eave)base*=vec3(.89,.81,.73);
      if(!straw&&base.r>.39&&abs(vPt.z)<13.){
        float wav=.30*sin(.056*vPt.x)+.04*sin(.46*vPt.x);
        m-=.125*(1.-smoothstep(.025,.13,abs(abs(vPt.z+wav)-.87)));
      }
    }else if(!eave&&!red){
      m+=smoothstep(.93,.99,fract((p.y+b.r*.023)*6.5))*(-.083);
    }
    if(eave)base*=vec3(.72,.69,.64);
    if(red)base*=vec3(.80,.76,.74);
    diffuseColor.rgb=max(vec3(.005),base*m);
   `)
 }
 return mat
}

export function buildWalkWorld(geo,detail,parts,wood){
 const scene=new T.Scene()
 scene.background=new T.Color(0xe5d7bc)
 scene.fog=new T.FogExp2(0xd8cbb6,.00046)
 addSky(scene)
 const hemi=new T.HemisphereLight(0xfffbfa,0xc6b197,1.58)
 const sun=new T.DirectionalLight(0xffdeaa,3.07)
 scene.add(sun,hemi,sun.target)
 sun.castShadow=true
 const shadow=sun.shadow
 shadow.mapSize.set(2048,2048);shadow.bias=-.000095;shadow.normalBias=.032
 Object.assign(shadow.camera,{left:-64,right:64,bottom:-64,top:64,near:1,far:310});shadow.camera.updateProjectionMatrix()
 const mat=finishes(),hero=[],tiles=new Map(),low=[]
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
 grad.addColorStop(0,'rgba(34,20,12,.54)');grad.addColorStop(.5,'rgba(34,20,12,.28)');grad.addColorStop(1,'rgba(34,20,12,0)')
 ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
 const pad=new T.Mesh(new T.PlaneGeometry(.97,.63),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),depthWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-1}))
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
    pad.position.set(x,h+.027,-y)
 }
 return {scene,center}
}
