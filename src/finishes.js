import * as T from 'three'
import {gridGLSL,roomIrradiance,boxCorrection} from './radiance.js'

// Scan, repeat interval (m), surface roughness, metallic fraction, normal gain,
// albedo variation, mean value in the red channel (linear), patina strength.
const finishes={
 paving:['slate_floor',5.25,.432,.04,.7,.82,.024,0],
 stone:['rust_coarse_01',2.85,.78,.02,1.8,.9,.13,0],
 lacquer:['dark_wood',1.91,.349,.08,2.4,.58,.118,0],
 wood:['dark_wood',2.43,.48,.025,4,.89,.118,0],
 bronze:['rust_coarse_01',.91,.39,.76,.81,.79,.13,1],
 gilt:['rust_coarse_01',.72,.28,.87,.48,.53,.13,.25],
 jade:['rust_coarse_01',.88,.24,.04,.27,.38,.13,0],
 silk:['dark_wood',.55,.73,.02,4.3,.49,.118,0],
 mural:['rust_coarse_01',3.32,.78,.03,1.19,.76,.13,0],
 clay:['rust_coarse_01',.82,.77,0,1.82,.82,.13,0]
}

// Stable scale on differently sized instanced meshes. Preserve the local UVs
// of painted motifs. Use the dominant geometric plane for the underlayer.
const surfaceCode=`
 vec3 plane=abs(cross(dFdx(site),dFdy(site)));
 vec2 grain=plane.y>max(plane.x,plane.z)?site.xz:(plane.x>plane.z?site.zy:site.xy);
 if(details.w>0.5 && plane.y<max(plane.x,plane.z) && vertical>.5)grain=grain.yx;
 if(surf.w>.5)grain+=vec2(.18,.043)*sin(grain.yx*1.47+sin(.72*grain));
 grain*=surf.x;
 float fleck=texture2D(pigment,grain).r*surf.y;
 float mottling=texture2D(pigment,grain*.337+vec2(.32,.17)).r*surf.y;
 vec2 polish=texture2D(finish,grain).rg;
 float wear=clamp(.71*fleck+.29*mottling,.19,2.16);
 float oxide=details.z*(1.-smoothstep(.49,.91,wear+.49*(polish.r-.94)));
 diffuseColor.rgb*=1.+(wear-1.)*surf.z;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.054,.145,.106)*(.36+.78*fleck),oxide*.87);
 diffuseColor.rgb*=mix(1.,polish.r,.68);
 // Grain darkened by successive coats of lacquer. Worn patches reveal
 // the warmer base on the long structural members.
 if(details.w>.5){
   float spots=texture2D(finish,grain*2.09+grain.yx*.11).g;
   float rubbed=smoothstep(.688,.748,spots)*smoothstep(.99,1.56,wear);
   float dull=1.-smoothstep(.06,.48,site.y+.12*(mottling-1.));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.059,.024),.43*rubbed+.11*dull);
   polish.g+=.063*rubbed+.08*dull;
 }
 #ifdef USE_COLOR
   // Broken pigment on fired clay, local exposure of the ceramic body.
   if(details.z<.01){
     float loss=.23+.46*smoothstep(1.04,1.71,wear);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.156,.112,.084)*wear,loss);
   }
 #endif
`

// Approximate the nearest oil lamp in each row without adding a light for
// every wick. N·L, the half-vector, roughness and range all affect the result.
const oilLights=`
 vec3 q=abs(site);
 vec3 facing=vec3(site.x<0.?-1.:1.,1.,site.z<0.?-1.:1.);
 vec3 nearest;
 float power;
 if(q.z<9.0 && q.x<8.){
   nearest=vec3(4.02,2.93,q.z<1.71?0.:q.z<4.57?3.42:5.72);
   power=3.8;
 } else if(q.x<8.){
   nearest=vec3(2.46,1.115,clamp(floor(q.z*.25+.5)*4.,12.,36.));
   power=2.9;
 } else if(q.x<17.74){
   nearest=vec3(12.58,2.185,min(32.,floor(q.z*.125+.5)*8.));
   power=11.4;
 } else {
   nearest=vec3(22.9,1.962,floor(q.z*.125)*8.+4.);
   power=8.7;
 }
 if(site.z< -30. && q.x<15.){
   nearest=vec3(q.x<5.25?3.:q.x<8.25?7.5:q.x<11.35?9.:13.7,1.68,33.27);
   power=7.;
 }
 vec3 ray=nearest*facing-site;
 float phase=dot(nearest.xz*facing.xz,vec2(6.21,15.77));
 power*=1.+.051*sin(lampTime*9.54+phase)+.033*sin(lampTime*4.7+phase);
 float height=nearest.y>2.8?1.19:nearest.y/1.115;
 // The broad oil bowl masks direct light on its stem and on the ground
 // directly underneath it. A little bounced light reaches the bronze there.
 float lateral=length(ray.xz);
 float visibility=mix(1.,smoothstep(1.01,2.32,lateral/max(.01,ray.y)),
                       smoothstep(.081,.184,ray.y/height));
 float d2=dot(ray,ray);
 vec3 L=normalize(mat3(viewMatrix)*ray);
 vec3 H=normalize(L+geometryViewDir);
 float nh=saturate(dot(normal,H));
 float nl=saturate(dot(normal,L));
 float a=clamp(roughnessFactor*roughnessFactor+.082/(.4+d2),.095,.92);
 float denom=nh*nh*(a*a-1.)+1.;
 vec3 highlight=material.specularColor*(.105*a*a)/(denom*denom);
 vec3 flux=vec3(1.,.459,.147)*power*(1.-smoothstep(12.,40.,d2))/(.22+d2);
 outgoingLight+=flux*(visibility*nl*(material.diffuseColor+highlight)+(.019+.047*visibility)*diffuseColor.rgb);
 // Local amber bounce on the paving around the stands.
 if(site.y<.08)outgoingLight+=diffuseColor.rgb*vec3(1.05,.38,.102)*exp(-.73*lateral)*smoothstep(.0,.57,lateral);
 outgoingLight*=.65+.35*smoothstep(-.02,.52,site.y);
`

export function createFinishes(asset,field){
 if(!asset)return {material:(color,opts)=>new T.MeshStandardMaterial({color,...opts})}
 const loader=new T.ImageLoader(),sets=new Map(),pending=[]
 function load(file,base,color=false){
   // Ensure that a late or missing JPEG never produces a black render.
   const c=document.createElement('canvas');c.width=c.height=1
   const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,1,1)
   const t=new T.Texture(c)
   if(color)t.colorSpace=T.SRGBColorSpace
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true
   const url=asset(file+'.jpg','image/jpeg')
   pending.push(new Promise(resolve=>{
     loader.load(url,img=>{t.dispose();t.source=new T.Source(img);t.needsUpdate=true;resolve()},undefined,()=>{console.warn('纹理加载失败',file);resolve()})
   }))
   return t
 }
 for(const name of new Set(Object.values(finishes).map(f=>f[0]))){
   const base=name==='slate_floor'?'#2a2a2a':'#606060'
   sets.set(name,{pigment:load(name+'_Diffuse',base,true),finish:load(name+'_arm','#f09900'),normal:load(name+'_nor_gl','#8080ff')})
 }
 function material(color,opts={},style='lacquer'){
   const [name,size,roughness,metalness,gain,contrast,mean,oxide]=finishes[style]
   const {pigment,finish,normal}=sets.get(name)
   const m=new T.MeshStandardMaterial({color,roughness,metalness,normalMap:normal,normalScale:new T.Vector2(gain,gain),...opts})
   m.customProgramCacheKey=()=>'room-pbr'
   m.onBeforeCompile=s=>{
     s.uniforms.linearOutput=field.hdr
     s.uniforms.roomField=field.grid
     s.uniforms.bounce=field.strength
     s.uniforms.lampTime=field.time
     s.uniforms.pigment={value:pigment}
     s.uniforms.finish={value:finish}
     s.uniforms.surf={value:new T.Vector4(1/size,1/mean,contrast,style==='stone'?1:0)}
     s.uniforms.details={value:new T.Vector4(name==='slate_floor'?.126:name==='dark_wood'?.627:.777,style==='paving'?1.07:1.36,oxide,name==='dark_wood'?1:0)}
     s.vertexShader='varying vec3 site;varying float vertical;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
       vec4 anchor=vec4(transformed,1.);
       vertical=0.;
       #ifdef USE_INSTANCING
         vertical=step(max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)),length(instanceMatrix[1].xyz));
         anchor=instanceMatrix*anchor;
       #endif
       site=(modelMatrix*anchor).xyz;`)
     s.fragmentShader=gridGLSL+'uniform bool linearOutput; uniform float lampTime; varying vec3 site;varying float vertical; uniform sampler2D pigment,finish; uniform vec4 surf,details;\n'+s.fragmentShader
       .replace('#include <color_fragment>','#include <color_fragment>\n'+surfaceCode)
       .replace('#include <roughnessmap_fragment>',`
          float roughnessFactor=clamp(roughness+details.y*(polish.g-details.x)+.23*oxide+.084*(1.-wear),.17,.97);`)
       .replace('#include <metalnessmap_fragment>','float metalnessFactor=metalness*(1.-.81*oxide);')
       .replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replaceAll('vNormalMapUv','grain'))
       .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replaceAll('vNormalMapUv','grain'))
       .replace('#include <envmap_physical_pars_fragment>',T.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );','$&'+boxCorrection))
       .replace('#include <lights_fragment_end>',roomIrradiance+'\n#include <lights_fragment_end>')
       .replace('#include <opaque_fragment>',oilLights+'\n#include <opaque_fragment>')
       .replace('#include <dithering_fragment>',`#include <dithering_fragment>
          // Alpha in the off-screen HDR buffer holds the reflection weight.
          if(linearOutput)gl_FragColor.a=clamp((1.-smoothstep(.22,.72,roughnessFactor))*(.32+.51*metalnessFactor),.0,.92);
       `)
   }
   return m
 }
 return {material,loaded:Promise.all(pending)}
}
