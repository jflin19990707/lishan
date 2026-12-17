import {gridGLSL} from './radiance.js'
import {lampGLSL} from './lamps.js'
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
// The inside landing meets the fourth stair, the outside one the aisle.
function bridge(x){return min(.675,.64+max(0,x-2.24)*.029,.155+max(0,12.07-x)*.307)}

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

function stoneTexture(noise,field){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.77,metalness:.13})
 mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,field.lamps.uniforms,{roomField:field.grid,bounce:field.strength})
    shader.uniforms.grit={value:noise}
    shader.vertexShader='varying vec3 relPos,relNormal;\n'+shader.vertexShader
     .replace('#include <begin_vertex>',`#include <begin_vertex>
       relPos=position;
       relNormal=normal;
       #ifdef USE_INSTANCING
         relPos=(instanceMatrix*vec4(position,1.)).xyz;
         relNormal=normalize(mat3(instanceMatrix)*normal);
       #endif
     `)
    shader.fragmentShader=lampGLSL+gridGLSL+'uniform sampler2D grit; varying vec3 relPos,relNormal;\n'+shader.fragmentShader
     .replace('#include <color_fragment>',`#include <color_fragment>
       vec3 weight=pow(abs(relNormal),vec3(4.));
       weight/=max(.001,weight.x+weight.y+weight.z);
       vec4 A=weight.y*texture2D(grit,relPos.xz*.018)+weight.x*texture2D(grit,relPos.yz*.018)+weight.z*texture2D(grit,relPos.xy*.018)-.5;
       vec2 warp=vec2(A.r,A.b)*.002;
       vec4 B=weight.y*texture2D(grit,relPos.xz*.085+warp)+weight.x*texture2D(grit,relPos.yz*.085+warp)+weight.z*texture2D(grit,relPos.xy*.085+warp)-.5;
       vec4 C=weight.y*texture2D(grit,relPos.xz*.282)+weight.x*texture2D(grit,relPos.yz*.282)+weight.z*texture2D(grit,relPos.xy*.282)-.5;
       vec3 U=relPos;
       float fault=U.y+.21*U.x+.11*U.z+.13*A.b+.029*B.r+.006*C.a;
       float strata=fault*14.08+sin(fault*8.43)*.95;
       float seam=abs(fract(strata)-.5)*2.;
       float visible=1.-smoothstep(.12,.68,fwidth(strata));
       float cut=(1.-smoothstep(.01,.16,seam))*visible*smoothstep(-.15,.18,A.g+.45*B.g);
       float band=smoothstep(.22,.9,seam)*visible;
       float breccia=1.-smoothstep(.004,.035,abs(A.r+.14*B.r));
       float flake=smoothstep(.29,.46,B.g+.35*C.a);
       float damp=1.-smoothstep(.457,.552,U.y-.048*B.r-.071*A.b);
       float fray=clamp(.93+.94*A.r+.84*B.r+.35*C.r+.21*C.a-.29*cut+.13*band,.14,1.72);
       diffuseColor.rgb*=fray;
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.44,1.04,.82),smoothstep(.03,.36,A.b+.33*B.r));
       diffuseColor.rgb+=vec3(.104,.093,.063)*(flake+.36*breccia);
       diffuseColor.rgb*=1.-.54*damp;
       float height=.0025*A.r+.012*B.r+.0039*C.r-.0014*cut-.0024*breccia+.00065*C.a;
     `)
     .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
       roughnessFactor=clamp(.56+.27*B.g-.39*damp-.24*flake,.12,.88);
     `)
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
       vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition);
       normal=normalize(mix(normal,normalize(cross(X,Y)),.38));
       // Convert the relief height derivatives to the surface basis.
       vec3 S=cross(Y,normal),T=cross(normal,X);
       float det=dot(X,S);
       vec3 grad=dFdx(height)*S+dFdy(height)*T;
       normal=normalize(normal-grad*sign(det)/max(abs(det),.00000001));
     `)
     .replace('#include <opaque_fragment>',`
       vec3 solidN=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
       vec3 light=fixtureLight(U,normal,solidN,geometryViewDir,material.diffuseColor,material.specularColor,roughnessFactor);
       vec4 rockLight=ambientCube(fieldPos(U+solidN*.18),inverseTransformDirection(normal,viewMatrix));
       outgoingLight*=mix(1.,.49+.34*rockLight.w,bounce);
       vec3 fill=mix(vec3(.108,.072,.051),rockLight.rgb*vec3(1.95,2.12,2.24),bounce);
       outgoingLight+=light*1.14+diffuseColor.rgb*fill;
       // Fine ochre mineral veins and glints on exposed facets.
       float rim=pow(max(0.,1.-max(0.,dot(normal,geometryViewDir))),3.);
       float mica=min(1.,length(light))*flake;
       outgoingLight+=vec3(.98,.61,.227)*(.172*breccia*max(0.,A.g)+mica*.55);
       outgoingLight+=vec3(.039,.057,.059)*rim*max(.0,normal.y+.23);
       outgoingLight*=1.-.12*cut;
       #include <opaque_fragment>
     `)
 }
 return mat
}

function silverShader(){
 return {
   name:'Liquid silver',
   uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},clock:{value:0},micro:{value:null},
      reflectedDepth:{value:null},mirrorClip:{value:new T.Matrix4()}},
   vertexShader:`
    uniform mat4 textureMatrix;
    attribute float depthBed;
    attribute vec2 bank;
    varying vec4 projected;
    varying vec3 positionWorld;
    varying float depth;
    varying vec2 grad;
    void main(){
      projected=textureMatrix*vec4(position,1.);
      positionWorld=(modelMatrix*vec4(position,1.)).xyz;
      depth=depthBed;grad=bank;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    uniform sampler2D tDiffuse,micro,reflectedDepth;
    uniform mat4 mirrorClip;
    uniform float clock;
    varying vec3 positionWorld;
    varying float depth;
    varying vec2 grad;
    varying vec4 projected;
    // An outgoing train of capillary waves dies off around each inlet.
    vec2 wake(vec2 offset,float tick){
      float r=max(.005,length(offset));
      float phase=r*25.-tick*5.4+offset.x*offset.y*2.3;
      float d=fract(phase*.026+.5)-.5;
      float pulse=(.13+.87*exp(-d*d*37.))*(1.-smoothstep(.13,1.04,r));
      pulse*=1.-smoothstep(.035,.17,fwidth(r));
      return offset/r*pulse*(.073*cos(phase)+.018*cos(phase*2.));
    }
    // The small flames are subpixel in the planar capture. Integrate their
    // specular lobes analytically against the moving surface normals.
    vec3 wick(vec3 light,vec3 R){
      vec3 delta=light-positionWorld;
      float dist2=dot(delta,delta);
      float mismatch=max(0.,1.-dot(normalize(delta),R));
      float spec=1./(1.+mismatch*574.);
      return vec3(1.,.59,.251)*(spec*spec*4.1+.38*spec)/(.87+.039*dist2);
    }
    // Reflector uses the river itself as an oblique near plane. At its
    // surface clip.z == -clip.w, so a displacement along the outgoing ray
    // projects to a UV offset proportional to the *stored* depth. Rocks
    // touching the meniscus barely move, unlike the distant ceiling.
    vec2 bounded(vec2 uv,vec2 delta){
      vec2 span=max(vec2(.00001),mix(uv,1.-uv,step(0.,delta))-.003);
      vec2 ratio=abs(delta)/span;
      float s=max(ratio.x,ratio.y);
      return uv+delta*inversesqrt(1.+s*s);
    }
    vec2 reflectionUV(vec2 uv,vec3 R,float edge,out float range){
      vec4 ray=mirrorClip*vec4(R,0.);
      vec2 tangent=(ray.xy+(1.-2.*uv)*ray.w)/max(.15,ray.w+ray.z);
      float d=texture2D(reflectedDepth,uv).r;
      // Compress very steep wave slopes before tracing across a silhouette.
      vec2 stepUV=tangent*inversesqrt(1.+dot(tangent,tangent)*d*d*134.);
      stepUV*=mix(.78,.24,edge)*smoothstep(.01,.17,R.y);
      vec2 aim=bounded(uv,stepUV*d);
      float hit=texture2D(reflectedDepth,aim).r;
      // A foreground ridge can intercept the perturbed ray before its
      // initial depth estimate. One extra lookup resolves the shorter path.
      float closer=min(d,hit);
      vec2 nearUV=bounded(uv,stepUV*closer);
      float mid=texture2D(reflectedDepth,nearUV).r;
      float finalDepth=mix(closer,d,smoothstep(.02,.18,mid-closer)*.34);
      range=projected.w*2.*finalDepth/max(.01,ray.w+ray.z-2.*finalDepth*ray.w);
      return bounded(uv,stepUV*finalDepth);
    }
    void main(){
      vec2 p=positionWorld.xz;
      if(abs(abs(p.y)-8.76)<1.54 && (abs(p.x)<4.11 || abs(p.x)>10.2)) discard;
      vec3 E=normalize(cameraPosition-positionWorld);
      vec2 uv=projected.xy/projected.w;
      vec2 inward=normalize(grad+1.e-7);
      float edge=exp(-max(0.,depth)*143.);
      float t=clock,dir=sign(p.x);
      vec2 flow=vec2(.012,.061*dir);
      vec2 a=texture2D(micro,(p+t*flow)*vec2(.0053,.0081)).ba-.5;
      vec2 b=texture2D(micro,(p-t*flow*.58)*vec2(.021,.033)).ba-.5;
      vec2 slope=.083*a+.033*b;
      slope+=wake(vec2(abs(p.x)-(dir>0.?7.38:5.63),p.y*dir-11.84)+.082*a,t);
      slope+=wake(vec2(abs(p.x)-8.89,p.y*dir+2.85),t+8.);
      slope+=wake(vec2(abs(p.x)-(dir>0.?7.27:5.65),p.y*dir+13.74),t+2.);
      slope+=.015*vec2(.51,-1.)*sin(12.1*p.y-3.12*p.x+2.11*clock*dir+4.2*a.x);
      slope+=.011*vec2(1.,.6)*sin(21.*p.y+16.*p.x-2.3*clock+2.85*b.y);
      // Mercury beads away from stone: a convex meniscus turns the
      // reflected ceiling into a narrow, moving roll of light.
      slope*=1.-.76*edge;
      slope-=inward*edge*.69;
      vec3 N=normalize(vec3(slope.x,1.,slope.y));
      vec3 R=reflect(-E,N);
      float travel;
      vec2 st=reflectionUV(uv,R,edge,travel);
      vec3 refl=texture2D(tDiffuse,st).rgb;
      vec2 blur=mix(.28,1.03,smoothstep(.0,4.,travel))/vec2(textureSize(tDiffuse,0));
      refl=.76*refl+.06*(texture2D(tDiffuse,st+blur).rgb+texture2D(tDiffuse,st-blur).rgb+
        texture2D(tDiffuse,st+vec2(blur.x,-blur.y)).rgb+texture2D(tDiffuse,st+vec2(-blur.x,blur.y)).rgb);
      // Select the actual lamps nearest to the specular ray at flame height.
      float axial=R.z/max(R.y,.10);
      float zi=4.*floor((p.y+.676*axial)*.25+.5);
      float zo=8.*floor((p.y+1.756*axial)*.125+.5);
      vec3 lamp=wick(vec3(dir*12.58,2.21,clamp(zo,-32.,32.)),R);
      lamp+=wick(vec3(dir*2.46,1.13,sign(zi)*clamp(abs(zi),12.,36.)),R)*step(2.,abs(zi));
      // Soft sources at the ceiling and along the gallery, in linear HDR.
      float up=R.y+.052*R.x;
      float roof=abs(up-.481);
      float side=abs(R.x-.214*R.z);
      float sheen=1./(1.+364.*roof*roof);
      float glint=1./(1.+2043.*side*side);
      vec3 soft=vec3(1.,.944,.868)*(.126*sheen+.016*glint+.71*sheen*glint);
      soft+=vec3(.84,.94,1.)*.117/(1.+370.*pow(abs(up-.82),2.));
      float under=1.-smoothstep(.78,1.62,abs(abs(p.y)-8.76));
      float openSky=smoothstep(.24,2.4,travel)*(1.-under*.92);
      float grazing=pow(1.-clamp(dot(E,N),0.,1.),5.);
      vec3 lit=refl*mix(vec3(.91,.886,.862),vec3(.994),grazing);
      lit+=(soft+lamp)*openSky+vec3(.017,.018,.019);
      // In the narrow rolled edge the reflection turns down into rock.
      // Preserve a glint on the shoulder, then occlude the actual seam.
      lit*=1.-.52*smoothstep(.32,.92,edge);
      lit+=vec3(.09,.084,.075)*edge*(1.-edge)*smoothstep(.0,.34,R.y);
      gl_FragColor=vec4(lit,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 }
}

export function createRelief(scene,{box,ash,gold,black,field}){
 const small=innerWidth<840
 const n=noiseField(),grit=minerals(n)
 const mineralMat=stoneTexture(grit,field),mirrored=[],bed=[],banks=[],indices=[]
 // Edge chips and globules are deterministic and share two instance batches.
 const chips=[],drops=[],helper=new T.Object3D()
 let seed=939150
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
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
       // Steep, broken folds along a single spine on each side of the
       // channel. Short transverse faults notch the ribs into shale ledges.
       const fold=px*.83+z*.48+.44*a+.12*b
       const base=.6+.21*sin(1.64*fold)+.26*n(px*.43,z*.49)
       const ridge=min(1,abs(sin(3.07*fold+.35*n(px,z)*s)))
       const rib=.35+.45*ridge+.2*abs(n(6.82*px+z*2.3,z*1.17))
       const spine=max(0,1-abs((x-inner)-width*(u<path ? .205 : .817)-a*.51-b*.24)*.58)
       const rise=ramp(.0,1.31,dist)
       const relief=(.36+spine*.73)*(.32+base)*(.29+.82*rib)
       let y=.451+.2*min(.57,dist)+rise*relief
       y+=ramp(.0,.45,dist)*(.094*b+.059*c+.031*f)
       // Beds are tilted with respect to the base. Each shelf has a
       // narrow fracture plane, not a contour parallel to the ground.
       const bedding=(y+.16*px+.09*z+.14*a+.036*c)/.154
       const fBed=bedding-floor(bedding)
       y+=ramp(.02,.33,dist)*(.053+.036*a)*(ramp(.32,.47,fBed)-fBed)
       const edge=ramp(0,.85,min(u*width,(1-u)*width,21-abs(z)))
       y=blend(.497,y,edge)
       const bird=sqrt((x-3.54)**2+bankDistance**2)
       y=blend(.472,y,ramp(.66,1.72,bird))
       const threshold=min(x-4.1,10.2-x)
       // Dry banks hold the sloping bridge ends clear of the liquid.
       const span=abs(abs(z)-8.76)
       y=max(y,.537-.245*ramp(1.55,2.24,span)-.27*ramp(-.15,.33,threshold))
       y=blend(.081+.27*ramp(-.33,.3,threshold),y,ramp(.974,1.47,span))
       // Jitter interior samples to break the rectilinear grid on cliffs.
       const jitter=edge*ramp(1.76,2.23,span)
       const qx=px+jitter*width*.215/nx*n(px*37,z*19)
       const qz=z+jitter*42*.215/nz*n(px*32,z*41)
       p.setXYZ(i,qx,y,qz);h[i]=y;mirrored.push(qx,-qz,0);bed.push(level-y)
     }
   }
   const ix=g.index.array
   // Pick the shorter face diagonal to preserve chipped rock silhouettes.
   for(let k=0;k<ix.length;k+=6){
     if(abs(h[ix[k]]-h[ix[k+4]])<abs(h[ix[k+1]]-h[ix[k+2]])){
       ix[k+2]=ix[k+4];ix[k+3]=ix[k]
     }
   }
   if(s<0)for(let k=0;k<ix.length;k+=3){const t=ix[k];ix[k]=ix[k+2];ix[k+2]=t}
   for(let k=0;k<ix.length;k+=3){
     const a=ix[k],b=ix[k+1],c=ix[k+2]
     if(min(h[a],h[b],h[c])<level)indices.push(a+offset,b+offset,c+offset)
   }
   g.computeVertexNormals()
   const col=new T.Color(),jade=new T.Color(0x425f5b),rock=new T.Color(0x685e4e),coast=new T.Color(0x7b624a),crest=new T.Color(0xac9d77)
   for(let j=0;j<=nz;j++)for(let k=0;k<=nx;k++){
     const i=k+j*cols,x=p.getX(i),z=p.getZ(i),y=h[i],slope=1-g.attributes.normal.getY(i)
     banks.push(g.attributes.normal.getX(i),g.attributes.normal.getZ(i))
     let ao=0
     for(const r of [2,6,15]){
       const dh=h[i-k+max(0,k-r)]+h[i-k+min(nx,k+r)]+h[cols*min(nz,j+r)+k]+h[cols*max(0,j-r)+k]-4*y
       ao+=clamp(dh/(r*.26))
     }
     const mottled=.16*n(x*1.38,z*1.38)+.073*n(x*6,z*6)
     col.copy(jade).lerp(rock,clamp(.01+mottled*1.88+slope*1.36))
       .lerp(crest,ramp(1.18,1.97,y+mottled)).lerp(coast,1-ramp(.44,.604,y+mottled*.35))
     col.multiplyScalar((1-.214*ao)*(.96+1.14*mottled)*(.29+.71*ramp(.61,1.56,abs(abs(z)-8.76))))
     col.toArray(v,3*i)
     if(j<4||k<4||j>nz-4||k>nx-4||abs(abs(z)-8.76)<1.24)continue
     if(abs(x)<4.26&&min(abs(z+17.7),abs(z+14.6),abs(z-13.41),abs(z-18.15))<.8)continue
     const shore=y>=level&&y<level+.047
     const cover=n(x*2.65,z*2.55)
     if(shore&&cover>.08&&random()<(small ? .107 : .091)){
       // A broken trail of non-wetting metal beads in shallow fissures.
       const r=.006+.038*random()**2
       const nSteps=random()<.63?1:3
       for(let l=0;l<nSteps;l++){
         const size=r/(1+l*.74)
         drops.push([x+r*l*1.13,y+size*.39,z-r*l*1.18,size])
       }
     }
     if(y<level-.025||cover<-.31)continue
     const chance=shore ? .15 : (slope>.24 ? .059 : .018)
     if(random()>chance*(small?1.13:1)*(.52+cover))continue
     const r=(shore ? .021 : .034)+(shore ? .087 : .154)*random()**1.81
     helper.position.set(x,y-r*.24,z)
     helper.rotation.set(.045+.19*random(),-.74+1.2*random(),-.12+.34*random())
     helper.scale.set(r*(1+random()*.26),(.41+random()*.46)*r,r*(.7+.68*random()))
     helper.updateMatrix()
     chips.push([helper.matrix.clone(),col.clone().multiplyScalar(.73+1.01*random())])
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
       if(k===0)box(black,s*x,y*.5-.11,t*8.76,.372,y-.21,1.88)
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
 // Fractured pieces are embedded into the parent rock. The texture
 // continues through the fragments in world space.
 const shale=new T.DodecahedronGeometry(1),coord=shale.attributes.position
 for(let i=0;i<coord.count;i++){
   const x=coord.getX(i),y=coord.getY(i),z=coord.getZ(i)
   coord.setXYZ(i,x+.21*y,min(.52-.15*z,.19*x+y)+.21*z,z+.13*x-.11*y)
 }
 shale.computeVertexNormals()
 shale.setAttribute('color',new T.BufferAttribute(new Float32Array(3*coord.count).fill(1),3))
 const rock=new T.InstancedMesh(shale,mineralMat,chips.length)
 chips.forEach(([m,c],i)=>{rock.setMatrixAt(i,m);rock.setColorAt(i,c)})
 rock.name='石屑';rock.receiveShadow=true;scene.add(rock)
 const metal=new T.MeshStandardMaterial({color:0xffffff,roughness:.084,metalness:.97,envMapIntensity:2.4})
 metal.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 r=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
     float lobe=max(0.,dot(r,normalize(vec3(-.21,.85,.43))));
     outgoingLight*=.47+.4*smoothstep(-.44,.16,r.y);
     outgoingLight+=vec3(.28,.289,.291)*smoothstep(.26,.64,r.y);
     outgoingLight+=vec3(2.8,2.14,1.38)*pow(lobe,15.);
     outgoingLight+=vec3(.096,.083,.070)/(1.+80.*r.y*r.y);
     #include <opaque_fragment>
   `)
 }
 const beads=new T.InstancedMesh(new T.SphereGeometry(1,small?8:10,small?5:7),metal,drops.length)
 drops.forEach(([x,y,z,r],i)=>{
    helper.position.set(x,y,z);helper.rotation.set(0,random()*3.14,0)
    helper.scale.set(1.21*r,.89*r,r);helper.updateMatrix()
    beads.setMatrixAt(i,helper.matrix)
 })
 beads.name='汞珠';scene.add(beads)
 const plane=new T.BufferGeometry()
 plane.setAttribute('position',new T.Float32BufferAttribute(mirrored,3))
 plane.setAttribute('bank',new T.Float32BufferAttribute(banks,2))
 plane.setAttribute('depthBed',new T.Float32BufferAttribute(bed,1));plane.setIndex(indices)

 const surface=new Reflector(plane,{textureWidth:small?400:768,textureHeight:small?448:480,multisample:0,shader:silverShader()})
 surface.rotation.x=-Math.PI/2;surface.position.y=level;surface.name='江海镜面'
 const uniforms=surface.material.uniforms
 const mirror=surface.getRenderTarget()
 mirror.depthTexture=new T.DepthTexture(mirror.width,mirror.height,T.UnsignedIntType)
 uniforms.reflectedDepth.value=mirror.depthTexture
 uniforms.micro.value=grit
 // The room is static. The reflection is reused between camera movements while
 // the fine-scale ripple normals and lamp colours continue to vary.
 let dirty=true
 const onRender=surface.onBeforeRender,previous=new T.Matrix4(),projection=new T.Matrix4()
 surface.onBeforeRender=function(renderer,world,camera,...args){
   if(world.overrideMaterial||!camera.isPerspectiveCamera||camera.position.y<level||camera.isCubeCamera)return
   const stable=camera.userData.restProjection||camera.projectionMatrix
   if(!dirty&&camera.matrixWorld.equals(previous)&&stable.equals(projection))return
   if(!renderer.extensions.has('EXT_color_buffer_float'))surface.getRenderTarget().texture.type=T.UnsignedByteType
   previous.copy(camera.matrixWorld);projection.copy(stable)
   onRender.call(this,renderer,world,camera,...args)
   uniforms.mirrorClip.value.multiplyMatrices(surface.camera.projectionMatrix,surface.camera.matrixWorldInverse)
   dirty=false
 }
 scene.add(surface)
 return {bridge,update(t){uniforms.clock.value=t},invalidate(){dirty=true}}
}
