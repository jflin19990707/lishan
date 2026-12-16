// Civil attendants, independently modelled from the K0006 folded-sleeve figure.
// https://bmy.com.cn/impor_collections/426.html . This is a visual analogy only.
// The partial red, black and green decoration and the gathering are conjectural.
import * as T from 'three'
import {sculpt} from './pitSculpt.js'
const {sin,cos,PI,abs,pow}=Math
const rgb=(n,v=1)=>new T.Color(n).multiplyScalar(v).toArray()
const path=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
function official(k){
 const {loft,patch,cord,oval,block,done}=sculpt()
 const coat=rgb([0x475754,0x873d2d,0x444446,0x694338][k]),cuff=rgb([0x334442,0x693a30,0x3d3c40,0x55352b][k])
 const terra=rgb(0x847162),black=rgb(0x2d2929),verm=rgb(0xa3462f),edge=rgb(0xc88a58)
 const skin=rgb([0xb98971,0xb89480,0xbe8d7b,0xab8773][k]),shade=rgb(0x815945),hair=rgb(0x44362f)
 // Rectangular footplate, square-toed shoes, softly folded trousers.
 loft([[.001,.194,.16,0,.014],[.022,.194,.16,0,.014],[.029,.188,.151,0,.014]],terra,16,.23)
 for(let s of [-1,1]){
   const x=s*.088
   const turn=([a,b,c])=>[a+s*.101*c,b,c]
   loft([[.03,.066,.143,x,.028],[.048,.065,.141,x,.028],[.051,.062,.139,x,.028]],black,12,.33,turn)
   loft([[.05,.062,.139,x,.029],[.083,.064,.138,x,.028],[.101,.064,.098,x,-.009],[.122,.057,.08,x,-.014]],terra,12,.5,turn)
   for(let j=0;j<4;j++)cord([[x-.046,.093,.077+j*.017],[x,.101-j*.003,.087+j*.017],[x+.05,.094,.077+j*.017]],.0025,black,5)
   loft([[.092,.071,.077,x,-.015,.69],[.12,.071,.077,x,-.015],[.243,.083,.092,x,-.025],[.383,.087,.097,x,-.022],[.47,.084,.09,x,-.012],[.669,.082,.099,x,0,.65]],rgb(0x434442),14,.69,([a,b,c],u)=>[a,b+.009*sin(u+1),c-.004*cos(5*u+b*4)])
 }
 // Right-closing layered long tunic. The hem falls lower towards the back.
 const drape=([x,y,z],u)=>{
    const g=Math.max(0,1-y)
    return [x,y+g*(.1*cos(u)+.018*sin(3*u)),z+.012*sin(14*u+2*y)*g+.008*g*cos(8*u)]
 }
 loft([[.444,.214,.18,0,-.013,.43],[.45,.217,.184,0,-.015,.84],[.625,.202,.172,0,0,.9],[.786,.177,.153],[.943,.153,.137,0,.01,.76],[1.014,.157,.138,0,.015],[1.128,.163,.14,0,.019],[1.285,.184,.134,0,.015],[1.397,.183,.111,0,.008],[1.44,.156,.092],[1.485,.079,.079]],coat,42,.8,drape)
 for(const [y,d,c] of [[.431,.017,black],[.449,.012,verm],[.484,.004,edge]]){
   loft([[y,.219,.188,0,-.014],[y+d,.219,.188,0,-.014]],c,42,.8,drape,false)
 }
 for(const s of [-1,1])for(let j=0;j<4;j++)cord([[s*(.079+j*.026),.462,.174-j*.012,.001],[s*(.053+j*.031),.632,.174-j*.012,.007],[s*(.043+j*.027),.844,.156-j*.015,.002]],.005,cuff,5)
 loft([[.9,.168,.148,0,.011],[.941,.167,.146,0,.011]],black,22,.75)
 // Small flat pouch at the right hip.
 for(let z of [-.017,.027])cord([[-.168,.927,z],[-.192,.848,z],[-.198,.784,z]],.006,black)
 loft([[.676,.015,.031,-.211],[.69,.022,.045,-.21],[.789,.019,.038,-.199],[.797,.018,.038,-.194]],rgb(0x5d3627),10,.49)
 // Folded arms meet at the waist. Arms and cuffs share an elliptical sleeve section.
 for(const s of [-1,1]){
    const upper=[[.916,.044,.053,.165,.138],[.936,.073,.071,.178,.107],[.963,.088,.089,.183,.092],[1.047,.081,.092,.188,.061],[1.081,.088,.087,.187,.042],[1.139,.074,.081,.185,.023],[1.257,.074,.073,.179,.007],[1.361,.061,.078,.167,-.001],[1.419,.056,.072,.149,.001],[1.449,.032,.059,.119,.004]]
    loft(upper.map(([y,w,d,x,z])=>[y,w,d,s*x,z]),coat,18,.95,([x,y,z],u)=>[x+.003*sin(u*4+y*14),y+.012*cos(u),z])
    const fold=(u,v,r=0)=>{
      const a=u*2*PI,w=.079+.022*v+.0033*cos(29*v+3*sin(a))+r
      const x=.187*(1-v)+.015*s*v
      const z=.117+.109*sin(v*PI/2)
      const y=.992-.079*sin(2.25*v)+.009*sin(2.3*k)
      const ag=.84*(1-v)
      return [s*(x+sin(ag)*w*cos(a)),y+sin(a)*w*(1.16+.048*cos(5*a+v*11)),z+cos(ag)*w*cos(a)]
    }
    patch(24,22,(u,v)=>fold(u,v),(u,v)=>coat.map(c=>c*(.91+.14*cos(29*v+3*sin(u*2*PI)))),true)
    for(const [a,b,c] of [[.739,.994,cuff],[.755,.778,verm],[.894,.913,edge],[.96,1,verm]]){
      patch(24,5,(u,v)=>fold(u,a+(b-a)*v,c===cuff?.002:.004),c,true)
    }
    for(let n=0;n<3;n++)cord([[s*.239,1.073+n*.062,.017,.002],[s*.211,1.031+n*.056,.115,.008],[s*.161,1.01+n*.055,.128,.002]],.005,cuff)
 }
 // Crossed lapels, the gathered inner collar and a pronounced high neck wrap.
 function ribbon(points,width,c){
    patch(2,points.length-1,(u,v,j)=>{const [x,y,z]=points[j];return [x+(u-.5)*width,y,z+.003*sin(u*PI)]},c)
 }
 loft([[1.423,.083,.08],[1.581,.064,.073,0,.024]],skin,18)
 const right=[[.058,1.461,.041],[.065,1.446,.08],[.046,1.407,.121],[.007,1.353,.151],[-.069,1.248,.16],[-.111,1.157,.145],[-.133,1.099,.121],[-.14,1.055,.078]]
 const left=[[-.058,1.461,.046],[-.071,1.436,.096],[-.048,1.396,.122],[-.01,1.349,.149],[.004,1.33,.145]]
 for(const q of [left,right]){
   ribbon(q,.057,black)
   ribbon(q.map(([x,y,z])=>[x,y,z+.005]),.035,verm)
   ribbon(q.map(([x,y,z])=>[x+.015,y,z+.008]),.005,edge)
 }
 for(let i=0;i<3;i++)cord([[.107-i*.02,1.363-i*.067,.13,.002],[.006-i*.018,1.222-i*.075,.169,.007],[-.082-i*.031,1.107-i*.063,.154,.002]],.008,cuff,6)
 loft([[1.432,.096,.089,0,.007],[1.461,.107,.108,0,.019],[1.503,.104,.103,0,.023],[1.528,.077,.078,0,.024]],cuff,22,.89,([x,y,z],u)=>[x,y-.018*cos(u),z+.008*sin(u*4)])
 loft([[1.466,.111,.106,0,.021],[1.481,.111,.11,0,.021]],verm,22,.89,([x,y,z],u)=>[x,y-.021*cos(u),z+.008*sin(u*4)])
 const w=[1.004,.962,1.032,.992][k]
 // The head bows slightly. The spatial subdivision builds temple, cheek and jaw.
 const face=[[1.514,.038,.051,.053,.71],[1.523,.052,.066,.047,.9],[1.541,.064,.079,.035],[1.561,.073,.094,.017],[1.582,.081,.098,.01],[1.6,.084,.101,.005],[1.618,.086,.101,.003,.88],[1.63,.087,.103,.002,.91],[1.64,.086,.105,0,1.03],[1.679,.086,.103],[1.71,.084,.094],[1.734,.059,.079],[1.749,.024,.042]]
 const rise=.028
 loft(face.map(([y,x,d,z=0,v])=>[y,x*w,d,0,z+rise,v]),skin,32,.85,([x,y,z],a,j)=>[x,y,z+Math.exp(-(((abs(x)-.039)/.023)**2))*([0,0,0,0,.005,.006,-.005,-.003][j]||0)])
 loft([[1.577,.006,.006,0,.146],[1.581,.013,.012,0,.148],[1.591,.011,.016,0,.147],[1.616,.01,.012,0,.134],[1.641,.011,.009,0,.126]],skin,10)
 for(const s of [-1,1]){
   oval(s*.087,1.595,.03,.014,.032,.018,skin,10,7,-s*.22)
   oval(s*.095,1.598,.038,.008,.019,.01,shade)
   oval(s*.011,1.583,.148,.0082,.006,.009,skin)
   const line=(t,h,z=0)=>[s*(.035+.021*t)*w,1.619+h*(1-t*t)+.002*t,.128-.0085*t+z]
   patch(8,3,(u,v)=>line(2*u-1,.0045*(v*2-1),sin(v*PI)*.0015),rgb(0xc4a58b))
   oval(s*.035*w,1.618,.13,.0046,.0045,.002,hair,8,5)
   cord(path(9,u=>line(2*u-1,.0045,.001)),.0015,black,4)
   cord(path(9,u=>line(2*u-1,-.0046,0)),.0012,shade,4)
   cord(path(9,u=>[s*(.014+.047*u)*w,1.633+.006*sin(u*2.8)-.003*cos(k),.135-.02*pow(u,1.61),.0041-.0038*u*u]),.004,hair,5)
   if(k!==2)cord(path(9,u=>[s*(.002+.039*u),1.572-(k===2?.006:.012)*pow(u,1.53),.146-.015*u,.002+.0035*sin(u*3.6)]),.004,hair,5)
 }
 for(let s of [-1,1])cord(path(8,u=>[u*.046-.023,1.556+s*.0023,.144-.019*(u-.5)**2,.001+.0024*sin(u*PI)]),.003,rgb(0xa45942),5)
 if(k===3||k===0)cord([[0,1.541,.142,.006],[0,1.528,.141,.008],[0,1.49,.124,.001]],.004,hair)
 loft([[1.55,.072,.048,0,-.019],[1.645,.096,.082,0,-.002],[1.707,.095,.109,0,.02],[1.749,.064,.091,0,.02]],hair,18,.84)
 // Long crown with two gently upturned boards and ties below the chin.
 loft([[1.682,.092,.114,0,.023],[1.7,.095,.119,0,.021],[1.71,.092,.117,0,.021],[1.749,.08,.103,0,.009],[1.762,.062,.099,0,.004]],black,20,.79)
 for(const s of [-1,1]){
   loft([[1.736,.024,.1,.026*s,.009],[1.78,.023,.124,.028*s,-.023],[1.789,.023,.126,.028*s,-.025]],hair,12,.41,([x,y,z])=>[x,y+Math.max(0,.05-z)*.242,z])
   cord([[s*.092,1.699,.04],[s*.092,1.603,.057],[s*.068,1.535,.082],[0,1.5,.117]],.006,black,6)
 }
 const g=done(),pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
    let y=pos.getY(i),x=pos.getX(i),z=pos.getZ(i)
    if(y<1.5)continue
    const a=(.067+.019*k),t=(k-1.5)*.036
    const yy=y-1.51
    pos.setXYZ(i,x*cos(t)+z*sin(t),1.51+yy*cos(a)-z*sin(a),z*cos(a)+yy*sin(a)-x*sin(t))
 }
 g.computeVertexNormals()
 return g
}
export function addOfficials(scene,placements){
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x090705})
 material.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 fired;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n fired=position;')
   s.fragmentShader='varying vec3 fired;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 cell=fract(floor(fired*492.)*vec3(.1031,.103,.0973));
    cell+=dot(cell,cell.yxz+33.33);
    float speck=fract((cell.x+cell.y)*cell.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.21,.138,.087),.086+smoothstep(.975,1.,speck)*.22);
    diffuseColor.rgb*=.918+.157*speck;
   `)
 }
 const form=new T.Object3D()
 for(let k=0;k<4;k++){
    const row=placements.filter((_,i)=>i%4===k)
    if(!row.length)continue
    const group=new T.InstancedMesh(official(k),material,row.length)
    group.name='长冠袖手俑 '+(k+1)
    group.castShadow=group.receiveShadow=true
    row.forEach(([x,z,yaw=0,y=0],i)=>{
      form.position.set(x,y,z);form.rotation.y=yaw
      form.scale.set(1+.032*sin(i*2+k),.982+.017*sin(9*i+4*k),1)
      form.updateMatrix()
      group.setMatrixAt(i,form.matrix)
      group.setColorAt(i,new T.Color().setScalar(.93+.09*cos(i*1.22+k*5)))
    })
    scene.add(group)
 }
}
