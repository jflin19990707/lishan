// Bird motifs drawn from the K0007 waterfowl pit, outside the burial enclosure.
// Objects in this scene and their positions inside the tomb are conjectural.
// https://bmy.com.cn/impor_collections/421.html  https://www.bmy.com.cn/impor_collections/422.html
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const birdModels=new Map()
function sculptBird(kind){
 const crane=kind!=='swan',up=kind==='craneUp'
 const {sin,cos,PI,abs,sqrt,max,min}=Math,parts=[]
 const copper=0xb19965,green=0x669180,dark=0x44544e,light=0xbab797,deep=0x2c2f2d
 function add(g,c){
  g.deleteAttribute('uv')
  const color=new T.Color(c), n=g.attributes.position.count, colors=new Float32Array(n*3)
  for(let i=0;i<n;i++)color.toArray(colors,i*3)
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  parts.push(g)
 }
 function o(c,x,y,z,a,b,d,r=0,t=0){
  add(new T.SphereGeometry(1,12,8).scale(a,b,d).rotateX(r).rotateY(t).translate(x,y,z),c)
 }
 function line(c,points,r=.004,n=10){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
  add(new T.TubeGeometry(path,n,r,6,false),c)
 }
 // Longitudinal sections [forward, height, half-width, half-depth, lateral offset]
 function shape(c,sections,radial=16,steps=(sections.length-1)*3,plumes=false){
   const curve=new T.CatmullRomCurve3(sections.map(([z,y,w,h,x])=>new T.Vector3(x||0,y,z)))
   const r=new T.CatmullRomCurve3(sections.map(([z,y,w,h],i)=>new T.Vector3(w,h,i*.1)))
   const p=[],idx=[]
   for(let i=0;i<=steps;i++){
     const u=i/steps,v=curve.getPoint(u),sz=r.getPoint(u),tan=curve.getTangent(u)
     const ydir=tan.clone().cross(new T.Vector3(1,0,0)).normalize(),xdir=ydir.clone().cross(tan)
     for(let j=0;j<radial;j++){
        const t=2*PI*j/radial
        p.push(...v.clone().addScaledVector(xdir,cos(t)*sz.x).addScaledVector(ydir,sin(t)*sz.y).toArray())
        if(i){
          const a=(i-1)*radial+j,b=(i-1)*radial+(j+1)%radial
          idx.push(a,b,b+radial,a,b+radial,a+radial)
        }
     }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3))
   g.setIndex(idx);g.computeVertexNormals()
   add(g,c)
   // Sparse pale pigment analogies on exposed breast and neck. The coverage
   // and survival pattern here are interpretive.
   if(plumes){
      const color=g.attributes.color,pale=new T.Color(0xcfc8af)
      for(let i=0;i<p.length/3;i++){
        const [a,b,d]=[p[3*i],p[3*i+1],p[3*i+2]]
        const t=.5*sin(70*a+33*b)*cos(57*d-37*a)+.29*sin(129*a-91*b+72*d)+.19*cos(152*d+128*b)
        const loss=min(.78,max(0,(t-.48)*2.4))
        const ground=new T.Color(c).multiplyScalar(.86+.37*t).lerp(pale,loss)
        color.setXYZ(i,ground.r,ground.g,ground.b)
      }
   }
 }
 const y=crane?.62:.234
 const body=[
    [-.347,y+.046,.004,.002],[-.294,y+.049,.084,.032],[-.212,y+.028,.117,.083],
    [-.108,y+.01,.133,.121],[.028,y,.146,.135],[.131,y-.004,.131,.128],
    [.197,y+.001,.104,.101]
 ]
 // Coverts and flight feathers are low repoussé-like ridges following
 // the same curved flank. The quills continue past the body and droop
 // behind the tail, as on the feeding crane from K0007.
 function sheet(rows,cols,point,side){
   const xyz=[],rgb=[],index=[]
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
     const [x,y,z,c,f]=point(j/rows,i/cols)
     xyz.push(x,y,z);rgb.push(c.r*f,c.g*f,c.b*f)
     if(j&&i){
       const d=xyz.length/3-1,a=d-cols-2,b=a+1,e=d-1
       if(side>0)index.push(a,e,b,b,e,d)
       else index.push(a,b,e,b,d,e)
     }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   g.setIndex(index);g.computeVertexNormals();parts.push(g)
 }
 const ochre=new T.Color(0x9a8b63),oxide=new T.Color(0x588477)
 for(const s of [-1,1]){
   const flank=(z,h)=>{
      const r=max(0,1-((z+.013)/.306)**2)
      const t=(h-.014+.072*z)/.154
      return .125*sqrt(r)*(1-.46*t*t)+.033-.012*t*t-.004*t
   }
   // A continuous tucked mantle joins the exposed coverts to the
   // shoulder, cutting back under the tips and into the belly and back.
   sheet(21,16,(u,v)=>{
      const z=.188-u*.453,d=.011+.108*(2*v-1)*sqrt(1-.88*(2*u-1)**2)-.047*z
      const fall=(max(0,.24-u)*4.2)**2+(max(0,u-.76)*4.2)**2
      const trim=max(0,(abs(2*v-1)-.58)*2.38)**2
      const x=flank(z,d)-.002-.075*fall-.068*trim
      return [s*max(.004,x),y+d,z,ochre,.59+.15*trim]
   },s)
   // The folded vane has a rounded shoulder, a raised rachis, incised
   // barbs and a thin, rolled lip casting a short shadow on the row below.
   function feather(row,j,start,end,top,bottom,wide,bow,drop){
     const long=row===0,phase=1.93*j+4.1*row+s*.28
     const p=new T.Color().lerpColors(ochre,oxide,.15+.17*sin(phase)+(long?.48:.1))
     const W=10,N=long?15:8
     const layer=.0018+.0023*row+.001*sin(phase)
     function surface(u,a){
       const e=u*u,v=e*(3-2*u)
       const scale=.065+.94*max(0,sin(PI*u))**.53
       const h=top+(bottom-top)*v+bow*sin(u*PI)-drop*e*e
       const z=start+(end-start)*u+wide*a*scale*(.13-.69*(long?u*u:.1))
       const d=h+wide*a*scale
       const t=abs(a),quill=max(0,1-t*5)
       const barb=sin(48*u-4.5*t+phase)
       const lift=scale*(.0031*(1-t*t)+.0014*quill+.00026*barb)
       const w=flank(max(-.224,z),d+drop*e*e)
       const curl=max(0,min(1,(-.199-z)*6.6))
       const seat=long?0:.033*max(0,1-2.4*u)**2+.006*max(0,(z-.093)*16)**2
       const x=w+layer+.003*u-.002*a+lift-curl*(.049+.009*sin(phase))-seat
       return [s*x,y+d,z,p,(.8+.23*quill+.073*barb+.105*u-.22*t**4)*(.92+.09*cos(phase))]
     }
     sheet(N,W,(u,v)=>surface(u,v*2-1),s)
     if(row<=3){
       // Fine chased strokes running from the shaft towards the rear edge.
       const ink=new T.Color(long?0x637568:0x897a5e)
       for(let i=0;i<(long?7:4);i++)for(const sign of [-1,1]){
         const from=.23+(long?.086:.149)*i
         sheet(3,1,(u,v)=>{
           const [x,h,z]=surface(from+.15*u+.007*v,sign*(.09+.74*u))
           return [x+s*.00063,h,z,ink,.87+.2*u]
         },-s*sign)
       }
     }
   }
   for(let j=0;j<7;j++){
     const t=j/6
     feather(0,j,.053-.065*t,-.367+.099*t+.008*sin(8*t),.069-.084*t,
        .078-.1*t,.024,.011+.011*t,crane?.04+.111*t:.015+.015*t)
   }
   for(let row=1;row<=4;row++){
     const n=[0,6,6,5,4][row]
     for(let j=0;j<n;j++){
       const t=j/(n-1)
       const z=.016+.049*(row-1)+.009*sin(j*2+row)-.037*(t-.49)**2
       const h=.097-.025*(row-1)/3-.111*t+.004*cos(j+row)
       feather(row,j,z,z-[0,.209,.145,.116,.084][row]-.023*sin(2.91*t),
          h,h-.021-.032*t,.024+.003*sin(j*7+row),.004,.004)
     }
   }
   // Tapered tibiotarsus, projecting hock, and small scale ridges following
   // the long tendon. Crouched swans have different proportions.
   const x=s*.066,z=.018*s
   const leg=(h,d,w,l)=>[z+d,h,w,l,x+s*.009*(1-h/y)]
   shape(0x8e8765,[leg(y-.05,.018,.034,.04),leg(y-.104,.007,.041,.047),
      leg(y-.145,-.004,.026,.032),leg(y-.167,-.006,.014,.019)],14,11)
   const joint=crane?.302:.05,root=y-(crane?.16:.145)
   shape(dark,[leg(root,-.005,.016,.017),leg(.5*(root+joint),-.017,.012,.013),
      leg(joint+.014,-.028,.014,.016),leg(joint,-.03,.016,.018),
      leg(joint-.014,-.029,.012,.015),leg(.56*joint,-.01,.009,.011),
      leg(.039,.009,.011,.012),leg(.022,.018,.014,.013)],12,18)
   if(crane){
     for(let i=0;i<14;i++){
       const u=i/13,h=.046+u*.219,dx=x+s*.009*(1-h/y)
       line(i%3===0?0x747365:0x606154,[[dx-.0085,h+.002,z+.012-.033*u],
         [dx,h,z+.019-.034*u],[dx+.0085,h+.002,z+.012-.033*u]],.0011,4)
     }
     o(0x797559,x+s*.006,joint,z-.03,.016,.014,.017)
   }
   const fx=x+s*.009
   o(dark,fx,.025,z+.021,.018,.011,.02)
   for(const b of [-1,0,1]){
     const toe=(u,r,h)=>[z+.015+u*(.109-.026*abs(b)),h,r,r*.94,
       fx+.056*b*u+.006*sin(PI*u+b)]
     shape(0x988763,[toe(0,.008,.026),toe(.3,.0062,.024),toe(.44,.0071,.024),
       toe(.58,.0057,.022),toe(.73,.0066,.024),toe(.89,.0048,.022),toe(1,.001,.016)],8,13)
   }
   if(!crane)o(green,fx,.015,z+.067,.053,.005,.07)
   line(0x877853,[[fx,.023,z+.019],[fx,.019,z-.018],[fx+.018*s,.015,z-.046]],.005)
   // Diamond frame and the curled, pierced cloud ornaments share one casting.
   for(let j=0;j<2;j++){
     add(new T.BoxGeometry(.295,.014,.018).translate(0,.007,s*.142).rotateY(PI/4+j*PI/2).translate(0,0,.05),dark)
     line(0x827557,[[s*.194,.014,.05],[s*.097,.014,.05+(j-.5)*.194],[0,.014,.05+(j-.5)*.388]],.0025,4)
   }
   line(green,[[s*.19,.009,.05],[s*.107,.008,.05],[s*.046,.009,.049],[.001*s,.009,.05]],.009)
   line(green,[[0,.01,.05+s*.194],[0,.009,.05+s*.083],[0,.009,.05]],.009)
   for(const a of [-1,1]){
      const spiral=Array.from({length:21},(_,i)=>{
       const t=i*.443-PI/2,r=.061-i*.00258
       return [s*(.053+cos(t)*r),.009,.05+a*(.053+r*sin(t))]
      })
      line(0x56735f,spiral,.008,23)
      line(0x93885e,spiral.map(([x,y,z])=>[x,y+.007,z]),.00135,23)
      o(0x648576,...spiral[20],.011,.008,.011)
   }
 }
 const neck=crane?(up?[
  [.255,.649,.058,.06],[.316,.746,.042,.041],[.277,.882,.036,.032],[.24,1.025,.032,.029],[.287,1.153,.025,.029],[.323,1.195,.029,.032]
 ]:[
  [.259,.646,.06,.064],[.369,.675,.046,.047],[.465,.62,.037,.04],[.508,.481,.03,.034],[.502,.338,.027,.032],[.479,.242,.025,.027],[.492,.192,.025,.032]
 ]):[
  [.269,.271,.046,.049],[.335,.353,.034,.037],[.396,.337,.029,.032],[.438,.248,.029,.026],[.448,.134,.024,.027],[.455,.083,.027,.025]
 ]
 shape(0xa8a78d,[...body,...neck],28,68,true)
 const h=up?1.218:crane?.181:.095,k=up?.334:crane?.5:.459,ang=up?.2:crane?-.819:-.696
 const face=(d,n=0,w=0)=>[w,h+sin(ang)*d+cos(ang)*n,k+cos(ang)*d-sin(ang)*n]
 const cranial=(d,n,w,t)=>{const [x,y,z]=face(d,n);return [z,y,w,t,x]}
 shape(crane?0x595e50:light,[cranial(-.061,-.007,.006,.005),
  cranial(-.041,-.002,.029,.031),cranial(-.016,.003,.039,.042),
  cranial(.018,.005,.038,.036),cranial(.045,.002,.026,.023),
  cranial(.067,.002,.009,.01)],20,19)
 if(crane)o(0x744a39,...face(-.004,.037),.022,.008,.034,-ang)
 for(const s of [-1,1]){
    o(0x917956,...face(.019,.011,s*.036),.005,.009,.011,-ang)
    o(0x131612,...face(.019,.011,s*.041),.004,.0075,.0075)
    line(0x756844,[face(.009,.012,s*.039),face(.019,.021,s*.037),face(.03,.012,.036*s)],.0016,7)
    line(0xaaa487,[face(-.038,.003,.031*s),face(.001,.025,.032*s),face(.036,.022,.028*s)],.003)
    o(0x33352d,...face(.066,.008,.021*s),.0017,.0019,.009,-ang)
 }
 const length=crane?.187:.132
 const beak=cranial
 shape(crane?0xb19663:copper,[beak(.028,0,.029,.022),beak(.057,0,.024,.018),beak(length-.018,-.005,crane?.006:.017,.008),beak(length,-.006,.002,.002)],12)
 for(const s of [-1,1])line(deep,[face(.045,-.005,s*.027),face(.085,-.004,s*(crane?.019:.021)),face(length-.013,-.006,s*(crane?.006:.015))],.0018,6)
 if(crane&&!up)line(0xb29262,[face(.166,.035,-.009),face(.177,.023,-.005),face(.182,.005),face(.183,-.017,.004),face(.174,-.035,-.004),face(.163,-.03,-.008)],.004,17)
 const bird=mergeGeometries(parts)
 // Match the published envelope for each feeding posture.
 bird.computeBoundingBox()
 const box=bird.boundingBox
 if(!up)bird.scale(1,(crane?.775:.395)/(box.max.y-box.min.y),(crane?1.01:.915)/(box.max.z-box.min.z))
 bird.computeBoundingBox()
 bird.translate(0,-bird.boundingBox.min.y,0)
 return bird
}
export function addBird(scene,kind,x,y,z,yaw,scale,material){
 if(!birdModels.has(kind))birdModels.set(kind,sculptBird(kind))
 const bird=new T.Mesh(birdModels.get(kind),material)
 bird.position.set(x,y,z);bird.rotation.y=yaw;bird.scale.setScalar(scale)
 bird.castShadow=true;bird.receiveShadow=true
 scene.add(bird)
 return bird
}
