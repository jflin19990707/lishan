// Diffuse transport on exposed voxel faces. Orientation matters, especially
// when the two sides of a thin wall are lit by different groups of lamps.
const {abs,floor,sqrt,cos,sin,min,max,exp,round}=Math
export function transport(voxels,lights,W,H,D){
 const layer=W*H,total=layer*D
 // Compact addressing: first face + population count of the lower mask.
 const first=new Uint32Array(total),masks=new Uint8Array(total)
 const pop=new Uint8Array(64)
 for(let i=1;i<64;i++)pop[i]=pop[i>>1]+(i&1)
 let count=1
 for(let i=0;i<total;i++){
   if(!voxels[i])continue
   const x=i%W,y=floor(i/W)%H,z=floor(i/layer)
   const m=(x>0&&!voxels[i-1])+(x+1<W&&!voxels[i+1])*2+
     (y>0&&!voxels[i-W])*4+(y+1<H&&!voxels[i+W])*8+
     (z>0&&!voxels[i-layer])*16+(z+1<D&&!voxels[i+layer])*32
   first[i]=count;masks[i]=m;count+=pop[m]
 }
 // Advance to the exact next cell boundary, returning the illuminated
 // side that the ray actually sees. Distance is in voxel units.
 let distance=0
 function trace(x,y,z,a,b,c,limit){
   let i=floor(x),j=floor(y),k=floor(z),v=i+j*W+k*layer
   const sx=a<0?-1:1,sy=b<0?-1:1,sz=c<0?-1:1
   const dx=1/max(.0000001,abs(a)),dy=1/max(.0000001,abs(b)),dz=1/max(.0000001,abs(c))
   let tx=(sx<0?x-i:i+1-x)*dx,ty=(sy<0?y-j:j+1-y)*dy,tz=(sz<0?z-k:k+1-z)*dz
   let t,face
   for(;;){
     if(tx<ty&&tx<tz){
       t=tx;tx+=dx;i+=sx;v+=sx;face=sx<0?1:0
       if(i<0||i>=W)break
     }else if(ty<tz){
       t=ty;ty+=dy;j+=sy;v+=sy*W;face=sy<0?3:2
       if(j<0||j>=H)break
     }else{
       t=tz;tz+=dz;k+=sz;v+=sz*layer;face=sz<0?5:4
       if(k<0||k>=D)break
     }
     if(t>limit)break
     if(masks[v]&(1<<face)){
       distance=t
       return first[v]+pop[masks[v]&((1<<face)-1)]
     }
   }
   distance=limit
   return 0
 }
 const direct=new Float32Array(count*3),albedo=new Float32Array(count*3)
 const incident=new Float32Array(3)
 function illuminate(x,y,z,face){
   incident.fill(0)
   for(let l=0;l<lights.length;l++){
     const e=lights[l],a=e[0]-x,b=e[1]-y,c=e[2]-z
     const ds=a*a+b*b+c*c,d2=ds*.04
     if(d2>196)continue
     const len=sqrt(ds)+.0001
     const nl=face<0?1:(face<2?a:face<4?b:c)*(face%2?1:-1)/len
     if(nl<=0||trace(x,y,z,a/len,b/len,c/len,len-1.65))continue
     let power=nl*e[3]*(1-len/70)/(.26+d2)
     if(e[7]){
       const [x,y,z,outer,inner,reach]=e[7]
       const t=max(0,min(1,((x*a+y*b+z*c)/len-outer)/(inner-outer)))
       power*=t*t*(3-2*t)*max(0,1-(len/(5*reach))**4)**2
     }
     incident[0]+=power*e[4];incident[1]+=power*e[5];incident[2]+=power*e[6]
   }
 }
 // Equal-area samples on a disk, lifted to a cosine-weighted hemisphere.
 // Keep the form factors to reuse exactly the same paths on each bounce.
 const taps=32,links=new Uint32Array(taps*count)
 const dirs=Array.from({length:taps*8},(_,i)=>{
   const r=sqrt(((i%taps)+.5)/taps),phi=i*2.39996323
   return [r*cos(phi),r*sin(phi),sqrt(1-r*r)]
 })
 console.log(count-1,'exposed patches')
 for(let v=0;v<total;v++){
   const m=masks[v]
   if(!m)continue
   const ink=voxels[v],red=(ink>>16)&255,green=(ink>>8)&255,blue=ink&255
   let id=first[v]
   for(let f=0;f<6;f++){
     if(!(m&(1<<f)))continue
     const sign=f%2?1:-1
     const x=v%W+.5+(f<2?sign*.501:0),y=floor(v/W)%H+.5+(f===2||f===3?sign*.501:0)
     const z=floor(v/layer)+.5+(f>=4?sign*.501:0)
     illuminate(x,y,z,f)
     const u=id*3
     // Diffuse albedos are bounded in linear space. The small broad source
     // models the exhibition's dim overhead fill under the astronomical deck.
     albedo[u]=min(.78,.039+red/255)
     albedo[u+1]=min(.76,.034+green/255)
     albedo[u+2]=min(.74,.029+blue/255)
     const sky=f===3?1.2:f===2?.24:.68
     direct[u]=albedo[u]*(.078*sky+.71*incident[0])
     direct[u+1]=albedo[u+1]*(.118*sky+.71*incident[1])
     direct[u+2]=albedo[u+2]*(.185*sky+.71*incident[2])
     const phase=((v*137+f*71)&7)*taps
     for(let n=0;n<taps;n++){
       const dir=dirs[phase+n],a=dir[0],b=dir[1],c=sign*dir[2]
       links[id*taps+n]=trace(x,y,z,f<2?c:a,f<2?a:f<4?c:b,f<4?b:c,150)
     }
     id++
   }
 }
 console.timeLog('bake','visibility')
 let light=direct
 for(let bounce=2;bounce<=3;bounce++){
   const next=new Float32Array(count*3)
   let energy=0
   for(let id=1;id<count;id++){
     let r=0,g=0,b=0
     for(let n=id*taps;n<(id+1)*taps;n++){
       const u=links[n]*3
       r+=light[u];g+=light[u+1];b+=light[u+2]
     }
     const u=id*3
     next[u]=direct[u]+albedo[u]*r/taps
     next[u+1]=direct[u+1]+albedo[u+1]*g/taps
     next[u+2]=direct[u+2]+albedo[u+2]*b/taps
     energy+=next[u]+next[u+1]+next[u+2]-light[u]-light[u+1]-light[u+2]
   }
   if(!(energy>0))throw Error('Invalid diffuse transport')
   console.log('bounce',bounce,'added linear RGB sum',energy.toFixed(2))
   light=next
 }
 // More probes in the inhabited lower four metres. The inverse transform
 // in radiance.js keeps interpolation continuous across the whole height.
 const sx=64,sy=24,sz=100,planes=7,bytes=Buffer.alloc(sx*sy*sz*4*planes)
 const samples=256
 const sphere=Array.from({length:samples},(_,j)=>{
   const y=2*(j+.5)/samples-1,u=sqrt(1-y*y),a=j*2.39996323
   return [u*cos(a),y,u*sin(a)]
 })
 const lobes=new Float32Array(24),enc=v=>min(255,round(sqrt(max(v,0))*255))
 const invalid=[]
 for(let k=0;k<sz;k++)for(let j=0;j<sy;j++)for(let i=0;i<sx;i++){
   const t=(j+.5)/sy,x=(i+.5)*W/sx,y=t*(.45+.55*t)*H,z=(k+.5)*D/sz
   const start=4*(i+sx*(j+sy*planes*k))
   if(voxels[floor(x)+W*floor(y)+layer*floor(z)]){invalid.push([start,i,j,k]);continue}
   lobes.fill(0)
   for(let n=0;n<samples;n++){
     const dir=sphere[n],a=dir[0],b=dir[1],c=dir[2]
     const hit=trace(x,y,z,a,b,c,143)
     const h=3*hit
     const r=hit?light[h]:.012,g=hit?light[h+1]:.018,blue=hit?light[h+2]:.03
     const open=1-exp(-distance*.143)
     for(let axis=0;axis<3;axis++){
       const d=dir[axis],w=abs(d)*(4/samples),o=axis*8+(d>0?4:0)
       lobes[o]+=r*w;lobes[o+1]+=g*w;lobes[o+2]+=blue*w;lobes[o+3]+=open*w
     }
   }
   for(let l=0;l<6;l++){
     const p=start+l*sx*sy*4
     for(let q=0;q<3;q++)bytes[p+q]=enc(lobes[l*4+q])
     bytes[p+3]=min(255,round(255*lobes[l*4+3]))
   }
   illuminate(x,y,z,-1)
   const p=start+6*sx*sy*4
   for(let q=0;q<3;q++)bytes[p+q]=enc(incident[q]/6)
   bytes[p+3]=255
 }
 // Extend valid irradiance into solid cells for hardware trilinear filtering.
 // Never extend the fog density through walls.
 const row=4*sx,slab=row*sy,depth=slab*planes
 const neighbors=[]
 for(const [p,x,y,z] of invalid){
   neighbors.length=0
   for(const d of [x?-4:0,x+1<sx?4:0,y?-row:0,y+1<sy?row:0,z?-depth:0,z+1<sz?depth:0]){
     if(d&&bytes[p+d+slab*6+3])neighbors.push(p+d)
   }
   if(!neighbors.length)continue
   for(let f=0;f<6;f++)for(let c=0;c<4;c++){
     let sum=0
     for(const other of neighbors)sum+=bytes[other+f*slab+c]
     bytes[p+f*slab+c]=round(sum/neighbors.length)
   }
 }
 console.log('probes',sx*sy*sz-invalid.length,'valid,',invalid.length,'inside geometry')
 return bytes
}
