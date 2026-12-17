// “上具天文” — a possible painted timber canopy. The joinery, asterisms,
// solar bird and lunar ornaments are an interpretation, not a survey.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const {PI,cos,sin,hypot}=Math,TAU=PI*2
function stroke(g,d,c,k=0){
  const p=new Path2D(d)
  if(k){g.strokeStyle=c;g.lineWidth=k;g.stroke(p)}
  else{g.fillStyle=c;g.fill(p)}
}
function spot(g,x,y,r,color){
  g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=color;g.fill()
}
function spiral(g,x,y,a,s,flip=1){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,flip*s)
  const shape='M-133 10 C-80 -13 -88 -79 -11 -79 C60 -79 94 -32 67 11 C47 45 -6 49 -22 17 C-41 -19 1 -44 22 -27 C42 -5 10 15 4 -4 Q22 1 14 -11 C0 -32 -24 5 3 12 C45 26 76 -43 4 -53 C-33 -58 -54 -17 -45 18 C-28 93 74 42 102 72 Q69 68 43 78 C-39 107 -79 63 -74 -9 Q-105 16 -177 32Z'
  stroke(g,shape,'#050c13',11);stroke(g,shape,'#8a6139',6)
  stroke(g,shape,'#2d494a')
  stroke(g,'M-145 23 C-59 -1 -99 -39 -13 -68 C34 -78 88 -22 47 17 C19 45 -19 28 -15 0 M-59 -2 Q-70 82 44 68','#c09258',3)
  stroke(g,'M-212 39 Q-126 6 -94 -52 Q-113 -5 -212 39','#c08048')
  stroke(g,'M-191 59 Q-126 41 -85 5 Q-101 51 -191 59','#92351e')
  g.restore()
}
// Fractal stains in the mineral ground, with a sloping band of powdered mica.
function ground(g,w,h,rng,central){
  g.fillStyle='#0b1726';g.fillRect(0,0,w,h)
  const n=384,tmp=document.createElement('canvas')
  tmp.width=tmp.height=n
  const a=tmp.getContext('2d'),pix=a.createImageData(n,n)
  let grid=new Float32Array(256*256)
  for(let i=0;i<grid.length;i++)grid[i]=rng()
  function noise(x,y){
    let i=Math.floor(x),j=Math.floor(y)
    x-=i;y-=j;x=x*x*(3-2*x);y=y*y*(3-2*y)
    const k=(i+j*256)&65535
    return (1-y)*(grid[k]*(1-x)+grid[(k+1)&65535]*x)+y*(grid[(k+256)&65535]*(1-x)+grid[(k+257)&65535]*x)
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const u=i/n-.5,v=j/n-.5,k=4*(j*n+i)
    const f=noise(u*5,v*5)*.51+noise(u*14,v*14)*.25+noise(u*39,v*39)*.135+noise(u*105,v*105)*.105
    const d=u+.31*sin(v*3)+.31*(f-.51)+.042*sin(v*20)
    const q=(central?1:.63)*Math.max(0,1.09-1.55*(u*u+v*v))
    const blue=q*(.1+f)*(.38+1.47*Math.exp(-32*d*d))*(f+.1)
    const gold=q*Math.exp(-140*(d+.09)**2)*Math.max(0,f-.39)
    pix.data.set([6+18*blue+93*gold,12+41*blue+81*gold,20+50*blue+49*gold,255],k)
  }
  a.putImageData(pix,0,0);g.drawImage(tmp,0,0,w,h)
  for(let i=0;i<20000;i++){
    const y=rng(),tight=i<8000,x=tight?.48-.31*sin((y-.5)*3)+(rng()+rng()+rng()-1.5)*.113:rng()
    const r=.27+Math.pow(rng(),6)*(tight?1.11:2.14)
    spot(g,x*w,y*h,r,rng()<.64?'#d4edebcc':'#edc683be')
  }
  for(let i=0;i<30;i++){
    const x=w*i/29
    g.fillStyle='#04090d5f';g.fillRect(x,0,2,h)
    g.fillStyle='#aca8911b';g.fillRect(x+2,0,1,h)
  }
}
function frieze(g,w,h){
  g.fillStyle='#2a1e18';g.fillRect(0,0,w,h)
  for(let i=0;i<8;i++){
    g.save();g.translate(i*256+125,128);g.scale(1,i%2?1:-1)
    stroke(g,'M-128 0 C-56 14 -43 -99 25 -78 C108 -54 67 43 21 24 C-8 12 -9 -32 24 -24 C41 -18 37 2 20 -4','#bd8b50',30)
    stroke(g,'M-128 0 C-56 14 -43 -99 25 -78 C108 -54 67 43 21 24 C-8 12 -9 -32 24 -24 C41 -18 37 2 20 -4','#752a17',22)
    stroke(g,'M-108 28 C-16 -32 -19 77 31 53 Q77 21 128 0','#b18b54',23)
    stroke(g,'M-108 28 C-16 -32 -19 77 31 53 Q77 21 128 0','#2f5348',15)
    stroke(g,'M-118 43 Q-75 82 -11 84 Q-95 101 -118 43','#c9864d')
    g.restore()
  }
  for(let y of [4,17,231,244]){g.fillStyle='#bf8850';g.fillRect(0,y,w,5)}
}
export function makeFirmament(scene,{material,paint,black,red,gold,copper}){
  let seed=1679
  const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const root=new T.Group();root.name='天文 · 髹漆嵌珠藻井';scene.add(root)
  const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,8)
  const hoop=new T.TorusGeometry(1,.035,8,60).rotateX(PI/2)
  const disk=new T.CylinderGeometry(1,1,1,64)
  const face=new T.PlaneGeometry().rotateX(PI/2)
  const pool=new Map(),tool=new T.Object3D()
  function place(m,g,x,y,z,w,h,d,a=0){
    if(!pool.has(m))pool.set(m,new Map())
    if(!pool.get(m).has(g))pool.get(m).set(g,[])
    tool.position.set(x,y,z);tool.scale.set(w,h,d);tool.rotation.y=a;tool.updateMatrix()
    pool.get(m).get(g).push(tool.matrix.clone())
  }
  function beam(m,x,y,z,w,h,d,a=0){place(m,cube,x,y,z,w,h,d,a)}
  const luster=material(0xecc180,{emissive:0x9e6027,emissiveIntensity:.32},'gilt')
  const wire=material(0xdfab6e,{emissive:0xab752e,emissiveIntensity:.52},'bronze')
  const pearl=material(0xfff8e0,{emissive:new T.Color(2.91,1.96,.79)},'jade')
  const silver=material(0xb4dddb,{emissive:new T.Color(.51,.667,.764)},'jade')
  const band=paint(2048,256,frieze)
  const carving=material(0xfbede2,{map:band,emissiveMap:band,emissive:0x8b6f54,emissiveIntensity:.58,roughness:.41})
  const cedar=material(0x532119,{},'wood')
  // The open well rises in receding, mitred octagonal courses. Only the
  // underside is seen. Avoid occluding the room's directional fill light.
  const tangent=Math.tan(PI/8)
  const courses=new Map()
  function course(m,r,y,w,h){
    const octant=new T.BoxGeometry(1,h,w)
    const p=octant.attributes.position
    for(let j=0;j<p.count;j++)p.setX(j,p.getX(j)*2*tangent*(r+p.getZ(j)))
    if(!courses.has(m))courses.set(m,[])
    courses.get(m).push(octant.translate(0,y,r))
  }
  for(let [m,r,y,w,h] of [
    [black,12.39,14.69,1.05,.54],[cedar,12.59,14.38,.61,.21],
    [copper,12.84,14.26,.086,.055],[luster,12.35,14.26,.057,.06],
    [red,11.95,14.6,.48,.36],[wire,11.83,14.38,.057,.087],
    [black,11.66,14.81,.44,.7],[luster,11.49,14.46,.076,.078],
    [cedar,11.38,15.14,.36,.52],[copper,11.32,14.87,.12,.091],
    [black,10.95,15.39,.68,.57],[luster,10.7,15.1,.082,.07],
    [red,10.57,15.77,.39,.73],[wire,10.39,15.42,.098,.06],
    [black,10.25,16.09,.57,.59],[gold,10.18,15.79,.078,.063],
    [cedar,9.85,16.34,.33,.6],[luster,9.71,16.06,.092,.085],
    [black,9.55,16.68,.4,.55],[copper,9.48,16.38,.085,.07],
    [luster,9.33,16.66,.059,.042],
  ])course(m,r,y,w,h)
  for(const [m,parts] of courses){
    const side=mergeGeometries(parts)
    for(let k=0;k<8;k++)place(m,side,0,0,0,1,1,1,k*PI/4)
  }
  for(let k=0;k<8;k++){
    const a=k*PI/4,c=cos(a),s=sin(a)
    for(let [r,y,w] of [[11.99,14.41,.42],[10.97,15.098,.49],[9.827,16.03,.26]])
      place(carving,face,r*s,y,r*c,2*tangent*(r-w*.5),1,w,a)
    for(let j=-5;j<=5;j++){
      const x=j*.795
      const member=(m,d,y,w,h,l)=>beam(m,s*d+x*c,y,c*d-x*s,w,h,l,a)
      member(black,11.565,14.934,.392,.431,.707)
      member(cedar,11.328,14.942,.273,.269,.75)
      member(gold,11.04,14.798,.28,.032,.136)
      member(red,10.448,15.775,.314,.428,.812)
      member(copper,10.188,15.55,.311,.041,.095)
      place(luster,sphere,12.584*s+x*c,14.267,12.584*c-x*s,.066,.045,.066)
    }
  }
  const deckY=16.89
  function painted(map,k=1){
    return material(0xb8ccde,{map,emissiveMap:map,emissive:0xdde8f2,emissiveIntensity:k,roughness:.66},'mural')
  }
  const heavens=paint(2048,2048,(g,w,h)=>{
    ground(g,w,h,rng,true)
    g.save();g.translate(w*.5,h*.5)
    for(let k=0;k<8;k++){
      g.save();g.rotate(k*PI/4)
      for(let s of [-1,1]){
        g.save();g.scale(s,1)
        stroke(g,'M42 895 Q206 789 390 889 M12 861 Q169 745 367 850','#a28250',3)
        stroke(g,'M12 874 Q169 762 367 854','#8a371e',7)
        spiral(g,295,791,.03,.8,-1);spiral(g,358,868,.32,.47)
        spiral(g,111,830,-.47,.484)
        g.restore()
      }
      g.restore()
    }
    g.restore()
  })
  place(painted(heavens,.87),face,0,deckY,0,20.5,1,20.5)
  const wings=paint(1536,1536,(g,w,h)=>{
    ground(g,w,h,rng,false)
    for(let i=0;i<4;i++){
      g.save();g.translate(w/2,h/2);g.rotate(i*PI/2)
      for(let j=-3;j<=3;j++)spiral(g,j*202,689,-.25,.674,j%2?1:-1)
      g.restore()
    }
  })
  const wing=painted(wings,.8)
  // Tuck the four triangular corner panels into the chamfered frame.
  const tri=new T.Shape()
  tri.moveTo(13.52,13.49);tri.lineTo(4.41,13.49);tri.lineTo(13.52,4.38);tri.closePath()
  const gusset=new T.ShapeGeometry(tri).rotateX(PI/2)
  for(let j=0;j<4;j++)place(cedar,gusset,0,14.74,0,1,1,1,j*PI/2)
  beam(black,0,17.122,0,27.2,.28,80)
  for(let s of [-1,1])beam(black,13.223*s,14.83,0,.78,.39,79.93)
  for(let s of [-1,1]){
    place(wing,face,0,14.84,s*26.49,27.1,1,27.1,s<0?PI:0)
    beam(black,0,14.39,s*13.04,27,.29,.58)
    beam(red,0,14.31,s*13.38,27,.34,.24)
    beam(luster,0,14.144,s*13.285,27,.06,.046)
    for(let t of [-1,1]){
      for(let j=0;j<5;j++){
        const r=12.61-.768*j,w=1.19+2.011*j
        beam(j%2?red:black,s*r,14.615,t*r,w,.28,.448,s*t*PI/4)
        beam(copper,s*r,14.451,t*r,w+.037,.055,.085,s*t*PI/4)
      }
      beam(black,11.276*s,14.462,11.276*t,5.143,.266,.694,-s*t*PI/4)
      beam(red,11.276*s,14.306,11.276*t,5.143,.079,.51,-s*t*PI/4)
      place(carving,face,11.276*s,14.262,11.276*t,5.126,1,.49,-s*t*PI/4)
    }
  }
  function starMap(points,major=false,y=deckY){
    let last
    for(const [x,z,k=1] of points){
      const r=k*(major?.165:.057)
      if(last){
        const dx=last[0]-x,dz=last[1]-z
        beam(major?wire:luster,x+dx/2,y-.022,z+dz/2,hypot(dx,dz),.036,major?.038:.019,-Math.atan2(dz,dx))
      }
      if(!last||x!==points[0][0]||z!==points[0][1]){
        if(major){
          place(copper,disk,x,y-.048,z,r*1.63,.086,r*1.63)
          place(luster,hoop,x,y-.102,z,r*1.48,.957,r*1.48)
          place(black,disk,x,y-.094,z,r*1.25,.046,r*1.25)
        }
        place(major?pearl:silver,sphere,x,y-(major?.119:.039),z,r,r*.81,r)
      }
      last=[x,z]
    }
  }
  starMap([[-4.24,2.69,1.04],[-2.89,1.22,.94],[-1.21,.81,.92],[.24,-.48,1.07],[-.13,-2.72,.84],[2.45,-3.37,1.12],[3.5,-1.02,1.19],[.24,-.48]],true)
  for(const pts of [
    [[-5.65,4.82],[-4.69,5.56],[-4.12,5.25],[-3.4,6.32]],
    [[-.99,4.7],[.41,5.28],[1.02,4.92],[1.6,5.61],[1.73,6.28]],
    [[2.23,2.27],[2.98,2.39],[3.38,3.01],[4.13,3.17],[4.28,2.69]],
    [[-5.55,-3.39],[-4.18,-3.64],[-3.71,-2.43],[-2.87,-2.51],[-2.44,-1.81]],
    [[-2.39,-6.8],[-2.08,-6.07],[-.82,-6.25],[.15,-5.95],[.68,-6.4]],
    [[3.31,-6.15],[4.28,-5.91],[4.64,-4.92],[5.51,-4.53]]
  ])starMap(pts.map(([x,z])=>[x,z,.69+.66*rng()]))
  for(let s of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    let x=-10.6+5.23*i+rng()*2,z=s*(16.22+j*5.83+rng()*2)
    const pts=[]
    for(let b=0;b<3+((i+j)%4);b++){
      pts.push([x,z,.62+.83*rng()])
      x+=.42+rng()*.84;z+=rng()*2.01-1.005
    }
    starMap(pts,false,14.84)
  }
  for(let s of [-1,1]){
    const solar=s<0,x=6.51*s,z=-.58*s
    const map=paint(768,768,(g,w,h)=>{
      g.translate(w/2,h/2)
      g.fillStyle='#231613';g.fillRect(-384,-384,768,768)
      spot(g,0,0,376,solar?'#d58438':'#a4aca1')
      spot(g,0,0,366,'#141719')
      for(let i=0;i<24;i++){
        g.rotate(PI/12)
        stroke(g,'M-31 350 Q-8 325 31 358 Q-20 348 -31 350',solar?'#e5b465':'#ccd5be')
        spot(g,25,337,4,'#c6834e')
      }
      spot(g,0,0,324,'#b9793d');spot(g,0,0,319,'#42251b')
      spot(g,0,0,313,solar?'#9e3723':'#223947')
      spot(g,0,0,288,solar?'#f5a847':'#b6d4d7')
      spot(g,0,0,274,solar?'#aa4a23':'#4f696f')
      spot(g,0,0,262,solar?'#ef8932':'#ccdeda')
      if(solar){
        // Profile in the style of a lacquered bird on a vermilion roundel.
        const umber='#381d16'
        for(let flip of [-1,1]){
          g.save();g.scale(flip,1)
          stroke(g,'M-33 8 C41 -106 133 31 226 -145 C213 -13 123 32 68 53 L20 85Z',umber)
          for(let j=0;j<3;j++){
            g.rotate(.135)
            stroke(g,'M15 12 C97 -10 171 -50 210 -113 Q165 -11 21 24','#d58944',6)
          }
          stroke(g,'M74 62 Q134 37 198 -85 Q176 69 40 85',umber)
          g.restore()
        }
        stroke(g,'M-72 -73 C-80 -152 51 -160 121 -117 Q43 -115 35 -96 C12 -37 95 -12 43 73 L14 112 L6 195 L-44 166 L-22 112 C-135 -9 8 -66 -72 -73',umber)
        stroke(g,'M-55 -75 Q-163 -110 -122 -151 Q-128 -112 -55 -109 M-29 -89 Q-112 -152 -42 -205 Q-76 -165 5 -117',umber)
        stroke(g,'M-29 60 L-91 112 L-76 154 L-104 167 M25 68 L70 102 L66 144 L116 149 M-8 86 L-8 187 L17 203',umber,12)
        spot(g,16,-104,10,'#ecb664');spot(g,18,-104,5,'#271512')
        stroke(g,'M-28 18 C-11 -23 54 17 17 47 C-10 69 -28 18 7 26','#b25929',7)
      }else{
        spot(g,-85,-53,245,'#162735')
        for(let i=0;i<26;i++){
          const a=rng()*TAU,r=187*rng()
          spot(g,r*cos(a)-43,r*sin(a)-39,1+4*rng(),'#e0d0a8')
        }
        spiral(g,-88,36,-.55,.49,-1)
        spiral(g,6,-81,-.24,.31,1)
        spiral(g,-118,-122,.1,.23,-1)
      }
      // Flaked foil and abrasions in the metalwork.
      for(let i=0;i<42000;i++){
        g.fillStyle=rng()<.42?'#27141253':'#d794511f'
        g.fillRect(rng()*768-384,rng()*768-384,.8+5*rng()**3,.8+6*rng()**5)
      }
    })
    const ore=material(0xfddcaf,{map,emissiveMap:map,emissive:solar?0xffd182:0xb5d2df,emissiveIntensity:solar?.91:.69,metalness:.49},'gilt')
    place(black,disk,x,deckY-.091,z,1.618,.174,1.618)
    place(copper,hoop,x,deckY-.153,z,1.59,1.83,1.59)
    place(luster,hoop,x,deckY-.183,z,1.408,.911,1.408)
    const round=new T.CircleGeometry(1,96).rotateX(PI/2)
    place(ore,round,x,deckY-.192,z,1.391,1,1.391)
    for(let i=0;i<28;i++){
      const a=TAU*i/28
      place(luster,sphere,x+1.495*sin(a),deckY-.18,z+1.495*cos(a),.048,.062,.048)
    }
  }
  for(const [m,shapes] of pool)for(const [g,transforms] of shapes){
    const mesh=new T.InstancedMesh(g,m,transforms.length)
    transforms.forEach((t,i)=>mesh.setMatrixAt(i,t))
    root.add(mesh)
  }
}
