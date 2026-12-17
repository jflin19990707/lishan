import * as T from 'three'

// Small architectural models inside the chamber. The ridge, tile runs and
// proportions are interpretive and don't describe a surviving Qin building.
export function tiledRoofs({material,add,box,black,copper}){
 const stone=material(0x514d45,{side:T.DoubleSide,roughness:.63},'stone')
 const gray=material(0x635e53,{roughness:.57},'stone')
 const round=new T.CylinderGeometry(1,1,1,7)
 const cache=new Map()
 // Each slope has a broad timber backing, raised covers over the joints,
 // a slightly concave fall, and projecting circular end tiles.
 function make(a,b,height,pitch){
   const ridge=(Math.max(a,b)-Math.min(a,b)*.68)
   const rx=a>b?ridge:0,rz=b>a?ridge:0
   const pos=[],ribs=[]
   function segment(p,q,r,finish){
     const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2]
     ribs.push({x:(p[0]+q[0])*.5,y:(p[1]+q[1])*.5,z:(p[2]+q[2])*.5,
       len:Math.hypot(dx,dy,dz),r,finish,
       rx:Math.atan2(Math.hypot(dx,dz),dy),ry:Math.atan2(dx,dz)})
   }
   const y=u=>height*u*(.82+.18*u)
   for(let side of [-1,1])for(let axis=0;axis<2;axis++){
     const [w,run,end,inset]=axis?[b,a,rz,rx]:[a,b,rx,rz]
     const at=(u,x)=>axis?[side*(run-(run-inset)*u),y(u),x]:[x,y(u),side*(run-(run-inset)*u)]
     for(let j=0;j<4;j++){
       const u=j*.25,v=u+.25,s=w-(w-end)*u,t=w-(w-end)*v
       const p=at(u,-s),q=at(u,s),r=at(v,t),corner=at(v,-t)
       pos.push(...p,...q,...r)
       if(t>.0001)pos.push(...p,...r,...corner)
       if(!axis)for(const sign of [-1,1])segment(at(u,s*sign),at(v,t*sign),pitch*.336,copper)
     }
     const n=Math.round(2*w/pitch)
     for(let i=0;i<n;i++){
       const x=((i+.5)/n*2-1)*w
       const stop=Math.min(1,(w-Math.abs(x))/(w-end))
       segment(at(-.022,x),at(stop*.5,x),pitch*.174,gray)
       segment(at(stop*.5,x),at(stop,x),pitch*.166,gray)
     }
   }
   segment([-rx,height, -rz],[rx,height,rz],pitch*.43,copper)
   const mesh=new T.BufferGeometry()
   mesh.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   mesh.computeVertexNormals()
   return {mesh,ribs}
 }
 return (x,y,z,tower=false)=>{
   const [a,b,h,pitch]=tower?[2.625,2.175,.728,.205]:[1.34,1.945,.545,.148]
   if(!cache.has(tower))cache.set(tower,make(a,b,h,pitch))
   const {mesh,ribs}=cache.get(tower)
   box(black,x,y-.043,z,2*a-.034,.099,2*b-.034)
   box(copper,x,y-.027,z,2*a,.021,2*b)
   add(mesh,stone,x,y,z)
   for(const run of ribs)add(round,run.finish,x+run.x,y+run.y,z+run.z,run.r,run.len+.008,run.r,run.ry,0,run.rx)
 }
}
