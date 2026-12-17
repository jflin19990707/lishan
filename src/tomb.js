import {createRelief} from './relief.js'
import {makeCasket} from './casket.js'
import {createFinishes} from './finishes.js'
import {chamberLens} from './optics.js'
import {addOfficials} from './officials.js'
import {addBird} from './birds.js'
import * as T from 'three'

// Interpretive model. The long side of the 80 × 50 m hypothesis runs east–west.
// Local +Z is east. The display aisle, steps, lighting and furnishings are speculative.
export function buildTomb(asset){
 const scene=new T.Scene(),PI=Math.PI,{sin,cos,abs,pow,max,min}=Math
 let seed=212
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 scene.background=new T.Color(0x101b27)
 scene.fog=new T.FogExp2(0x263442,.022)
 const batches=new Map(),forms=new Map(),helper=new T.Object3D()
 function add(g,m,x,y,z,a=1,b=1,c=1,r=0,rz=0,rx=0){
   if(!batches.has(m))batches.set(m,new Map())
   const pool=batches.get(m)
   if(!pool.has(g))pool.set(g,[])
   helper.position.set(x,y,z);helper.rotation.set(rx,r,rz,'YXZ');helper.scale.set(a,b,c);helper.updateMatrix()
   pool.get(g).push(helper.matrix.clone())
 }
 const cube=new T.BoxGeometry()
 function box(m,x,y,z,w,h,d,ry=0){add(cube,m,x,y,z,w,h,d,ry)}
 function tube(m,x,y,z,rt,rb,h,n=24){
   const k='c'+(rt/rb).toFixed(3)+'_'+n
   if(!forms.has(k))forms.set(k,new T.CylinderGeometry(rt/rb,1,1,n))
   add(forms.get(k),m,x,y,z,rb,h,rb)
 }
 const sphere=new T.SphereGeometry(1,16,12)
 const bead=(m,x,y,z,r)=>add(sphere,m,x,y,z,r,r,r)
 const {material,loaded}=createFinishes(asset)
 function paint(w,h,fn){
   const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
   const g=canvas.getContext('2d');fn(g,w,h)
   const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t
 }
 const meander=paint(1024,128,(g,w,h)=>{
   g.fillStyle='#591911';g.fillRect(0,0,w,h)
   g.fillStyle='#180e0d';g.fillRect(0,12,w,h-24)
   g.strokeStyle='#edbc63';g.lineWidth=4
   for(const y of [4,15,113,124]){g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke()}
   for(let k=0;k<8;k++){
     g.save();g.translate(128*k,0)
     for(let r=0;r<2;r++){
       g.save()
       if(r){g.translate(128,128);g.rotate(PI)}
       g.strokeStyle='#e0a04b';g.lineWidth=5;g.beginPath();g.moveTo(0,25);g.lineTo(82,25);g.lineTo(82,39);g.lineTo(18,39);g.lineTo(18,88);g.lineTo(49,88);g.lineTo(49,54);g.lineTo(34,54);g.lineTo(34,71);g.stroke();g.restore()
     }
     g.fillStyle='#96a986';g.beginPath();g.moveTo(64,45);g.lineTo(72,64);g.lineTo(64,83);g.lineTo(56,64);g.fill();g.restore()
   }
 })
 const floor=material(0x535657,{},'paving')
 const black=material(0x30211b),red=material(0x773122),ash=material(0x766659,{},'stone')
 const gold=material(0xe3ac59,{},'gilt'),jade=material(0x96b5a1,{},'jade')
 const copper=material(0x968464,{},'bronze'),obsidian=material(0x211f20,{},'wood')
 const trim=material(0xe8d3b6,{map:meander,metalness:.29})
 const coal=material(0x242424,{},'stone'),sides=[-1,1]
 const wick=new T.MeshBasicMaterial({color:new T.Color(8,3.25,.46)})
 const flicker={value:0}
 wick.onBeforeCompile=shader=>{
   shader.uniforms.clock=flicker
   shader.vertexShader='uniform float clock; varying float tip;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     tip=position.y*3.97;
     float phase=dot(instanceMatrix[3].xz,vec2(6.21,15.77));
     transformed.x+=tip*tip*(.027*sin(4.7*clock+phase)+.011*sin(10.6*clock+phase));
     transformed.y*=1.+tip*.078*sin(9.54*clock+phase);
   `)
   shader.fragmentShader='varying float tip;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     outgoingLight*=mix(vec3(1.72,2.01,3.3),vec3(.41,.19,.02),tip);
     #include <opaque_fragment>
   `)
 }
 // A soft penumbra at each known support. These complement view-dependent
 // occlusion where the support is hidden behind the vessel or lamp.
 const pool=paint(128,128,g=>{
   const gr=g.createRadialGradient(64,64,0,64,64,64)
   for(const [r,a] of [[0,.85],[.28,.71],[.55,.37],[.81,.079],[1,0]])gr.addColorStop(r,'rgba(0,0,0,'+a+')')
   g.fillStyle=gr;g.fillRect(0,0,128,128)
 })
 const darken=new T.MeshBasicMaterial({map:pool,transparent:true,depthWrite:false,fog:false,opacity:.78})
 const patch=new T.PlaneGeometry(1,1).rotateX(-PI/2)
 function contact(x,y,z,d){add(patch,darken,x,y,z,d,1,d)}
 const beam=new T.DirectionalLight(0xffe7cc,1.13)
 beam.position.set(-10,29,14);beam.castShadow=true
 beam.shadow.mapSize.setScalar(innerWidth<720?1024:2048)
 Object.assign(beam.shadow.camera,{left:-27,right:27,top:38,bottom:-38,near:.5,far:72})
 beam.shadow.camera.updateProjectionMatrix()
 beam.shadow.bias=-.00024;beam.shadow.normalBias=.021
 scene.add(beam,new T.HemisphereLight(0xb5d5f2,0xc38a63,.94))
 function spot(x,y,z,c,intensity,d){
   let l=new T.PointLight(c,intensity,d,1.72);l.position.set(x,y,z);scene.add(l)
 }
 spot(-2.7,8.8,4,0xffd495,73,20);spot(3.9,7.3,-5.2,0xffc184,54,20)
 spot(0,11,18,0x90b3d1,81,28);spot(0,11,-18,0x90b3d1,81,28)
 box(floor,0,-.19,0,50,.36,80)
 const wallZ=[-36,-28,-20,-12,-4,4,12,20,28,36]
 for(let s of sides){
   box(ash,s*25.35,7.4,0,.75,15,80);box(ash,0,7.4,40.3*s,50,15,.65)
   for(let z of wallZ){
     box(black,s*24.8,5,z,.22,8.6,7.8)
     for(let a=0;a<18;a++)box(red,s*24.65,5,z-3.6+a*.423,.19,8.6,.085)
     for(let y of [1,3,7,9])box(gold,s*24.54,y,z,.09,.068,7.9)
     box(red,s*24.51,6,z+3.91,.5,12,.5)
   }
   for(let x=-22;x<=22;x+=4){
     box(black,x,6,s*39.9,3.98,12,.38)
     box(red,x+1.94,6,s*39.65,.22,12,.33)
     for(let a=0;a<9;a++)box(copper,x-1.62+.405*a,7,s*39.68,.12,8,.1)
     for(let y of [1.1,3.1,7,10.9])box(gold,x,y,s*39.52,4,.09,.16)
   }
   for(let z of [-32,-24,-16,-8,0,8,16,24,32]){
     const x=13.95*s
     contact(x,-.004,z,5.03);tube(ash,x,.27,z,1.14,1.31,.56,8);tube(black,x,.84,z,.94,1.03,.69,12)
     tube(red,x,6.05,z,.61,.79,9.99,24)
     for(let y of [1.12,1.38,2.7,8.8,9.86,10.54])tube(gold,x,y,z,.885-y*.017,.885-y*.017,.09)
     for(let y of [2,9.42])tube(trim,x,y,z,.854-y*.017,.854-y*.017,1.04)
     for(let j=0;j<4;j++){
       const span=2.3+j*1.4
       box(j%2?black:red,x,10.77+j*.65,z,span,.54,1.34)
       box(j%2?red:black,x,11+j*.65,z,1.34,.53,span)
       for(let a of sides){
         box(trim,x+a*(span*.5-.38),11.1+j*.65,z,.78,.3,1.42)
         box(gold,x,11.32+j*.65,z+a*(span*.5-.37),1.4,.08,.84)
       }
     }
     box(black,19.8*s,11.78,z,11,.62,.61)
   }
   for(let z of wallZ)box(trim,13.82*s,13.28,z,.45,.62,8)
   box(red,14.02*s,14.15,0,1.35,.84,80)
   box(black,19.15*s,13.91,0,11.75,1.6,80)
   for(let y of [13.65,14.55])box(gold,13.31*s,y,0,.12,.105,80)
   for(let z=-39;z<40;z+=2)box(ash,19.3*s,12.94,z,11.1,.35,.38)
   for(const a of [2.1,2.33,2.64])box(a===2.33?red:gold,s*a,.008,0,a===2.33?.33:.04,.025,79)
 }
 // A painted night sky on a flat timber ceiling. The constellations are diagrammatic.
 const sky=paint(1536,4096,(g,w,h)=>{
   g.fillStyle='#071024';g.fillRect(0,0,w,h)
   function disk(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
   for(let i=0;i<520;i++){
     let y=random()*h,x=w/2+370*sin(y*.003)+random()*420-210,r=40+180*random()
     let gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'#4e92af11');gr.addColorStop(1,'#2c648500')
     disk(x,y,r,gr)
   }
   g.strokeStyle='#c5964e';g.lineWidth=2.8
   for(const y of [0,h*.5,h]){
     for(let r of [126,147,416,432,661,692,700]){g.beginPath();g.arc(w*.5,y,r,0,2*PI);g.stroke()}
     for(let a=0;a<360;a+=2){
       let u=cos(a*PI/180),v=sin(a*PI/180),r=a%10?677:653
       g.beginPath();g.moveTo(w*.5+u*r,y+v*r);g.lineTo(w*.5+u*691,y+v*691);g.stroke()
     }
   }
   for(let i=0;i<11200;i++)disk(random()*w,random()*h,.38+pow(random(),5)*2.3,random()<.7?'#b8cfda':'#ffeab3')
   // A schematic dipper, and contrasting sun and moon discs.
   for(const [x,y,sun] of [[255,2000,true],[1277,2060,false]]){
      disk(x,y,83,'#ab7739');disk(x,y,78,'#18283b')
      disk(x,y,61,sun?'#f5ad4b':'#c0e0ec')
      if(!sun)disk(x-23,y-9,52,'#13223d')
      else for(let i=0;i<18;i++){const a=i*PI/9;disk(x+cos(a)*70,y+sin(a)*70,4,'#feeabc')}
   }
   g.strokeStyle='#ffee99';g.lineWidth=3;g.beginPath()
   for(let [x,y] of [[515,1838],[589,1934],[720,1984],[826,2061],[763,2189],[910,2264],[966,2130],[826,2061]])g.lineTo(x,y)
   g.stroke()
   for(let [x,y] of [[515,1838],[589,1934],[720,1984],[826,2061],[763,2189],[910,2264],[966,2130]])disk(x,y,11,'#ffda89')
   for(let i=0;i<115;i++){
     let x=random()*w,y=random()*h
     g.strokeStyle='#d5bf89bc'
     for(let j=0;j<3+(i%4);j++){
       let nx=x+random()*105-52,ny=y+random()*125-53
       g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();disk(x,y,5.7,'#ffe59c');x=nx;y=ny
     }
     disk(x,y,5.7,'#ffe59c')
   }
 })
 const roof=new T.Mesh(new T.PlaneGeometry(27.1,80),material(0xb7cce9,{map:sky,emissiveMap:sky,emissive:0xb8cde0,emissiveIntensity:.53},'mural'));roof.rotation.x=PI/2;roof.position.y=14.96;scene.add(roof)
 const halo=paint(128,128,g=>{let gr=g.createRadialGradient(64,64,0,64,64,64);for(let [p,c] of [[0,'#ffefba'],[.04,'#ffce6eeb'],[.17,'#ff981150'],[.48,'#ed65061c'],[1,'#fe620000']])gr.addColorStop(p,c);g.fillStyle=gr;g.fillRect(0,0,128,128)})
 const embers=[]
 const spun=new T.LatheGeometry([[.002,0],[.258,0],[.266,.025],[.263,.045],[.202,.056],[.198,.08],[.145,.092],[.086,.164],[.056,.196],[.052,.27],[.034,.63],[.052,.735],[.106,.8],[.151,.836],[.235,.865],[.271,.91],[.288,.982],[.303,1.01],[.301,1.033],[.277,1.042],[.245,.953],[.156,.925],[.001,.915]].map(v=>new T.Vector2(...v)),32)
 const rim=new T.TorusGeometry(1,.033,7,36)
 const fire=new T.LatheGeometry([[.001,0],[.026,.02],[.041,.054],[.036,.11],[.018,.16],[.011,.194],[.001,.252]].map(v=>new T.Vector2(...v)),12)
 const vertices=fire.attributes.position
 for(let i=0;i<vertices.count;i++)vertices.setX(i,vertices.getX(i)+.027*Math.pow(vertices.getY(i)*4,2))

 function lamp(x,z,y=0,h=1){
   add(spun,copper,x,y,z,h,h,h)
   contact(x,y+.024,z,1.08*h)
   for(const [radius,j] of [[.256,.046],[.092,.162],[.071,.259],[.066,.686],[.235,.875],[.3,1.028]]){
     const r=radius*h;add(rim,gold,x,y+h*j,z,r,r,r,0,0,PI/2)
   }
   tube(obsidian,x,y+.958*h,z,.242*h,.23*h,.018*h)
   tube(coal,x,y+1.002*h,z,.014*h,.02*h,.089*h)
   add(fire,wick,x,y+1.026*h,z,h,h,h,x*.6+z)
   embers.push([x,y+1.125*h,z,h*2.75])
 }
 for(let s of sides){
   for(let z=-36;z<=36;z+=4)if(abs(z)>=12)lamp(2.46*s,z)
   for(let z=-32;z<=32;z+=8)lamp(s*12.58,z,0,1.96)
   for(let z=-36;z<=36;z+=8)lamp(s*22.9,z,0,1.76)
 }
 // Raised lacquer enclosure, edged with gilt bands and suspended jade rings.
 for(let i=0;i<4;i++){
   box(i%2?black:ash,0,.19+i*.4,0,11.6-.66*i,.4,14.4-.6*i)
   const edge=i%2?trim:gold,w=11.63-.66*i,d=14.43-.6*i,h=i%2?.087:.027
   for(const side of sides){
     box(edge,side*w/2,.31+i*.4,0,.065,h,d)
     box(edge,0,.31+i*.4,side*d/2,w,h,.068)
   }
 }
 for(let s of sides)for(let i=0;i<10;i++){
   box(black,0,.08+i*.16,s*(10.13-i*.428),4.42,.16,.46)
   box(gold,0,.151+i*.16,s*(10.333-i*.428),4.45,.021,.042)
 }
 for(let s of sides){
   for(let z of [-5.72,-3.42,0,3.42,5.72])lamp(4.02*s,z,1.6,1.19)
 }
 for(let i=0;i<4;i++)box(i%2?red:black,0,1.662+i*.145,0,5.17-.32*i,.15,8.64-.35*i)
 const ring=new T.TorusGeometry(.257,.057,10,36)
 // Four watch platforms frame the rear wall in the reference illustrations.
 // The towers, lacquer panels and paired doors are our own speculative elevation.
 const fresco=paint(1536,448,(g,w,h)=>{
   g.fillStyle='#1b1619';g.fillRect(0,0,w,h)
   const shade=['#743320','#a34828','#c9924e','#d6ac63','#5a7965']
   for(let i=0;i<132;i++){
     const x=random()*w,y=32+random()*(h-55)
     g.strokeStyle=shade[i%5];g.lineWidth=1+random()*3
     g.beginPath();g.moveTo(x-36,y)
     g.bezierCurveTo(x+34,y,x+38,y-42,x+5,y-35);g.bezierCurveTo(x-15,y-30,x+4,y-8,x+11,y-27);g.stroke()
   }
   for(let layer=0;layer<3;layer++){
     g.beginPath();g.moveTo(0,h)
     for(let x=0;x<=w;x+=6)g.lineTo(x,h-112+layer*37+Math.sin(x*.019+layer)*46+Math.sin(x*.031)*17+random()*11)
     g.lineTo(w,h);g.fillStyle=['#80663a','#672311','#171a15'][layer];g.fill()
     g.strokeStyle='#f6cf79';g.lineWidth=3;g.stroke()
   }
   for(let i of [0,1,2]){
     g.save();g.translate(238+i*516,205+18*sin(i));if(i===1)g.scale(-1,1)
     g.lineWidth=7;g.fillStyle=['#923218','#30625b','#923218'][i];g.strokeStyle='#ddad61'
     g.beginPath();g.moveTo(46,-30);g.bezierCurveTo(29,-56,87,-133,71,-141);g.bezierCurveTo(82,-163,117,-148,146,-132)
     g.lineTo(98,-127);g.bezierCurveTo(60,-88,123,-66,94,-17)
     g.bezierCurveTo(52,43,11,42,-43,6);g.bezierCurveTo(-129,-57,-185,88,-227,66)
     g.bezierCurveTo(-125,34,-152,-76,-17,-32);g.closePath();g.fill();g.stroke()
     for(let k=0;k<5;k++){
       g.beginPath();g.moveTo(40-k*9,4);g.quadraticCurveTo(-se(k),-43-k*21,-122+k*6,-70-k*23);g.quadraticCurveTo(-51,-56-k*26,40-k*9,4);g.fill();g.stroke()
       function se(m){return 85-m*30}
     }
     g.fillStyle='#f4d58b';g.beginPath();g.arc(94,-140,4,0,2*PI);g.fill()
     g.restore()
   }
 })
 const mural=material(0xdecbb8,{map:fresco,emissiveMap:fresco,emissive:0x392310},'mural')
 for(const s of sides){
   for(const z of [-32,-16,0,16,32]){
     box(black,s*24.32,4.9,z,.32,4.66,15.63)
     box(mural,s*24.08,4.9,z,.18,4.38,15.45)
     for(const j of sides)box(gold,s*24,4.9+j*2.2,z,.26,.086,15.64)
   }
   box(mural,s*9,8.02,-39.29,16,4.63,.16)
   for(let j of [4.97,11.7]){
     let x=j*s

     // Square battered walls with a timber balcony and two tiers of eaves.
     for(let i=0;i<18;i++)box(i===0?black:ash,x,.127+i*.24,-36.5,4.9-i*.073,.246,4.4-i*.069)
     box(trim,x,4.32,-36.5,4.38,.34,3.87)
     for(let i=0;i<2;i++){
       const y=4.45+i*2.13
       box(black,x,y+.65,-36.5,3.65,1.34,2.8)
       for(let a=-3;a<=3;a++){
         box(red,x+.56*a,y+.63,-34.98,.11,1.45,.16)
         for(let k=1;k<=3&&a<3;k++)box(copper,x+.56*a+.14*k,y+.72,-35.05,.035,.94,.055)
         box(gold,x+.56*a,y+.26,-34.824,.069,.49,.061)
       }
       box(red,x,y+.51,-34.77,3.86,.09,.09)
       box(trim,x,y+1.28,-36.5,4.12,.24,3.76)
       for(let k=0;k<8;k++)box(k===0?copper:obsidian,x,y+1.45+.096*k,-36.5,5.25-.49*k,.115,4.35-.568*k)
       box(gold,x,y+2.23,-36.5,2.09,.103,.152)
       for(let a=-10;a<=10;a++)bead(copper,x+.249*a,y+1.44,-34.291,.078)
     }
   }
   box(red,1.495*s,2.62,-36.17,2.935,5.25,.32)
   for(let i=0;i<10;i++)box(black,s*(.126+i*.297),2.62,-35.997,.019,5.19,.042)
   for(let i of [0,1,2,3])box(obsidian,1.5*s,.32+i*1.52,-35.89,3,.26,.154)
   for(let i=0;i<6;i++)for(let j=0;j<4;j++)bead(gold,s*(.23+.48*i),.32+j*1.52,-35.785,.063)
   bead(copper,s*.48,2.89,-35.85,.206)
   add(ring,gold,s*.48,2.59,-35.68)
   for(let x of [3,7.5,9,13.7])lamp(s*x,-33.27,0,1.5)
 }
 box(trim,0,5.38,-36.24,6.41,.57,1.84);box(black,0,5.85,-36.22,7.15,.51,2.14)
 // The outer case opens only as an interpretive cutaway. No body is represented.
 const cover=makeCasket(scene,{box,tube,add,bead,material,paint,ash,trim,black,red,obsidian,gold,jade,copper,coal})
 const relief=createRelief(scene,{box,ash,gold,black})
 const {bridge}=relief
 // Side galleries and scale models of palaces.
 for(let s of sides){
   for(let z of [-30,-24,24,30]){
     const x=s*8.5
     box(ash,x,.46,z,8.44,.92,5.34);box(trim,x,.91,z,8.51,.28,5.4);box(black,x,1.048,z,8.55,.063,5.44)
     for(let j of [-1,0,1]){
       let cx=x+j*2.76
       for(let t=0;t<(j?1:2);t++){
         let y=1.15+t*1.25
         box(black,cx,y,z,2.5,.18,3.66)
         box(red,cx,y+.36,z,1.68,.76,2.66)
         for(let side of sides){
           for(let k=-2;k<=2;k++){
             box(black,cx+side*.85,y+.42,z+k*.47,.055,.53,.42)
             for(let j=-2;j<=2;j++)box(copper,cx+side*.89,y+.49,z+k*.47+j*.074,.028,.39,.023)
           }
           box(trim,cx+side*1.07,y+.73,z,.085,.145,3.51)
           for(let k=-4;k<=4;k++)box(red,cx+side*1.255,y+.041,z+k*.39,.08,.215,.082)
           box(gold,cx+side*1.255,y+.164,z,.08,.056,3.46)
         }
         for(let side of sides)for(let k=-2;k<=2;k++)tube(gold,cx+side*1.05,y+.39,z+k*.78,.056,.056,.89,8)
         for(let a=0;a<7;a++)box(a===0?copper:coal,cx,y+.8+a*.085,z,2.68-a*.41,.095,3.89-a*.31)
         box(gold,cx,y+1.386,z,.14,.12,2.29)
       }
     }
   }
 }
 // Bronze ritual vessels, lacquer cases and discs in the lateral galleries.
 const boss=new T.SphereGeometry(1,8,6)
 const foot=new T.LatheGeometry([[.001,0],[.062,0],[.067,.016],[.057,.061],[.065,.229],[.078,.26],[.088,.316],[.093,.336],[.094,.383],[.002,.398]].map(v=>new T.Vector2(...v)),14)
 const bowl=new T.LatheGeometry([[.001,.07],[.22,.082],[.363,.13],[.47,.285],[.49,.52],[.525,.57],[.535,.64],[.47,.64],[.442,.53],[.41,.29],[.29,.185],[.001,.15]].map(a=>new T.Vector2(...a)),40)
 spot(17,3.8,1.7,0xffe4b4,61,9);spot(-17,3.8,1.7,0xffe4b4,61,9)
 for(let s of sides)for(let z of [-30,-20,-10,0,10,20,30]){
   const x=s*19.11
   box(black,x,.31,z,2.32,.62,7.1);box(trim,x,.63,z,2.4,.17,7.22);box(black,x,.746,z,2.44,.072,7.32)
   for(let j=-2;j<=2;j++){
     const r=1.12-.13*abs(j),v=z+j*1.39
     if(abs(z)%20===10){
       for(let k=0;k<3;k++){box(k%2?red:black,x,.89+.249*k,v,1.47,.245,1.13);box(gold,x,.991+.249*k,v,1.48,.022,1.14)}
       add(ring,jade,x,1.55,v,1.54,1.54,1.54,0,0,PI/2);continue
     }
     contact(x,.786,v,1.46*r)
     add(bowl,copper,x,.76+r*.25,v,r,r,r)
     for(let k=0;k<3;k++){
       const angle=k*PI*2/3-.21,xx=x+sin(angle)*.29*r,zz=v+cos(angle)*.29*r
       contact(xx,.789,zz,.37*r)
       add(foot,copper,xx,.78,zz,r,r,r)
       tube(gold,xx,.78+.249*r,zz,.073*r,.073*r,.009*r,14)
     }
     for(let k=0;k<24;k++){
       const a=k*PI/12
       add(boss,copper,x+sin(a)*.486*r,.76+r*.646,v+cos(a)*.486*r,r*.021,r*.026,r*.021)
     }
     for(let a of [.43,.54,.609]){
       const radius=a>.58?.55:a>.5?.528:.494
       tube(gold,x,.76+r*(a+.25),v,radius*r,radius*r,.012*r,40)
     }
     tube(trim,x,.76+r*.737,v,.515*r,.491*r,.098*r,40)
     for(let t of sides){
       for(let k of sides)box(copper,x+k*.112*r,.76+1.002*r,v+t*.46*r,.055*r,.28*r,.052*r)
       box(copper,x,.76+1.128*r,v+t*.46*r,.278*r,.055*r,.05*r)
     }
   }
 }
 // Analogies from K0006 and K0007, not find locations.
 const placements=[]
 const birdFinish=material(0xf0eadd,{vertexColors:true,side:T.DoubleSide},'bronze')
 for(let side of sides){
   for(let i=0;i<8;i++){
     let x=side*3.28,z=(21.91+i*1.61)
     for(let t of sides){
       box(black,x,.11,z*t,.88,.22,.83);box(trim,x,.158,z*t,.89,.061,.84);box(ash,x,.241,z*t,.902,.061,.86)
       contact(x,.276,z*t,.76)
       placements.push([x,z*t,-side*1.24,.273])
     }
   }
   for(let z of [-17.7,-14.6,13.41,18.15]){
     const x=3.54*side
     tube(ash,x,.488,z,.65,.725,.59,10)
     tube(copper,x,.791,z,.661,.66,.054,10)
     contact(x,.821,z,.91)
     addBird(scene,z===-14.6?'crane':z===18.15?'craneUp':'swan',x,.821,z,side*(z<0?-.23:-1.7),1,birdFinish)
   }
 }
 addOfficials(scene,placements,material(0xc8c1b7,{vertexColors:true,side:T.DoubleSide},'clay'))
 spot(.8,4.3,25,0xffe4b0,21,10);spot(-2.35,5.9,-31,0xffce8c,69,15)
 spot(.76,5.34,7.44,0xffdda1,15,9)
 // Instanced flames and camera-facing light falloff.
 const sparks=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:halo,opacity:.52,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}),embers.length)
 sparks.frustumCulled=false;scene.add(sparks)
 for(const [m,forms] of batches)for(const [g,transforms] of forms){
   let mesh=new T.InstancedMesh(g,m,transforms.length);transforms.forEach((v,i)=>mesh.setMatrixAt(i,v))
   mesh.castShadow=m!==floor&&m!==wick&&m!==darken;mesh.receiveShadow=m!==wick&&m!==darken;scene.add(mesh)
 }
 const stops=[
 {name:'入室',at:[0,25.5,0,.126],quote:'穿三泉',note:'主墓室仍未发掘。沿着灯火走到中央，抬头是星象，脚下是象征山河的地形。房间采用一种物探解释的估计尺度。'},
 {name:'俯瞰',at:[.2,18.7,0,-.475],eye:12.06,quote:'下具地理',note:'从虚拟高处看两道银色水系绕过中央椁台，远端是宫阙。地貌取意于公开的复原图，水系走向和高台位置均为推想。'},
 {name:'水银江海',at:[6.58,8.75,-2.95,-.293],quote:'以水银为百川江河大海',note:'研究人员曾测得封土上方的汞异常。这里用流动的银光表现古书记述，实际汞量、河道轮廓及流动状态仍未知。'},
 {name:'外椁',at:[-1.87,7.44,-.399,.166],quote:'下铜而致椁',note:'椁是棺外的围护结构。“下铜”有不同解释。这里用漆木、金色边饰和玉环示意，原文未说整个外椁由铜铸成。'},
 {name:'棺椁剖视',at:[2.85,4.92,.54,-.82],eye:9.24,cut:true,quote:'致椁',note:'移去上盖，分辨外椁、内层与漆棺。层数、材质、双凤纹样与随葬玉器均为示意。走动即可返回地面视角并合上椁盖。'},
 {name:'星象',at:[.05,5.76,0,1.117],quote:'上具天文',note:'以北斗、日月和星群表现天文。古书没有留下星图，具体星位、圆环、色彩和顶面构造均为创作。'},
 {name:'百官',at:[1.27,26.87,-1.114,-.207],quote:'宫观百官',note:'冠、交领长襦和袖手姿态取自封土西南 K0006 坑的陶俑。这里借它们表现“百官”，主墓室内是否有同类人俑尚未知。'},
 {name:'水禽',at:[1.91,-14.1,-1.34,-.229],quote:'奇器珍怪',note:'觅食的铜鹤和天鹅取材于 K0007 陪葬坑。将它们置于江海旁是联想，古书未列出具体器物或陈放地点。'},
 {name:'宫观',at:[-.63,-21.55,-1.25,-.162],eye:3.41,quote:'宫观',note:'小型殿阁借鉴地面建筑的灰瓦与朱柱。为呈现古书中的宫观而采用缩景，原有建筑的形制、尺度和数量未知。'},
 {name:'羡门',at:[0,-23.28,0,.162],quote:'闭中羡，下外羡门',note:'羡是通向墓室的通道。文献提及封闭墓道，眼前的门扇、四座阙台和壁画是参照复原图所作的设计。'},
 {name:'礼器',at:[16.03,2.29,-1.2,-.13],quote:'奇器珍怪',note:'沿侧廊可见鼎、玉璧与漆匣。这里借同时期器物类型表现随葬陈设，数量和组合尚无发掘证据。'},
 {name:'灯烛',at:[.58,17.46,-.86,-.155],quote:'人鱼膏为烛',note:'司马迁写到希望灯火长久不灭。“人鱼”所指仍有争议，铜灯造型、数量、光色和今天的状态都无法由文字确定。'}
 ]
 function walkable(x,z){
   if(z< -35.3||z< -33.92&&abs(x)>2.35&&abs(x)<14.52)return false
   if(z< -32.6&&z> -34&&[3,7.5,9,13.7].some(v=>abs(v-abs(x))<.68))return false
   x=abs(x);z=abs(z)
   if(x>2.54&&x<4.05&&z>21.18&&z<33.95)return false
   if(x>=1.93&&x<=12.19&&abs(z-8.76)<.691)return true
   if(x>=23.7||z>=39.05||x<2.45&&z<4.76)return false
   if(x>2.53&&x<11.96&&z>9.44&&z<21.6||x>5.86&&x<11.86&&z<8.08)return false
   if(x>3.95&&x<13.06&&z>20.99&&z<33.08)return false
   if(x>17.56&&x<20.66&&z<34&&abs((z+5)%10-5)<3.96)return false
   if((x<6.07&&z<7.42||x<2.58&&z<10.55)&&!(x<=2.03&&z>=5.1||x<=3.57&&z<=5.98))return false
   if(Math.hypot(x-13.95,(z+4)%8-4)<1.47&&z<35||Math.hypot(x-12.58,(z+4)%8-4)<.79&&z<35)return false
   if(z>10&&Math.hypot(x-2.46,(z+2)%4-2)<.33)return false
   return !(z>2&&Math.hypot(x-22.9,z%8-4)<.69)
 }
 const render=chamberLens(scene,loaded,relief)
 return {scene,render,stops,spawn:stops[0].at,walkable,cutaway(open){if(cover.visible===!!open)relief.invalidate();cover.visible=!open},height(x,z){if(abs(x)>=2.06&&abs(x)<12.19&&abs(abs(z)-8.76)<.691)return bridge(abs(x));return (abs(x)<=2.08||abs(x)<3.72&&abs(z)<6.01)?min(1.6,max(0,(10.42-abs(z))*.373)):0},
 update(t,camera){
   flicker.value=t
   relief.update(t,camera)
   embers.forEach(([x,y,z,r],i)=>{helper.position.set(x,y,z);helper.quaternion.copy(camera.quaternion);helper.scale.setScalar(r*(1+.11*sin(t*7+i*3)+.04*cos(t*11+i)));helper.updateMatrix();sparks.setMatrixAt(i,helper.matrix)})
   sparks.instanceMatrix.needsUpdate=true
 }}
}
