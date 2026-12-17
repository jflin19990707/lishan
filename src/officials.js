// Civil attendants, independently modelled from the K0006 folded-sleeve figure.
// https://bmy.com.cn/impor_collections/426.html . This is a visual analogy only.
// The partial red, black and green decoration and the gathering are conjectural.
import * as T from 'three'
import {sculpt} from './pitSculpt.js'
const {sin,cos,PI,abs,pow}=Math
const rgb=(n,v=1)=>new T.Color(n).multiplyScalar(v).toArray()
const path=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
const ridge=(t,w)=>Math.exp(-(t*t)/(w*w))
const clamp=t=>Math.max(0,Math.min(1,t))
const tint=(c,m)=>c.map(x=>x*m)
function official(k){
 const {loft,patch,cord,oval,done}=sculpt()
 const coat=rgb([0x4d5b58,0x804c39,0x565455,0x685246][k]),cuff=rgb([0x334442,0x693a30,0x3d3c40,0x55352b][k])
 const terra=rgb(0x847162),black=rgb(0x2d2929),verm=rgb(0x894831),edge=rgb(0xb4845e)
 const skin=rgb([0xae8870,0xb7967c,0xc0947d,0xab856f][k]),shade=rgb(0x815945),hair=rgb(0x44362f)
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
 // Right-closing long tunic. Broad folds flow into the belt and the hem.
 const ribs=[
   [.472,.209,.18,-.01],[.479,.212,.181,-.011],[.507,.209,.18,-.01],
   [.541,.207,.177,-.007],[.625,.202,.172,0],[.712,.19,.163,0],[.786,.177,.153,0],
   [.876,.161,.146,.007],[.91,.153,.14,.01],[.943,.151,.136,.01],
   [1.012,.163,.136,.016],[1.096,.167,.14,.018],[1.132,.17,.139,.018],[1.17,.174,.138,.019],
   [1.238,.18,.135,.016],[1.291,.184,.131,.015],[1.335,.185,.125,.012],
   [1.381,.183,.115,.009],[1.404,.18,.107,.005],[1.44,.151,.092,0],[1.477,.079,.079,0]
 ]
 const drape=([x,y,z],a)=>{
   const g=clamp((1-y)*1.83),bias=.48*k
   const vertical=sin(12*a+3*y+bias)+.58*sin(15*a-2*y-bias)+.33*cos(8*a-5*y+k)
   const lower=g*(.008*vertical+.003*cos(16*a+3*y))
   const chest=ridge(y-1.23,.186)*clamp(cos(a)*2)
   const diagonal=sin((y-x*.96)*51+bias+4*x*x)+.46*sin((y-x*1.26)*88-3*bias)
   return [x+lower*sin(a),y+g*(.041*cos(a)+.009*sin(3*a+bias)),z+lower*cos(a)+.008*chest*diagonal]
 }
 loft(ribs.map(([y,w,d,z])=>[y,w,d,0,z,.98-.31*ridge(y-.914,.13)-.2*ridge(y-.477,.02)]),coat,36,.82,drape,false)
 for(const [y,d,c] of [[.469,.017,black],[.486,.009,verm],[.507,.004,edge]]){
   loft([[y,.213,.183,0,-.01],[y+d,.213,.183,0,-.01]],c,36,.82,drape,false)
 }
 // Rolled lower edge turns inside the garment, avoiding a flat cap.
 loft([[.47,.213,.183,0,-.01],[.473,.196,.164,0,-.01],[.574,.175,.151,0,-.01]],black,36,.82,drape,false)
 loft([[.897,.166,.148,0,.011],[.903,.169,.15,0,.011],[.939,.167,.149,0,.011],[.945,.164,.147,0,.011]],black,20,.76,null,false)
 // K0006 right hip implements. The exact suspension details are interpretive.
 // https://www.bmy.com.cn/news/news/980.html
 for(let z of [-.017,.027])cord([[-.163,.927,z],[-.188,.848,z],[-.195,.784,z]],.005,black)
 loft([[.676,.015,.031,-.208],[.69,.022,.045,-.207],[.789,.019,.038,-.199],[.797,.018,.038,-.194]],rgb(0x5d4033),10,.49)
 loft([[.774,.021,.041,-.201],[.783,.021,.041,-.2]],black,10,.49,null,false)
 const sheath=rgb(0x615242)
 cord([[-.153,.928,.061,.009],[-.184,.835,.079,.012],[-.202,.729,.094,.012],[-.211,.64,.11,.006]],.011,sheath,7)
 cord([[-.177,.853,.075],[-.192,.846,.085],[-.201,.847,.04]],.004,black,5)
 // The left cuff overlaps the right. Non-uniform rows follow the painted bands
 // so that the borders and the folds have a single continuous surface.
 const sleeveRows=[0,.071,.12,.17,.218,.29,.35,.43,.488,.549,.58,
    .626,.687,.724,.728,.751,.756,.773,.779,.822,.879,.889,.901,.913,.919,.949,.956,.988,1]
 for(const s of [-1,1]){
   const upper=[[.916,.044,.053,.165,.138],[.936,.073,.071,.178,.107],[.963,.084,.089,.183,.092],[1.047,.078,.092,.188,.061],[1.081,.086,.087,.187,.042],[1.139,.074,.081,.185,.023],[1.257,.074,.073,.179,.007],[1.361,.061,.078,.167,-.001],[1.419,.056,.072,.149,.001],[1.439,.043,.059,.117,.004],[1.454,.014,.032,.096,.006],[1.448,.002,.008,.085,.006]]
   loft(upper.map(([y,w,d,x,z])=>[y,w,d,s*x,z]),coat,16,.95,([x,y,z],a)=>{
     const dent=.009*sin(4*a+17*y+k)*ridge(y-1.138,.116)
     return [x+dent*sin(a),y+.013*cos(a)+.006*sin(2*a+4*y),z+dent*cos(a)]
   },false)
   const ripple=(a,v)=>cos(v*(20+k)+2*sin(a+.5*s)+.6*sin(4*a+5*v+k))+.29*cos(34*v-3*sin(a))
   patch(16,sleeveRows.length-1,(u,_,j)=>{
     const v=sleeveRows[j],a=u*2*PI
     const w=.078+.02*v+(1-v**4)*(.005*ripple(a,v)+.004*cos(a*3+v*5))+.002*s*v
     const x=.186*(1-v)+.011*s*v-.005*v**9
     const z=.105+(.092+.008*sin(1.9*k))*sin(v*PI/2)
     const y=.994-.091*sin(2.28*v)+.018*sin(2.3*k)+s*(1-v)*.012*cos(k)
     const ag=.78*(1-v)
     return [s*(x+sin(ag)*w*cos(a)),y+sin(a)*w*(1.12+.042*cos(5*a+v*11)),z+cos(ag)*w*cos(a)]
   },(u,_,j)=>{
     const v=sleeveRows[j]
     const c=v<.726?coat:v>.952||v>.752&&v<.775?verm:v>.89&&v<.915?edge:cuff
     return tint(c,.86+.156*ripple(u*2*PI,v)+.066*sin(PI*v)-.13*ridge(v-.99,.055))
   },true)
 }
 // The lapel and its edging follow the chest's depth at each point.
 const lapel=(x,y)=>{
   let i=1
   while(i<ribs.length-1&&ribs[i][0]<y)i++
   const a=ribs[i-1],b=ribs[i],v=clamp((y-a[0])/(b[0]-a[0]))
   const mix=j=>a[j]+(b[j]-a[j])*v
   const angle=Math.asin(Math.sign(x)*clamp(abs(x)/mix(1))**(1/.82))
   return drape([x,y,mix(3)+mix(2)*cos(angle)**.82],angle)[2]
 }
 for(const side of [-1,1]){
   const us=[-.5,-.38,-.34,-.30,-.235,.22,.28,.41,.5]
   const cs=[black,black,edge,edge,verm,verm,black,black,cuff]
   patch(us.length-1,side>0?16:7,(_,v,j,i)=>{
     const t=1-v,x=side*(.071-.218*pow(t*(side>0?1:.393),1.16))+.048*us[i]+.003*sin(k+11*t)
     const y=1.458-t*(side>0?.415:.154)
     const z=lapel(x,y)+(side>0?.009:.003)+.005*cos(PI*us[i])-(side>0?.018:.008)*ridge(t-1,.058)
     return [x,y,z]
   },(u,v,j,i)=>cs[i])
 }
 loft([[1.423,.075,.077],[1.573,.064,.073,0,.024]],skin,16)
 const collar=([x,y,z],a)=>[x,y-.023*cos(a)+.01*sin(2*a+k*.12),z+.004*sin(4*a)]
 loft([[1.421,.091,.089,0,.007,.83],[1.453,.104,.101,0,.018],[1.479,.106,.104,0,.023],[1.502,.101,.099,0,.021],[1.519,.086,.082,0,.021,.79],[1.526,.077,.075,0,.021,.68],[1.523,.063,.066,0,.021,.61],[1.505,.052,.055,0,.018,.54]],cuff,19,.87,collar,false)
 loft([[1.446,.108,.106,0,.018],[1.455,.108,.106,0,.019]],verm,19,.87,collar,false)
 // Model in millimetres here. The nose, zygoma, chin and mouth share the
 // cranial surface. The smaller incised details follow the same depth field.
 const width=[1.015,.95,.992,1.042][k],jaw=[1.03,.94,.90,1.09][k]
 const nose=[1.08,.98,.90,1.04][k],brow=[.84,1.03,.71,1.11][k]
 const chin=[2,4,-1,3][k],gaze=[.5,-.9,1.4,-.2][k]
 const mm=(x,y,z)=>[.001*x,.001*y,.001*z]
 const profile=[
   // height, half-width, front, back
   [1509,24,111,42],[1514,35,127,27],[1521,45,135,15],[1528,55,137,2],
   [1536,61,135,-13],[1544,66,132,-26],[1554,70,135,-43],[1568,74,135,-56],
   [1580,78,132,-67],[1591,81,129,-72],[1604,84,126,-76],[1615,85,124,-78],
   [1630,84,125,-79],[1641,83,127,-78],[1656,83,126,-76],[1678,82,124,-72],
   [1698,79,119,-65],[1719,70,108,-59],[1737,53,93,-43],[1751,13,51,6]
 ]
 function section(y){
   let i=1
   while(i<profile.length-1&&profile[i][0]<y)i++
   const a=profile[i-1],b=profile[i],u=clamp((y-a[0])/(b[0]-a[0]))
   const mix=j=>a[j]+(b[j]-a[j])*u
   return [mix(1)*width*(1+(jaw-1)*ridge(y-1546,40)),mix(2)+chin*ridge(y-1526,18),mix(3)]
 }
 const eyeY=1616+[1,0,1,-1][k],eyeX=[34,33,34,36][k]
 const mouthY=1556+[0,1,2,-1][k]
 const lipLine=x=>mouthY+[2,-1,2,-2][k]*(x/26)**2+.91*ridge(abs(x)-6,4)+.65*sin(x*.132+k)
 function depth(x,y,sec=section(y)){
   const [w,f,b]=sec
   const d=abs(x),t=Math.min(1,d/w)
   const e=d-eyeX,h=y-eyeY
   const crease=d-19-.46*(1578-y)
   let dz=7*ridge(d-47,21)*ridge(y-1598,15) // cheek and hollow below it
   dz-=3.7*ridge(d-46,13)*ridge(y-1564,19)
   dz+=4.6*ridge(d-13,19)*ridge(y-1564,20)
   dz-=2.5*ridge(crease,3.9)*ridge(y-1566,k===2?8:17)
   dz+=7.1*brow*ridge(e,27)*ridge(h-17+.07*e,8)
   dz-=7.3*brow*ridge(e,21)*ridge(h,8.7)
   dz-=1.8*ridge(e,16)*ridge(h+10+.09*e,2.6)
   dz+=2.3*ridge(e,13)*ridge(h+8,5)
   // Nasal bridge widens into a rounded tip and paired alae.
   dz+=nose*(17.6*ridge(d,10)*ridge(y-1604,27)+15.1*ridge(d,11)*ridge(y-1589,8.6)
       +12*ridge(d-12,7)*ridge(y-1586,6.8)-3.8*ridge(d-19,4)*ridge(y-1587,7))
   dz+=1.4*(ridge(d-4,3)-ridge(d,3))*ridge(y-1570,7)
   const lip=y-lipLine(x)
   dz+=(4.4*ridge(lip-3,3.7)+5.7*ridge(lip+3.6,3.6)-1.8*ridge(lip,1.4))*ridge(d,19)
   dz-=2.7*ridge(d-24,4)*ridge(lip,5)
   dz+=1.7*ridge(d,19)*ridge(y-1531,9)
   const arc=Math.sqrt(Math.max(0,1-t**2.48))
   return (f+b)*.5+((f-b)*.5+dz)*arc
 }
 // Densify the front around the eyelids, lips and nose only.
 const levels=[1509,1514,1521,1528,1536,1544,1549,1552,1555,1557,1559,1562,1565,1570,1576,1580,1583,1586,1589,1592,1595,1599,1603,1607,1610,1613,1616,1619,1622,1626,1630,1635,1641,1651,1663,1678,1698,1719,1737,1751]
 const front=34
 let swatch
 patch(front+8,levels.length-1,(u,v,j,i)=>{
   const y=levels[j],sec=section(y),[w,f,b]=sec
   if(i>front){
     const a=PI*(i-front)/8
     swatch=tint(skin,.75)
     return mm(w*cos(a),y,(f+b)*.5-(f-b)*.5*sin(a))
   }
   const t=2*i/front-1,x=w*t*(.76+.24*t*t),d=abs(x)
   const dark=.32*ridge(d-eyeX,22)*ridge(y-eyeY,8)+.31*ridge(d,19)*ridge(y-1579,4)
        +.19*ridge(d,22)*ridge(y-1546,4)+.16*ridge(d-22,6)*ridge(y-1568,13)
   const lip=ridge(y-lipLine(x),4)*ridge(d,21)
   swatch=skin.map((c,i)=>c*(1-dark)*(.94+.06*ridge(y-1598,17))*(1-(i?.33:.12)*lip))
   return mm(x,y,depth(x,y,sec))
 },()=>swatch,true)
 // The painted iris is recessed between clay eyelids, with no white eyeball.
 for(const s of [-1,1]){
   const hw=[17,16.6,17.5,16.2][k],up=[4.1,4.8,5.1,3.9][k]
   const eyePoint=(t,q=0,offset=0,lift=0)=>{
     const x=s*(eyeX+hw*t),h=(1-t*t)
     const y=eyeY+[1.2,2.1,2.3,.55][k]*t+q*h+offset+s*.43
     return mm(x,y,depth(x,y)+h*(3.95-abs(q)*.44)+lift)
   }
   patch(12,4,(u,v)=>eyePoint(s*(2*u-1),-3.4+v*(3.4+up),0,.48),
     (u,v)=>tint(skin,.84+.07*sin(v*PI)))
   patch(7,4,(u,v)=>{
     const x=(u-.5)*9.2+gaze,t=s*x/hw
     return eyePoint(t,(v*2-1)*3.48*Math.sqrt(Math.max(.12,1-(2*u-1)**2)),0,1.51)
   },tint(hair,.73))
   for(const [q,off,lift,r,c] of [[up,.22,1,1.24,tint(shade,.69)],[up,1.7,.37,1.58,skin],
     [up,4.1,.09,.69,tint(shade,.92)],[-3.4,-.23,.73,1.06,tint(skin,.82)]]){
     cord(path(9,u=>[...eyePoint(u*2-1,q,off,lift),r*.001*(.43+.57*sin(u*PI))]),.001,c,4)
   }
   // Rounded ears, helix folds and nostril cuts.
   oval(s*.084*width,1.595,.024,.014,.030,.017,skin,9,6,-s*.21)
   oval(s*.093*width,1.598,.034,.008,.018,.008,shade,8,5,-s*.17)
   cord(path(9,u=>{const a=3.88*u-1.32
     return mm(s*width*(91+8*cos(a)+3*sin(a)),1597+24*sin(a),36+5*cos(a))}),.0027,skin,5)
   cord(path(6,u=>mm(s*(6+10*u),1582+1.8*sin(u*PI),depth(6+10*u,1582+1.8*sin(u*PI))+.6)),.0015,tint(shade,.74),5)
   // Tapered relief with slight undulations rather than a solid eyebrow bar.
   patch(11,3,(u,v)=>{
     const a=s>0?u:1-u,x=s*(12+53*a)
     const y=1632+6*sin(a*PI*.97)-[4,2,6,3][k]*a+(v-.5)*(4.8+3*sin(5*a))+.8*sin(6*a+k+s)
     return mm(x,y,depth(x,y)+.45+1.75*sin(v*PI))
   },(u,v)=>tint(hair,1.61+.64*cos(u*9)+2.2*abs(v-.5)))
   if(k!==2){
     patch(12,5,(u,v)=>{
       const a=s>0?u:1-u,x=s*(1+[34,32,31,39][k]*a)
       const y=1571-[10,7,5,18][k]*pow(a,1.65)+(v-.5)*(5+5*sin(4.1*a))+.43*sin(16*v)
       return mm(x,y,depth(x,y)+.51+1.5*sin(PI*v)+.39*cos(17*v))
     },(u,v)=>tint(hair,1.4+.33*sin(17*v)+1.1*abs(v-.5)))
   }
 }
 cord(path(16,u=>{
   const x=(u-.5)*48,y=lipLine(x)
   return [...mm(x,y,depth(x,y)+1.3),.0005+.00065*sin(PI*u)]
 }),.001,tint(shade,.67),5)
 if(k===0||k===3){
   patch(10,7,(u,v)=>{
     const y=1500+39*v,x=(u*2-1)*(3+v*(k===0?13:20))
     return mm(x,y,depth(x,Math.max(y,1515))+.58+2*sin(PI*v)+.46*cos(30*u)-Math.max(0,1515-y)*.38)
   },(u,v)=>tint(hair,1.2+.63*sin(31*u)+v*.65))
 }
 // Drawn-back hair under the crown. The ridges continue over the temples.
 patch(30,5,(u,v)=>{
   const a=2*PI*u,b=cos(a),base=1606+62*b+4*cos(3*a+k)
   const y=base+(1696-base)*v
   const sec=section(y),[w,f,rear]=sec
   const x=w*sin(a),z=b>0?depth(x,y,sec):(f+rear)*.5+(f-rear)*b*.5
   const r=1.017+.032*sin(v*PI)+.011*sin(a*15+v*4)
   return mm(x*r,y,(z-20)*r+20)
 },(u,v)=>tint(hair,1.12+.27*cos(87*u+4*v)),true)
 // Long headdress and narrow fastening under the jaw.
 const wrap=([x,y,z],a)=>[x*width,y-.008*sin(a)**2+.004*cos(a),z]
 loft([[1.679,.093,.113,0,.019],[1.682,.094,.114,0,.019],[1.695,.094,.115,0,.019],
   [1.698,.092,.113,0,.019],[1.724,.087,.109,0,.013],[1.743,.073,.098,0,.001],
   [1.752,.049,.089,0,-.007],[1.754,.001,.001,0,-.008]],black,20,.9,wrap,false)
 loft([[1.681,.095,.115,0,.019],[1.686,.095,.116,0,.019]],tint(hair,1.3),20,.9,wrap,false)
 for(const s of [-1,1]){
   const up=[.26,.32,.28,.35][k]
   const tip=([x,y,z])=>[x,y+Math.max(0,.046-z)*up,z]
   loft([[1.732,.022,.094,.024*s,-.006],[1.758,.022,.114,.024*s,-.017],
       [1.779,.02,.121,.024*s,-.029],[1.782,.02,.119,.024*s,-.029]],hair,14,.44,tip,false)
   for(const high of [true,false]){
     patch(14,1,(u,v)=>{
       const a=u*2*PI,p=t=>Math.sign(t)*pow(abs(t),.44)*v
       return tip([.024*s+(high?.02:.022)*p(sin(a)),high?1.782:1.732,(high?-.029:-.006)+(high?.119:.094)*p(cos(a))])
     },hair,true)
   }
   const strap=[[1684,61],[1652,60],[1626,61],[1604,62],[1581,65],[1558,73],[1543,80],[1530,87],[1521,94],[1514,99]].map(([y,z])=>{
     const sec=section(y)
     let a=0,b=sec[0]
     for(let i=0;i<9;i++){
       const x=(a+b)*.5
       if(depth(x,y,sec)>z)a=x
       else b=x
     }
     return mm(s*(a+(y>1645?4.6:2.1)),y,z)
   })
   cord([...strap,mm(s*17,1507,105),mm(0,1505,107)],.0042,black,6)
 }
 const g=done(),pos=g.attributes.position,colors=g.attributes.color
 // Work the relief and pigment together. Variations are attached to the
 // local clay, preserving the outlines as the torch light moves across them.
 for(let i=0;i<pos.count;i++){
    let y=pos.getY(i),x=pos.getX(i),z=pos.getZ(i)
    const mottle=sin(24*x+16*y+k)*sin(32*y-17*z)+.41*sin(x*72-y*84+z*71)
    const pigment=clamp(.082+.087*mottle+.03*cos(15*z+k))
    const shade=(c,n)=>c*(1-pigment)+terra[n]*pigment
    colors.setXYZ(i,shade(colors.getX(i),0),shade(colors.getY(i),1),shade(colors.getZ(i),2))
    const turn=clamp((y-1.474)/.057)
    if(turn>0){
      const a=turn*[.116,.07,.135,.091][k],t=turn*[-.097,.078,-.027,.113][k]
      const yy=y-1.51+turn*(y-1.628)*[.012,.046,-.028,-.011][k]
      const zz=z*cos(a)+yy*sin(a)
      const lean=[.016,-.032,.025,.019][k]*turn
      x+=lean*yy
      pos.setXYZ(i,x*cos(t)+zz*sin(t),1.51+yy*cos(a)-z*sin(a)-x*lean,zz*cos(t)-x*sin(t))
    }else if(y>.18){
      pos.setXYZ(i,x+.005*(y-.88)*sin(k)+.0017*mottle,y,z+.0016*mottle)
    }
 }
 g.computeVertexNormals()
 return g
}
export function addOfficials(scene,placements,material){
 const form=new T.Object3D()
 // The pairs in the gallery are interleaved by side. Cycle through all four
 // moulds on each side and offset the opposite rank by a different phase.
 // Keep the two distant ends in separate bounds for camera frustum culling.
 const shapes=[],rows=Array.from({length:8},()=>[])
 placements.forEach((p,i)=>{
    const block=Math.floor(i/8),pair=Math.floor(i/2)%4
    const family=placements.length<=4?i:(pair*3+(i%2)*2+block)%4
    rows[family+(p[1]<0?4:0)].push(p)
 })
 for(let j=0;j<rows.length;j++){
    const k=j%4,row=rows[j]
    if(!row.length)continue
    shapes[k]??=official(k)
    const group=new T.InstancedMesh(shapes[k],material,row.length)
    group.name='长冠袖手俑 '+(k+1)
    group.castShadow=group.receiveShadow=true
    row.forEach(([x,z,yaw=0,y=0],i)=>{
      const phase=2.66*i+1.23*j
      form.position.set(x,y,z)
      form.rotation.y=yaw+.043*sin(phase)
      form.scale.set(.974+.043*sin(phase),.99+.021*sin(9*i+4*k),1+.028*cos(phase))
      form.updateMatrix()
      group.setMatrixAt(i,form.matrix)
      group.setColorAt(i,new T.Color(.951+.11*cos(phase),.959+.091*sin(phase+1),.937+.082*cos(phase*.39)))
    })
    scene.add(group)
 }
}
