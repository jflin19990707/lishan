import * as T from 'three'

// Conjectural cast bronze lamp. Keep the burner, emission centre and shadow
// source on the same axis. Profile coordinates are metres at the aisle scale.
export function oilStand({paint,material,add,contact,coal,gold,embers}){
 const {PI,sin,cos}=Math
 const profile=(points,n)=>new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),n)
 const bronze=profile([[.002,0],[.252,0],[.261,.005],[.265,.014],[.265,.034],
   [.261,.042],[.254,.044],[.252,.052],[.224,.057],[.196,.087],[.144,.102],
   [.106,.139],[.088,.16],[.08,.177],[.078,.201],[.057,.213],[.051,.238],
   [.058,.245],[.058,.255],[.051,.259],[.042,.316],[.036,.576],[.043,.657],
   [.052,.677],[.053,.693],[.049,.704],[.055,.73],[.084,.749],[.094,.766],
   [.096,.789],[.091,.797],[.092,.807],[.125,.821],[.147,.834],[.184,.842],
   [.231,.857],[.248,.873],[.265,.899],[.287,.975],[.295,.997],[.302,1.002],
   [.302,1.013],[.298,1.017],[.3,1.026],[.305,1.031],[.303,1.038],[.293,1.042],
   [.281,1.041],[.275,1.034],[.269,1.006],[.254,.957],[.247,.949],[.214,.933],
   [.168,.925],[.106,.918],[.001,.915]],32)
 const uv=bronze.attributes.uv,position=bronze.attributes.position
 for(let i=0;i<position.count;i++)uv.setY(i,position.getY(i)/1.042)
 // Narrow engraved spirals, chasing and dark residue under the lip. Keep the
 // ornament tied to the casting even when the same lamp is placed at scale.
 const chase=paint(2048,1024,(g,w,h)=>{
   const ramp=g.createLinearGradient(0,0,0,h)
   for(const [y,shade] of [[0,'#f9f5de'],[.042,'#a09686'],[.138,'#a6a596'],[.198,'#766856'],
     [.245,'#c2c2b8'],[.36,'#e7dfcb'],[.72,'#cfc9b9'],[.83,'#88897e'],[.981,'#ded8bc'],[1,'#99927f']])ramp.addColorStop(y,shade)
   g.fillStyle=ramp;g.fillRect(0,0,w,h)
   for(const y of [21,36,48,55,126,130,157,167,207,297,332,733,767,844,949,990,1010]){
     g.fillStyle='#564839';g.fillRect(0,y,w,2.4)
     g.fillStyle='#fbefce';g.fillRect(0,y+2.4,w,1)
   }
   for(const [n,cy,height] of [[32,90,29],[18,956,22],[8,276,16]]){
     for(let i=0;i<n;i++){
       g.save();g.translate(w*(i+.5)/n,cy);g.scale(w/(64*n),height/32)
       for(let turn=0;turn<2;turn++){
         g.rotate(PI);g.beginPath();g.moveTo(-33,3)
         g.bezierCurveTo(-26,-28,13,-33,19,-12)
         g.bezierCurveTo(23,6,-9,7,-9,-8)
         g.bezierCurveTo(-9,-17,6,-15,4,-9)
         g.lineWidth=6;g.strokeStyle='#584e3e';g.stroke()
         g.lineWidth=2;g.strokeStyle='#e2d5ab';g.stroke()
       }
       g.restore()
     }
   }
   for(let i=0;i<16;i++){
     g.strokeStyle='#7d8076';g.lineWidth=9;g.beginPath()
     const x=w/16*i
     g.moveTo(x,355);g.quadraticCurveTo(x+63,388,x+60,672)
     g.quadraticCurveTo(x+67,386,x+128,355);g.stroke()
   }
 })
 const cast=material(0x8e805d,{map:chase,roughness:.45},'bronze')
 const band=profile([[.261,.033],[.268,.035],[.266,.04],[.26,.043]],32)
 const fillet=profile([[.286,.976],[.292,.979],[.292,.983],[.287,.984]],32)
 const fuel=profile([[.001,.953],[.233,.953],[.241,.9535],[.246,.955],[.255,.959]].reverse(),36)
 // The dark oil picks up a compact image of the wick and flame. The thin
 // high meniscus catches the rim at grazing incidence.
 const oil=new T.MeshStandardMaterial({color:0x1a1008,metalness:.05,roughness:.15})
 oil.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 basin;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n basin=position;')
   s.fragmentShader='varying vec3 basin;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 V=inverseTransformDirection(geometryViewDir,viewMatrix);
     vec3 ray=reflect(-V,vec3(0.,1.,0.));
     float r=length(basin.xz);
     vec2 sampleRay=ray.xz/max(.05,ray.y);
     float h=clamp(-dot(basin.xz,sampleRay)/(.0001+dot(sampleRay,sampleRay)),.077,.25);
     vec2 delta=basin.xz+h*sampleRay;
     float glint=exp(-dot(delta,delta)*1360.);
     outgoingLight+=vec3(1.,.44,.072)*(.041*exp(-10.*r)+glint*2.2+.12*smoothstep(.219,.25,r));
     #include <opaque_fragment>
   `)
 }
 const fibre=profile([[.024,.94],[.023,.968],[.018,.975],[.012,1.007],[.011,1.042],[.006,1.064],[.001,1.07]],12)
 const wick=new T.MeshBasicMaterial({color:0xffffff})
 const flicker={value:0}
 wick.onBeforeCompile=s=>{
   s.uniforms.clock=flicker
   s.vertexShader='uniform float clock; varying float tip,aspect;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     tip=position.y*3.97;
     float phase=dot(instanceMatrix[3].xz,vec2(6.21,15.77));
     transformed.x+=tip*tip*(.027*sin(4.7*clock+phase)+.011*sin(10.6*clock+phase));
     transformed.z+=tip*.019*sin(6.04*clock-phase);
     transformed.y*=1.+tip*.078*sin(9.54*clock+phase);
   `).replace('#include <project_vertex>',`#include <project_vertex>
     aspect=abs(dot(normalize(normalMatrix*mat3(instanceMatrix)*normal),normalize(mvPosition.xyz)));
   `)
   s.fragmentShader='varying float tip,aspect;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     float core=smoothstep(.01,.38,tip)*(1.-smoothstep(.39,.92,tip));
     vec3 colour=mix(vec3(.11,.138,.372),vec3(2.93,.80,.068),smoothstep(.036,.155,tip));
     colour+=vec3(5.2,2.14,.47)*core*aspect;
     colour*=1.-.72*smoothstep(.62,1.,tip);
     outgoingLight=colour*(.5+.58*aspect);
     #include <opaque_fragment>
   `)
 }
 const fire=profile([[.001,0],[.022,.016],[.032,.045],[.035,.063],[.03,.092],[.013,.156],[.008,.189],[.001,.252]],14)
 const vertices=fire.attributes.position
 for(let i=0;i<vertices.count;i++)vertices.setX(i,vertices.getX(i)+.027*Math.pow(vertices.getY(i)*4,2))
 function lamp(x,z,y=0,h=1){
   const angle=x*.6+z
   for(const [g,m] of [[bronze,cast],[band,gold],[fillet,gold],[fibre,coal],[fuel,oil]])add(g,m,x,y,z,h,h,h,angle)
   contact(x,y+.024,z,1.08*h)
   const scale=.85+.12*sin(15.61*angle)
   add(fire,wick,x,y+1.027*h,z,h*scale,h*scale,h*scale,angle)
   embers.push([x,y+1.125*h,z,h*2.75])
 }
 return {lamp,wick,flicker}
}
