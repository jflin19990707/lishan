// A virtual gallery of Qin bronze carriage no. 2, near half life size.
// Axis: vehicular front -X. Measurements in metres. New modelling from profiles.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const {PI,sin,cos,atan2,hypot}=Math
const tau=2*PI, V=(x,y,z)=>new T.Vector3(x,y,z)

function verdigris(base, amount=1){
 const m=new T.MeshStandardMaterial({color:base,roughness:.45,metalness:.27,side:T.DoubleSide})
 const paint={factor:{value:0},color:{value:new T.Color(base)}}
 m.userData.paint=paint
 m.onBeforeCompile=shader=>{
   shader.uniforms.paintWeight=paint.factor
   shader.uniforms.paintColor=paint.color
   shader.vertexShader='varying vec3 localPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPos=position;')
   shader.fragmentShader=`
   uniform float paintWeight;
   uniform vec3 paintColor;
   varying vec3 localPos;
   float bh(vec3 p){
     p=fract(p*.1031);
     p+=dot(p,p.yxz+33.33);
     return fract((p.x+p.y)*p.z);
   }
   float bn(vec3 p){
     vec3 i=floor(p), f=fract(p);
     f=f*f*(3.-2.*f);
     vec3 e=vec3(1.,0.,0.);
     return mix(
       mix(mix(bh(i),bh(i+e.xyy),f.x),mix(bh(i+e.yxy),bh(i+e.xxy),f.x),f.y),
       mix(mix(bh(i+e.yyx),bh(i+e.xyx),f.x),mix(bh(i+e.yxx),bh(i+e.xxx),f.x),f.y),
     f.z);
   }\n`+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float a=bn(localPos*13.)*.4+bn(localPos*53.)*.3+bn(localPos*132.)*.2+bn(localPos*350.)*.1;
   float f=bh(floor(localPos*850.));
   vec3 cu=mix(vec3(.090,.060,.035),diffuseColor.rgb,smoothstep(.24,.47,a));
   cu=mix(cu,vec3(.11,.255,.199),smoothstep(.5,.72,a));
   cu=mix(cu,vec3(.43,.32,.197),smoothstep(.65,.825,a+.035*f));
   vec3 worn=mix(diffuseColor.rgb,cu,${amount.toFixed(2)})*(.84+.31*f);
   vec3 pigment=paintColor*(.91+.10*f+.12*a);
   diffuseColor.rgb=mix(worn,pigment,paintWeight);
   `)
 }
 m.customProgramCacheKey=()=> 'patina'+amount
 return m
}

export function buildBronze(){
 const scene=new T.Scene()
 scene.background=new T.Color('#10121a')
 const bath=new T.HemisphereLight(0xf8e5d3,0xba9a85,1.16)
 scene.add(bath)
 const sun=new T.DirectionalLight(0xffecd5,3.95)
 sun.position.set(-2.8,5.6,3.5)
 sun.target.position.y=1.1; sun.castShadow=true
 sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:.5,far:12})
 sun.shadow.bias=-.00018;sun.shadow.normalBias=.002
 scene.add(sun,sun.target)
 const rim=new T.DirectionalLight(0x9ed3e9,2.45);rim.position.set(1.1,2.25,-3);scene.add(rim)
 const light=new T.PointLight(0xffcf93,2.4,4);light.position.set(1.7,2.2,1.2);scene.add(light)
 const reflected=new T.PointLight(0xffdab0,.75,1.6)
 reflected.position.set(-.22,1.615,.52)
 scene.add(reflected)
 const matte=(color,roughness=.76,metalness=.04)=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide})
 const alloy=verdigris(0x718778),trim=verdigris(0x57615b,.42),iron=matte(0x332d24,.56,.2),gold=matte(0xf4bc54,.29,.48),
       silver=matte(0xc3c3b2,.34,.36),red=verdigris(0x974331,.35),black=matte(0x120f0c,.27),skin=verdigris(0xcaae92,.27),
       cream=verdigris(0xcab992,.36),dark=verdigris(0x3e4e4a,.35),teal=verdigris(0x33625a,.5),ochre=matte(0xb48e57,.57,.16)
 const hoof=verdigris(0x57615b,.42),nostril=verdigris(0x3e4e4a,.35)
 const coat=verdigris(0x899586,.94),blue=verdigris(0x709196,.35)
 const palette=[
   [hoof,0xcfc6b3],[nostril,0xc58472],[coat,0xf5f1e8],[alloy,0xe8dcc2],[blue,0x80b6c2],[trim,0x44565d],[cream,0xded6c2],
   [dark,0x27343e],[skin,0xe6b7a1],[red,0xaa3424],[teal,0x286847]
 ]
 for(const [m,col] of palette)m.userData.paint.color.value.setHex(col)
 const lamp=c=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide})
 let level=.77, shift=0, pool=new Map()
 function add(m,g){
    let queue=pool.get(m)
    if(!queue)pool.set(m,queue=[])
    g.translate(0,level,shift)
    if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
    g.deleteAttribute('uv')
    queue.push(g)
 }
 function finish(casts=true){
   for(const [mat,geos] of pool){
     const mesh=new T.Mesh(mergeGeometries(geos),mat)
     mesh.castShadow=casts;mesh.receiveShadow=true
     scene.add(mesh)
   }
   pool.clear()
 }
 function block(m,x,y,z,w,h,d,rz=0,ry=0){
   add(m,new T.BoxGeometry(w,h,d).rotateZ(rz).rotateY(ry).translate(x,y,z))
 }
 function ball(m,x,y,z,w,h,d,rz=0,rx=0,n=14){
   add(m,new T.SphereGeometry(1,n,Math.max(6,n/2|0)).scale(w,h,d).rotateX(rx).rotateZ(rz).translate(x,y,z))
 }
 function bar(m,a,b,r,r2=r,n=10){
    const u=V(...a),v=V(...b),delta=v.clone().sub(u)
    const g=new T.CylinderGeometry(r2,r,delta.length(),n)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),delta.normalize()))
    add(m,g.translate(...u.lerp(v,.5).toArray()))
 }
 function wire(m,points,r=.003,segments=0,loop=false,sides=7){
   const path=new T.CatmullRomCurve3(points.map(p=>V(...p)),loop)
   add(m,new T.TubeGeometry(path,segments||Math.max(8,points.length*2),r,sides,loop))
 }
 function torus(m,x,y,z,r,tube,rz=0,rx=0,n=48){
   add(m,new T.TorusGeometry(r,tube,8,n).rotateX(rx).rotateZ(rz).translate(x,y,z))
 }
 function cycle(m,x,y,z,rx,rz,r=.003,n=64){
    wire(m,Array.from({length:n},(_,i)=>[x+rx*cos(i*tau/n),y,z+rz*sin(i*tau/n)]),r,n,true)
 }
 function grid(m,u,v,p,flip=false){
   const xyz=[],idx=[]
   for(let i=0;i<=u;i++)for(let j=0;j<=v;j++){
      xyz.push(...p(i/u,j/v))
      if(i&&j){
        const b=i*(v+1)+j,a=b-v-1
        idx.push(...(flip?[a-1,b,a,b,a-1,b-1]:[a-1,a,b,b,b-1,a-1]))
      }
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   geo.setIndex(idx);geo.computeVertexNormals()
   add(m,geo)
 }
 // rings [x, y, z, vertical or X radius, depth radius]
 function sculpt(m,rows,horizontal=false,n=22){
   const center=new T.CatmullRomCurve3(rows.map(v=>V(...v)))
   const shape=new T.CatmullRomCurve3(rows.map((v,i)=>V(v[3],v[4],i*.06)))
   const k=rows.length*3
   let p,sz
   grid(m,k,n,(u,v)=>{
      if(v===0){p=center.getPoint(u);sz=shape.getPoint(u)}
      const d=sz.x*cos(v*tau),z=p.z+sz.y*sin(v*tau)
      return horizontal?[p.x,p.y+d,z]:[p.x+d,p.y,z]
   },!horizontal)
 }
 const signs=[-1,1]
 // Standing horses. Different profiles for the front carpus and hind hock.
 function horse(j){
   const out=Math.abs(j)>1
   shift=j*.355
   const side=Math.sign(j),b=out?.011:-.004,head=out?-.007:.011
   sculpt(coat,[[-1.192,.515,0,.01,.01],[-1.154,.526,0,.106,.094],[-1.08,.532,0,.153,.123],[-.98,.524,0,.16,.128],[-.84,.505,0,.145,.136],[-.71,.511,0,.137,.128],[-.61,.506,0,.122,.108],[-.501,.521,0,.157,.125],[-.392,.5,0,.154,.118],[-.325,.494,0,.121,.091],[-.293,.507,0,.014,.007]],true,34)
   sculpt(coat,[[-1.034,.47,0,.127,.106],[-1.054,.552,0,.159,.121],[-1.092,.641,0,.138,.102],[-1.122,.726,0,.109,.072],[-1.18,.823+head,0,.093,.061],[-1.234,.863+head,0,.074,.061],[-1.248,.891+head,0,.016,.026]])
   // Jaw, forehead, upper lip and lower lip
   sculpt(coat,[[-1.482,.601+head,0,.005,.003],[-1.47,.611+head,0,.038,.044],[-1.448,.625+head,0,.055,.055],[-1.405,.665+head,0,.062,.05],[-1.345,.754+head,0,.068,.053],[-1.302,.781+head,0,.092,.063],[-1.256,.792+head,0,.104,.072],[-1.199,.792+head,0,.083,.054],[-1.156,.808+head,0,.025,.02]],true)
   ball(coat,-1.464,.608+head,0,.058,.034,.055,.79)
   ball(trim,-1.422,.577+head,0,.048,.018,.046,.61)
   ball(coat,-1.405,.579+head,0,.05,.018,.04,.63)
   for(const s of signs){
     // Profile and fitted cheek bands
     ball(coat,-1.28,.749+head,s*.047,.068,.079,.031,.43)
     ball(trim,-1.323,.8+head,s*.056,.031,.019,.012,.29)
     ball(black,-1.326,.798+head,s*.065,.014,.009,.006,.25)
     ball(silver,-1.33,.8+head,s*.071,.003,.002,.001)
     wire(coat,[[-1.348,.803+head,s*.059],[-1.323,.816+head,s*.066],[-1.302,.812+head,s*.065]],.005)
     ball(nostril,-1.478,.624+head,s*.042,.017,.011,.009,.67)
     ball(black,-1.481,.624+head,s*.049,.011,.006,.005,.67)
     sculpt(coat,[[-1.245,.859+head,s*.041,.018,.014],[-1.24,.896+head,s*.047,.023,.013],[-1.257,.935+head,s*.056,.015,.009],[-1.268,.964+head,s*.068,.001,.001]],false,12)
     ball(dark,-1.266,.921+head,s*.051,.004,.034,.008,.35)
     const cheek=[[-1.229,.883+head,s*.05],[-1.252,.827+head,s*.072],[-1.279,.778+head,s*.079],[-1.367,.689+head,s*.058],[-1.442,.602+head,s*.056]]
     wire(iron,cheek,.008)
     wire(gold,cheek.map(([x,y,z])=>[x,y,z+.005*s]),.0055)
     wire(gold,[[-1.38,.717+head,s*.052],[-1.355,.657+head,s*.047],[-1.326,.635+head,s*.039]],.0055)
     wire(gold,[[-1.248,.819+head,s*.071],[-1.21,.704+head,s*.073],[-1.192,.681+head,s*.04]],.0055)
     torus(silver,-1.427,.595+head,s*.062,.02,.003,0,0,16)
     for(const [x,y,z] of [cheek[1],cheek[2],cheek[3],cheek[4]]){
       ball(silver,x,y,z+s*.01,.012,.012,.005)
       ball(gold,x,y,z+s*.015,.006,.006,.002)
     }
     wire(gold,[[-1.232,.878+head,s*.052],[-1.251,.889+head,s*.043],[-1.265,.887+head,0]],.004)
     for(let i=1;i<7;i++){
       const t=i/7
       ball(i%2?silver:gold,-1.279-.088*t,.778+head-.089*t,s*(.085-.021*t),.005,.005,.005,0,0,8)
     }
     // Standing front legs and supporting hindquarters
     const x=-1.043+s*b,z=s*.082
     sculpt(coat,[[x+.006,.022,z,.022,.022],[x-.009,.064,z,.022,.02],[x+.007,.107,z,.026,.023],[x+.011,.14,z,.017,.017],[x+.004,.236,z,.019,.019],[x-.004,.267,z,.032,.023],[x,.286,z,.031,.025],[x+.022,.345,z,.041,.031],[x+.012,.386,z,.063,.036],[x,.458,z,.075,.051],[x-.024,.534,z,.083,.045],[x-.012,.599,z,.017,.02]],false,14)
     const a=-.375-s*b
     sculpt(coat,[[a,.025,z,.023,.019],[a-.01,.058,z,.02,.02],[a+.005,.106,z,.029,.023],[a+.006,.141,z,.018,.017],[a+.021,.233,z,.021,.018],[a+.028,.265,z,.033,.025],[a+.018,.285,z,.037,.028],[a-.036,.329,z,.048,.036],[a-.08,.362,z,.07,.041],[a-.082,.432,z,.101,.055],[a-.072,.512,z*.86,.117,.058],[a-.072,.593,z*.78,.079,.047],[a-.067,.64,z*.55,.025,.027]],false,16)
     for(const X of [x,a]){
       sculpt(hoof,[[X-.022,.001,z,.039,.032],[X-.023,.013,z,.041,.033],[X-.015,.046,z,.031,.026],[X-.013,.056,z,.024,.021]],false,15)
     }
     wire(trim,[[-1.17,.455,s*.062],[-1.08,.431,s*.124],[-.932,.461,s*.127],[-.78,.481,s*.138],[-.612,.491,s*.111],[-.441,.475,s*.133],[-.32,.447,s*.094]],.009)
     for(let i=0;i<11;i++){
        const p=i/10
        ball(i%2?gold:silver,-1.077+p*.294,.434+.05*p,s*(.131+.013*p),.007,.007,.006,0,0,8)
     }
   }
   for(const [x,y,r] of [[-1.276,.832+head,.074],[-1.394,.672+head,.059]]){
      wire(gold,[[x+.005,y-.056,r],[x-.032,y-.012,r*.96],[x-.048,y+.015,0],[x-.032,y-.012,-r*.96],[x+.005,y-.056,-r]],.006)
   }
   // Cropped crest, central forelock, tied and turned tail
   const mane=[[-.94,.679,0],[-.988,.712,0],[-1.062,.821+head,0],[-1.152,.892+head,0],[-1.239,.9+head,0]]
   for(let k=-1;k<=1;k++)wire(hoof,mane.map(([x,y])=>[x,y-.01,k*.011]),.013)
   const crest=new T.CatmullRomCurve3(mane.map(a=>V(...a)))
   for(let i=1;i<17;i++){
     const p=crest.getPoint(i/17)
     wire(hoof,[[p.x-.035,p.y-.052,0],[p.x,p.y-.015,0],[p.x+.006,p.y-.004,0]],.011,4)
   }
   wire(hoof,[[-1.232,.887+head,0],[-1.294,.881+head,0],[-1.327,.849+head,0]],.018)
   sculpt(hoof,[[-.265,.275,.075*side,.002,.002],[-.203,.312,.081*side,.026,.022],[-.219,.366,.067*side,.023,.026],[-.221,.471,.032*side,.03,.035],[-.278,.549,.004,.035,.028],[-.363,.597,0,.033,.026]])
   bar(gold,[-.223,.461,.034*side],[-.23,.479,.03*side],.038,.039,13)
   wire(trim,[[-1.146,.467,.091],[-1.191,.48,0],[-1.146,.467,-.091]],.012)
   for(let k=0;k<7;k++)ball(k%2?gold:silver,-1.205+.003*(k-3)**2,.48,.022*(k-3),.007,.009,.008,0,0,9)
   for(let i=-1;i<=1;i++)torus(i?trim:gold,-.864+i*.009,.518,0,.142,.0035,PI/2,PI/2)
   if(out){
     for(let k=0;k<12;k++){
        const a=tau*k/12
        ball(k%3?ochre:gold,-1.186+.042*cos(a),.692+.042*sin(a),side*.099,.016,.011,.009,a)
     }
     ball(trim,-1.186,.692,side*.107,.036,.036,.012)
     ball(gold,-1.186,.692,side*.118,.018,.018,.008)
   }
 }
 for(const j of [-1.5,-.5,.5,1.5])horse(j)
 shift=0
 // Axle, raised shaft, paired harnesses and reins
 const wx=.882,wy=.318
 bar(dark,[wx,wy,-.66],[wx,wy,.66],.03,.03,20)
 wire(trim,[[-1.085,.711,0],[-.873,.664,0],[-.417,.466,0],[.152,.332,0],[.58,.329,0],[1.37,.329,0]],.03,42,false,16)
 bar(alloy,[-1.046,.712,-.334],[-1.046,.712,.334],.017)
 for(const s of signs){
   bar(silver,[-1.046,.712,.315*s],[-1.046,.712,.341*s],.02)
   wire(red,[[-1.11,.484,.057*s],[-1.035,.68,.097*s],[-1.044,.72,.184*s],[-1.053,.673,.27*s],[-1.126,.491,.314*s]],.019)
   for(const q of [-.134,.134]){
     const z=(.178+q)*s
     bar(ochre,[-1.13,.482,z],[-1.043,.726,(.18+q*.61)*s],.009)
     ball(silver,-1.043,.73,(.18+q*.61)*s,.014,.026,.013)
   }
   wire(iron,[[-1.134,.442,.404*s],[-.985,.427,.387*s],[-.635,.38,.375*s],[.21,.334,.185*s],[.53,.33,.175*s],[.57,.35,.175*s]],.006)
   for(const j of [1,2]){
     const z=(j-.5)*.355*s
     for(const k of signs)wire(iron,[[-1.437,.592,z+.065*k],[-1.257,.594,z+.122*k],[-1.04,.584,z+.139*k],[-.78,.632,z+.12*k],[-.46,.664,z*.9+.066*k],[-.16,.627,z*.62+.056*k],[.226,.677,.067*s+.004*k]],.0025,26)
   }
   block(trim,wx,.347,.298*s,.182,.064,.051)
   const w=.505*s
   torus(trim,wx,wy,w,wy-.019,.019,0,0,96)
   for(const e of signs){
     torus(ochre,wx,wy,w+.014*e,wy-.012,.003,0,0,96)
     torus(red,wx,wy,w+.014*e,wy-.027,.006,0,0,96)
   }
   for(let i=0;i<30;i++){
     let a=i*tau/30
     const p=r=>[wx+sin(a)*r,wy+cos(a)*r,w+s*(r-.1)*.027]
     bar(alloy,p(.046),p(.306),.008,.005,8)
     bar(red,p(.065),p(.081),.0085,.008,8)
     bar(red,p(.275),p(.288),.0059,.0056,8)
     ball(ochre,...p(.3),.008,.008,.021,0,0,8)
   }
   for(const [z,l,a,b,m] of [[.398,.09,.039,.048,alloy],[.488,.062,.05,.051,dark],[.55,.109,.051,.026,alloy],[.654,.032,.028,.022,silver],[.685,.023,.023,.018,gold]])
     bar(m,[wx,wy,z*s],[wx,wy,(z+l)*s],a,b,24)
   for(const [z,r] of [[.481,.047],[.544,.05],[.564,.048],[.629,.033],[.653,.028]])
     torus(gold,wx,wy,z*s,r,.003,0,0,30)
   bar(iron,[wx,.267,.671*s],[wx,.377,.671*s],.0055,.0074)
 }
 // Passenger compartment. Side windows have interlocking lozenge screens.
 function lattice(x,y,z,w,h,front=false){
   const beam=(m,u,v,r)=>{
     const p=([a,b])=>front?[x,y+b,z+a]:[x+a,y+b,z]
     bar(m,p(u),p(v),r,r,6)
   }
   for(const k of signs){
     for(let i=-w-h;i<=w+h;i+=.043){
       const x0=Math.max(-w,-h-i),x1=Math.min(w,h-i)
       if(x1-x0<.001)continue
       beam(trim,[x0,k*(x0+i)],[x1,k*(x1+i)],.0037)
     }
     beam(ochre,[k*w,-h],[k*w,h],.007)
     beam(ochre,[-w,k*h],[w,k*h],.007)
   }
 }
 const cx=.963
 block(alloy,cx,.38,0,.89,.047,.787)
 block(red,cx,.41,0,.86,.016,.731)
 block(dark,cx,.433,0,.77,.022,.652)
 block(ochre,.591,.445,0,.038,.056,.56)
 for(const s of signs){
    const z=s*.39
    block(alloy,cx,.552,z,.88,.296,.021)
    block(trim,cx,.896,z,.88,.082,.021)
    block(trim,cx,.592,z,.898,.024,.043)
    block(ochre,cx,.6,z,.892,.005,.045)
    for(const x of [cx-.306,cx+.306])block(alloy,x,.771,z,.268,.17,.021)
    lattice(cx,.778,.397*s,.175,.083)
    for(const x of [.528,.776,1.15,1.4]){
      block(trim,x,.765,s*.4,.018,.341,.021)
      block(red,x,.774,s*.413,.005,.334,.003)
    }
    for(const h of [.431,.562,.625,.677,.878,.9])block(h===.625||h===.9?ochre:red,cx,h,s*.404,.882,.01,.005)
    // Faded filigree and scroll border. Patterns are an interpretation, not a tracing.
    for(let i=0;i<12;i++){
      const x=.56+i*.073
      wire(i%2===0?red:ochre,[[x-.03,.652,s*.406],[x,.629,s*.406],[x+.03,.652,s*.406],[x,.673,s*.406]],.0035,8,true)
      ball(cream,x,.652,s*.406,.005,.005,.003,0,0,7)
    }
    for(let i=0;i<6;i++){
      const x=.6+i*.145
      for(const q of signs){
        wire(i%2===0?red:dark,Array.from({length:18},(_,k)=>{
          const r=.051-.0023*k, a=k*.52
          return [x+q*(.024+sin(a)*r),.498+q*r*cos(a),s*.403]
        }),.004,22)
      }
    }
    for(const x of [.651,1.269]){
      wire(ochre,[[x-.086,.776,.405*s],[x,.704,.405*s],[x+.086,.776,.405*s],[x,.849,.405*s]],.004,8,true)
      ball(red,x,.776,.405*s,.043,.041,.009)
      torus(ochre,x,.776,.413*s,.022,.003)
    }
    // rear door and hinges
    const z2=s*.274
    block(alloy,1.405,.663,z2,.022,.537,.231)
    block(trim,1.423,.673,s*.157,.028,.54,.026)
    block(teal,1.416,.668,s*.076,.026,.545,.147)
    for(const h of [.453,.563,.828,.915]){
       block(ochre,1.434,h,s*.076,.007,.009,.144)
       block(dark,1.43,h,z2,.015,.025,.22)
    }
    block(red,1.434,.68,s*.015,.008,.535,.02)
    torus(gold,1.455,.648,s*.045,.019,.003,PI/2,PI/2)
    ball(ochre,1.442,.665,s*.045,.014,.009,.009)
    for(const y of [.502,.834])block(ochre,1.441,y,.158*s,.014,.032,.106)
    block(alloy,.526,.756,.275*s,.022,.215,.236)
    block(red,.511,.756,.275*s,.009,.149,.15)
    block(ochre,.501,.756,.275*s,.009,.103,.103,0)
    for(let i=0;i<5;i++){
      const y=.47+i*.086
      wire(i%2===0?red:ochre,[[1.421,y,.198*s],[1.421,y+.037,.281*s],[1.421,y,.36*s],[1.421,y-.037,.281*s]],.003,8,true)
      ball(teal,1.423,y,.281*s,.008,.012,.032)
    }
    for(const e of signs)wire(red,[[1.436,.628+.13*e,.039*s],[1.436,.65+.13*e,.062*s],[1.436,.62+.13*e,.107*s]],.003)
    for(const h of [.49,.846])for(const x of [.132,.182])ball(dark,1.45,h,x*s,.005,.005,.005,0,0,8)
    for(const x of [.63,.842,1.071,1.245]){
      block(ochre,x,.406,s*.402,.017,.034,.008)
      ball(dark,x,.406,s*.408,.006,.006,.004,0,0,8)
    }
 }
 block(alloy,.526,.531,0,.026,.263,.776)
 block(alloy,.526,.911,0,.022,.106,.776)
 lattice(.519,.758,0,.16,.103,true)
 // The driver's front box
 block(iron,.342,.381,0,.366,.05,.36)
 block(alloy,.165,.498,0,.024,.23,.36)
 block(trim,.142,.613,0,.118,.027,.396)
 block(ochre,.083,.613,0,.01,.013,.396)
 for(const s of signs){
    block(alloy,.26,.5,s*.173,.204,.211,.017)
    block(trim,.261,.607,s*.175,.206,.018,.028)
    for(const y of [.422,.577]){
       block(red,.263,y,s*.186,.203,.015,.009)
       block(red,.149,y,s*.084,.017,.014,.181)
    }
    bar(trim,[.374,.389,s*.17],[.374,.656,s*.17],.01)
    ball(silver,.374,.658,s*.17,.016,.018,.016)
    torus(ochre,.257,.5,s*.185,.045,.005,0,0,18)
    wire(red,Array.from({length:20},(_,i)=>{
      const a=i*.478,r=.04-.0017*i
      return [.257+r*cos(a),.5+r*sin(a),s*.187]
    }),.003,22)
    for(let i=0;i<4;i++){
      const z=(.028+i*.043)*s
      wire(ochre,[[.149,.446,z],[.149,.498,z+.018],[.149,.555,z],[.149,.498,z-.018]],.003,8,true)
    }
 }
 // Kneeling charioteer with double collar, hair knot, belted wrap and turned cuffs
 block(iron,.355,.416,0,.238,.02,.236)
 sculpt(blue,[[.407,.436,0,.079,.102],[.422,.47,0,.09,.1],[.415,.556,0,.067,.086],[.394,.653,0,.065,.118],[.4,.704,0,.047,.097],[.399,.731,0,.028,.036]])
 ball(dark,.41,.53,0,.078,.026,.095)
 block(gold,.335,.53,0,.013,.036,.05)
 for(const s of signs){
    ball(blue,.343,.464,.061*s,.124,.047,.045,-.095)
    wire(cream,[[.4,.724,.058*s],[.359,.697,.069*s],[.333,.67,.016*s],[.332,.639,-.048*s]],.011)
    wire(red,[[.4,.73,.052*s],[.358,.704,.063*s],[.329,.678,.016*s],[.327,.647,-.048*s]],.004)
    ball(blue,.351,.582,.123*s,.055,.053,.048)
    ball(blue,.401,.659,.104*s,.046,.052,.045)
    wire(dark,[[.427,.677,.139*s],[.412,.653,.152*s],[.364,.589,.17*s],[.262,.653,.119*s]],.002)
    bar(blue,[.406,.677,.103*s],[.356,.583,.123*s],.042,.05)
    bar(blue,[.356,.583,.123*s],[.256,.655,.081*s],.054,.041)
    bar(dark,[.26,.652,.08*s],[.24,.664,.075*s],.036,.032)
    ball(skin,.224,.676,.071*s,.03,.026,.023,-.28)
    for(let i=0;i<4;i++)ball(skin,.202,.661+i*.009,.072*s,.008,.006,.018)
 }
 bar(skin,[.395,.715,0],[.39,.773,0],.028)
 sculpt(skin,[[.365,.737,0,.027,.025],[.372,.752,0,.041,.041],[.385,.792,0,.058,.052],[.39,.825,0,.054,.051],[.396,.851,0,.027,.031]])
 ball(iron,.411,.816,0,.054,.056,.058)
 ball(iron,.394,.835,0,.056,.032,.054)
 wire(iron,[[.378,.817,.049],[.346,.819,.035],[.337,.82,0],[.346,.819,-.035],[.378,.817,-.049]],.005)
 ball(iron,.428,.845,0,.031,.038,.033)
 block(trim,.409,.857,0,.105,.022,.098,.09)
 block(dark,.438,.882,0,.061,.043,.081,-.15)
 block(red,.415,.878,0,.073,.009,.087,.06)
 ball(skin,.324,.782,0,.01,.021,.008,-.19)
 ball(skin,.321,.773,0,.009,.006,.011)
 ball(skin,.333,.748,0,.006,.011,.015)
 ball(red,.327,.759,0,.004,.002,.014)
 ball(iron,.336,.74,0,.004,.006,.015)
 for(const s of signs){
   wire(iron,[[.327,.8,s*.008],[.331,.804,s*.02],[.341,.806,s*.032],[.349,.802,s*.039]],.002,10)
   wire(iron,[[.323,.767,s*.003],[.326,.766,s*.014],[.332,.759,s*.02]],.002,8)
   ball(cream,.332,.793,s*.02,.005,.003,.011)
   ball(iron,.329,.793,s*.019,.003,.003,.004)
   wire(iron,[[.328,.793,s*.008],[.331,.796,s*.02],[.341,.795,s*.032]],.0015,8)

   ball(skin,.395,.788,s*.051,.013,.016,.008)
   wire(iron,[[.368,.832,.044*s],[.377,.804,.055*s],[.376,.781,.052*s],[.366,.747,.035*s],[.346,.737,.012*s]],.0025)
 }
 // Shallow oval domed roof and paired radial stays
 const mx=.767,rx=.89,rz=.6475
 function roof(r,a,offset=0){
    return [mx+r*rx*cos(a),1.057-.142*(.72*r*r+.28*r**4)+offset,rz*r*sin(a)]
 }
 grid(alloy,32,112,(u,v)=>roof(.0001+.9999*u,v*tau))
 for(let i=0;i<36;i++){
    let a=(i+.5)*tau/36
    wire(trim,Array.from({length:9},(_,k)=>roof(k/8,a,-.006)),.006,18)
    const tip=roof(1,a,-.006)
    ball(ochre,...tip,.012,.01,.012,0,0,9)
    const fn=(r,t)=>roof(r,a+t*tau/36,.003)
    wire(i%2?red:ochre,[fn(.88,0),fn(.922,.45),fn(.959,0),fn(.922,-.45)],.004,8,true)
    ball(teal,...fn(.922,0),.017,.004,.017)
    if(i%2===0){
      const loop=Array.from({length:22},(_,j)=>{
        const a=j*tau/22
        return fn(.458+.195*cos(a),sin(a)*(.48+.252*cos(a)))
      })
      wire(red,loop,.002,25,true)
      wire(teal,Array.from({length:19},(_,k)=>fn(.39+k*.011,cos(k*.431)*.292)),.003,24)
    }
    wire(ochre,Array.from({length:23},(_,k)=>{
      let w=k/22,r=.066*(1-.86*w),a2=w*tau*1.3
      return fn(.794+r*cos(a2),.07+r*5.6*sin(a2))
    }),.003,24)
 }
 for(const [r,m,t] of [[1,trim,.012],[.983,ochre,.004],[.973,red,.005],[.869,red,.006],[.859,ochre,.004],[.716,teal,.007],[.704,ochre,.004],[.162,ochre,.005],[.135,red,.006]]){
   cycle(m,mx,roof(r,0,.003)[1],0,rx*r,rz*r,t,98)
 }
 finish()
 // Virtual exhibition space. No claim is made that this is the original pit.
 level=0
 const slate=matte(0x232429,.61),plinth=matte(0x464338,.78),graphite=matte(0x101314,.62),brass=matte(0xb59159,.3,.6)
 const led=lamp(0xffd69d)
 const patina=verdigris(0x81755d,.14)
 block(slate,0,.323,0,3.46,.64,1.534)
 block(brass,0,.615,0,3.49,.013,1.56)
 block(graphite,0,.67,0,3.588,.08,1.654)
 block(led,0,.708,0,3.597,.01,1.663)
 block(plinth,0,.728,0,3.678,.032,1.76)
 block(brass,0,.746,0,3.681,.006,1.762)
 block(patina,0,.757,0,3.686,.018,1.764)
 block(plinth,0,.766,0,3.357,.008,1.491)
 for(const s of signs){
   block(ochre,0,.77,.789*s,3.481,.002,.004)
   block(ochre,1.74*s,.77,0,.004,.002,1.582)
   for(let i=-16;i<=16;i++)block(brass,.1*i,.771,.796*s,.002,.001,i%5?.011:.025)
 }
 const wall=matte(0x0f1315),wall2=matte(0x151a1b,.62,.23)
 block(graphite,0,-.06,0,13,.11,13)
 for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++)block(i%2===j%2?wall2:graphite,i*.867,-.015,j*.867,.863,.03,.863)
 // Fluted dark backdrop, cove footlights
 for(let i=0;i<144;i++){
    let a=tau*i/144
    block(i%3===1?wall:graphite,5.09*sin(a),2.32,5.09*cos(a),.227,4.72,.09,0,a)
    block(i%9===0?brass:wall2,5.006*sin(a),2.32,5.006*cos(a),.021,4.72,.084,0,a)
 }
 for(const y of [.108,.19,3.88,3.93,4.13]){
    cycle(y===.19||y===3.88?led:brass,0,y,0,4.932,4.932,.009,180)
 }
 for(const r of [2.77,2.83,4.54])cycle(brass,0,.001,0,r,r,.003,160)
 block(graphite,0,4.53,0,12,.21,12)
 for(const r of [1.95,2,2.1,2.7,3.76])cycle(r===2?led:brass,0,4.39,0,r,r,.018,128)
 for(let i=0;i<9;i++){
   const a=i*tau/9
   bar(wall2,[2.55*sin(a),4.41,2.55*cos(a)],[2.55*sin(a),4.16,2.55*cos(a)],.078)
   bar(led,[2.55*sin(a),4.17,2.55*cos(a)],[2.55*sin(a),4.149,2.55*cos(a)],.063)
 }
 finish(false)
 // Soft contact shading remains visible even on low-power renderers.
 function makeCanvas(w,h,draw){
   const c=document.createElement('canvas')
   c.width=w;c.height=h
   draw(c.getContext('2d'),w,h)
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   return map
 }
 const soft=makeCanvas(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#000');g.addColorStop(.31,'#0009');g.addColorStop(.62,'#0004');g.addColorStop(1,'#0000')
    c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 function contact(x,y,z,w,h,opacity=.7){
    let q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({transparent:true,map:soft,opacity,depthWrite:false}))
    q.rotation.x=-PI/2;q.position.set(x,y,z);scene.add(q)
 }
 for(let j of [-1.5,-.5,.5,1.5]){
   const z=j*.355
   contact(-.786,.772,z,1.57,.52,.47)
   for(const x of [-1.06,-.395])for(const s of signs)contact(x,.772,z+.081*s,.221,.16,.87)
 }
 contact(.853,.772,0,2.11,1.58,.76)
 for(const s of signs)contact(wx,.772,.505*s,.69,.146,.95)
 contact(0,.004,0,7.24,3.84,.85)
 // A restrained identification cartouche with the object dimensions.
 function caption(text,small,x,y,z,ang,w){
   const map=makeCanvas(1280,256,(c,width)=>{
     c.fillStyle='#f4d6a6';c.textAlign='center'
     c.font='100px "Songti SC","Noto Serif CJK SC",serif';c.fillText(text,width/2,131)
     c.font='37px Georgia,serif';c.fillStyle='#baa582';c.fillText(small,width/2,220)
   })
   const m=new T.Mesh(new T.PlaneGeometry(w,w/5),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
   m.position.set(x,y,z);m.rotation.y=ang;scene.add(m)
 }
 for(const s of signs){
   caption(s>0?'秦 陵 二 号 铜 车 马':'二 号 铜 车 马  ·  原 彩 推 想',s>0?'Q I N   ·   B R O N Z E   C A R R I A G E   I I':'C O L O U R    S T U D Y',0,.396,.77*s,s>0?0:PI,1.42)
   caption('驷 马 安 车','3.17 m    ×    1.06 m',1.733*s,.398,0,s*PI/2,1.17)
 }
 const at=(x,z,a=0,b=0,h=1.31)=>[x,z,atan2(x-a,z-b),atan2(h-1.62,hypot(x-a,z-b))]
 const narrow=innerWidth/innerHeight<.82,tablet=innerWidth/innerHeight<1.14
 const stops=[
  {name:'驷马安车',at:narrow?at(-3.41,3.073,-.442,.137,1.286):tablet?at(-2.46,3.32,-.21,.13,1.29):at(-1.63,2.46,-.13,.08,1.29),note:'1980 年，封土西侧出土两乘铜车马。这里以虚拟展台单独展示二号安车，通长约 3.17 米、高约 1.06 米，约为实车的一半。'},
  {name:'两服两骖',at:narrow?at(-3.695,.33,-1.158,.04,1.336):at(-2.46,.5,-1.22,.04,1.433),note:'中间为两匹服马，外侧为两匹骖马。可近看金银络饰与缰绳，细部连接方式经过简化。'},
  {name:'御官前室',at:narrow?at(-.37,1.54,.347,0,1.386):at(-.22,1.177,.31,0,1.421),note:'前室窄小，御官跽坐执缰。后室较宽，前面和两侧有窗，后部开门。车身彩绘按纹样类型作示意。'},
  {name:'舆窗与车轮',at:narrow?at(1.189,2.073,.953,.397,1.29):at(1.123,1.58,.953,.397,1.294),note:'两轮各有三十辐。透过轮辐可以看到车轴，车舆上部为菱格窗。铜锈、纹饰和色泽均为视觉推想。'},
  {name:'车后与篷盖',at:narrow?at(3.668,-.701,1.07,0,1.32):at(2.627,-.715,1.204,0,1.35),note:'穹窿状车盖覆盖前后两室，边缘外伸。安车可供坐乘，复原中未假设乘客的身份。'},
  {name:'原彩推想',at:narrow?at(-3.41,-3.073,-.442,-.137,1.286):tablet?at(-2.46,-3.32,-.21,-.13,1.29):at(-1.72,-2.41,-.17,-.11,1.325),note:'走到展台另一侧，铜锈外观会过渡到白马与白底彩绘的推想色。颜色取意于残留颜料，具体色相、纹样与分布为示意。'}
 ]
 return {scene,spawn:stops[0].at,stops,walkable:(x,z)=>hypot(x,z)<4.69&&(Math.abs(x)>1.986||Math.abs(z)>1.027),height:()=>0,update:(seconds,camera)=>{
    if(!camera)return
    const blend=T.MathUtils.smoothstep(-camera.position.z,.75,1.38)
    for(const [m] of palette)m.userData.paint.factor.value=blend
 }}
}
