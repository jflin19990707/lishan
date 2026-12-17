// Enlarged study inspired by the K9901 tripod. Placement, patina and
// interlace are conjectural. https://www.bmy.com.cn/impor_collections/407.html
import * as T from 'three'

const {PI,sin,cos,abs,sign,pow}=Math,tau=2*PI
const bronze=0xa78654,smoke=0x6f654e,rubbed=0xc49b5c,recess=0x506456
const face=-1.06
const radial=(a,r,h)=>[sin(a)*r,h,cos(a)*r]
const profile=(x,p)=>sign(x)*pow(abs(x),p)

function cast(){
 const pos=[],idx=[],rgb=[],oxide=new T.Color(0x497765)
 // Both the raised ornament and its ground share a continuous patina.
 function patch(n,m,col,point,wrapI=false,wrapJ=false){
   const base=pos.length/3,ni=wrapI?n:n+1,nj=wrapJ?m:m+1
   const tone=new T.Color(col)
   for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){
     const [x,y,z,gain=1]=point(i/n,j/m,i,j)
     const stain=.5*sin(19*x+7*z+8*y)*cos(12*x+21*y)+.38*sin(31*y+11*x)*cos(29*z-4*y)+.19*sin(88*x+156*y+91*z)
     const aged=tone.clone().lerp(oxide,Math.max(0,stain-.2)*.87).multiplyScalar(gain*(.93-.17*stain))
     pos.push(x,y,z);rgb.push(aged.r,aged.g,aged.b)
     if(i<n&&j<m){
       const a=base+j*ni+i,b=base+j*ni+(i+1)%ni,
        d=base+((j+1)%nj)*ni+i,c=base+((j+1)%nj)*ni+(i+1)%ni
       idx.push(a,b,d,b,c,d)
     }
   }
 }
 function stroke(col,p,r,n=12,m=5){
   const path=new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a)))
   const frames=path.computeFrenetFrames(n,false)
   patch(m,n,col,(u,v,i,j)=>{
     const t=tau*u,w=typeof r==='number'?r:r(v)
     return path.getPointAt(v).addScaledVector(frames.normals[j],w*cos(t))
       .addScaledVector(frames.binormals[j],w*sin(t)).toArray()
   },true)
 }
 // The shallow interior, seat for a lid and rolled lip form one section.
 const body=[
  [.0005,.236],[.126,.239],[.227,.253],[.307,.277],[.362,.309],[.402,.347],
  [.431,.384],[.454,.425],[.474,.467],[.491,.51],[.503,.55],[.511,.586],
  [.517,.625],[.521,.666],[.522,.703],[.521,.74],[.52,.756],[.51,.769],
  [.488,.775],[.484,.779],[.485,.798],[.481,.806],[.474,.808],[.466,.806],
  [.462,.8],[.462,.775],[.465,.761],[.478,.75],[.483,.738],[.484,.686],
  [.479,.627],[.464,.557],[.438,.486],[.407,.431],[.357,.368],[.285,.32],
  [.216,.293],[.126,.278],[.0005,.274]
 ]
 patch(112,body.length-1,bronze,(u,v,i,j)=>{
    const a=u*tau,[r,h]=body[j],lip=j>=18&&j<=25
    const wear=.0008*sin(7*a+.4)+.0004*sin(19*a+6*h)
    return [...radial(a,r*(1+wear*3),h+wear*r*2),lip?1.22:j>25?.71:j>6&&j<16?.62:1]
 },true)
 function radius(h){
   const i=body.findIndex(b=>b[1]>=h)
   const [r0,y0]=body[i-1],[r1,y1]=body[i]
   return r0+(r1-r0)*(h-y0)/(y1-y0)
 }
 for(const h of [.434,.455,.586,.608,.626,.739,.754]){
   const w=h===.608?.009:.005
   patch(104,6,h===.608?rubbed:bronze,(u,v)=>{
      const y=h+w*sin(tau*v)
      return radial(tau*u,radius(y)+w*cos(tau*v)+.0015,y)
   },true,true)
 }
 // Two bands of alternating intertwined scrolls, recessed oval eyes
 // and split tips. The relief follows the actual bulge of the belly.
 for(const [h,a,N] of [[.68,.045,16],[.52,.054,14]]){
   const at=(u,d,y)=>radial(tau*u/N,radius(y)+d,y)
   for(let j=0;j<N;j++){
     const c=j+(N===16?0:.5)
     for(const s of [-1,1]){
       const yy=t=>h+s*a*(.64*cos(t*tau)+.21*cos(2*t*tau))
       const ribbon=[-.03,.08,.17,.25,.34,.42,.5,.58,.66,.75,.83,.92,1.03]
       stroke(s<0?0xaa8e5e:0xb38f56,ribbon.map(t=>at(c+t,.005+.005*s*sin(t*tau),yy(t))),
         v=>.0085+.0025*cos(v*tau),18,6)
       // The volute turns back into the bend of the interlace.
       stroke(smoke,Array.from({length:10},(_,i)=>{
         const angle=i*.602,r=.025-i*.00175
         return at(c+.5+s*r*sin(angle)*4.6,.008,h+s*(.015+r*cos(angle)))
       }),.0043,10,5)
     }
     patch(15,5,rubbed,(u,v)=>{
       const r=.019+.005*cos(tau*v)
       return at(c+r*4.7*cos(tau*u),.007+.005*sin(tau*v),h+r*sin(tau*u))
     },true,true)
     patch(8,4,recess,(u,v)=>at(c+.056*cos(tau*u)*cos(v*1.55),.009*sin(v*1.55),h+.012*sin(tau*u)*cos(v*1.55)),true)
   }
 }
 // Splayed, hoof-shaped feet. Mask cheeks wrap over each leg's shoulder.
 const leg=[
   [.001,.001,.339,0],[.065,.074,.341,0],[.078,.087,.34,.011],
   [.079,.084,.337,.022],[.067,.067,.323,.069],[.063,.064,.31,.126],
   [.071,.072,.305,.19],[.088,.089,.309,.244],[.104,.102,.316,.29],
   [.1,.101,.322,.336],[.079,.086,.326,.378],[.055,.061,.326,.399]
 ]
 for(let k=0;k<3;k++){
   const theta=face+k*tau/3
   const at=(x,h,z)=>[sin(theta)*z+cos(theta)*x,h,cos(theta)*z-sin(theta)*x]
   patch(28,leg.length-1,bronze,(u,v,i,j)=>{
      const [w,d,r,h]=leg[j]
      return at(w*profile(sin(tau*u),.84),h,r+d*profile(cos(tau*u),.84))
   },true)
   const mask=(x,h,d=0)=>at(x,h,.422+d-4.31*x*x-5.9*(h-.33)**2)
   for(const s of [-1,1]){
     for(const r of [.024,.038])patch(18,6,r>.03?smoke:rubbed,(u,v)=>{
        const w=r+.006*cos(v*tau)
        return mask(s*.045+w*cos(tau*u),.308+w*sin(tau*u),.013+.006*sin(tau*v))
     },true,true)
     patch(12,6,recess,(u,v)=>mask(s*.045+.018*cos(tau*u)*cos(1.56*v),.308+.018*sin(tau*u)*cos(1.56*v),.013+.017*sin(1.56*v)),true)
     stroke(0x977748,[[0,.319],[.023,.348],[.063,.357],[.091,.373],[.083,.34],[.074,.328]].map(([x,h])=>mask(s*x,h,.012)),.009,12,6)
     stroke(smoke,[[.075,.293],[.069,.263],[.04,.246],[.024,.226],[.028,.212]].map(([x,h])=>mask(s*x,h,.003)),.006,10)
   }
   stroke(0x977748,[mask(0,.337,.019),mask(0,.304,.029),mask(0,.282,.035),mask(0,.246,.002)],v=>.009+.014*sin(v*PI),9,8)
 }
 // The bridge of each handle is flattened, but the section and its
 // corner radii are continuous. Seams and chased curls sit on the casting.
 for(const s of [-1,1]){
   const angle=face+s*PI/2
   const path=[[-.099,.701,.495],[-.108,.75,.511],[-.114,.816,.533],[-.118,.936,.55],
     [-.111,.969,.555],[-.084,.983,.555],[0,.986,.555],[.084,.983,.555],[.111,.969,.555],
     [.118,.936,.55],[.114,.816,.533],[.108,.75,.511],[.099,.701,.495]]
   const curve=new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a)))
   const ear=(u,d,z)=>{
     const p=curve.getPoint(u),t=curve.getTangent(u),x=p.x-d*t.y,r=p.z+z
     return [sin(angle)*r+cos(angle)*x,p.y+d*t.x,cos(angle)*r-sin(angle)*x]
   }
   patch(16,48,bronze,(u,v)=>ear(v,.037*profile(cos(tau*u),.48),.029*profile(sin(tau*u),.48)),true)
   for(const side of [-1,1]){
     for(const d of [-.023,.023])stroke(0xb19666,Array.from({length:33},(_,i)=>ear(i/32,d,side*.028)),.003,42)
     stroke(smoke,Array.from({length:79},(_,i)=>ear(i/78,.012*sin(20*PI*i/78),side*.029)),.004,82)
   }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometry.setIndex(idx);geometry.computeVertexNormals()
 return geometry
}

export function makeDing({add,material,contact}){
 const g=cast(),m=material(0xffffff,{vertexColors:true,side:T.DoubleSide},'bronze')
 return (x,z,r)=>{
   contact(x,.786,z,1.45*r)
   for(let j=0;j<3;j++){
     const [dx,,dz]=radial(face+j*tau/3,.34*r,0)
     contact(x+dx,.789,z+dz,.39*r)
   }
   add(g,m,x,.782,z,r,r,r)
 }
}
