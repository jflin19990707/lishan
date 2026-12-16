// The figures are procedural sculptures, not copies of individual finds.
// +z is their direction of gaze. Dimensions in metres.
import * as T from 'three'
const {sin,cos,PI,abs,pow}=Math,tau=PI*2,signPow=(x,e)=>Math.sign(x)*pow(abs(x),e)
export function sculpt(){
 const points=[],colors=[],index=[]
 function patch(m,n,point,col,ring=false){
   const start=points.length/3, stride=m+(ring?0:1)
   for(let j=0;j<=n;j++)for(let i=0;i<stride;i++){
     const p=point(i/m,j/n,j,i),c=typeof col==='function'?col(i/m,j/n,j,i):col
     const k=points.length/3,l=k+1===start+(j+1)*stride?k+1-stride:k+1
     points.push(...p)
     colors.push(...(typeof c==='number'?[c,c,c]:c))
     if(j<n&&(ring||i<m))index.push(k,l,k+stride,l,l+stride,k+stride)
   }
 }
 // Profile rows are y, width radius, depth radius, centre x, centre z, local value.
 function loft(rows,c,m=12,e=1,deform,cap=true){
   patch(m,rows.length-1,(u,v,j)=>{
     const [y,w,d,x=0,z=0]=rows[j]
     let q=[x+w*signPow(sin(u*tau),e),y,z+d*signPow(cos(u*tau),e)]
     return deform?deform(q,u*tau,j):q
   },(u,v,j)=>{let s=rows[j][5]??1;return typeof c==='number'?s*c:c.map(x=>x*s)},true)
   if(cap)for(const j of [0,rows.length-1]){
      const [y,w,d,x=0,z=0]=rows[j]
      patch(m,1,(u,v)=>[x+v*w*signPow(sin(u*tau),e)*(j?-1:1),y,z+v*d*signPow(cos(u*tau),e)],c,true)
   }
 }
 function oval(x,y,z,w,h,d,c,m=10,n=6,roll=0){
   patch(m,n,(u,v)=>{
     let p=(v-.5)*PI,xx=w*cos(p)*sin(u*tau),yy=h*sin(p)
     return [x+xx*cos(roll)-yy*sin(roll),y+yy*cos(roll)+xx*sin(roll),z+d*cos(p)*cos(u*tau)]
   },c,true)
 }
 function cord(xyz,r,c,m=6){
   const pts=xyz.map(p=>new T.Vector3(...p))
   let side=new T.Vector3(0,0,1)
   const frame=pts.map((p,j)=>{
     let d=pts[Math.min(j+1,pts.length-1)].clone().sub(pts[Math.max(j-1,0)]).normalize()
     if(abs(side.dot(d))>.98)side.set(0,1,0)
     const a=new T.Vector3().crossVectors(d,side).normalize()
     const b=side=new T.Vector3().crossVectors(a,d).normalize()
     return [a,b]
   })
   patch(m,pts.length-1,(u,v,j)=>{
     const size=xyz[j][3]??r
     return pts[j].clone().addScaledVector(frame[j][0],size*sin(u*tau)).addScaledVector(frame[j][1],size*cos(u*tau)).toArray()
   },c,true)
 }
 function block(x,y,z,w,h,d,c){
   const t=[[0,1,2],[1,2,0],[2,0,1]]
   for(let k=0;k<3;k++)for(const s of [-1,1])patch(1,1,(u,v)=>{
     const p=[x,y,z],r=[w,h,d]
     const [a,b,q]=t[k];p[q]+=s*r[q]/2;p[a]+=(u-.5)*s*r[a];p[b]+=(v-.5)*r[b]
     return p
   },c)
 }
 function done(){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(points,3))
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   g.setIndex(index)
   g.computeVertexNormals()
   return g
 }
 return {patch,oval,loft,cord,block,done}
}
const path=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
function face({loft,oval,cord,patch,block},kind,fine){
 const w=[.96,1.06,1,.99,1.04,.97,1.023,.997][kind],beard=[0,1,2,0,1,2,2,2][kind]
 loft([[1.37,.078,.074],[1.585,.07,.075]],.8,9)
 loft([[1.433,.095,.093],[1.467,.091,.09],[1.481,.09,.091],[1.485,.086,.089],[1.502,.091,.088],[1.515,.082,.081]],.51,12)
 if(!fine){
   loft([[1.54,.053,.064,0,.029],[1.59,.085,.095,0,.011],[1.698,.093,.103],[1.765,.069,.079]],.98,8,.8)
   oval(0,1.642,.108,.012,.03,.021,.93,5,3)
   for(const side of [-1,1]){
     oval(.037*side,1.648,.099,.024,.005,.007,.36,6,3,side*.07)
     oval(.034*side,1.661,.103,.026,.004,.006,.26,6,3,side*.06)
     oval(.089*side,1.626,.001,.017,.029,.019,.92,6,4)
     if(beard!==2)oval(.019*side,1.591,.111,.021,.004,.005,.24,6,3,-.19*side)
   }
   oval(0,1.578,.119,.019,.003,.005,.32,5,3)

 }else{
   // Jaw, lips, cheekbones, temples and the orbital hollows share one continuous mesh.
   const rows=[[1.537,.031,.044,.051,.73],[1.545,.045,.058,.05,.88],[1.556,.059,.073,.041,1],[1.565,.065,.077,.033,1],[1.582,.074,.093,.018,.94],[1.602,.082,.099,.011,.96],[1.624,.088,.098,.009,1.04],[1.637,.091,.1,.006,.92],[1.651,.091,.102,0,.76],[1.66,.09,.104,0,.9],[1.67,.089,.106,0,1.03],[1.686,.089,.105],[1.706,.09,.104],[1.73,.086,.1],[1.76,.071,.079],[1.78,.032,.042]]
   loft(rows.map(([y,x,d,z,val])=>[y,x*w,d,0,z,val]),1,40,.86,([x,y,z],a,j)=>{
      if(cos(a)>0){
        const dist=abs(x)
        z+=Math.exp(-(((dist-.046)/.024)**2))*([0,0,0,0,0,0,.006,.002,-.005,-.004,.002][j]||0)
        z+=Math.exp(-((x/.03)**2))*([0,0,.001,.001,.003,.003][j]||0)
      }
      return [x,y,z]
   })
   loft([[1.601,.006,.007,0,.118,.44],[1.607,.015,.014,0,.118],[1.613,.014,.019,0,.119],[1.628,.011,.015,0,.113],[1.65,.009,.01,0,.105],[1.673,.012,.007,0,.1]],1,12)
   for(const s of [-1,1]){
     const outline=(a,b,z=.101)=>[s*a*w,b,z]
     oval(...outline(.09,1.624,.002),.014,.031,.021,.92,10,7,-s*.21)
     oval(...outline(.097,1.626,.013),.008,.019,.011,.48,8,6)
     oval(...outline(.097,1.62,.018),.007,.01,.008,.92,8,5)
     cord([[s*.093*w,1.602,.012,.0035],[s*.102*w,1.623,.021,.003],[s*.104*w,1.644,.016,.004],[s*.097*w,1.651,.006,.003],[s*.091*w,1.65,-.004,.002]],.004,1.02)
     oval(s*.012,1.609,.119,.008,.008,.009,.89)
     oval(s*.009,1.604,.124,.004,.0024,.004,.24,8,5)
     const X=(.035+.0014*sin(kind*1.74))*w,Y=1.649+(kind%2?0:.002)
     const eye=(i,off,up,depth=.0)=>[s*(X+i*.02),Y+off+up*(1-i*i)+i*(kind%3===1?.001:.003),.098-.0085*i+.0015*(1-i*i)+depth]
     patch(10,4,(u,v)=>eye(2*u-1,0,.0054*(v*2-1),.0015*sin(v*PI)),.88)
     oval(s*X,Y,.101,.0047,.0049,.0019,.3,12,6)
     cord(path(10,u=>eye(2*u-1,0,.0053,.0007)),.00165,.22)
     cord(path(10,u=>eye(2*u-1,.0017,.006,.0005)),.0024,.98)
     cord(path(10,u=>eye(2*u-1,-.0005,-.005,-.0001)),.0017,.73)
     cord(path(10,u=>eye(2*u-1,.0045,.007,0)),.001,.48)
     cord(path(9,u=>[s*(.012+.055*u)*w,1.665+(.005+.003*cos(kind*4))*sin(u*2.75)+(kind%2?.001:-.002),.107-.026*pow(u,1.65),.0045-.004*u*u]),.003,.32)
     if(beard!==2)cord(path(10,u=>[s*(.002+.04*u),1.598-(beard===1?.013:.006)*pow(u,1.5),.117-.012*u,.002+.004*sin(u*3.6)]),.003,.3)
   }
   for(const s of [-1,1])cord(path(12,u=>{let t=u*2-1;return [t*.026,1.583+s*.0026*(1-t*t)+.002*t*t,.116-.005*t*t,.001+.0027*(1-t*t)]}),.002,.83)
   cord(path(12,u=>[.052*(u-.5),1.583+.006*(u-.5)**2,.117-.021*(u-.5)**2]),.0009,.27)
   if(beard===1)cord([[0,1.568,.112,.006],[0,1.547,.11,.011],[0,1.521,.096,.001]],.004,.33)
 }
 const hair=(a,v)=>[.102*w*signPow(sin(a),.84)*cos(v*1.55),1.668+.129*sin(v*1.57)+(.067*cos(a)-.01)*(1-v),.117*signPow(cos(a),.84)*cos(v*1.55)-.006]
 if(kind!==4)patch(fine?36:8,fine?9:3,(u,v)=>hair(u*tau,v),.46,true)
 if(fine&&kind!==4)for(let i=0;i<32;i++)cord(path(8,v=>hair(i*tau/32+v*.4,v)),.00265,.71,4)
 if(kind===4){
   loft([[1.687,.1,.115],[1.714,.101,.117],[1.724,.103,.118],[1.78,.088,.105,0,-.015],[1.805,.078,.092,0,-.039]],.41,14,.63)
   loft([[1.692,.101,.117],[1.7,.105,.12],[1.706,.101,.119]],.57,14,.63,null,false)
   block(0,1.825,-.088,.12,.078,.06,.43)
   for(let s of [-1,1])cord([[s*.08,1.72,.035],[s*.092,1.63,.045],[s*.071,1.558,.039],[0,1.53,.079]],.005,.53)
 }else{
   const x=kind===3||kind===7?0:kind===6?.039:-.045,z=kind===3||kind===7?-.084:-.013
   oval(x,1.782,z,.039,.047,.045,.5,fine?14:7,fine?9:4,.25)
   oval(x-.009,1.815,z-.002,.033,.03,.035,.46)
   if(fine)for(let i=-3;i<=3;i++){
     cord(path(14,t=>[x-.006+.037*cos(t*tau),1.813+.028*sin(t*tau),z+i*.008]),.0036,.56,4)
     if(abs(i)<2)cord(path(14,t=>[x+.039*cos(t*tau),1.793+i*.005,z+.044*sin(t*tau)]),.003,.7,4)
   }
 }
}
export function warrior(kind,fine){
 const art=sculpt(),{loft,oval,block,cord,patch}=art
 const armour=kind>1&&kind<6,turn=kind%3,nn=fine?16:7
 // Low rectangular footplate and the upturned toes of the shoes.
 block(0,.026,0,.42,.052,.382,.48)
 for(const s of [-1,1]){
   const x=s*.115,z=.027*s*(kind%2?1:-1)
   loft([[.053,.057,.148,x,z+.036],[.083,.059,.147,x,z+.04],[.11,.05,.134,x,z+.042],[.157,.054,.082,x,z]],.69,nn,.68,([a,b,c])=>[a+s*.12*(c-z),b+.034*Math.max(0,(c-z-.14)/.045)**2,c])
   loft([[.111,.052,.065,x,z],[.243,.068,.074,x,z],[.393,.072,.078,x,z],[.5,.064,.067,x,z],[.533,.089,.087,x,z],[.641,.09,.093,x,z]],.68,nn)
   if(fine)for(let i=0;i<6;i++){
     const y=.168+i*.054,r=.064+.01*sin(i*.6)
     loft([[y,r,r+.004,x,z],[y+.009,r+.001,r+.006,x,z]],.88,nn,1,([a,b,c])=>[a,b+.11*(a-x),c],false)
   }
 }
 loft([[.574,.237,.17,0,0,.62],[.593,.235,.17],[.722,.209,.153],[.88,.205,.14],[1.085,.18,.12],[1.32,.216,.142],[1.398,.218,.116],[1.422,.204,.112],[1.481,.092,.086]],.82,nn*2,.83,([a,b,c],u)=>[a,b+.013*cos(u),c+sin(u*14)*.005*Math.max(0,1.2-b)])
 if(fine){
   cord([[-.213,.586,.068],[-.149,.687,.141],[-.102,.821,.143],[-.097,.984,.131],[-.117,1.13,.118]],.009,.63)
   for(let i=0;i<5;i++)cord([[.14,.789-i*.04,.111,.002],[.047,.832-i*.02,.151,.007],[0,.854-i*.02,.145,.001]],.007,.94)
 }
 cord([[.085,1.456,-.011],[.082,1.444,.079],[.01,1.384,.137],[-.106,1.3,.137],[-.173,1.239,.104],[-.198,1.204,.061]],.028,.63,8)
 cord([[-.092,1.453,-.01],[-.069,1.448,.087],[.006,1.378,.15],[.038,1.348,.136,.013],[.051,1.33,.108,.001]],.025,.88,8)
 if(!armour){
   loft([[.993,.196,.138],[1.061,.194,.135]],.46,nn,.8)
   block(.055,1.023,.137,.074,.061,.021,.86)
 }else{
   loft([[.83,.235,.169],[.985,.213,.15],[1.15,.212,.147],[1.325,.236,.166],[1.398,.198,.123],[1.414,.111,.107]],.52,nn,.78)
   if(fine){
     const n=24
     const plate=(u,v,d=0)=>{
       const t=(u-.5)*tau/n,h=.826+.077*v,fl=abs(v-3.5)/3.5
       return [( .209+.025*fl+d)*signPow(sin(t),.78),h+.019*cos(t*2)*v/7,(.15+.018*fl+d)*signPow(cos(t),.8)]
     }
     for(let j=0;j<7;j++)for(let i=0;i<n;i++){
       const a=(u,v)=>plate(i+u*.951,j+v*.95,.004+.007*v)
       const c=.83+.065*sin(i*57+j*33)
       patch(2,2,a,(u,v)=>c*(.81+.28*v))
       for(const k of [0,1])patch(2,1,(u,v)=>plate(i+u*.951,j+k*.95,(.004+.007*k)*v),.69)
       if(i<=4||i>=n-4)for(const t of [.2,.77])oval(...a(t,.72),.0037,.0048,.0037,1.02,4,3)
     }
     for(const s of [-1,1]){
       cord([[s*.126,1.315,.134],[s*.127,1.385,.12],[s*.126,1.427,.073],[s*.14,1.427,-.04],[s*.14,1.364,-.118]],.017,.86)
       for(let k=0;k<3;k++)loft([[1.214+.064*k,.091,.115,s*.222,0],[1.267+.064*k,.08,.111,s*.214,0],[1.292+.064*k,.06,.09,s*.201,0],[1.301+.064*k,.04,.071,s*.189,0]],.77+.12*(k%2),12,.91)
     }
   }
 }
 for(const s of [-1,1]){
   let z=turn===0?s<0?.04:.336:turn===1?s>0?.05:.362:.253
   let y=z<.1?.775:turn===1?1.161:1.016
   if(kind===6){z=s>0?.264:.279;y=s>0?.919:1.085}
   if(kind===7){z=s<0?.072:.29;y=s<0?.758:1.233}
   const x=s*(z<.1?.262:turn===2?.058:kind===6?.074:.167)
   const shoulder=s*.219,el=s*.26
   cord([[s*.16,1.384,-.011,.07],[shoulder,1.339,0,.092],[el,1.11,.01,.077],[el,1.041,.043,.083],[(x+el)/2,(1.011+y)/2,z*.433,.079],[x,y,z*.82,.077]],.08,.83,nn)
   if(fine){
     for(let k=0;k<3;k++)cord([[shoulder,1.178-.044*k,.033,.004],[s*.324,1.209-.044*k,.023,.012],[s*.29,1.134-.04*k,-.041,.003]],.009,.92)
     const cuff=[x,y,z*.82]
     cord([[(x+el)*.5,(1.011+y)/2,z*.433,.081],cuff],.08,.71,nn)
     cord([cuff,[x,z<.1?y-.016:y,z*.89,.07],[x,z<.1?y-.019:y,z*.886,.043]],.079,.45,nn)
   }
   const hy=y-(z<.1?.079:0),hz=z<.1?z:z+.018
   cord([[x,y,z*.72,.056],[x,z<.1?y-.045:y,z*.934,.045],[x,hy,hz,.042]],.045,.91,fine?10:5)
   oval(x,hy,hz,.046,.062,.057,.98,nn,fine?7:4)
   if(fine){
     for(let j=0;j<4;j++)oval(x-s*.011,hy-.031+j*.021,hz+.032,.034,.012,.028,.89,9,5)
     oval(x-s*.038,hy+.025,hz+.017,.018,.033,.021,.91,9,5,s*.32)
   }
 }
 face(art,kind,fine)
 const g=art.done(),p=g.attributes.position
 // Each family has a distinct cheek width, face length, chin plane, and brow.
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   if(y<1.48)continue
   const lift=Math.min(1,(y-1.48)/.061)
   p.setXYZ(i,x*(1+lift*(.046*sin(kind*1.9)+.044*cos(kind*1.4)*Math.max(0,(1.68-y)/.14))),
     y+lift*((y-1.67)*.058*sin(kind*2.91)-.006),z+lift*Math.max(0,(1.636-y)/.086)*.007*cos(kind*2.734))
 }
 return g
}

export function horse(){
 const art=sculpt(),{loft,patch,cord,oval}=art
 // The belly is lofted along the length of the horse. A full chest and straight stance.
 function horizontal(rows,c){
   patch(22,rows.length-1,(u,v,j)=>{
     const [z,y,w,h]=rows[j]
     return [w*sin(u*tau),y-h*cos(u*tau),z]
   },c,true)
 }
 horizontal([[-.89,1.116,.01,.033],[-.853,1.09,.132,.152],[-.782,1.085,.197,.206],[-.66,1.078,.226,.242],[-.55,1.064,.231,.243],[-.416,1.045,.232,.24],[-.265,1.018,.25,.267],[-.113,1.012,.274,.292],[.075,1.015,.271,.286],[.225,1.025,.241,.274],[.379,1.035,.224,.26],[.46,1.035,.186,.208],[.513,1.045,.11,.134],[.535,1.069,.01,.01]],.93)
 loft([[1.044,.189,.23,0,.293],[1.168,.201,.302,0,.29],[1.234,.182,.298,0,.31],[1.334,.15,.257,0,.376],[1.451,.119,.198,0,.465],[1.54,.102,.157,0,.56],[1.619,.084,.117,0,.628],[1.657,.05,.06,0,.646]],.97,20)
 const mane=[[0,1.286,.01,.044],[0,1.36,.116,.044],[0,1.458,.217,.041],[0,1.558,.344,.038],[0,1.64,.458,.037],[0,1.66,.604,.042],[0,1.655,.728,.031],[0,1.605,.796,.016]]
 cord(mane,.04,.55,12)
 for(let i=0;i<mane.length-1;i++)for(let j=0;j<8;j++){
   const [x,y,z,r]=mane[i],b=mane[i+1]
   const py=y+(b[1]-y)*j/8,pz=z+(b[2]-z)*j/8
   for(let s of [-1,1])cord([[s*r,py-.026,pz+.036,.005],[s*(r+.002),py,pz,.004],[s*r*.6,py+.035,pz-.016,.002]],.003,.64,4)
 }
 for(const s of [-1,1]){
   const xa=s*.151
   for(const front of [true,false]){
     let z0=front?.314:-.65
     let rows=front?[[.003,.056,.072,.024],[.043,.049,.056,.018],[.066,.041,.048,.006],[.128,.038,.04,-.018],[.16,.043,.047,-.02],[.195,.031,.036,-.016],[.39,.031,.043,-.025],[.439,.046,.054,-.021],[.49,.046,.049,-.024],[.531,.04,.046,-.032],[.671,.057,.067,-.055],[.771,.075,.084,-.065],[.864,.091,.114,-.037],[.968,.096,.14,-.006],[1.061,.089,.12,-.008],[1.16,.048,.064,-.078]]:[[.003,.056,.071,.005],[.054,.048,.06,-.003],[.123,.036,.048,-.034],[.161,.043,.049,-.044],[.225,.032,.039,-.037],[.376,.035,.045,-.039],[.463,.045,.06,-.058],[.514,.053,.074,-.053],[.619,.067,.086,-.012],[.724,.075,.123,.075],[.827,.082,.145,.074],[.924,.097,.176,.008],[1.044,.097,.193,-.015],[1.184,.076,.147,-.026],[1.254,.045,.091,-.042]]
     loft(rows.map(([y,w,d,dz])=>[y,w,d,xa,z0+dz,y<.06?.47:.84]),1,14)
   }
 }
 horizontal([[.491,1.491,.01,.03],[.554,1.486,.088,.098],[.652,1.5,.126,.139],[.736,1.501,.119,.132],[.791,1.486,.104,.117],[.847,1.451,.092,.103],[.954,1.39,.071,.086],[1.016,1.363,.078,.087],[1.067,1.345,.081,.078],[1.108,1.332,.061,.054],[1.12,1.332,.005,.014]],.99)
 oval(0,1.289,1.02,.076,.048,.091,.88,15,10)
 for(const s of [-1,1]){
   oval(s*.079,1.468,.681,.059,.093,.106,.96,15,9)
   oval(s*.096,1.531,.777,.026,.024,.034,.52,14,8)
   oval(s*.107,1.534,.782,.018,.017,.019,.87,12,8)
   cord([[s*.117,1.519,.734],[s*.126,1.553,.766],[s*.112,1.553,.803],[s*.085,1.536,.855]],.009,1,8)
   loft([[1.58,.039,.048,s*.062,.65],[1.629,.041,.043,s*.078,.646],[1.687,.024,.03,s*.094,.66],[1.732,.003,.005,s*.099,.681]],.88,12)
   oval(s*.087,1.666,.691,.016,.042,.008,.36,12,6,-s*.2)
   oval(s*.063,1.363,1.072,.027,.032,.028,.94)
   oval(s*.073,1.363,1.088,.013,.021,.013,.31)
   cord([[s*.064,1.313,.995],[s*.079,1.309,1.053],[s*.057,1.302,1.099],[0,1.303,1.117]],.005,.26)
 }
 // Short bound tail.
 cord([[0,1.232,-.773,.062],[0,1.177,-.902,.065],[0,1.109,-.934,.049],[0,1.059,-.942,.061],[0,.931,-.951,.053],[0,.813,-.958,.027],[0,.796,-.96,.001]],.04,.65,14)
 for(let k=-3;k<=3;k++)cord([[k*.011,1.051,-.991,.006],[k*.014,.959,-.991,.005],[k*.007,.838,-.979,.004]],.006,.72)
 return art.done()
}

// Distant ranks keep the silhouette, asymmetry and colour while limiting triangle count.
export function relief(kind){
 const art=sculpt(),{loft,block,oval,cord}=art
 const dress=kind<2||kind>=6
 for(const s of [-1,1]){
   loft([[.051,.063,.128,s*.116,.035],[.14,.055,.068,s*.114],[.604,.078,.083,s*.115]],.61,5)
   const advance=(kind%3===0?s>0:kind%3===1?s<0:true)
   cord([[s*.173,1.378,0],[s*.245,1.268,0],[s*.271,1.008,.032],[s*.178,advance?1.076:.714,advance?.365:.022,.045]],.083,.76,5)
 }
 loft([[.574,.237,.167,0,0,.62],[.841,.213,.162],[1.01,.193,.14],[1.342,.217,.152],[1.447,.118,.096]],dress?.84:.77,7,.76)
 if(dress)loft([[.994,.198,.146],[1.061,.193,.141]],.43,7,.75,null,false)
 loft([[1.429,.077,.072],[1.525,.076,.071],[1.561,.069,.09,0,.022,1.9],[1.68,.096,.113,0,.006,2.2],[1.764,.078,.092]],.49,7,.75)
 oval(-.038,1.789,-.008,.044,.051,.044,.52,5,3)
 if(kind===4)block(0,1.773,-.038,.18,.133,.207,.5)
 return art.done()
}
