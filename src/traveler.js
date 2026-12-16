/* Qin traveller — metre units. The garment and the figure are an original
   interpretation for the exhibition, without external textures or a rig. */
import * as T from 'three';

export function createTraveler(){
  const PI=Math.PI, TAU=PI*2, {sin,cos,sqrt,abs,atan2}=Math;
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>clamp(t)**2*(3-2*clamp(t));
  const V=T.Vector3;
  const node=(parent,x=0,y=0,z=0)=>{
    const g=new T.Group();g.position.set(x,y,z);parent?.add(g);return g;
  };
  const root=node(null), hips=node(root), body=node(hips), head=node(body,0,.592,-.014);
  const silk=0x214746, shadow=0x163133, lit=0x315957, ink=0x112628, binding=0x101c20;
  const crimson=0x9d3426, scarlet=0xc34e32, redShade=0x64251e, hemp=0xc7a581;
  const leather=0x543629, hide=0x895435, darkLeather=0x342522, bronze=0xb18a51, brass=0xd4af67;
  const hair=0x201b1a, locks=0x342a25, skin=0xc9906a, cheek=0xb97954, flush=0xa15b40;
  const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.79,metalness:.014,side:T.DoubleSide});
  const cache=new Map();
  function tint(hex){
    if(!cache.has(hex))cache.set(hex,new T.Color(hex));
    return cache.get(hex);
  }
  // One indexed mesh per rotating joint. Continuous rings share normals while
  // the contrasting woven borders retain their own colours.
  function batch(parent){
    const points=[],colors=[],faces=[];
    function vertex([x,y,z],hex,light=1){
      const c=tint(hex);
      points.push(x,y,z);colors.push(c.r*light,c.g*light,c.b*light);
    }
    function quad(a,b,c,d){faces.push(a,b,d,b,c,d)}
    function loft(hex,rings,n=20,pleat=0){
      const off=points.length/3;
      for(let j=0;j<rings.length;j++){
        const [y,w,d,x=0,z=0,hue=hex,shift=0]=rings[j];
        for(let i=0;i<n;i++){
          const a=TAU*i/n+shift, p=cos(7*a+.3)+.63*sin(11*a+1.5);
          const f=1+pleat*p;
          vertex([x+w*sin(a)*f,y,z+d*cos(a)*f],hue,1+p*pleat*2.2);
          if(j>0){
            const k=off+(j-1)*n;
            quad(k+i,k+(i+1)%n,k+(i+1)%n+n,k+i+n);
          }
        }
      }
      const end=off+n*(rings.length-1);
      for(let j=1;j<n-1;j++)faces.push(off,off+j+1,off+j,end,end+j,end+j+1);
    }
    function oval(hex,x,y,z,w,h,d,n=14,steps=8){
      const rows=[];
      for(let i=0;i<=steps;i++){
        const a=PI*(i/steps-.5),r=Math.max(.001,cos(a));
        rows.push([y+h*sin(a),w*r,d*r,x,z]);
      }
      loft(hex,rows,n);
    }
    function cylinder(hex,p,q,r,t=r,n=8){
      const a=new V(...p),b=new V(...q),axis=b.clone().sub(a).normalize();
      const u=new V(abs(axis.x)<.81?1:0,abs(axis.x)<.81?0:1,0).cross(axis).normalize();
      const v=new V().crossVectors(axis,u),off=points.length/3;
      for(let i=0;i<n;i++){
        const angle=i*TAU/n;
        const u0=u.clone().multiplyScalar(cos(angle)).addScaledVector(v,sin(angle));
        vertex(a.clone().addScaledVector(u0,r).toArray(),hex);
        vertex(b.clone().addScaledVector(u0,t).toArray(),hex);
        const j=off+2*i,k=off+2*((i+1)%n);quad(j,k,k+1,j+1);
      }
      for(let i=1;i<n-1;i++)faces.push(off,off+2*i+2,off+2*i,off+1,off+2*i+1,off+2*i+3);
    }
    function cord(hex,path,r,n=7){
      for(let i=1;i<path.length;i++)cylinder(hex,path[i-1],path[i],r,r,n);
    }
    // Woven ribbon following arbitrary curved surfaces.
    function tape(hex,path,dir,w){
      const off=points.length/3;
      path.forEach(([x,y,z],j)=>{
        for(const s of [-.5,.5])vertex([x+s*dir[0]*w,y+s*dir[1]*w,z+s*dir[2]*w],hex);
        if(j){const a=off+2*j-2;quad(a,a+1,a+3,a+2)}
      });
    }
    function finish(){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(points,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.setIndex(faces);g.computeVertexNormals();g.computeBoundingSphere();
      const m=new T.Mesh(g,cloth);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
    }
    return {loft,oval,cylinder,cord,tape,finish};
  }

  // High-belted right-lapped robe. Back and front straps wrap over the same shoulder.
  const b=batch(body);
  b.loft(silk,[
    [-.048,.132,.089],[.042,.16,.104],[.104,.168,.12],[.156,.164,.118],
    [.198,.16,.119],[.225,.178,.134,0,0,shadow],[.25,.187,.14,0,0,lit],
    [.326,.181,.141],[.438,.201,.145,0,-.01],[.493,.207,.127,0,-.01],
    [.534,.179,.107,0,-.012],[.565,.105,.093,0,-.011],[.578,.071,.07,0,-.012]
  ],48,.017);
  b.loft(skin,[[.531,.065,.064,0,-.01],[.606,.057,.057,0,-.014],[.67,.064,.068,0,-.014]]);
  b.loft(hemp,[[.543,.096,.087,0,-.014],[.582,.088,.08,0,-.012],[.599,.07,.069,0,-.014]]);
  b.loft(binding,[[.536,.122,.108,0,-.011],[.582,.098,.09,0,-.011],[.593,.083,.081,0,-.012]]);
  b.loft(crimson,[[.559,.112,.101,0,-.011],[.571,.107,.097,0,-.011]]);
  // The near lapel overlaps the opposite fold.
  for(const side of [-1,1]){
    const p=[[side*.077,.585,-.08],[side*.078,.553,-.108],[side*.048,.507,-.142],
             [0,.461,-.165],[-side*.05,.417,-.169],[-side*.103,.365,-.138],
             [-side*.155,.315,-.092],[-side*.178,.264,-.04]];
    if(side<0)p.splice(4);
    b.tape(ink,p,[.76,-.75*side,0],.054);
    b.tape(crimson,p.map(([x,y,z])=>[x+.006,y,z-.009]),[.76,-.75*side,0],.018);
    b.cord(hemp,p.map(([x,y,z])=>[x+.016,y,z-.01]),.003,5);
  }
  const strap=[[.158,.152,.06],[.133,.224,.109],[.086,.29,.134],[.036,.352,.145],
    [-.027,.417,.144],[-.093,.479,.122],[-.136,.511,.089],[-.149,.539,.043],
    [-.149,.55,-.003],[-.148,.536,-.07],[-.115,.491,-.129],[-.062,.432,-.158],
    [.009,.373,-.161],[.092,.304,-.131],[.154,.247,-.087],[.172,.176,-.038]];
  b.tape(darkLeather,strap,[.78,.62,0],.048);
  b.tape(hide,strap.map(([x,y,z])=>[x,y,z+(z>0?.001:-.001)]),[.78,.62,0],.031);
  for(const side of [-1,1])b.cord(leather,strap.map(([x,y,z])=>[x+side*.015,y+side*.012,z]),.0028,5);
  for(const [x,y,z] of [[-.078,.468,.128],[.082,.294,.14]]){
    b.cylinder(bronze,[x-.019,y-.015,z+.005],[x+.019,y+.015,z+.005],.005);
    b.oval(brass,x,y,z+.01,.0055,.0055,.004,8,4);
  }
  // Belt, overlapping edges and buckled ends.
  b.loft(ink,[[.102,.182,.136],[.202,.175,.133]],36);
  b.loft(darkLeather,[[.109,.187,.142],[.191,.182,.142]],36);
  b.loft(leather,[[.119,.188,.143],[.18,.184,.143]],36);
  for(const y of [.114,.185])b.loft(hide,[[y,.188,.145],[y+.004,.188,.145]],36);
  for(let i=0;i<15;i++){
    const a=i*TAU/15;
    b.oval(bronze,.187*sin(a),.15,.145*cos(a),.006,.007,.006,8,4);
  }
  b.oval(bronze,0,.15,-.151,.052,.032,.011);
  b.oval(darkLeather,0,.15,-.16,.036,.022,.006);
  b.oval(brass,0,.15,-.166,.012,.012,.005);
  for(const x of [-.063,.063])b.loft(hide,[[.108,.014,.012,x,.133],[.193,.014,.012,x,.133]],8);
  b.finish();

  // Small cross-body pouch on the wearer's right, with a folded-over flap.
  const pouch=node(body,.134,.158,.116), bag=batch(pouch);
  bag.loft(leather,[[-.188,.042,.036,.026,.02],[-.177,.084,.05,.018,.023],[-.147,.101,.061,.015,.024],
    [-.05,.104,.064,.012,.021],[-.019,.087,.052,.015,.02],[.004,.06,.023]],18);
  bag.loft(hide,[[-.114,.013,.012,.018,.085],[-.091,.078,.017,.014,.081],
    [-.062,.099,.03,.012,.067],[-.023,.095,.039,.011,.046],[.003,.069,.043,.005,.023]],20);
  bag.cord(darkLeather,[[-.08,-.069,.077],[-.052,-.095,.088],[.015,-.114,.098],[.084,-.092,.087],[.105,-.063,.072]],.004);
  bag.cylinder(leather,[.016,-.084,.096],[.016,-.152,.087],.012);
  bag.oval(bronze,.016,-.106,.103,.015,.016,.007);
  bag.oval(brass,.016,-.106,.11,.007,.008,.004,8,5);
  bag.finish();

  // Facial planes are built from the chin up. The back hair sweeps to a tied knot.
  const h=batch(head);
  h.loft(skin,[[.027,.024,.042,0,-.043],[.039,.044,.064,0,-.033],[.072,.065,.074,0,-.022],
    [.108,.076,.088,0,-.011],[.136,.076,.093,0,-.006],[.172,.075,.089,0,-.004],
    [.203,.067,.078,0,0],[.222,.051,.063],[.235,.016,.019]],28);
  h.loft(skin,[[.08,.01,.009,0,-.096],[.09,.016,.015,0,-.103],[.103,.01,.011,0,-.102],
   [.133,.007,.008,0,-.095]],12);
  h.cord(flush,[[-.022,.065,-.096],[0,.064,-.099],[.022,.065,-.096]],.0026,6);
  h.cord(hair,[[-.022,.049,-.09],[0,.046,-.096],[.022,.049,-.09]],.002,5);
  for(const s of [-1,1]){
    h.oval(cheek,s*.073,.109,.001,.014,.027,.017);
    h.oval(skin,s*.078,.113,-.004,.011,.019,.01);
    h.oval(cheek,s*.031,.12,-.091,.021,.008,.004,12,5);
    h.oval(0xd0ad88,s*.031,.121,-.095,.015,.0045,.003,10,5);
    h.oval(hair,s*.029,.12,-.098,.004,.0045,.0025,8,5);
    h.cord(hair,[[s*.013,.14,-.098],[s*.038,.142,-.089],[s*.054,.137,-.076]],.0038);
    h.cord(hair,[[s*.072,.096,-.036],[s*.074,.138,-.041],[s*.066,.181,-.049]],.007,6);
  }
  h.loft(hair,[[.05,.04,.045,0,.045],[.077,.064,.07,0,.032],[.133,.079,.086,0,.016],
    [.166,.082,.096,0,.009],[.187,.079,.102,0,.003],[.215,.067,.085,0,.005],
    [.233,.05,.061,0,.008],[.247,.02,.028,0,.012]],28,.014);
  for(let i=-5;i<=5;i++){
    const k=i/5;
    h.cord(i%2?0x2b2320:locks,[[k*.048,.075,.098-.023*k*k],[k*.069,.128,.103-.035*k*k],
      [k*.071,.178,.103-.041*k*k],[k*.051,.216,.085-.019*k*k],[k*.024,.24,.053]],.0025,5);
  }
  h.oval(hair,0,.253,.035,.05,.04,.046,22,12);
  h.loft(redShade,[[.228,.04,.045,0,.033],[.24,.046,.046,0,.033],[.247,.041,.044,0,.034]]);
  h.loft(crimson,[[.234,.047,.047,0,.033],[.241,.048,.047,0,.033]]);
  h.cylinder(hide,[-.069,.257,.025],[.068,.249,.032],.0045,.0038);
  h.oval(bronze,-.067,.257,.025,.0075,.008,.0075,10,6);
  h.oval(crimson,.004,.232,.081,.015,.014,.013,10,7);
  h.finish();
  const ribbons=[];
  for(const s of [-1,1]){
    const ribbon=node(head,.004,.232,.081),r=batch(ribbon);
    const path=[[0,0,0],[s*.014,-.024,.014],[s*.025,-.082,.03],[s*.022,-.143,.036],[s*.008,-.195+(s>0?.049:0),.04]];
    r.tape(s===1?scarlet:crimson,path,[1,0,0],.019);
    r.tape(redShade,path.map(([x,y,z])=>[x+.008,y,z+.001]),[1,0,0],.003);
    r.finish();ribbons.push(ribbon);
  }

  const arms=[],legs=[];
  for(const s of [-1,1]){
    const upper=node(body,.188*s,.48,0), lower=node(upper,0,-.284,0);
    const a=batch(upper),l=batch(lower);
    a.loft(silk,[[-.341,.061,.081,0,0,shadow],[-.316,.076,.101,0,.012],[-.274,.083,.113,0,.026],
      [-.224,.081,.101,0,.018,lit],[-.19,.084,.11,0,.014],[-.086,.08,.091],[-.013,.074,.081],
      [.029,.066,.074,-.009*s,0],[.057,.046,.05,-.024*s],[.064,.015,.023,-.027*s]],32,.031);
    a.finish();
    l.loft(silk,[[-.254,.076,.106,0,.045,shadow],[-.202,.084,.122,0,.056],
      [-.172,.085,.12,0,.05,lit],[-.153,.084,.121,0,.045],[-.052,.084,.118,0,.032],
      [.001,.078,.098,0,.012],[.053,.057,.061]],32,.037);
    l.loft(ink,[[-.259,.078,.109,0,.045],[-.204,.086,.124,0,.056]],26);
    l.loft(crimson,[[-.234,.085,.12,0,.051],[-.215,.086,.123,0,.055]],26);
    l.loft(hemp,[[-.245,.082,.116,0,.048],[-.24,.083,.117,0,.05]],26);
    l.loft(0x111b1a,[[-.26,.069,.094,0,.046],[-.256,.07,.094,0,.045]],24);
    l.loft(skin,[[-.359,.017,.026,0,-.009],[-.341,.022,.037],[-.307,.022,.041],
       [-.278,.024,.033],[-.234,.024,.03]],14);
    for(let i=0;i<4;i++){
      const z=(i-1.5)*.017;
      l.oval(skin,-s*.007,-.356+.004*abs(i-1),z,.013,.031-.004*abs(i-1),.009,8,5);
    }
    l.oval(cheek,-s*.019,-.317,-.03,.013,.029,.014,9,6);
    l.finish();arms.push({upper,lower,s});

    const thigh=node(hips,.088*s,0,0),knee=node(thigh,0,-.431,0),ankle=node(knee,0,-.431,0);
    const t=batch(thigh),k=batch(knee),f=batch(ankle);
    t.loft(shadow,[[-.471,.052,.059],[-.392,.057,.06],[-.345,.056,.058],
      [-.18,.05,.054],[-.06,.05,.061],[.034,.054,.064]],20,.024);
    t.finish();
    k.loft(shadow,[[-.405,.038,.042],[-.327,.039,.043],[-.222,.044,.046],
      [-.123,.069,.074,0,.012],[-.085,.067,.068],[-.06,.072,.075],[.022,.061,.068],[.046,.042,.052]],20,.026);
    k.loft(0x514537,[[-.408,.049,.05],[-.282,.054,.061,0,.004],[-.199,.064,.068,0,.008],
      [-.135,.068,.076,0,.011]],18);
    for(let i=0;i<7;i++){
      const u=i/6,w=.05+.018*u,y=-.376+.236*u;
      k.loft(i===6?darkLeather:0x83725a,[[y,w+.002,w+.009,0,.01*u],[y+.011,w+.003,w+.01,0,.01*u]],16);
    }
    k.loft(darkLeather,[[-.431,.055,.064],[-.331,.059,.071],[-.315,.059,.073]],18);
    k.finish();
    f.loft(darkLeather,[[-.078,.055,.127,0,-.059],[-.06,.057,.131,0,-.06],
      [-.036,.056,.13,0,-.06],[-.014,.054,.093,0,-.025],[.026,.049,.064]],22);
    f.loft(0x241e1b,[[-.08,.054,.126,0,-.06],[-.063,.058,.132,0,-.06]],24);
    f.oval(leather,0,-.037,-.147,.049,.026,.05,16,8);
    f.finish();legs.push({thigh,knee,ankle,s});
  }

  // A single pleated garment follows both knees. Each transverse section envelopes
  // the two moving trouser legs rather than swinging like a rigid cone.
  const n=80;
  const levels=[
    [-.408,ink],[-.393,binding],[-.392,scarlet],[-.379,crimson],[-.378,ink],
    [-.356,ink],[-.355,0x9a7646],[-.351,bronze],[-.35,shadow],[-.33,silk],
    [-.248,silk],[-.175,silk],[-.092,silk],[-.036,silk],[.038,silk],[.086,silk],[.125,shadow]
  ];
  const skirtG=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(n*levels.length*3),3);
  pos.setUsage(T.DynamicDrawUsage);
  const cols=[],ix=[],angles=[];
  for(let i=0;i<n;i++)angles.push([sin(i*TAU/n),cos(i*TAU/n),i*TAU/n]);
  levels.forEach(([y,color],j)=>{
    for(let i=0;i<n;i++){
      const a=angles[i][2],x=i+j*n,i1=j*n+(i+1)%n;
      if(j)ix.push(x-n,i1-n,x,i1-n,i1,x);
      const welt=Math.round((.415-.17*(y+.408))*n);
      const weave=(j===4 && i%4===0)||(j===5 && i%4===2);
      const c=tint(weave?0x8a6740:i===welt&&y>-.35?binding:i===welt+1&&y>-.35?lit:color);
      const shade=.94+.077*cos(13*a+.36)+.036*cos(20*a);
      cols.push(c.r*shade,c.g*shade,c.b*shade);
    }
  });
  skirtG.setIndex(ix);skirtG.setAttribute('position',pos);skirtG.setAttribute('color',new T.Float32BufferAttribute(cols,3));
  skirtG.boundingSphere=new T.Sphere(new V(0,-.17,0),.95);
  const skirt=new T.Mesh(skirtG,cloth);skirt.castShadow=true;skirt.receiveShadow=true;hips.add(skirt);

  const waist=new V();
  let phase=0,clock=0,v=0;
  function animate(dt,speed){
    dt=clamp(dt,0,.08);clock+=dt;
    v=mix(v,clamp(speed,0,11),1-Math.exp(-dt*(speed>v?11:14)));
    const moving=smooth(v/.90),run=smooth((v-2.75)/2.25),fast=smooth((v-5.4)/5.5);
    const rate=mix(.685+.255*v,1.42+.074*v,run);
    phase=(phase+dt*rate*moving)%1;
    // Shorten the support interval as speed rises, keeping planted feet
    // moving backward at exactly the speed of the character root.
    const maxReach=.411+.009*run+.023*fast;
    const contact=Math.min(.583-.139*run,2*rate*maxReach/Math.max(v,.01));
    const reach=v*contact/(2*rate);
    const wave=(phase+.25-.5*contact)*TAU,breath=sin(clock*2.15),lean=.033*moving+.142*run+.081*fast;
    const sway=sin(wave-.09);
    const bob=cos(2*TAU*(phase+.036));
    let pelvis=.908+breath*.0025+moving*(-.043-.028*bob)+run*(-.011-.009*bob);
    // Solve feet first. Limit the pelvis height at heel strike to keep tread fixed.
    for(const leg of legs){
      const u=(phase+(leg.s===1?.5:0))%1, support=u<contact;
      const t=support?u/contact:(u-contact)/(1-contact);
      const arc=support?0:sin(t*PI);
      const z=support?(2*t-1)*reach:reach*cos(t*PI)+Math.min(.108+run*.042,reach*(1-contact)/(PI*contact))*sin(2*t*PI)*(1-.68*smooth(2*t-1))*moving;
      const toe=support?(.144*(1-smooth(t/.19))-(.28+.28*run)*smooth((t-.76)/.24)):
        mix(-.28-.28*run,.144,smooth(1.38*t))-(.23+.48*run)*arc*(1+.47*sin(t*TAU));
      const angle=toe*moving;
      const ankle=.08+Math.max(.19*-sin(angle),.055*sin(angle))+
        arc**1.62*(.062+.059*run+.015*fast)*(1+.88*sin(t*TAU))*moving;
      leg.z=z;leg.foot=angle;leg.y=ankle;
      pelvis=Math.min(pelvis,ankle+sqrt(.858**2-z*z));
    }
    hips.position.set(-sway*.023*moving,pelvis,0);
    body.rotation.set(-lean+.005*breath,-cos(wave-.22)*moving*(.132+.132*run),.029*sway*moving+.006*sin(clock*1.42),'YXZ');
    head.rotation.set(lean*.83+sin(wave*2)*.019*moving+.012*breath,-body.rotation.y*.77+.043*sin(clock*.87),-body.rotation.z*.75);
    for(const leg of legs){
      const down=pelvis-leg.y;
      const reachAngle=Math.acos(clamp(Math.hypot(down,leg.z)/.862));
      const angle=atan2(-leg.z,down)+reachAngle;
      leg.thigh.rotation.x=angle;
      leg.knee.rotation.x=-2*reachAngle;
      leg.ankle.rotation.x=leg.foot-angle+2*reachAngle;
      leg.ankle.rotation.y=-leg.s*.053;
      leg.kz=-.431*sin(angle);leg.ky=-.431*cos(angle);
    }
    for(const {upper,lower,s} of arms){
      const swing=s*cos(wave-.18)*(.365+run*.34+fast*.106)*moving;
      const fold=.186+.115*moving+.83*run+.16*fast;
      upper.rotation.set(swing-.416*fold+lean*.51+.02*breath,.035*s,s*(.161+.101*run+.019*abs(swing)));
      lower.rotation.set(fold+swing*.14+.026*sin(2*wave)*moving,.16*s,-s*(.047+.122*run));
    }
    pouch.rotation.set(.058-.112*cos(wave-.45)*moving,.57,.041+.069*sin(2*wave-.55)*moving);
    for(let i=0;i<2;i++){
      ribbons[i].rotation.x=-.09-.29*moving-.40*run-.118*sin(wave*2-i*.62)*moving;
      ribbons[i].rotation.z=.077*sin(clock*2.38+i)+.197*sin(wave-.88*i)*moving;
    }
    for(let j=0;j<levels.length;j++){
      const y=levels[j][0],drop=clamp((.113-y)/.521),f=drop**1.62;
      const sample=leg=>{
        if(y>=0)return 0;
        const ratio=y/Math.min(-.22,leg.ky);
        const a=Math.min(1.09,ratio);
        const contour=mix(a,smooth(a*.98),.41);
        return leg.kz*contour;
      };
      const left=sample(legs[0]),right=sample(legs[1]);
      const atWaist=smooth((y+.091)/.216);
      const wide=Math.max(0,-left,-right),back=Math.max(0,left,right);
      const center=(back-wide)*.415+.011*f;
      const depth=.145+.012*drop+.03*f+(back+wide)*.462;
      const radius=.185+.041*drop+.036*f+abs(left-right)*.065;
      for(let i=0;i<n;i++){
        const [sx,cz,a]=angles[i],rip=sin(12*a+.24*drop)+.48*cos(19*a+drop*.73);
        const pleat=(.003+.014*f)*rip;
        const hemWave=.008*cos(4*a)+.016*run+.015*sin(wave*2+a*3-.72)*moving;
        const x=(radius+pleat)*sx+.014*f*moving*sin(wave-.64);
        const z=center+(depth+pleat)*cz+sx*(right-left)*.206+.022*run*f;
        waist.set(.176*sx,y+.024,.131*cz).applyQuaternion(body.quaternion);
        pos.setXYZ(j*n+i,mix(x,waist.x,atWaist),mix(y+f*hemWave,waist.y,atWaist),mix(z,waist.z,atWaist));
      }
    }
    pos.needsUpdate=true;skirtG.computeVertexNormals();
  }
  animate(0,0);
  return {root,animate};
}
