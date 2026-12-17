// Visual hypothesis only. Cinnabar, black lacquer, coiling scrolls, chased
// bronze and jade furnishings are design choices, not a recovered find list.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

function foundation(g,w,h,pigment){
  const wash=g.createLinearGradient(0,0,0,h)
  wash.addColorStop(0,'#140d0a');wash.addColorStop(.24,pigment)
  wash.addColorStop(.78,pigment);wash.addColorStop(1,'#100a08')
  g.fillStyle=wash;g.fillRect(0,0,w,h)
}

function glaze(g,w,h){
  let seed=76027
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  // Discrete horizontal brush marks and wear, without changing the relief.
  for(let i=0;i<7800;i++){
    g.fillStyle=i%2?'rgba(5,2,2,.031)':'rgba(241,185,112,.025)'
    g.fillRect(r()*w,r()*h,6+r()**4*w*.45,.53+r()**3*2.3)
  }
  const pix=g.getImageData(0,0,w,h),a=pix.data
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const k=4*(j*w+i),noise=(r()+r()-.92)*13
    const d=Math.min(i,w-i,j,h-j)
    const base=.63+.37*Math.min(1,d/(h*.115))
    const chip=r()<(d<5?.17:.006)?r()*.77:1
    for(let t=k;t<k+3;t++)a[t]=a[t]*base*chip+noise
  }
  g.putImageData(pix,0,0)
}

function lacquer(g,w,h){
  foundation(g,w,h,'#241719')
  g.save();g.scale(w/1800,h/648)
  const russet='#903825',gold='#ba895b',red='#bd4528',green='#617469',black='#211616'
  const path=(d,c,r=0)=>{
    const p=new Path2D(d);g.fillStyle=c;g.strokeStyle=c
    if(r){g.lineWidth=r;g.stroke(p)}else g.fill(p)
  }
  function tracery(d,c,width){
    for(let [ink,weight] of [[black,width+10],[gold,width+4],[black,width],[c,width-5],[black,1.5]])path(d,ink,weight)
  }
  function curl(x,y,k,mirror=1){
    g.save();g.translate(x,y);g.scale(k*mirror,k)
    const swirl='M-94,48 C-29,43 -31,-79 40,-46 C106,-12 16,62 1,3 C-7,-33 42,-24 29,-3 C20,10 15,-1 19,-7'
    tracery(swirl,russet,15)
    path('M-99 45 Q-53 47 -35 -41 Q-52 -8 -109 12 Q-35 -6 -99 45',red)
    path('M-79 31 Q-52 10 -44 -20',gold,2)
    path('M-76 43 Q-24 20 -19 -15 Q-32 51 -76 43',green)
    g.restore()
  }
  // Two confronting profiles framed by a broad S-scroll and feathered tails.
  for(let mirror of [1,-1]){
    g.save();g.translate(900,324);g.scale(mirror,1)
    for(let j=-1;j<=1;j++){
      g.save();g.translate(407,j*184);g.scale(1,j===0?1:.7)
      for(let i=-2;i<=2;i++){
        g.save();g.translate(163*i,0);g.scale(1,i%2?-1:1)
        path('M-81 0 Q-35 -105 0 -3 Q40 97 81 0',russet,6)
        path('M-83 8 Q-35 -95 0 3 Q40 107 84 8','#995a36',2)
        g.restore()
      }
      g.restore()
    }
    tracery('M137 69 C267 181 218 -197 421 -151 C599 -108 566 237 738 133 C814 73 728 -14 677 53 C665 130 763 98 714 65',russet,37)
    tracery('M132 -96 C342 -284 306 242 534 148 C699 78 676 -224 783 -140 C821 -109 755 -62 751 -103',green,26)
    tracery('M323 -102 C308 102 526 124 508 -47 C468 -214 305 16 436 -5 C492 -24 425 -90 419 -46',red,24)
    for(let j=0;j<4;j++){
      let y=150-21*j,x=334+9*j
      path('M'+x+' '+y+' Q'+(x-41)+' '+(y+37)+' 148 211 Q292 161 '+x+' '+(y-16),j%2?russet:gold)
    }
    curl(665,-109,1,-1);curl(342,164,.67);curl(811,20,.76,-1)
    curl(523,-159,.73);curl(534,174,.72,-1);curl(295,-141,.76,-1)
    for(let j=0;j<11;j++)for(let s of [1,-1]){
      g.save();g.translate(36+j*79,260*s);g.scale(1,s)
      path('M-40 -22 H18 V7 H-4 V-5 H8 M40 22 H-20 V-6 H-11 V13 H14',gold,4)
      path('M-40 -30 H29 V14 H40',red,6);g.restore()
    }
    g.restore()
  }
  for(let y of [16,29,96,105,543,552,619,632]){
    g.fillStyle=y===96||y===552?red:gold;g.fillRect(0,y,1800,4)
  }
  for(let s of [1,-1]){
    g.save();g.translate(s>0?51:1749,324);g.scale(s*.47,.48)
    for(let y of [-318,-106,106,318])curl(0,y,.99)
    g.restore()
  }
  g.restore();glaze(g,w,h)
}

// Alternating paired birds and a braided border on the crown of each lid.
// Geometry below carries these strokes continuously over the cover's camber.
function crown(g,w,h){
  foundation(g,w,h,'#281e1a')
  g.save();g.scale(w/1600,h/884)
  function line(d,fill,edge='#cc9e64',weight=2){
    const p=new Path2D(d)
    if(fill){g.fillStyle=fill;g.fill(p)}
    g.strokeStyle=edge;g.lineWidth=weight;g.stroke(p)
  }
  function arc(x,y,r,c,a){
    g.strokeStyle=c;g.lineWidth=a;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.stroke()
  }
  for(let s of [1,-1]){
    g.save();g.translate(800,442);g.scale(s,s)
    // Loose red ground curls and finely engraved clouds.
    for(let k=0;k<5;k++)for(let j=0;j<7;j++){
      g.save();g.translate(77+k*123,j*91-279)
      g.scale(.67,j%2?-.73:.75)
      line('M-83 35 C-9 21 -20 -77 41 -46 C119 -10 40 55 6 9 C-8 -12 24 -34 38 -7 C39 7 19 9 20 -3',null,'#6e321d',6)
      g.restore()
    }
    for(let y of [350,363,400,417]){g.fillStyle=y===400?'#ae4123':'#ac8554';g.fillRect(-787,y,1574,y===400?11:3)}
    for(let x of [708,748]){g.fillStyle='#7e5c3e';g.fillRect(x,-360,4,720)}
    for(let j=0;j<33;j++){
      g.save();g.translate(-751+47*j,382);g.scale(1,j%2?-1:1)
      line('M-22 0 L0 -14 L25 0 L0 14Z','#943721')
      line('M-8 0 L0 -7 L8 0 L0 7Z','#2c473f')
      g.restore()
    }
    // Tail ribbons, barbs and wing coverts.
    line('M248 86 C476 373 725 167 610 71 C513 -10 480 146 567 138 C621 137 569 63 559 97 Q594 76 586 147 C572 222 447 220 313 18Z','#792519','#bc7849',5)
    line('M186 124 C372 413 690 321 669 157 Q583 343 285 95Z','#465044','#af7e4f',4)
    line('M327 189 Q535 351 669 178',null,'#be6942',5)
    line('M245 41 C350 -70 537 -321 646 -215 C723 -133 616 -79 588 -124 C675 -175 516 -176 390 -20Z','#7a2b1d','#d09558',4)
    line('M267 -19 Q631 -329 637 -167',null,'#d59852',5)
    for(let i=0;i<6;i++){
      g.save();g.translate(262,57);g.rotate(-.62+i*.174)
      line('M0 0 C117 -114 259 -40 367 -130 C287 -20 134 -60 0 35Z',i%2?'#922b19':'#526455','#c9965d',3)
      line('M35 -2 Q205 -57 318 -98',null,'#301512',5)
      g.restore()
    }
    line('M114 88 C106 -10 238 -58 174 -153 Q140 -181 39 -133 C86 -190 137 -202 168 -202 C237 -210 265 -164 242 -79 C227 -8 299 15 372 56 C338 117 208 233 114 88Z','#9a301d','#daaa67',5)
    line('M192 -127 C176 -11 91 15 151 95 C199 157 332 108 280 38 C242 1 188 22 212 56 C227 76 250 65 240 49',null,'#d79650',7)
    for(let i=0;i<3;i++){
      g.save();g.translate(-18*i,-22*i);g.rotate(.025*i)
      line('M164 -182 Q236 -289 445 -273 C318 -239 281 -174 226 -180 Q286 -209 353 -249 C263 -215 203 -163 164 -182Z',i===1?'#a24320':'#496052','#bf8654',3)
      g.restore()
    }
    arc(160,-177,12,'#cbb888',10)
    arc(160,-177,4,'#140d0d',7)
    for(let j=0;j<5;j++)arc(121+23*j,218+18*j,7,'#995632',4)
    g.restore()
  }
  for(let [r,c,k] of [[126,'#201515',15],[117,'#9d6538',8],[104,'#633028',10],[89,'#957241',8],[73,'#c3a269',3],[41,'#ac4825',19],[35,'#9b794a',7],[16,'#998a5a',11]])arc(800,442,r,c,k)
  g.restore();glaze(g,w,h)
}

function fascia(g,w,h){
  foundation(g,w,h,'#281514')
  g.save();g.scale(w/2048,h/256)
  for(const side of [1,-1]){
    g.save();g.translate(1024,0);g.scale(side,1)
    for(let j=0;j<7;j++){
      g.save()
      const x=140*j+57,v=x/1024
      g.translate(x,150+78*v*v)
      g.rotate(.177*v)
      g.scale(.93-.28*v,1-.71*v*v)
      const p=new Path2D('M-112 35 C-31 61 -65 -60 12 -53 C100 -41 69 74 5 47 C-43 27 -9 -32 19 -12 C39 3 21 30 10 16')
      for(let [c,d] of [['#b48d5c',22],['#281b13',18],[j%2?'#526257':'#b14123',14],['#8d5028',2]]){
        g.strokeStyle=c;g.lineWidth=d;g.stroke(p)
      }
      g.restore()
    }
    g.restore()
  }
  for(let [y,c,d] of [[16,'#a8773e',5],[27,'#83291a',9],[41,'#a8773e',3]]){
    g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(0,y+211)
    g.quadraticCurveTo(1024,y-211,2048,y+211);g.stroke()
  }
  for(let y of [228,240]){g.fillStyle='#b8824c';g.fillRect(0,y,2048,4)}
  g.restore();glaze(g,w,h)
}

function woven(g,w,h){
  foundation(g,w,h,'#581d16')
  g.save();g.scale(w/1024,h/128)
  for(let i=0;i<16;i++){
    g.save();g.translate(i*64,64);g.scale(1,i%2?1:-1)
    g.beginPath();g.moveTo(0,-41);g.lineTo(56,0);g.lineTo(0,41);g.lineTo(-56,0);g.closePath()
    g.fillStyle=i%2?'#281411':'#341512';g.fill()
    for(let [c,b] of [['#b68b57',5],['#281511',2]]){g.strokeStyle=c;g.lineWidth=b;g.stroke()}
    g.beginPath();g.moveTo(-9,0);g.lineTo(0,18);g.lineTo(23,0);g.lineTo(0,-18);g.closePath()
    g.fillStyle=i%2?'#8b6b42':'#99412b';g.fill();g.restore()
  }
  for(let y of [7,15,112,120]){g.fillStyle='#b89163';g.fillRect(0,y,1024,4)}
  g.restore();glaze(g,w,h)
}

// Elliptical camber and separate fascia keep the lacquered cover smooth
// even at eye level. Longitudinal straps follow that same continuous profile.
function dome(w,h,d,ends=false){
  const geo=new T.BoxGeometry(w,h,d,56,1,1)
  const p=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),v=p.getY(i)/h+.5,u=x*2/w
    p.setY(i,h*v*(1-.82*u*u))
    if(n.getY(i)>.8){
      const slope=3.28*h*u/w,k=1/Math.hypot(slope,1)
      n.setXYZ(i,k*slope,k,0)
      uv.setXY(i,.5+z/d,.5+x/w)
    }
    if(Math.abs(n.getZ(i))>.8)uv.setXY(i,.5+x/w,v*(1-.82*u*u))
  }
  if(ends){
    // BoxGeometry keeps the two end faces in the last two index groups.
    const cut=geo.groups[4].start
    const fascia=geo.clone()
    fascia.setIndex(new T.BufferAttribute(geo.index.array.slice(cut),1))
    geo.setIndex(new T.BufferAttribute(geo.index.array.slice(0,cut),1))
    return [geo,fascia]
  }
  return geo
}

export function makeCasket(scene,{material,paint}){
  const {PI,sin,cos}=Math,signs=[-1,1]
  const panelMap=paint(1536,576,lacquer)
  const crownMap=paint(1536,864,crown)
  const endMap=paint(1024,128,fascia)
  const weaveMap=paint(768,96,woven)
  const ebony=material(0x261918)
  const cinnabar=material(0x6c2116)
  const scarlet=material(0x97331e)
  const recess=material(0x0c0b0a,{},'wood')
  const bronze=material(0x866442,{},'bronze')
  const mellow=material(0xc1995c,{},'gilt')
  const celadon=material(0x8eaa8a,{},'jade')
  const enamel=material(0x3f5449,{},'bronze')
  const painted=material(0xfff8ef,{map:panelMap})
  const perched=material(0xfff8ef,{map:crownMap})
  const scrolled=material(0xfff8ef,{map:endMap})
  const brocade=material(0xf4e9d6,{map:weaveMap},'silk')
  const cover=new T.Group()
  const chest=new T.Group()
  cover.name='漆椁 · 可分离拱盖';chest.name='漆椁 · 内外层'
  scene.add(chest,cover)
  const cache=new Map(),pieces=new Map(),helper=new T.Object3D()
  let group=chest
  function form(key,build){
    if(!cache.has(key))cache.set(key,build())
    return cache.get(key)
  }
  function put(m,g,x,y,z,ry=0,rx=0,rz=0,a=1,b=1,c=1){
    if(!pieces.has(m))pieces.set(m,[])
    helper.position.set(x,y,z);helper.rotation.set(rx,ry,rz,'YXZ')
    helper.scale.set(a,b,c);helper.updateMatrix()
    pieces.get(m).push({g,t:helper.matrix.clone()})
  }
  function finish(){
    for(const [m,items] of pieces){
      // Preserve the indexed rings, bosses and rosettes when merging batches.
      const parts=items.map(({g,t})=>{
        const p=g.clone()
        if(!p.index)p.setIndex(Array.from({length:p.attributes.position.count},(_,i)=>i))
        return p.applyMatrix4(t)
      })
      const geo=mergeGeometries(parts)
      const mesh=new T.Mesh(geo,m)
      mesh.castShadow=true;mesh.receiveShadow=true
      group.add(mesh)
    }
    pieces.clear()
  }
  const block=new T.BoxGeometry(),plane=new T.PlaneGeometry()
  function bar(m,x,y,z,w,h,d,round=0){
    if(round){
      const g=form(w+':'+h+':'+d+':'+round,()=>new RoundedBoxGeometry(w,h,d,1,round))
      put(m,g,x,y,z)
    }else put(m,block,x,y,z,0,0,0,w,h,d)
  }
  function camber(w,h,d,y){
    const [top,ends]=dome(w,h,d,true)
    put(perched,top,0,y,0)
    put(scrolled,ends,0,y,0)
  }
  function frame(m,y,w,h,d,t,round=0){
    for(let s of signs){
      bar(m,s*(w-t)/2,y,0,t,h,d,round)
      bar(m,0,y,s*(d-t)/2,w-2*t,h,t,round)
    }
  }
  const stud=new T.SphereGeometry(1,8,5)
  const disk=new T.CylinderGeometry(1,1,1,64)
  const cabochon=new T.SphereGeometry(1,20,12)
  const ferrule=new T.TorusGeometry(1,.103,10,48)
  const hoop=new T.TorusGeometry(1,.078,6,36)
  function fitting(cx,cz,ry,y,scale){
    const at=(m,g,x,v,z,a,b,c,rz=0,rx=0)=>put(m,g,cx+scale*(x*cos(ry)+z*sin(ry)),y+scale*v,cz+scale*(z*cos(ry)-x*sin(ry)),ry,rx,rz,a*scale,b*scale,c*scale)
    const coin=(m,z,r,h)=>at(m,disk,0,0,z,r,h,r,0,PI/2)
    coin(recess,.016,.355,.032);coin(bronze,.036,.332,.037)
    coin(ebony,.057,.278,.012);coin(enamel,.071,.233,.024)
    at(bronze,hoop,0,0,.075,.216,.216,.155)
    at(mellow,hoop,0,0,.082,.172,.172,.098)
    at(enamel,hoop,0,0,.097,.153,.153,.16)
    at(mellow,hoop,0,0,.059,.285,.285,.13)
    for(let i=0;i<16;i++){
      const a=i*PI/8
      at(i%2?bronze:mellow,stud,.315*sin(a),.315*cos(a),.06,.018,.018,.011)
      if(i%2){
        at(bronze,stud,.235*sin(a),.235*cos(a),.082,.031,.031,.009)
        at(ebony,stud,.235*sin(a),.235*cos(a),.087,.02,.02,.009)
        at(mellow,stud,.235*sin(a),.235*cos(a),.092,.009,.009,.009)
      }else{
        at(bronze,stud,.218*sin(a),.218*cos(a),.082,.038,.077,.017,-a)
        at(mellow,stud,.218*sin(a),.218*cos(a),.092,.022,.062,.014,-a)
        at(ebony,stud,.218*sin(a),.218*cos(a),.103,.009,.041,.006,-a)
      }
    }
    at(bronze,cabochon,0,0,.085,.155,.155,.062)
    at(mellow,hoop,0,0,.128,.116,.116,.063)
    at(ebony,hoop,0,0,.136,.095,.095,.102)
    at(enamel,cabochon,0,0,.144,.089,.096,.073)
    at(celadon,ferrule,0,-.176,.189,.171,.183,.218)
    at(bronze,hoop,0,-.176,.187,.148,.159,.188)
    at(mellow,cabochon,0,.009,.209,.038,.042,.025)
  }
  // Exposed joinery and multiple timber mouldings break the light at the rim.
  bar(ebony,0,2.193,0,4.045,.18,7.12,.042)
  bar(recess,0,2.276,0,3.835,.075,6.856)
  frame(ebony,3.05,3.88,1.734,6.94,.19,.021)
  for(let [m,y,w,h,d,t,r] of [
    [bronze,2.201,4.076,.024,7.152,.145,.009],
    [cinnabar,2.312,4.01,.084,7.045,.19,.013],
    [recess,2.378,3.968,.061,7.025,.153,.009],
    [mellow,2.414,3.986,.016,7.042,.158,.006],
    [scarlet,2.454,3.95,.065,7.006,.139,.014],
    [cinnabar,3.767,3.956,.063,7.018,.123,.014],
    [mellow,3.813,3.992,.019,7.052,.145,.007],
    [recess,3.855,4.034,.068,7.122,.218,.015],
    [ebony,3.918,4.074,.078,7.154,.366,.023],
    [bronze,3.961,4.043,.019,7.123,.051,.008],
    [cinnabar,3.962,3.916,.013,6.988,.094,.004],
    [mellow,3.958,3.418,.019,6.49,.037,.005],
  ])frame(m,y,w,h,d,t,r)
  for(let s of signs){
    put(painted,plane,0,3.109,3.472*s,s<0?PI:0,0,0,3.82,1.279,1)
    fitting(0,s*3.47,s<0?PI:0,3.159,1)
    for(let q of signs){
      put(painted,plane,s*1.942,3.109,q*1.709,PI*s/2,0,0,3.383,1.279,1)
      fitting(s*1.94,q*1.709,PI*s/2,3.159,.85)
    }
    for(let j of [-1,0,1]){
      bar(bronze,s*1.953,3.085,j*3.375,.054,1.457,.129,.011)
      bar(ebony,s*1.984,3.085,j*3.375,.014,1.287,.063)
      for(let k=0;k<5;k++)put(mellow,stud,s*1.998,2.543+k*.28,j*3.375,0,0,0,.013,.019,.019)
    }
    for(let j of signs){
      bar(bronze,j*1.831,3.085,s*3.486,.141,1.449,.056,.012)
      bar(ebony,j*1.831,3.085,s*3.517,.066,1.287,.011)
      for(let k=0;k<5;k++)put(mellow,stud,j*1.831,2.543+k*.28,s*3.524,0,0,0,.021,.021,.015)
      for(let a of signs){
        const y=3.116+a*.546
        bar(bronze,j*1.824,y,s*3.503,.222,.14,.064,.021)
        bar(enamel,j*1.824,y,s*3.539,.192,.113,.012,.006)
        for(let c of signs)put(mellow,stud,j*1.824+c*.063,y,s*3.541,0,0,0,.017,.017,.01)
        put(bronze,stud,j*1.824,y,s*3.544,0,0,0,.027,.027,.016)
      }
    }
  }
  // Inner cypress enclosure, a narrower curved lacquer coffin and inlaid bands.
  bar(recess,0,2.368,0,3.596,.22,6.59)
  // Matting, rails and inner joinery are visible only in the cutaway.
  for(let i of signs){
    bar(brocade,i*.971,2.485,0,.389,.014,5.101)
    bar(ebony,0,2.485,i*2.316,1.483,.019,.597)
    for(let a=0;a<10;a++){
      const z=(a-4.5)*.477
      const t=sin(a*8.7+i*5.66)
      put(a%3?bronze:celadon,stud,i*(.97+.021*t),2.527,z,0,0,0,.083,.052,.081)
      put(mellow,hoop,i*(.97+.021*t),2.545,z,0,PI/2,0,.11,.11,.16)
    }
  }
  frame(cinnabar,3.011,2.694,1.075,5.544,.134,.022)
  for(let s of signs){
    put(painted,plane,0,3.054,s*2.636,s>0?PI:0,0,0,2.376,.691,1)
    put(painted,plane,0,3.171,s*3.277,s>0?PI:0,0,0,3.432,.931,1)
    for(let q of signs){
      put(painted,plane,s*1.209,3.054,q*1.311,-s*PI/2,0,0,2.597,.691,1)
      put(painted,plane,s*1.747,3.171,q*1.636,-s*PI/2,0,0,3.21,.931,1)
    }
  }
  frame(bronze,3.52,2.773,.095,5.606,.19,.018)
  frame(ebony,3.586,2.702,.078,5.57,.128,.013)
  frame(mellow,3.626,2.656,.012,5.524,.036,.004)
  frame(cinnabar,2.522,3.067,.152,5.949,.191,.017)
  bar(ebony,0,2.881,0,1.46,.911,3.873,.065)
  bar(brocade,0,3.227,0,1.491,.179,3.898,.009)
  bar(mellow,0,3.347,0,1.506,.026,3.915,.01)
  camber(1.516,.258,3.922,3.36)
  for(let i of [-1,1]){
    put(bronze,dome(1.543,.271,.135),0,3.359,i*1.385)
    for(let y of [-1,1])put(mellow,dome(1.557,.278,.014),0,3.359,i*1.385+y*.062)
    bar(brocade,i*1.55,2.597,0,.378,.046,5.859,.009)
    for(let j=0;j<10;j++){
      const z=(j-4.5)*.577
      put(j%2?celadon:bronze,hoop,i*1.557,2.635,z,.12*j,PI/2,.06,.146,.146,.204)
      put(mellow,stud,i*1.557,2.65,z,0,0,0,.052,.041,.052)
    }
  }
  for(let r of [.207,.169,.127,.071])put(r===.169?celadon:mellow,hoop,0,3.627,0,0,PI/2,0,r,r,.298)
  put(mellow,stud,0,3.642,0,0,0,0,.056,.022,.056)
  finish()
  group=cover
  bar(recess,0,3.991,0,4.059,.054,7.128,.009)
  bar(ebony,0,4.065,0,4.198,.137,7.294,.037)
  bar(mellow,0,4.125,0,4.199,.019,7.295,.007)
  bar(brocade,0,4.184,0,4.145,.118,7.242,.012)
  bar(cinnabar,0,4.257,0,4.161,.052,7.266,.014)
  camber(4.105,.491,7.196,4.28)
  for(let i of [-1,0,1]){
    const z=i*3.29,span=.14
    put(ebony,dome(4.137,.519,span),0,4.28,z)
    for(let q of signs){
      bar(bronze,q*2.073,4.193,z,.047,.298,span+.015,.018)
      for(let dy of [-.066,.066])put(mellow,stud,q*2.104,4.19+dy,z,0,0,0,.017,.021,.021)
    }
    for(let s of signs)put(bronze,dome(4.15,.531,.024),0,4.28,z+s*span*.467)
    for(let j=-8;j<=8;j++){
      const x=.237*j
      put(mellow,stud,x,4.798-.426*(x/2.068)**2,z,0,0,0,.025,.022,.025)
    }
  }
  finish()
  return cover
}
