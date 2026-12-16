// One eastern section, opened for study. +Z points east; +X points north.
// Structural references are in sources.json. Intentional gaps admit a virtual visitor.
import * as T from 'three'
import {sculpt,warrior,relief,horse} from './pitSculpt.js'
const {abs,min,max,sin,cos,PI,floor,hypot}=Math
const clamp=(v,a=0,b=1)=>Math.min(Math.max(v,a),b)
function makeClay(rand){
 const n=256,noise=new Uint8Array(n*n*4)
 for(let i=0;i<noise.length;i++)noise[i]=rand()*255
 const tex=new T.DataTexture(noise,n,n,T.RGBAFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=s=>{
   s.uniforms.grit={value:tex}
   s.vertexShader='varying vec3 clayPt;varying vec3 clayObj;varying vec3 clayN;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   clayObj=position;
   vec4 pM=vec4(position,1.);
   clayN=normal;
   #ifdef USE_INSTANCING
      pM=instanceMatrix*pM;
      clayN=mat3(instanceMatrix)*normal;
   #endif
   clayPt=(modelMatrix*pM).xyz;`)
   s.fragmentShader=`varying vec3 clayPt;varying vec3 clayObj;varying vec3 clayN;uniform sampler2D grit;
   vec3 clayNoise(vec3 p,vec3 w){
     return texture2D(grit,p.xy).rgb*w.z+texture2D(grit,p.yz).rgb*w.x+texture2D(grit,p.zx).rgb*w.y;
   }
   `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 weights=abs(clayN)+vec3(.00001);
    weights*=weights;
    weights/=dot(weights,vec3(1.));
    vec3 coarse=clayNoise(clayPt*.017,weights)-.5;
    vec3 fine=clayNoise(clayPt*.126,weights)-.5;
    vec3 silt=clayNoise(clayPt*.83,weights)-.5;
    vec3 c=diffuseColor.rgb;
    float m=1.+dot(silt,vec3(.4,.32,.38))+dot(fine,vec3(.31,.14,.19))+dot(coarse,vec3(.12,.17,.12));
    vec3 ash=clayNoise(clayPt*.042,weights);
    #ifdef USE_INSTANCING
       float wear=clamp((ash.r+fine.g*.37-.75)*3.,0.,1.);
       c=mix(c,c*vec3(1.48,1.61,1.63),wear*.7);
       float dye=step(.096,clayObj.z)*step(.72,clayObj.y)*step(clayObj.y,1.42)*step(clayObj.z,.365);
       c=mix(c,c*vec3(1.51,.47,.32),dye*smoothstep(.27,.54,coarse.g+fine.r)*.88);
       c=mix(c,c*vec3(.47,.96,.84),dye*smoothstep(.28,.56,coarse.b+fine.b)*.75);
    #else
       float layer=fract((clayPt.y+fine.b*.022+coarse.g*.036)*8.7);
       m-=.18*(1.-smoothstep(0.,.14,layer));
       m+=fine.r*.37+coarse.r*.28;
    #endif
    float shelter=1.-.72*smoothstep(10.,17.,-clayPt.z);
    float ao=.51+.49*smoothstep(0.,.49,clayPt.y);
    vec3 shafts=mix(vec3(.71,.8,.93),vec3(1.17,1.07,.88),smoothstep(-.7,.87,sin(clayPt.x*1.19+clayPt.z*.39+clayPt.y*.4)));
    diffuseColor.rgb=c*clamp(m,.18,2.)*shelter*ao*shafts;`)
 }
 return mat
}
export function buildPit(){
 const scene=new T.Scene(),bg=0x1f1c19
 scene.background=new T.Color(bg)
 scene.fog=new T.FogExp2(bg,.048)
 // Low ambient haze beyond the edge of the cutaway.
 const backdrop=new T.Mesh(new T.SphereGeometry(68,32,18),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,
   vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 dir;void main(){
    vec3 d=normalize(dir);
    float t=smoothstep(-.3,.64,d.y);
    vec3 a=mix(vec3(.056,.038,.026),vec3(.0025,.0035,.004),t);
    a+=vec3(.094,.067,.04)*pow(max(0.,dot(d,normalize(vec3(-.59,.53,-1.)))),14.);
    gl_FragColor=vec4(a,1.);
    #include <colorspace_fragment>
   }`
 }))
 backdrop.renderOrder=-2
 scene.add(backdrop)
 let seed=20260302
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const jitter=(s=1)=>(rand()-.5)*2*s
 const mat=makeClay(rand),V=new T.Vector3(),quat=new T.Quaternion(),size=new T.Vector3(),axis=new T.Vector3(0,1,0)
 const matrix=(x,y,z,a=0,w=1,h=w,d=w)=>new T.Matrix4().compose(V.set(x,y,z),quat.setFromAxisAngle(axis,a),size.set(w,h,d))
 const tint=(hex,v=1)=>new T.Color(hex).multiplyScalar(v)
 const earth=tint(0x99785e),brick=tint(0x92897e),wood=tint(0x573d29)
 function mount(obj,cast=true){
   obj.castShadow=cast;obj.receiveShadow=true;scene.add(obj)
   return obj
 }
 function batch(geom,list,cast=true){
   const group=mount(new T.InstancedMesh(geom,mat,list.length),cast)
   list.forEach(([pose,t],i)=>{group.setMatrixAt(i,pose);group.setColorAt(i,t)})
   return group
 }
 function solid(art,c,cast=true){
   const g=art.done(),col=g.attributes.color
   for(let i=0;i<col.count;i++)col.setXYZ(i,col.getX(i)*c.r,col.getY(i)*c.g,col.getZ(i)*c.b)
   mount(new T.Mesh(g,mat),cast)
 }
 const family=Array.from({length:8},()=>[]),cavalcade=[],obstacles=[],spots=[]
 function person(x,z,k,yaw=0){
   const h=.99+jitter(.033),w=1+jitter(.04)
   family[k].push([matrix(x,0,z,yaw+jitter(.08),w,h,1+jitter(.03)),tint([0xb9b1a6,0xb8aa9c,0xb89d85,0xb5a696,0xa89a8d,0xb3a99a][floor(rand()*6)],.97+jitter(.12)),x,z])
   obstacles.push([x,z,.41,.39])
   spots.push([x,z,.56,.53])
 }
 function team(x,z){
   for(let i=-1.5;i<2;i++){
     const X=x+i*.708,Z=z+jitter(.09)
     cavalry(X,Z,i*.039)
   }
 }
 function cavalry(x,z,a){
   cavalcade.push([matrix(x,0,z,a,.989+jitter(.011)),tint(0xb99e86,.98+jitter(.1))])
   obstacles.push([x,z,.39,1.27])
   spots.push([x,z,.55,1.23])
 }
 // Three transverse ranks in the east gallery. Access spaces are interpretative.
 for(let r=0;r<3;r++)for(let i=-34;i<34;i++){
   const x=(i+.5)*.835
   if(abs(x)<.65||abs(abs(x)-5.2)<.59||abs(abs(x)-10.4)<.57)continue
   person(x+jitter(.035),.53+r*1.06+jitter(.05),i===-34||i===33?4:[0,1,6,7][floor(rand()*4)])
 }
 const walls=sculpt(),woodwork=sculpt(),clay=sculpt()
 const wallX=[]
 for(let j=-5;j<=5;j++){
   const edge=abs(j)===5,mid=edge?Math.sign(j)*25.23:j*5.2
   const zH=j===1?-2.96:j===-2?-4.46:j===3?-7.12:j===-4?-9.2:null
   if(zH!==null)team(mid,zH)
   for(let k=0;k<15;k++){
     const z=-1.14-1.13*k
     if(zH!==null&&(j===1||z<zH+2.05)&&z>zH-3.2)continue
     if(edge)person(mid,z,2+k%4,Math.sign(j)*PI/2)
     else{
       const sparse=j===0||j===-1||j===2
       const ranks=sparse&&k<11?[-1.026,1.026]:[-1.012,-.338,.338,1.012]
       for(const offset of ranks){
          const kind=k===0&&j===0?offset<0?4:3:2+floor(rand()*4)
          person(mid+offset+jitter(.016),z+jitter(.042),kind)
       }
     }
   }
 }
 // Ranks use continuous three-level distance switching, batched by pose.
 const groups=family.map((people,k)=>{
   const layers=[warrior(k,true),warrior(k,false),relief(k)].map(g=>{
     const inst=mount(new T.InstancedMesh(g,mat,people.length))
     inst.frustumCulled=false;inst.count=0
     return inst
   })
   return {people,layers}
 })
 batch(horse(),cavalcade)
 let px=1e5,pz=1e5
 function update(t,cam){
   const {x,z}=cam.position
   backdrop.position.copy(cam.position)
   if(hypot(px-x,pz-z)<.2)return
   px=x;pz=z
   for(const {people,layers} of groups){
     for(const inst of layers)inst.count=0
     for(const [M,c,a,b] of people){
       const sq=(x-a)**2+(z-b)**2,inst=layers[sq<12.4?0:sq<113?1:2]
       inst.setMatrixAt(inst.count,M);inst.setColorAt(inst.count++,c)
     }
     for(const inst of layers){
       inst.visible=inst.count>0;inst.instanceMatrix.needsUpdate=true
       if(inst.instanceColor)inst.instanceColor.needsUpdate=true
     }
   }
 }
 // Uneven partial cut through the longitudinal rammed-earth partitions.
 function partition(x,width,l,high=0){
   const w=width/2,steps=110
   const bands=[[-1,-.04,.54],[-1,.08,.69],[-.975,.55,.92],[-.94,.9,.94],[-.851,.992,1.02],[-.516,1,1.1],[0,.98,1.12],[.54,1,1.12],[.839,.992,1.01],[.94,.906,.93],[.969,.57,.9],[1,.082,.73],[1,-.04,.6]]
   const rows=Array.from({length:steps+1},(_,j)=>{
     const z=-l*j/steps
     const h=high||1.03+.18*sin(z*.76+x)+.096*sin(z*2.57+x*3)+.068*sin(3.9*z)+2.11*clamp((-z-8.4)/4.4)+jitter(.082)
     return bands.map(([a,y,c])=>[x+a*w+jitter(.045),y*h+jitter(.04),z+jitter(.048),c*(1+jitter(.11))])
   })
   walls.patch(bands.length-1,steps,(u,v,j,i)=>rows[j][i].slice(0,3),(u,v,j,i)=>rows[j][i][3])
   for(let j of [0,steps])walls.patch(bands.length-1,1,(u,v,k,i)=>[x+(rows[j][i][0]-x)*v,.47+(rows[j][i][1]-.47)*v,rows[j][i][2]*v+(1-v)*(j?-l:0)],.85)
 }
 for(let i=-5;i<=4;i++){
   const x=(i+.5)*5.2
   wallX.push(x)
   partition(x,2,18.5)
   for(let s of [-1,1]){
     const rx=x+s*1.105
     woodwork.block(rx,.081,-8.96,.232,.161,17.89,.76)
     for(let k=0;k<11;k++){
       const z=-.48-1.645*k
       const h=k<6?.19+rand()*.92:3.09
       const r=.14+jitter(.012)
       woodwork.loft([[.105,r,r,rx,z],[h,r*.983,r*.992,rx,z]],.84+jitter(.15),10,1,([a,b,c],u,j)=>[a,b+(j&&k<6?jitter(.094):0),c])
     }
     woodwork.block(rx,3.012,-14.28,.24,.28,8.18,.88)
   }
 }
 for(let j=0;j<34;j++){
   const z=-10.3-j*.249
   woodwork.loft([[-27,.13,.132,0,z],[27,.125,.13,0,z]],1+jitter(.22),10,1,([x,y,q])=>[y,3.296-x,q])
 }
 for(let j=-27;j<=27;j++){
   if(j%5===0)woodwork.block(j,3.46,-14.5,.14,.11,8.1,.84)
 }
 walls.block(0,4.01,-14.77,56,1.14,8.48,.62)
 walls.block(0,2,-18.63,56,4,.3,.71)
 for(const sign of [-1,1]){
   walls.block(sign*27.85,2,-9.5,3.22,4,19,.81)
   walls.block(sign*30,2,6.5,2.78,4,13,.81)
 }
 // Showing the earth on the reed mat and a thin cut at the roof edge.
 const strata=sculpt()
 for(let q=0;q<4;q++)strata.patch(96,1,(u,v)=>[(u-.5)*56,3.426+(q+v)*.04,-10.463+sin(33*u+q*.8)*.027],.72+jitter(.7))
 for(let j=0;j<550;j++)woodwork.block((j-274)*.1,3.439,-10.47+jitter(.042),.085,.022,.41,1.62+jitter(.48))
 for(let j=0;j<4;j++)strata.patch(210,1,(u,v)=>[(u-.5)*56,3.57+(j+v)*.26+.036*sin(u*82+j)+jitter(.025),-10.463+jitter(.028)],.67+jitter(.24))
 strata.patch(126,5,(u,v)=>[(u-.5)*56,4.526+v*.88+(sin(u*61+v)*.11+jitter(.11))*v,-10.482-4*v],.84)
 solid(strata,earth)

 // Floor and the virtual viewing slope beyond the open east edge.
 clay.block(0,-.125,-7.5,57,.172,22.4,.47)
 function height(x,z){return .54*clamp(z-3.74,0,6.6)}
 const tiles=[]
 for(let j=0;j<91;j++)for(let i=-66;i<=65;i++){
   const x=.44*i+.218+.217*(j%2),z=3.64-j*.242
   if(z<-.5&&wallX.some(b=>abs(x-b)<.84))continue
   tiles.push([matrix(x,-.034+jitter(.002),z,jitter(.007),.429+jitter(.003),.066,.232+jitter(.003)),brick.clone().multiplyScalar(.92+jitter(.18))])
 }
 const unit=sculpt();unit.block(0,0,0,1,1,1,1)
 batch(unit.done(),tiles,false)
 for(let i=0;i<2;i++){
   const a=i?10.34:3.714,b=i?13:10.34
   clay.patch(1,1,(u,v)=>[(u-.5)*56,height(0,b+(a-b)*v)-.007,b+(a-b)*v],.94)
 }
 for(let j=0;j<49;j++){
   const z=3.78+j*.168
   woodwork.block(0,height(0,z)-.036,z,55,.078,.043,1.56)
 }
 walls.block(0,4.1,13.66,56,8,1.42,.73)
 for(let s of [-1,1])for(let j=0;j<21;j++){
   const z=3.93+j*.43
   woodwork.block(s*16.22,height(0,z)+.161,z,.26,.456,.422,.96)
 }
 solid(walls,earth);solid(woodwork,wood);solid(clay,brick,false)
 const fragments=[],pebble=sculpt()
 pebble.loft([[0,.98,.85],[.62,.76,.884],[1,.41,.49,.27,.1]],1,6,.7,([x,y,z])=>[x+jitter(.14),y+jitter(.13),z+jitter(.14)])
 for(let i=0;i<2500;i++){
   const x=wallX[floor(rand()*wallX.length)],z=-rand()*12,r=.016+rand()**2*.078
   fragments.push([matrix(x+(rand()<.5?-1:1)*(1+rand()*.52),.002,z,jitter(PI),r,r*(.33+rand()),r*(.5+rand())),earth.clone().multiplyScalar(.86+jitter(.46))])
 }
 batch(pebble.done(),fragments,false)
 // Soft contact shadows are independent of the moving viewer.
 const contact=new T.ShaderMaterial({transparent:true,depthWrite:false,
   vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 vUv;void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.06,.038,.023,.81*pow(max(0.,1.-r*r),2.));}'})
 const marks=new T.InstancedMesh(new T.PlaneGeometry(2,2).rotateX(-PI/2),contact,spots.length)
 spots.forEach(([x,z,w,d],i)=>marks.setMatrixAt(i,matrix(x,.003,z,0,w,1,d)))
 scene.add(marks)
 const sun=new T.DirectionalLight(0xffe1bf,4.16),fill=new T.DirectionalLight(0xadccf2,.96)
 fill.position.set(-6,4,-6)
 sun.position.set(-12,17,5);sun.target.position.set(0,0,-4.5)
 sun.castShadow=true
 const sh=sun.shadow
 sh.mapSize.set(2048,2048);sh.bias=-.00014;sh.normalBias=.008
 Object.assign(sh.camera,{left:-16,right:16,bottom:-15,top:15,near:.2,far:62});sh.camera.updateProjectionMatrix()
 const ambient=new T.HemisphereLight(0xe1ecff,0xaf8c72,1.29)
 scene.add(sun,sun.target,fill,ambient)
 const dust=[]
 for(let i=0;i<1110;i++)dust.push(jitter(20),rand()*6,-2+jitter(8))
 const specks=new T.BufferGeometry()
 specks.setAttribute('position',new T.Float32BufferAttribute(dust,3))
 scene.add(new T.Points(specks,new T.PointsMaterial({color:0xffdea7,size:.009,transparent:true,opacity:.36,depthWrite:false})))
 function walkable(x,z){
   if(z>11.78||z< -15.9||abs(x)>15.87)return false
   if(z<.28&&wallX.some(a=>abs(x-a)<1.46))return false
   if(z>3.4)return true
   for(const [a,b,r,d] of obstacles)if(abs(a-x)<r&&abs(b-z)<d)return false
   return true
 }
 const stops=[
   {name:'东端俯瞰',at:[.05,9.78,.015,-.292],note:'一号坑在陵园以东，与地宫分开。十道夯土隔梁分出十一条过洞。这里仅展示东段，坡面和通行空隙为虚拟游览增设。'},
   {name:'前列陶俑',at:[.46,4.21,-.51,-.26],note:'东端长廊内有三排面东的陶俑。可近看发髻、衣襟与绑腿。陶俑原施彩绘，此处以灰陶为主，色痕为示意。'},
   {name:'过洞甲俑',at:[-.49,.014,.437,-.14],note:'中间九条过洞宽约 3.2 米，地面铺青砖。这里按出土俑的服饰特点塑造，人物、姿态及排列均作概括。'},
   {name:'四马一组',at:[5.25,.054,.045,-.218],note:'挽车的陶马通常四匹成组。参考故宫藏品的体量，塑出短鬃、立耳和收束的尾部。此处仅复原马群。'},
   {name:'棚木断面',at:[0,-7.5,.05,.04],note:'原来的坑内净高约 3.2 米。立柱托住枋木，上面密排棚木，再铺席覆土。此处以局部揭顶的方式展示结构。'}
 ]
 const spawn=stops[0].at
 return {scene,spawn,stops,walkable,update,height}
}
