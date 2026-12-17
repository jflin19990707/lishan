// Rebuild the four tileable non-colour materials with Node 20.15+.
// The browser reads only the PNGs. All fields are periodic and seeded.
// Surface R: relative reflectance, G: roughness, B: deposit or fibre mask.
import {writeFileSync} from 'node:fs'
import {deflateSync,crc32} from 'node:zlib'
const n=512, tau=2*Math.PI
function png(path,rgb){
  function word(i){const b=Buffer.alloc(4);b.writeUInt32BE(i);return b}
  function chunk(label,data){
    const bytes=Buffer.concat([Buffer.from(label),data])
    return Buffer.concat([word(data.length),bytes,word(crc32(bytes))])
  }
  const raw=Buffer.alloc(n*(1+3*n))
  for(let y=0;y<n;y++)raw.set(rgb.subarray(3*n*y,3*n*(y+1)),(y+1)*(3*n+1)-3*n)
  const header=Buffer.concat([word(n),word(n),Buffer.from([8,2,0,0,0])])
  writeFileSync(new URL('../docs/media/'+path+'.png',import.meta.url),Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),
    chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))
  ]))
}
let seed=871
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const fade=t=>t*t*(3-2*t)
const smooth=(a,b,v)=>fade(Math.max(0,Math.min(1,(v-a)/(b-a))))
const lattice=Float32Array.from({length:n*n},()=>2*random()-1)
function f(x,y,s,t=s){
  const u=x*s,v=y*t,i=Math.floor(u),j=Math.floor(v),h=fade(u-i),g=fade(v-j)
  const a=(i+s)%s,b=(a+1)%s,c=((j+t)%t)*n,d=((j+t+1)%t)*n
  return (lattice[c+a]*(1-h)+lattice[c+b]*h)*(1-g)+(lattice[d+a]*(1-h)+lattice[d+b]*h)*g
}
function stamp(name,field){
  const surface=new Uint8ClampedArray(n*n*3),normals=new Uint8ClampedArray(n*n*3)
  const h=new Float32Array(n*n)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const [reflectance,rough,mask,relief]=field(i/n,j/n,random()-.5)
    const k=i+j*n
    surface[k*3]=127*reflectance
    surface[k*3+1]=255*rough
    surface[k*3+2]=255*mask
    h[k]=relief
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const dx=(h[(i+n-1)%n+j*n]-h[(i+1)%n+j*n])*.5
    const dy=(h[i+((j+1)%n)*n]-h[i+((j+n-1)%n)*n])*.5
    const k=(i+j*n)*3,s=127.5/Math.hypot(dx,dy,1)
    normals[k]=127.5+dx*s
    normals[k+1]=127.5+dy*s
    normals[k+2]=127.5+s
  }
  png(name+'_surface',surface);png(name+'_nor_gl',normals)
}
// A cast alloy has pits under the oxide bloom and fine finishing strokes.
// Hammered foil has shallower dents and little surviving base-metal exposure.
for(const foil of [false,true]){
  stamp(foil?'qin_foil':'qin_cast',(u,v,grain)=>{
    const x=u+.039*f(u,v,5)+.008*f(u,v,16),y=v+.047*f(u,v,7)+.01*f(u,v,17)
    const cloud=f(x,y,4)+.68*f(x,y,12)+.46*f(x,y,32)+.31*f(x,y,74)
    const hammer=f(x,y,28)+.67*f(x,y,53)
    const pore=f(u,v,176)+grain*.72
    const pit=smooth(.66,1.18,pore)
    const streak=f(u,v+.009*f(u,v,3),6,427)
    const line=smooth(.76,.995,streak)*smooth(-.26,.47,f(u,v,19))
    const bloom=smooth(.21,1.31,cloud+.46*pore+.37*grain)
    const m=foil?.36:1
    return [1+.17*hammer-.224*pit+.073*grain-.16*cloud*m+.18*line,
      (foil?.30:.41)+.065*hammer+.072*streak+.19*pit+.133*bloom-.064*line,
      bloom+.34*pit,.12*hammer-.43*pit+.092*grain-.125*line-.126*m*bloom]
  })
}
// Interlocking fibres produce a cloudy matrix interrupted by finer inclusions.
stamp('qin_jade',(u,v,grain)=>{
  const x=u+.078*f(u,v,4),y=v+.14*f(u,v,3)+.033*f(u,v,11)+.005*f(u,v,44)
  const band=f(x,y,5,11)+.51*f(x,y,18,23)+.36*f(x,y,39,62)
  const vein=1-smooth(.005,.12,Math.abs(band+.15*f(u,v,94)))
  const fiber=f(x,y,16,166)
  return [1+.26*band+.20*vein+.05*fiber,.22+.05*band+.053*vein+.035*grain,
    smooth(.28,1.12,-band+.15*grain),.022*grain+.011*vein+.018*fiber]
})
// Warp and weft alternately pass over and under one another.
stamp('qin_silk',(u,v,grain)=>{
  const x=u*80+.105*f(u,v,24),y=v*64+.11*f(u,v,23)
  const warp=Math.cos(tau*x),weft=Math.cos(tau*y),top=Math.cos(Math.PI*x)*Math.cos(Math.PI*y)
  const crest=warp*(.5+.5*top)+weft*(.5-.5*top)
  const pile=.087*f(u,v,72)+.092*grain
  return [1+.194*crest+pile,.59-.10*crest+pile,.5+.5*top,.45*crest+pile]
})
