import * as T from 'three'

// Chips and glaze are distributed deterministically so the geometry used by
// offline lighting is identical to that seen during the walk.
export function stonework({add,box,material,floor,ash,copper,gold,black,red,coal}){
 let seed=70832
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const {cos,sin,PI}=Math
 // Creased top arrises. Small differences at the corners break up both the
 // reflected lamp and the width of the dark bedding joint.
 function dressed(){
   const xyz=[]
   const edge=()=>.018+rand()**4*.032
   const corners=[[-.5+edge(),-.5],[-.5,-.5+edge()],[-.5,.5-edge()],[-.5+edge(),.5],
     [.5-edge(),.5],[.5,.5-edge()],[.5,-.5+edge()],[.5-edge(),-.5]]
   const outer=corners.map(([x,z])=>[x,-.007-rand()*.01,z])
   const top=corners.map(([x,z])=>[x*(.976+rand()*.014),0,z*(.976+rand()*.014)])
   for(let i=0;i<8;i++){
     const j=(i+1)%8
     xyz.push(...top[i],...outer[i],...outer[j],...top[i],...outer[j],...top[j])
     if(i>0&&j>0)xyz.push(...top[0],...top[i],...top[j])
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(xyz.length/3*2),2))
   g.computeVertexNormals()
   return g
 }
 const stones=Array.from({length:5},dressed)
 box(coal,0,-.193,0,50,.36,80)
 // Regular course through the centre and larger joints in the side galleries.
 for(let side of [-1,0,1]){
   const total=side===0?4.2:22.9,columns=side===0?6:25,width=total/columns
   const start=side===0?-2.1:side===1?2.1:-25
   const count=side===0?112:93,d=80/count
   for(let j=0;j<count;j++){
     const z=-40+d*(j+.5)
     for(let i=0;i<columns;i++){
       const x=start+(i+.5)*width
       if(Math.abs(x)<11.5&&Math.abs(x)>4.75&&Math.abs(z)>22.9&&Math.abs(z)<32.1)continue
       if(Math.abs(x)<3.85&&Math.abs(z)<5.43)continue
       const stone=stones[Math.floor(rand()*stones.length)]
       add(stone,floor,x,-.0033+rand()*.0017,z,width-.004-rand()*.003,1,d-.005-rand()*.002,PI*Math.floor(rand()*2),.0027*(rand()-.5),.003*(rand()-.5))
     }
   }
 }
 const grit=new T.DodecahedronGeometry(1)
 const clay=material(0x806048,{roughness:.91},'stone')
 // Small loose scales confined to the joint between base and floor. Only
 // sparse traces reach the open paving.
 function crumbs(x,z,len,depth=0,y=-.001){
   for(let i=0;i<10;i++){
     const along=(rand()-.5)*len
     const r=.004+.024*rand()**3
     add(grit,rand()>.55?clay:ash,x+depth*(.05+.46*rand()**3),y,z+along,
       r,r*(.14+.31*rand()),r*.62,rand()*6.27)
   }
 }
 for(const s of [-1,1]){
   for(let i=0;i<22;i++)crumbs(2.02*s,(i%2?1:-1)*(11+26*rand()),.5+rand(),-s)
   for(let z=-34;z<35;z+=2.46)crumbs(s*17.94,z+rand(),1.7,-s)
 }
 const peg=new T.IcosahedronGeometry(1)
 const collar=new T.LatheGeometry([[1.305,0],[1.32,.034],[1.318,.079],[1.278,.108],
   [1.269,.132],[1.21,.136],[1.194,.171],[1.187,.345],[1.21,.369],[1.212,.391],
   [1.146,.419],[1.135,.443],[1.126,.484]].map(p=>new T.Vector2(...p)),8)
 function footing(x,z){
   add(collar,ash,x,0,z)
   for(let j=0;j<8;j++){
     const a=(j+.5)*PI/4,dx=sin(a),dz=cos(a)
     add(peg,copper,x+.97*dx,.913,z+.97*dz,.037,.039,.037)
     if(rand()>.41)crumbs(x+dx*1.32,z+dz*1.32,.59,dx)
   }
 }
 const facing=new T.BoxGeometry()
 function socle(x,z){
   for(const s of [-1,1]){
     const dx=4.228*s,dz=2.678*s
     box(black,x+dx,.115,z,.057,.191,5.378)
     box(black,x,.115,z+dz,8.501,.191,.057)
     box(copper,x+dx,.183,z,.073,.029,5.395)
     box(copper,x,.183,z+dz,8.529,.029,.073)
     box(copper,x+dx,.743,z,.079,.034,5.405)
     box(copper,x,.743,z+dz,8.537,.034,.079)
     for(let tier=0;tier<2;tier++){
       let y=.334+tier*.264
       for(let i=0;i<7;i++)add(facing,ash,x+dx,y,z+(i-3)*.753,.041+rand()*.014,.256,.74)
       for(let i=0;i<11;i++)add(facing,ash,x+(i-5)*.762,y,z+dz,.75,.256,.041+rand()*.014)
     }
     // Red timber lugs and bronze fasteners cover the joints of the fascia.
     for(const edge of [-1,1]){
       box(red,x+dx,.463,z+edge*2.593,.096,.557,.138)
       box(red,x+4.169*edge,.463,z+dz,.133,.557,.098)
       for(let y of [.29,.631]){
         add(peg,gold,x+4.28*s,y,z+edge*2.593,.021,.034,.034)
         add(peg,gold,x+4.169*edge,y,z+2.728*s,.034,.034,.021)
       }
     }
   }
 }
 return {footing,socle}
}
