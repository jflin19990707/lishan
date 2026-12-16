// Bird motifs drawn from the K0007 waterfowl pit, outside the burial enclosure.
// Objects in this scene and their positions inside the tomb are conjectural.
// https://bmy.com.cn/impor_collections/421.html  https://www.bmy.com.cn/impor_collections/422.html
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const birdModels=new Map()
const material=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:30,specular:0xb6a279,emissive:0x110d06})
material.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 metalPoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmetalPoint=position;')
 s.fragmentShader='varying vec3 metalPoint;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec3 k=metalPoint*55.;
 float p=sin(k.x+sin(k.z*2.))+cos(k.y*1.4+k.z)+.7*sin(3.*k.y+2.*k.x);
 float f=fract(sin(dot(floor(metalPoint*950.),vec3(117.,331.,257.)))*246.7);
 diffuseColor.rgb*=.83+.23*f+.055*p;
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.36,1.2,1.5),.82*smoothstep(.95,2.6,p+f*.38));
 `)
}
function sculptBird(kind){
 const crane=kind!=='swan',up=kind==='craneUp'
 const {sin,cos,PI}=Math,parts=[]
 const copper=0xb19965,green=0x669180,dark=0x44544e,edge=0xd2a857,light=0xbab797,deep=0x2c2f2d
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
 function shape(c,sections,radial=16,steps=(sections.length-1)*3){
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
 }
 const y=crane?.62:.234
 shape(light,[
    [-.347,y+.046,.004,.002],[-.294,y+.049,.084,.032],[-.212,y+.028,.117,.083],
    [-.108,y+.01,.133,.121],[.028,y,.146,.135],[.162,y-.01,.13,.126],
    [.222,y-.012,.102,.089],[.265,y,.035,.05],[.274,y,.004,.005]
 ],22)
 for(const s of [-1,1]){
   // Folded wing, overlapping primaries and coverts
   o(copper,s*.102,y+.025,-.031,.057,.098,.211,.09,-s*.106)
   for(let k=0;k<7;k++){
      const t=k/6,fall=crane?.156*t:.045*t
      const z=-.373+.112*t,h=y+.047-.073*t
      shape(k%2?dark:green,[
       [.074-.065*t,h+.019,.012,.009,.137*s],
       [-.095,h+.021,.022,.033,.14*s],
       [-.228,h+.017,.019,.031,(.106+t*.023)*s],
       [z+.017,h-.74*fall,.012,.021,(.04+.057*t)*s],
       [z,h-fall,.002,.002,(.04+.057*t)*s]
      ],8,11)
      line(k%2?copper:light,[[s*.153,h+.018,.042],[s*.161,h+.019,-.08],[(.126+.022*t)*s,h+.015,-.22],[(.053+.057*t)*s,h-.695*fall,z+.025]],.0026,8)
   }
   for(let i=0;i<4;i++)for(let k=0;k<6;k++){
     let a=.127-.062*i+.016*(k%2),h=.077-.025*k
     const u=s*(.166-.035*(a/.175)**2-.024*(h/.081)**2)
     o(k%2?copper:light,u,y+h,a,.011,.018,.044,.11-.084*k,-s*a*.92)
   }
   // Supported on a bronze stand. The crane's toes grasp a pierced casting.
   const x=s*.066,z=.018*s
   o(green,x,y-.103,z,.039,.066,.048)
   shape(dark,[[z+.015,y-.1,.016,.016,x],[z-.028,y*.51,.012,.013,x],[z-.03,y*.46,.015,.014,x],[z+.012,.046,.009,.009,x],[z+.018,.022,.014,.012,x]],10,14)
   o(copper,x,y*.48,z-.03,.014,.018,.015)
   for(let b of [-1,0,1]){
     line(copper,[[x,.023,z+.016],[x+.024*b,.019,z+.06],[x+.05*b,.013,z+.127-.031*Math.abs(b)]],.006,6)
   }
   if(!crane)o(green,x,.015,z+.067,.053,.005,.07)
   line(copper,[[x,.023,z+.019],[x,.02,z-.018],[x+.018*s,.017,z-.046]],.005)
   for(let j=0;j<2;j++){
     add(new T.BoxGeometry(.295,.014,.018).translate(0,.007,s*.142).rotateY(PI/4+j*PI/2).translate(0,0,.05),dark)
   }
   line(green,[[s*.185,.009,.05],[s*.107,.008,.05],[s*.046,.009,.049],[.001*s,.009,.05]],.009)
   line(green,[[0,.01,.05+s*.194],[0,.009,.05+s*.083],[0,.009,.05]],.009)
   for(let a=0;a<2;a++){
      const points=Array.from({length:16},(_,i)=>{
       const t=i*.51,r=.059-i*.0031
       return [s*(.056+cos(t)*r),.009,.043+(a-.5)*.095+r*sin(t)]
      })
      line(green,points,.008,18)
   }
 }
 const neck=crane?(up?[
  [.13,.61,.094,.078],[.255,.649,.058,.06],[.316,.746,.042,.041],[.277,.882,.036,.032],[.24,1.025,.032,.029],[.287,1.153,.025,.029],[.323,1.195,.029,.032]
 ]:[
  [.116,.621,.089,.084],[.259,.646,.06,.064],[.369,.675,.046,.047],[.465,.62,.037,.04],[.508,.481,.03,.034],[.502,.338,.027,.032],[.479,.224,.025,.027],[.497,.166,.025,.03]
 ]):[
  [.151,.205,.086,.079],[.269,.271,.046,.049],[.335,.353,.034,.037],[.396,.337,.029,.032],[.438,.248,.029,.026],[.448,.134,.024,.027],[.455,.083,.027,.025]
 ]
 shape(light,neck,18,32)
 const h=up?1.218:crane?.158:.095,k=up?.334:crane?.5:.459,ang=up?.2:crane?-.89:-.696
 const face=(d,n=0,w=0)=>[w,h+sin(ang)*d+cos(ang)*n,k+cos(ang)*d-sin(ang)*n]
 o(crane?dark:light,...face(0),.04,.042,.067,-ang)
 if(crane)o(0x994934,...face(.006,.033),.025,.011,.036,-ang)
 for(const s of [-1,1]){
    o(edge,...face(.019,.011,s*.036),.006,.011,.012,-ang)
    o(0x131612,...face(.019,.011,s*.041),.004,.0075,.0075)
    o(light,...face(.021,.014,s*.045),.0015,.0015,.0015)
    line(copper,[face(-.038,.003,.031*s),face(.005,.022,.033*s),face(.036,.022,.028*s)],.003)
 }
 const length=crane?.187:.132
 const beak=(d,n,a,b)=>{const [x,y,z]=face(d,n);return [z,y,a,b,x]}
 shape(crane?edge:copper,[beak(.028,0,.029,.022),beak(.057,0,.024,.018),beak(length-.018,-.005,crane?.006:.017,.008),beak(length,-.006,.002,.002)],12)
 for(const s of [-1,1])line(deep,[face(.045,-.005,s*.027),face(.085,-.004,s*(crane?.019:.021)),face(length-.013,-.006,s*(crane?.006:.015))],.0018,6)
 if(crane&&!up)line(copper,[face(.176,.03),face(.183,.005),face(.18,-.018),face(.163,-.028)],.004)
 const bird=mergeGeometries(parts)
 // Match the published envelope for each feeding posture.
 bird.computeBoundingBox()
 const box=bird.boundingBox
 if(!up)bird.scale(1,(crane?.775:.395)/(box.max.y-box.min.y),(crane?1.01:.915)/(box.max.z-box.min.z))
 bird.computeBoundingBox()
 bird.translate(0,-bird.boundingBox.min.y,0)
 return bird
}
export function addBird(scene,kind,x,y,z,yaw,scale=1){
 if(!birdModels.has(kind))birdModels.set(kind,sculptBird(kind))
 const bird=new T.Mesh(birdModels.get(kind),material)
 bird.position.set(x,y,z);bird.rotation.y=yaw;bird.scale.setScalar(scale)
 bird.castShadow=true;bird.receiveShadow=true
 scene.add(bird)
 return bird
}
