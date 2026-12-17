import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'

// Both "rivers" are speculative scale representations of mountains and basins.
// They share one planar reflection, including the actual ceiling and lamps.
const level=.454
const {abs,cos,sin,floor,max,min,sqrt}=Math
const clamp=x=>min(1,max(0,x))
const ease=x=>x*x*(3-2*x)
const ramp=(a,b,x)=>ease(clamp((x-a)/(b-a)))
const blend=(x,y,f)=>x+(y-x)*f
const sides=[-1,1]
function bridge(x){return .155+min(.52,max(0,min(x-2.24,12.07-x)*.307))}

function noiseField(){
  let seed=92774
  const field=Float32Array.from({length:65536},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1))
  return function n(x,y){
    const i=floor(x),j=floor(y),u=ease(x-i),v=ease(y-j)
    const k=i&255,l=(i+1)&255,m=(j&255)<<8,p=((j+1)&255)<<8
    return blend(blend(field[k+m],field[l+m],u),blend(field[k+p],field[l+p],u),v)
  }
}

// Tileable packed relief. RGB stores warped mineral striations, pitting and a
// smoother noise field used for the liquid, A stores short-wavelength roughness.
function minerals(n){
 const size=512, data=new Uint8Array(size*size*4)
 for(let i=0;i<size*size;i++){
    const x=(i%size)*.5,z=floor(i/size)*.5
    const a=n(x,z),b=n(x*2,z*2),c=n(x*3,z*3)
    const d=n(x*5+2*a,z*6+1.2*b)
    data[i*4]=127+126*(.52*a+.21*b+.18*c+.09*d)
    data[i*4+1]=127+127*d
    data[i*4+2]=127+127*a
    data[i*4+3]=127+127*b
 }
 const t=new T.DataTexture(data,size,size)
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
 t.generateMipmaps=true;t.needsUpdate=true
 return t
}

function stoneTexture(noise){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.77,metalness:.13})
 mat.onBeforeCompile=shader=>{
    shader.uniforms.grit={value:noise}
    shader.vertexShader='varying vec3 relPos,relNormal;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrelPos=position;relNormal=normal;')
    shader.fragmentShader='uniform sampler2D grit; varying vec3 relPos,relNormal;\n'+shader.fragmentShader
     .replace('#include <color_fragment>',`#include <color_fragment>
       vec3 weight=pow(abs(relNormal),vec3(4.));
       weight/=max(.001,weight.x+weight.y+weight.z);
       vec4 A=weight.y*texture2D(grit,relPos.xz*.018)+weight.x*texture2D(grit,relPos.yz*.018)+weight.z*texture2D(grit,relPos.xy*.018)-.5;
       vec2 warp=vec2(A.r,A.b)*.002;
       vec4 B=weight.y*texture2D(grit,relPos.xz*.085+warp)+weight.x*texture2D(grit,relPos.yz*.085+warp)+weight.z*texture2D(grit,relPos.xy*.085+warp)-.5;
       vec4 C=weight.y*texture2D(grit,relPos.xz*.282)+weight.x*texture2D(grit,relPos.yz*.282)+weight.z*texture2D(grit,relPos.xy*.282)-.5;
       float vein=abs(sin(41.*(relPos.y+.11*relPos.x-.032*relPos.z+.081*A.r+.016*B.r)));
       float seam=1.-smoothstep(.04,.16+fwidth(vein),vein);
       float goldDust=smoothstep(.30,.45,B.g+.3*C.a);
       float damp=1.-smoothstep(.45,.52,relPos.y+B.r*.017);
       float fray=clamp(1.+.77*A.r+.84*B.r+.47*C.r+.31*C.a-.21*seam,.25,1.75);
       diffuseColor.rgb*=fray;
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.5,1.14,.87),smoothstep(.03,.36,A.b+.33*B.r));
       diffuseColor.rgb+=vec3(.086,.058,.02)*(goldDust+.24*seam);
       diffuseColor.rgb*=1.-.48*damp;
     `)
     .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
       roughnessFactor=clamp(.74+.22*B.g-.41*damp-.25*goldDust,.22,.9);
     `)
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
       vec3 perturb=vec3(B.a+C.r,B.g,C.g+B.r);
       normal=normalize(normal+mat3(viewMatrix)*perturb*.29);
     `)
     .replace('#include <opaque_fragment>',`
       vec2 q=vec2(abs(relPos.x),mod(relPos.z+2.,4.)-2.);
       float side=abs(relPos.x)>8.?12.58:2.46;
       q.x-=side;
       outgoingLight+=(diffuseColor.rgb+.005)*vec3(1.9,.82,.22)/(1.+dot(q,q)*.58);
       #include <opaque_fragment>
     `)
 }
 return mat
}

function silverShader(){
 return {
   name:'Liquid silver',
   uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},clock:{value:0},micro:{value:null}},
   vertexShader:`
    uniform mat4 textureMatrix;
    attribute float depthBed;
    varying vec4 projected;
    varying vec3 positionWorld;
    varying float depth;
    void main(){
      projected=textureMatrix*vec4(position,1.);
      positionWorld=(modelMatrix*vec4(position,1.)).xyz;
      depth=depthBed;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    uniform sampler2D tDiffuse,micro;
    uniform float clock;
    varying vec3 positionWorld;
    varying float depth;
    varying vec4 projected;
    void main(){
      vec2 p=positionWorld.xz;
      if(abs(abs(p.y)-8.76)<1.54 && (abs(p.x)<4.11 || abs(p.x)>10.2)) discard;
      vec3 E=normalize(cameraPosition-positionWorld);
      vec2 uv=projected.xy/projected.w;
      float edge=1.-smoothstep(.0,.014,depth);
      vec2 ripples=texture2D(micro,p*.009+clock*vec2(.00081,-.0012)).ba-.5;
      ripples+=.28*(texture2D(micro,p*.035+clock*vec2(.0017,.0021)).rb-.5);
      vec2 bend=.022*ripples;
      bend+=edge*normalize(vec2(dFdx(depth),dFdy(depth))+.00001)*.037;
      vec2 st=clamp(uv+bend,vec2(.003),vec2(.997));
      vec3 refl=texture2D(tDiffuse,st).rgb;
      vec2 blur=vec2(.0018,.0025);
      refl=.62*refl+.095*(texture2D(tDiffuse,st+blur).rgb+texture2D(tDiffuse,st-blur).rgb+
        texture2D(tDiffuse,st+vec2(blur.x,-blur.y)).rgb+texture2D(tDiffuse,st+vec2(-blur.x,blur.y)).rgb);
      float u=dot(ripples,vec2(.19,.61));
      float streak=pow(max(0.,.5+.5*cos(7.*E.x+3.*E.z+u)),10.);
      vec3 highlight=vec3(.147,.16,.195)*(.23+.32*streak+u*.37);
      float grazing=pow(1.-max(0.,E.y),4.);
      vec3 lit=refl*vec3(.81,.85,.89)+highlight+vec3(.026,.031,.038)*(1.+grazing);
      lit*=1.-.53*edge;
      lit+=vec3(.17,.137,.082)*smoothstep(.36,.83,edge)*(1.-smoothstep(.84,1.,edge));
      gl_FragColor=vec4(lit,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 }
}

export function createRelief(scene,{box,ash,gold,black}){
 const small=innerWidth<840
 const n=noiseField(),grit=minerals(n)
 const mineralMat=stoneTexture(grit),mirrored=[],bed=[],indices=[]
 function mountain(s){
   const nx=small?88:128,nz=small?366:536,cols=nx+1,N=cols*(nz+1)
   const g=new T.PlaneGeometry(1,1,nx,nz),p=g.attributes.position
   const v=new Float32Array(N*3),h=new Float32Array(N)
   const offset=bed.length
   for(let j=0;j<=nz;j++){
     const z=42*(j/nz-.5),inner=2.94+3.31*(1-ramp(7,10,abs(z))),width=11.65-inner
     const bankDistance=min(abs(z+17.7),abs(z+14.6),abs(z-13.41),abs(z-18.15))
     const path=.49+.143*sin(.53*z+s*1.4)+.089*cos(.778*z+s*.64)+.062*n(z*.88,23*s)
     const lake=ramp(-.2,.93,n(z*.257,12*s))
     for(let k=0;k<=nx;k++){
       const i=k+j*cols,u=k/nx,x=inner+u*width,px=x*s
       const a=n(px*.68,z*.68),b=n(px*1.78,z*1.78),c=n(px*4.81,z*4.81),f=n(px*10.5,z*10.5)
       const distort=a*.24+b*.13+c*.059+f*.018
       const d0=abs((u-path)*width+distort)-(.087+lake*.088)*width
       const d1=abs(z-14.6*s+.96*sin(.88*px)+.41*sin(1.74*px)+distort)-.33
       const d2=abs(z+4.1*s+sin(1.42*x)+.4*(x-8)+distort)-.29
       const d3=abs(z+15.6*s+1.32*cos(1.04*x)+distort)-.43
       const dist=min(d0,d1,d2,d3)
       const ridgeA=1-abs(n(px*1.18+a*.41,z*.79+.25*b))
       const ridgeB=1-abs(n(px*3.81-.2,z*2.82+.22*a))
       const mound=.25+.43*ridgeA+.24*ridgeB+.16*b+.075*c+.039*f
       const amp=.52+.36*sin(z*1.28+px*.94)+.29*n(px*.5,.45*z)
       const far=max(0,dist)
       let y=.448+.18*min(.47,dist)+ramp(.01,1.94,far)*(.54+amp*.78)*mound
       y+=ramp(.01,.56,far)*(.065*a+.081*b+.061*c+.039*f)
       const edge=ramp(0,.79,min(u*width,(1-u)*width,21-abs(z)))
       y=blend(.497,y,edge)
       const bird=sqrt((x-3.54)**2+bankDistance**2)
       y=blend(.472,y,ramp(.66,1.72,bird))
       const threshold=min(x-4.1,10.2-x)
       // Dry banks hold the sloping bridge ends clear of the liquid.
       const span=abs(abs(z)-8.76)
       y=max(y,.537-.245*ramp(1.55,2.24,span)-.27*ramp(-.15,.33,threshold))
       y=blend(.081+.27*ramp(-.33,.3,threshold),y,ramp(.974,1.47,span))
       p.setXYZ(i,px,y,z);h[i]=y;mirrored.push(px,-z,0);bed.push(level-y)
     }
   }
   const ix=g.index.array
   if(s<0)for(let k=0;k<ix.length;k+=3){const t=ix[k];ix[k]=ix[k+2];ix[k+2]=t}
   for(let k=0;k<ix.length;k+=3){
     const a=ix[k],b=ix[k+1],c=ix[k+2]
     if(min(h[a],h[b],h[c])<level)indices.push(a+offset,b+offset,c+offset)
   }
   g.computeVertexNormals()
   const col=new T.Color(),jade=new T.Color(0x446f65),rock=new T.Color(0x817456),coast=new T.Color(0x977953),crest=new T.Color(0x9d977b)
   for(let j=0;j<=nz;j++)for(let k=0;k<=nx;k++){
     const i=k+j*cols,x=p.getX(i),z=p.getZ(i),y=h[i],slope=1-g.attributes.normal.getY(i)
     let ao=0
     for(const r of [2,6,15]){
       const dh=h[i-k+max(0,k-r)]+h[i-k+min(nx,k+r)]+h[cols*min(nz,j+r)+k]+h[cols*max(0,j-r)+k]-4*y
       ao+=clamp(dh/(r*.26))
     }
     const mottled=.16*n(x*1.38,z*1.38)+.073*n(x*6,z*6)
     col.copy(jade).lerp(rock,clamp(.16+mottled*2.21+slope*.74))
       .lerp(crest,ramp(.94,1.69,y+mottled)).lerp(coast,1-ramp(.44,.604,y+mottled*.35))
     col.multiplyScalar((1-.214*ao)*(.64+.72*mottled)*(.29+.71*ramp(.61,1.56,abs(abs(z)-8.76))))
     col.toArray(v,3*i)
   }
   g.setAttribute('color',new T.BufferAttribute(v,3))
   const land=new T.Mesh(g,mineralMat);land.receiveShadow=true;land.castShadow=true;land.name='山川浮雕';scene.add(land)
   for(const t of sides){
     box(black,s*7.29,.183,t*15.45,8.88,.366,11.1)
     box(black,s*9.01,.046,t*8.76,5.44,.092,2.82)
     box(black,s*4.54,.038,t*9.56,3.32,.076,2.87)
     box(black,s*7.29,.38,t*21,8.9,.32,.17)
     box(gold,s*7.29,.483,t*21.09,8.9,.026,.021)
     box(black,s*2.937,.345,t*15.47,.16,.357,11.09)
     box(gold,s*2.85,.44,t*15.47,.019,.029,11.11)
     for(let k=0;k<26;k++){
       const x=2.334+k*.383,y=bridge(x)
       box(ash,s*x,y-.116,t*8.76,.379,.232,1.905)
       for(const a of sides){
          box(black,s*x,y-.146,t*8.76+a*.951,.384,.275,.086)
          box(gold,s*x,y-.045,t*8.76+a*.997,.374,.018,.015)
          box(gold,s*x,y+.002,t*8.76+a*.796,.035,.012,.035,.785)
       }
     }
   }
   box(black,s*9.04,.19,0,5.48,.38,15.46)
   for(const [z,length] of [[0,15.46],[15.395,11.21],[-15.395,11.21]]){
     box(black,s*11.65,.266,z,.16,.501,length)
     box(gold,s*11.738,.448,z,.026,.031,length)
   }
   box(black,s*6.25,.338,0,.14,.353,15.47)
   box(gold,s*6.17,.448,0,.028,.031,15.46)
 }
 for(const s of sides)mountain(s)
 const plane=new T.BufferGeometry()
 plane.setAttribute('position',new T.Float32BufferAttribute(mirrored,3))
 plane.setAttribute('depthBed',new T.Float32BufferAttribute(bed,1));plane.setIndex(indices)

 const surface=new Reflector(plane,{textureWidth:small?400:768,textureHeight:small?448:480,multisample:0,shader:silverShader()})
 surface.rotation.x=-Math.PI/2;surface.position.y=level;surface.name='江海镜面'
 const uniforms=surface.material.uniforms
 uniforms.micro.value=grit
 // The room is static. The reflection is reused between camera movements while
 // the fine-scale ripple normals and lamp colours continue to vary.
 let dirty=true
 const onRender=surface.onBeforeRender,previous=new T.Matrix4(),projection=new T.Matrix4()
 surface.onBeforeRender=function(renderer,world,camera,...args){
   if(world.overrideMaterial||!camera.isPerspectiveCamera||camera.position.y<level||camera.isCubeCamera)return
   if(!dirty&&camera.matrixWorld.equals(previous)&&camera.projectionMatrix.equals(projection))return
   if(!renderer.extensions.has('EXT_color_buffer_float'))surface.getRenderTarget().texture.type=T.UnsignedByteType
   previous.copy(camera.matrixWorld);projection.copy(camera.projectionMatrix)
   onRender.call(this,renderer,world,camera,...args)
   dirty=false
 }
 scene.add(surface)
 return {bridge,update(t){uniforms.clock.value=t},invalidate(){dirty=true}}
}
