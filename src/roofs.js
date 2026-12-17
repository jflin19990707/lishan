import * as T from 'three'

// Scale models of palace halls. Cloud scrolls on round tile ends are a
// visual analogy to Qin Xianyang, not a find from the burial chamber.
// https://www.xixianxinqu.gov.cn/xwzx/xcdt/1836229489188204546.html
const {PI,cos,sin,hypot,abs,min,max,round}=Math
const sides=[-1,1]

// Joined strips keep the normals continuous across the barrels, but break
// them at the leading edge of each overlapping tile.
function strips(){
 const pos=[],rgb=[],idx=[]
 function rows(n,m,surface){
   // Share each disk pole, and weld the two ends of a full revolution.
   let previous
   for(let j=0;j<=m;j++){
     const row=[]
     for(let i=0;i<=n;i++){
       const [x,y,z,c]=surface(i/n,j/m,i,j)
       const same=k=>abs(pos[3*k]-x)+abs(pos[3*k+1]-y)+abs(pos[3*k+2]-z)<1e-8
       if(i&&same(row[i-1]))row.push(row[i-1])
       else if(i===n&&same(row[0]))row.push(row[0])
       else{
         row.push(pos.length/3)
         pos.push(x,y,z);rgb.push(c,c,c)
       }
       if(i&&j){
         if(previous[i-1]!==previous[i])idx.push(previous[i-1],previous[i],row[i])
         if(row[i-1]!==row[i])idx.push(previous[i-1],row[i],row[i-1])
       }
     }
     previous=row
   }
 }
 function mesh(){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(2*pos.length/3),2))
   g.setIndex(idx);g.computeVertexNormals()
   return g
 }
 return {rows,mesh}
}

function slopes(a,b,height,pitch,fine){
 const ridge=max(a,b)-min(a,b)*.68
 const rx=a>b?ridge:0,rz=b>a?ridge:0
 const {rows,mesh}=strips()
 const y=u=>height*u*(.82+.18*u)
 let state=8376
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 // Local coordinates for an upright round end tile. The corner pieces
 // carry a deep rim, central boss and four curving ridges in relief.
 function disk(x,h,z,nx,nz,r,corner,shade){
   const place=(u,v,w,c)=>[x+r*(nx*w+nz*u),h+r*v,z+r*(nz*w-nx*u),c*shade]
   const section=corner&&fine?[[1,-.52,.51],[1,.03,.79],[.95,.10,1.18],[.83,.10,1.2],
      [.79,0,.58],[.22,0,.64],[.18,.10,1.15],[.11,.15,1.23],[0,.16,1.08]]:
      fine||corner?[[1,-.32,.55],[1,.04,1.16],[.77,-.02,.63],[.23,-.02,.89],[0,.235,1.78]]:
      [[1,-.33,.55],[1,.04,1.12],[0,.01,.72]]
   rows(corner?(fine?26:12):fine?10:7,section.length-1,(u,v,i,j)=>{
     const [radius,d,c]=section[j]
     return place(cos(2*PI*u)*radius,sin(2*PI*u)*radius,d,c)
   })
   if(!corner||!fine)return
   for(let k=0;k<4;k++){
     const angle=PI*.5*k
     rows(14,2,(u,v,i,j)=>{
       const t=angle-1.3+6.1*u,rad=.342-.258*u+.042*(2*v-1)
       return place(.459*cos(angle)+rad*cos(t),.459*sin(angle)+rad*sin(t),j===1?.094:-.003,j===1?1.72:.57)
     })
   }
 }
 // A half-cylinder sits over the joint of the pan tiles on each side.
 // The transverse laps are self-shadowing. Darker clay at the bottom of
 // a course suggests settled soot without requiring a separate decal.
 for(let side of sides)for(let axis=0;axis<2;axis++){
   const [w,run,end,inset]=axis?[b,a,rz,rx]:[a,b,rx,rz]
   const at=(u,x,h,c)=>{
     const d=side*(run-(run-inset)*u)
     return axis?[d,y(u)+h,x,c]:[x,y(u)+h,d,c]
   }
   const n=round(2*w/pitch),space=(2*w-.052)/n
   const courses=fine?6:3
   rows(1,courses,(u,v)=>at(v,(u*2-1)*(w-(w-end)*v),fine?-.006:.003,fine?.42:.73))
   for(let i=0;i<n;i++){
     const x=(i+.5)*space-w+.026,stop=min(1,(w-abs(x))/(w-end))
     const front=-.021/(run-inset),r=pitch*(.217+rand()*.015)
     const variation=.9+.21*rand()
     const [xx,yy,zz]=at(front,x,.002)
     disk(xx,yy,zz,axis?side:0,axis?0:side,r*1.16,false,variation)
     for(let j=0;j<courses;j++){
       const lo=j?j/courses:front,hi=min(stop,(j+1)/courses)
       if(hi<=lo)break
       const c=variation*(.83+.32*rand())
       if(!fine){
         rows(4,1,(u,v)=>at(v?hi:lo,x+r*cos(PI*u),.001+r*(1.09-v*.14)*sin(PI*u),c*(v?.7:1.1)))
         continue
       }
       rows(6,2,(u,v,ii,jj)=>{
         const q=jj===2?hi:lo,rad=r*(jj===1?1.12:.96)
         return at(q,x+rad*cos(PI*u),.001+rad*sin(PI*u),c*(jj===0?.47:jj===1?1.16:.84))
       })
     }
     if(i===n-1||!fine)continue
     const mid=x+space*.5,cap=min(1,(w-abs(mid))/(w-end))
     for(let j=0;j<courses;j++){
       const lo=j/courses,hi=min(cap,(j+1)/courses)
       if(hi<=lo)break
       const c=.78+.2*rand()
       rows(2,2,(u,v,ii,jj)=>{
         const q=jj===2?hi:lo,span=w-(w-end)*q
         return at(q,max(-span,min(span,mid+(u-.5)*space)),(ii===1?0:r*.52)+(jj===1?.007:0),c*(jj===0?.41:jj===1?1:.76))
       })
     }
   }
 }
 // Overlapping hip caps follow the fall. End disks point diagonally
 // outward so adjacent rows can run underneath without exposed mitres.
 for(const sx of sides)for(const sz of sides){
   const length=hypot(a-rx,b-rz),nx=sx*(a-rx)/length,nz=sz*(b-rz)/length
   const r=pitch*.42
   const u0=-.032/length
   disk(a*sx+.032*nx,y(u0)+.016,b*sz+.032*nz,nx,nz,r*1.12,true,1.18)
   // Mortar beds fill the daylight gap between curved caps and the two pitches.
   for(const side of sides)rows(1,7,(u,v)=>{
     const q=v||.065/length,dx=side*r*.93
     return [a*sx-q*nx*length+dx*nz,y(q)+.026-(v?.094:.047)*u,b*sz-q*nz*length-dx*nx,.55]
   })
   for(let j=0;j<7;j++){
     rows(fine?8:5,2,(u,v,i,k)=>{
       const q=k===2?(j+1)/7:(j?j/7:u0)
       const radius=r*(k===1?1.09:1)
       const dx=radius*cos(PI*u)
       return [a*sx-q*nx*length+dx*nz,y(q)+.016+radius*sin(PI*u),
               b*sz-q*nz*length-dx*nx,k===0?.6:k===1?1.27:1.02]
     })
   }
 }
 const len=rx+rz,r=pitch*.46
 for(const s of sides)disk(s*rx,height+.015,s*rz,rx?s:0,rz?s:0,r,true,1.1)
 for(const side of sides)rows(1,1,(u,v)=>{
   const q=len*(2*u-1),p=side*r*.93
   return [rx?q:p,height+.02-.095*v,rz?q:p,.55]
 })
 for(let j=0;j<8;j++){
   rows(fine?8:5,2,(u,v,i,k)=>{
     const q=len*((j+(k===2?1:0))/4-1),rad=r*(k===1?1.05:.97),p=rad*cos(PI*u)
     return [rx?q:p,height+.015+rad*sin(PI*u),rz?q:p,k===0?.5:k===1?1.3:1.08]
   })
 }
 return mesh()
}

export function tiledRoofs({material,add,box,black,copper}){
 const tile=material(0x766f62,{vertexColors:true,side:T.DoubleSide,roughness:.62},'stone')
 const cedar=material(0x92533a,{},'wood'),oxblood=material(0x7b3021)
 const cache=new Map()
 const beam=new T.BoxGeometry()
 return (x,y,z,tower=false)=>{
   const [a,b,h,pitch]=tower?[2.625,2.175,.728,.205]:[1.34,1.945,.545,.148]
   const fine=!tower&&abs(x)<6
   const key=tower?'gate':fine?'inner':'outer'
   if(!cache.has(key))cache.set(key,slopes(a,b,h,pitch,fine))
   add(cache.get(key),tile,x,y,z)
   box(black,x,y-.036,z,2*a-.055,.06,2*b-.055)
   const r=tower?1.38:1
   for(let axis=0;axis<2;axis++)for(const s of sides){
     // Local coordinates along the eave, height below it, outward projection.
     const span=axis?b:a,run=axis?a:b
     function block(m,t,v,d,w,H,D){
       box(m,x+(axis?s*d:t),y+v*r,z+(axis?t:s*d),axis?D*r:w,H*r,axis?w:D*r)
     }
     block(cedar,0,-.051,run-.024,2*span-.042,.068,.047)
     block(copper,0,-.071,run+(tower?.008:0),2*span-.045,.009,.006)
     block(oxblood,0,-.117,run-.152*r,2*span-.18*r,.069,.078)
     const n=round(2*span/pitch)
     for(let k=1;k<n;k+=fine?1:2)block(cedar,k*2*span/n-span,-.086,run-.119*r,.05*r,.048,.204)
     if(tower&&axis)continue
     const grid=tower?3:axis?2:1,step=tower?.56:axis?.78:1.05
     const post=tower?1.62:axis?1.05:1.56
     for(let i=-grid;i<=grid;i++){
       const t=i*step
       if(!axis&&!tower&&!i)block(oxblood,t,-.44,post,.109,.6,.111)
       // A single transverse bearing block, splayed arms and short
       // crossbeam keep these miniature supports low and restrained.
       // Two orthogonal arms share a single support at each corner.
       const corner=!tower&&!axis&&i!==0
       if(!corner){
         block(black,t,-.236,post,.142*r,.048,.134)
         block(cedar,t,-.198,post,.175*r,.055,.157)
       }
       block(oxblood,t,corner?-.168:-.16,post,.415*r,.06,.132)
       block(cedar,t,-.177,(post+run-.084*r)*.5,.085*r,.068,(run-post)/r)
       if(fine)for(let sign of sides){
         const offset=t+sign*.142*r
         add(beam,cedar,x+(axis?s*post:offset),y-.194*r,z+(axis?offset:s*post),
           .153*r,.052*r,.103*r,axis?-PI/2:0,sign*.46)
         block(black,t+sign*.18*r,-.119,post,.084*r,.056,.123)
       }
     }
   }
 }
}
