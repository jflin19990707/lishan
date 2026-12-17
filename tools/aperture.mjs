import {meshStamp,sculptureMeshes} from '../src/aperture.js'
const {abs,min,max,sqrt,cos,sin,round}=Math

// Ray/triangle visibility for the centimetre scale details that cannot fit
// into the room grid. The flat bounds hierarchy has escape indices, so a
// query needs neither heap allocation nor a traversal stack.
function surfaceQuery(geometry){
 const xyz=geometry.attributes.position.array,idx=geometry.index?.array
 const n=(idx?.length??xyz.length/3)/3
 const tri=new Float32Array(9*n),centre=new Float32Array(3*n)
 const order=new Int32Array(n)
 for(let i=0;i<n;i++){
   order[i]=i
   const a=3*(idx?idx[3*i]:3*i),b=3*(idx?idx[3*i+1]:3*i+1),c=3*(idx?idx[3*i+2]:3*i+2)
   for(let j=0;j<3;j++){
     const x=xyz[a+j],y=xyz[b+j],z=xyz[c+j],k=i*9+j
     tri[k]=x;tri[k+3]=y-x;tri[k+6]=z-x
     centre[3*i+j]=(x+y+z)/3
   }
 }
 const nodes=new Float32Array(n*18)
 let end=0
 function build(lo,hi){
   const off=end;end+=9
   let axis=0,longest=-1
   for(let j=0;j<3;j++){
     let low=Infinity,high=-Infinity
     for(let k=lo;k<hi;k++){
       const a=9*order[k]+j,x=tri[a],y=x+tri[a+3],z=x+tri[a+6]
       low=min(low,x,y,z);high=max(high,x,y,z)
     }
     nodes[off+j]=low-.000001;nodes[off+j+3]=high+.000001
     if(high-low>longest){longest=high-low;axis=j}
   }
   if(hi-lo>6){
     order.subarray(lo,hi).sort((a,b)=>centre[a*3+axis]-centre[b*3+axis])
     const mid=(lo+hi)>>1
     build(lo,mid);build(mid,hi)
   }else{nodes[off+6]=lo;nodes[off+7]=hi}
   nodes[off+8]=end
 }
 build(0,n)
 return (x,y,z,a,b,c,range)=>{
   const dx=1/(a||1e-12),dy=1/(b||1e-12),dz=1/(c||1e-12)
   let hit=range
   for(let p=0;p<end;){
     const x1=(nodes[p]-x)*dx,x2=(nodes[p+3]-x)*dx
     const y1=(nodes[p+1]-y)*dy,y2=(nodes[p+4]-y)*dy
     const z1=(nodes[p+2]-z)*dz,z2=(nodes[p+5]-z)*dz
     if(max(0,min(x1,x2),min(y1,y2),min(z1,z2))>min(hit,max(x1,x2),max(y1,y2),max(z1,z2))){
       p=nodes[p+8];continue
     }
     for(let k=nodes[p+6];k<nodes[p+7];k++){
       const i=9*order[k],u=tri[i+3],v=tri[i+4],w=tri[i+5],r=tri[i+6],s=tri[i+7],t=tri[i+8]
       const ex=b*t-c*s,ey=c*r-a*t,ez=a*s-b*r
       const det=u*ex+v*ey+w*ez
       if(abs(det)<1e-12)continue
       const ax=x-tri[i],ay=y-tri[i+1],az=z-tri[i+2]
       const du=(ax*ex+ay*ey+az*ez)/det
       if(du<0||du>1)continue
       const fx=ay*w-az*v,fy=az*u-ax*w,fz=ax*v-ay*u
       const dv=(a*fx+b*fy+c*fz)/det
       if(dv<0||du+dv>1)continue
       const d=(r*fx+s*fy+t*fz)/det
       if(d>.00009&&d<hit)hit=d
     }
     p+=9
   }
   return hit
 }
}

// Sample both hemispheres for two-sided patches. Use the more exposed
// hemisphere, as the handcrafted sheet meshes can face either way.
function aperture(g){
 const {position,normal}=g.attributes,query=surfaceQuery(g)
 const bytes=Buffer.alloc(8+4*position.count)
 bytes.writeUInt32LE(meshStamp(g),0);bytes.writeUInt32LE(position.count,4)
 const count=80
 const directions=Array.from({length:count},(_,k)=>{
   const y=2*(k+.5)/count-1,r=sqrt(1-y*y)
   return [r*cos(k*2.39996323),y,r*sin(k*2.39996323)]
 })
 const encode=x=>max(-127,min(127,round(127*x)))
 for(let i=0;i<position.count;i++){
   const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
   const nx=normal.getX(i),ny=normal.getY(i),nz=normal.getZ(i)
   const offset=8+4*i
   let best=-1
   for(const sign of [1,-1]){
     let u=0,v=0,w=0,weight=0,visible=0
     for(let j=0;j<count;j++){
       const d=directions[j],a=d[0],b=d[1],c=d[2],cosine=sign*(a*nx+b*ny+c*nz)
       if(cosine<=.012)continue
       const bias=.00042*sign
       const t=query(x+bias*nx,y+bias*ny,z+bias*nz,a,b,c,.17)
       const amount=t/.17
       const q=cosine*(1-(1-amount)**3)
       u+=q*a;v+=q*b;w+=q*c;visible+=q;weight+=cosine
     }
     if(weight<1)break
     const f=visible/weight
     if(f<=best)continue
     best=f
     const norm=1/max(.0001,sqrt(u*u+v*v+w*w))
     const strength=min(1,3*f)
     bytes.writeInt8(encode((u*norm-sign*nx)*strength),offset)
     bytes.writeInt8(encode((v*norm-sign*ny)*strength),offset+1)
     bytes.writeInt8(encode((w*norm-sign*nz)*strength),offset+2)
     bytes[offset+3]=encode(1-f)
     if(f>.92)break
   }
 }
 return bytes
}
export function bakeAperture(scene){
 const shapes=sculptureMeshes(scene)
 console.time('sculpture visibility')
 const result=Buffer.concat(shapes.map(aperture))
 console.timeEnd('sculpture visibility')
 console.log(shapes.length,'reference meshes,',result.length/4-shapes.length*2,'vertices')
 return result
}
