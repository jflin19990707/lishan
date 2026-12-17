import * as T from 'three'

// A single tileable texture packs broad mineral mottling, fine sand, pores
// and aggregate. Generate once per world. All shading lengths are in metres.
function surfaceMap(){
  let seed=173
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const n=512, map=new Uint8ClampedArray(n*n*4), field=new Float32Array(n*n)
  const ease=t=>t*t*(3-2*t)
  for(let size=8;size<=256;size*=2){
    const grid=Float32Array.from({length:size*size},()=>random()-.5)
    const amplitude=118*(size/8)**(-.31)
    for(let y=0;y<n;y++){
      const v=y*size/n,j=Math.floor(v),t=ease(v-j)
      const row=j*size, next=(j+1)%size*size
      for(let x=0;x<n;x++){
        const u=x*size/n,i=Math.floor(u),k=(i+1)%size,s=ease(u-i)
        field[y*n+x]+=amplitude*((grid[row+i]*(1-s)+grid[row+k]*s)*(1-t)
                                      +(grid[next+i]*(1-s)+grid[next+k]*s)*t)
      }
    }
  }
  for(let i=0;i<field.length;i++){
    map[i*4]=128+field[i]
    map[i*4+1]=random()*255
    map[i*4+2]=random()>.972?255:0
    map[i*4+3]=128
  }
  // Broken stone chips scattered at mixed scales. The alpha channel encodes
  // a shallow dark rim and a positive centre for the derivative normal.
  for(let i=0;i<1900;i++){
    const x=random()*n|0,y=random()*n|0,r=1.2+random()**4*5
    const h=r*(.52+.48*random()),skew=random()-.5
    for(let v=-Math.ceil(h);v<=h;v++)for(let u=-Math.ceil(r);u<=r;u++){
      const d=((u+v*skew)/r)**2+(v/h)**2+random()*.17
      if(d<1)map[4*(((v+y+n)%n)*n+(x+n+u)%n)+3]=d<.62?250-100*d:46
    }
  }
  const tex=new T.DataTexture(new Uint8Array(map.buffer),n,n,T.RGBAFormat)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.magFilter=T.LinearFilter
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.generateMipmaps=true
  tex.anisotropy=4
  tex.needsUpdate=true
  return tex
}

const finishGLSL=`
  vec3 f=abs(vFace);
  bool ground=f.y>.84;
  vec2 p=ground?vPt.xz:vec2(f.x>f.z?vPt.z:vPt.x,vPt.y);
  float grade=vPt.y-dot(vPt.xz,vec2(.006,.021));
  vec3 base=diffuseColor.rgb;
  // The exporter keeps a constant sRGB swatch per triangle. These are its
  // linear 8-bit values, shared by the fine mesh and distant landmarks.
  ivec3 c=ivec3(floor(base*255.+.5));
  bool tile=c.r==22&&c.g==29||c.r==45&&c.g==58;
  bool stone=c.r==119&&c.g==103||c.r==128&&c.g==107||c.r==90&&c.g==72;
  bool wall=c.r==139&&c.g==79||c.r==159&&c.g==93;
  bool whitewash=c.r==218&&c.g==181;
  bool timber=c.r==109&&c.g==13||c.r==46&&c.g==16||c.r==17&&c.g==9||c.r==11&&c.g==43;
  bool track=c.r==90&&c.g==57;
  bool road=c.r==190&&c.g==144||track;
  bool grass=!road&&base.g>base.b*1.59&&base.r<base.g*1.36;

  vec4 grain=texture2D(stipple,p*.52)-.5;
  vec4 small=texture2D(stipple,p*.136+vec2(.28,.51))-.5;
  vec4 patches=texture2D(stipple,mat2(.027,.019,-.019,.027)*p)-.5;
  float pores=grain.b+.47;
  float m=1.+.59*small.r+.49*grain.r+.23*grain.g-.41*pores+.37*patches.r;
  float relief=.004*small.r+.0019*grain.r+.00078*grain.g-.001*pores;
  float gloss=0.;
  float wear=smoothstep(.08,.32,small.r+grain.r*.51+patches.r*.3);

  // Continue the dirt shader across the narrow track mesh. This avoids
  // hard edges while keeping both ruts on the exported cart path.
  if(track)base=vec3(190.,144.,79.)/255.;
  if(timber){
    // Long fibres, intermittent strips of dulled lacquer and exposed wood.
    vec2 uv=ground?p.yx:p;
    uv.x+=.021*small.r+.003*grain.r;
    vec4 fibres=texture2D(stipple,uv*vec2(1.53,.063))-.5;
    float cut=smoothstep(.30,.47,fibres.r+.56*small.r+grain.r*.43);
    base=mix(base*vec3(.70,.82,.85),vec3(.27,.109,.045),cut*.78);
    m=1.+.82*fibres.r+.18*fibres.g+.40*small.r+.29*patches.r+.12*grain.g;
    relief=.0011*fibres.r+.00019*fibres.g+.0004*small.r-.0006*cut;
    gloss=.058*(1.-cut)*(.9+fibres.r);
  }else if(tile){
    vec4 fired=texture2D(stipple,p*vec2(.98,.16))-.5;
    m+=.42*fired.r+.26*wear;
    base*=vec3(.71,.72,.77);
    relief*=.53;
    gloss=.036*(1.-wear);
    // The long gallery roofs outside the main courts are simplified planes.
    // Preserve their cover tile rhythm until the spacing is subpixel.
    if(f.y>.26&&f.y<.996&&vPt.x<260.&&abs(vPt.z+258.)>22.){
      vec2 roof=(f.x>f.z?vPt.zx:vPt.xz)/vec2(.254,.36);
      float visibility=1.-smoothstep(.19,.72,fwidth(roof.x));
      float rib=1.-smoothstep(.02,.28,abs(fract(roof.x)-.5));
      float joint=smoothstep(.90,1.,fract(roof.y));
      m+=((rib-.29)*.42-joint*.21)*visibility;
      relief+=(.025*rib-.008*joint)*visibility;
    }
  }else if(wall||whitewash){
    vec4 runoff=texture2D(stipple,p*vec2(.39,.043)+vec2(.66,.22))-.5;
    float stain=smoothstep(.05,.33,runoff.r+.26*grain.r+.57*patches.r);
    float rising=1.-smoothstep(.08,1.38,grade+.77*small.r+.3*grain.r);
    base*=mix(vec3(.88,.89,.96),vec3(.47,.42,.32),.37*stain+.54*rising);
    if(wall&&!ground){
      float y=p.y+.062*small.r+.015*grain.r+.13*patches.r;
      float seam=abs(fract(y*3.8)-.5)*.263;
      float joint=1.-smoothstep(.0,.012+fwidth(y),seam);
      float crust=texture2D(stipple,vec2(p.x*.072,y*.84)).r-.5;
      m+=.69*crust+.24*small.a-.22*joint-.22*pores;
      relief+=crust*.008-joint*.004+.003*small.a;
    }else{
      m=mix(1.,m,.63)-.063*wear;
      relief*=.72;
    }
  }else if(stone){
    base*=vec3(.79,.80,.86);
    m+=.42*small.a+.30*grain.a-.13*wear;
    relief+=.004*small.a+.002*grain.a;
    // Slightly chipped, dark joints aligned with the existing courtyard blocks.
    if(ground&&abs(vPt.x+128.)<14.92&&vPt.z< -217.7&&vPt.z> -243.73&&grade<.23){
      float row=(-vPt.z-218.)/.635;
      float offset=mod(floor(row+.5),2.)*.5;
      vec2 edge=abs(fract(vec2((vPt.x+128.)/.93-offset,row+.5))-.5);
      edge=(.5-edge)*vec2(.93,.635);
      float d=min(edge.x,edge.y)+grain.r*.012+grain.g*.006;
      float joint=1.-smoothstep(.003,.026,d);
      m-=.51*joint;
      relief-=.007*joint;
    }
  }else if(ground){
    float broad=texture2D(stipple,p*.0048).r-.5;
    m+=.09*patches.r+.38*broad;
    if(grass){
      base*=mix(vec3(.41,.53,.56),vec3(.89,.78,.72),smoothstep(-.28,.28,patches.r+broad));
      m+=.32*grain.r+.16*small.r+.22*small.g;
      relief*=.89;
    }else{
      base*=vec3(.79,.75,.76);
      m=mix(1.,m,.75)+.54*small.a+.43*grain.a+.28*small.g+.13*patches.g;
      relief=relief*.55+.004*small.a+.0016*grain.a+.0016*small.g;
      if(road&&vPt.x>215.&&vPt.x<588.&&abs(vPt.z)<3.){
        float x=vPt.x;
        float z=vPt.z+.13+.19*sin(x*.17)+.055*sin(x*.45);
        float d=abs(abs(z+.12*small.r+.05*grain.r)-.92);
        float rut=1.-smoothstep(.014,.157+.1*patches.r,d);
        float worn=1.-smoothstep(.02,.42,d);
        m-=(.23+.48*small.r)*rut+.093*worn;
        m+=.052*(1.-smoothstep(.0,.11,abs(d-.18)));
        relief-=.013*rut;
      }
      float gateway=min(abs(vPt.x-520.),abs(vPt.x-322.));
      m*=1.-.43*(1.-smoothstep(5.,13.,gateway))*(1.-smoothstep(16.,25.,abs(vPt.z)));
    }
  }else if(c.r==157||c.r==122){
    gloss=.31;
    base*=mix(vec3(.97,.89,.72),vec3(.33,.57,.58),wear);
  }
  // The same contact field extends from pavement up onto the foot of walls.
  if(grade<1.5){
    bool gate=vPt.x>100.;
    vec2 uv=(vPt.xz-(gate?vec2(280.,-80.):vec2(-288.,-365.)))/320.;
    float edge=min(min(uv.x,1.-uv.x),.25-abs(uv.y-.25));
    float contact=texture2D(occlusion,clamp(uv+vec2(0.,gate?0.:.5),0.,1.)).r;
    m*=1.-.67*contact*smoothstep(0.,.026,edge)*(1.-smoothstep(.10,1.5,grade));
  }
  if(!ground){
    m*=.57+.43*smoothstep(.0,.76,grade);
  }
  diffuseColor.rgb=max(vec3(.003),base*clamp(m,.21,1.68));
`

// Rasterize architecture intersecting the ground at the gates and hall.
// Two 320 × 160 m strips are packed vertically. The map is made once
// using the existing landmarks, so it needs no extra camera or draw pass.
function contactField(geometry){
  const n=1024, scale=n/320
  const mask=document.createElement('canvas')
  mask.width=mask.height=n
  const ctx=mask.getContext('2d')
  const xyz=geometry.attributes.position.array
  ctx.fillStyle=ctx.strokeStyle='white'
  ctx.lineWidth=.84
  for(let i=0;i<xyz.length;i+=9){
    const gate=xyz[i]>100
    // The hall occupies the bottom half of the atlas.
    const x0=gate?280:-288,z0=gate?-80:-365-160
    if(xyz[i]<x0||xyz[i]>x0+320||Math.abs(xyz[i+2]-(gate?0:-285))>80)continue
    const a=xyz[i+1]-.006*xyz[i]-.021*xyz[i+2]
    const b=xyz[i+4]-.006*xyz[i+3]-.021*xyz[i+5]
    const c=xyz[i+7]-.006*xyz[i+6]-.021*xyz[i+8]
    if(Math.max(a,b,c)<.33||Math.min(a,b,c)>1.35)continue
    ctx.beginPath()
    for(let j=i;j<i+9;j+=3)ctx.lineTo((xyz[j]-x0)*scale,(xyz[j+2]-z0)*scale)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
  const out=document.createElement('canvas')
  out.width=out.height=n
  const blur=out.getContext('2d')
  blur.fillRect(0,0,n,n)
  for(const [radius,opacity] of [[5.5,.70],[.85,.82]]){
    blur.filter='blur('+radius+'px)'
    blur.globalAlpha=opacity
    blur.drawImage(mask,0,0)
  }
  const tex=new T.CanvasTexture(out)
  tex.flipY=false
  return tex
}

export function finishes(geometry){
  const tex=surfaceMap(),occlusion=contactField(geometry)
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.stipple={value:tex}
    shader.uniforms.occlusion={value:occlusion}
    const vary='varying vec3 vPt; varying vec3 vFace;\n'
    shader.vertexShader=vary+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvPt=position; vFace=normal;')
    shader.fragmentShader=vary+'uniform sampler2D stipple,occlusion;\n'+shader.fragmentShader
      .replace('#include <color_fragment>','#include <color_fragment>\n'+finishGLSL)
      .replace('#include <normal_fragment_maps>',`
        // Recover the surface gradient in view space, without stored tangents.
        vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
        vec3 r1=cross(sy,normal),r2=cross(normal,sx);
        float det=dot(sx,r1);
        vec3 grad=dFdx(relief)*r1+dFdy(relief)*r2;
        normal=normalize(normal-sign(det)*grad/max(abs(det),1e-9));
      `)
      .replace('#include <aomap_fragment>',`
        #if NUM_DIR_LIGHTS > 0
          vec3 halfway=normalize(directionalLights[0].direction+normalize(vViewPosition));
          float sheen=pow(max(0.,dot(halfway,normal)),32.);
          reflectedLight.directDiffuse+=gloss*sheen*reflectedLight.directDiffuse/max(.014,diffuseColor.r);
        #endif
      `)
  }
  return mat
}
