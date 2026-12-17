import {loadRoomAsset} from './stream.js'
import {oilLights,lampGLSL} from './lamps.js'
import * as T from 'three'
import {gridGLSL,roomIrradiance,boxCorrection} from './radiance.js'

import {finishes,surfaceCode,surfaceNormal} from './surfaces.js'

export function createFinishes(asset,field){
 if(!asset)return {material:(color,opts,style='lacquer')=>new T.MeshStandardMaterial({color,metalness:finishes[style][3],...opts})}
 const loader=new T.ImageLoader(),sets=new Map(),pending=[]
 function load(file,base,color=false){
   // Ensure that a late or missing JPEG never produces a black render.
   const c=document.createElement('canvas');c.width=c.height=1
   const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,1,1)
   const t=new T.Texture(c)
   if(color)t.colorSpace=T.SRGBColorSpace
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true
   const url=file.startsWith('qin_')?asset(file+'.png','image/png'):asset(file+'.jpg','image/jpeg')
   pending.push(loadRoomAsset(()=>loader.loadAsync(url)).then(img=>{
     t.dispose();t.source=new T.Source(img);t.needsUpdate=true
     return true
   },()=>{console.warn('纹理加载失败',file);return false}))
   return t
 }
 for(const name of new Set(Object.values(finishes).map(f=>f[0]))){
   const packed=name.startsWith('qin_')
   const mean=Object.values(finishes).find(f=>f[0]===name)[5]
   const neutral=Math.round(255*T.ColorManagement.workingToColorSpace(new T.Color(mean,mean,mean),T.SRGBColorSpace).r)
   const pigment=packed?load(name+'_surface','#7f7000'):load(name+'_Diffuse','rgb('+[neutral,neutral,neutral]+')',true)
   sets.set(name,{pigment,finish:packed?pigment:load(name+'_arm','#f09900'),normal:load(name+'_nor_gl','#8080ff')})
 }
 function material(color,opts={},style='lacquer'){
   const [name,size,roughness,metalness,gain,mean,roughMean]=finishes[style]
   const {pigment,finish,normal}=sets.get(name)
   const m=new T.MeshStandardMaterial({color,roughness,metalness,normalMap:normal,normalScale:new T.Vector2(gain,gain),...opts})
   m.defines['FINISH_'+style.toUpperCase()]=1
   if(name.startsWith('qin_'))m.defines.CRAFT_MAP=1
   if(m.vertexColors&&m.side===T.DoubleSide)m.defines.LOCAL_APERTURE=1
   m.customProgramCacheKey=()=>'room-pbr'
   m.onBeforeCompile=s=>{
     Object.assign(s.uniforms,field.lamps.uniforms,field.reflections)
     s.uniforms.linearOutput=field.hdr
     s.uniforms.roomField=field.grid
     s.uniforms.bounce=field.strength
     s.uniforms.pigment={value:pigment}
     s.uniforms.finish={value:finish}
     s.uniforms.surf={value:new T.Vector3(1/size,1/mean,roughMean)}
     s.vertexShader=`
       #ifdef LOCAL_APERTURE
         attribute vec4 shelter;
         varying vec4 aperture;
       #endif
       varying vec3 site;varying float vertical;
       `+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
       vec4 anchor=vec4(transformed,1.);
       vertical=0.;
       #ifdef USE_INSTANCING
         vertical=step(max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)),length(instanceMatrix[1].xyz));
         anchor=instanceMatrix*anchor;
       #endif
       #ifdef LOCAL_APERTURE
         vec3 offsetNormal=shelter.xyz;
         #ifdef USE_INSTANCING
           offsetNormal=mat3(instanceMatrix)*offsetNormal;
         #endif
         aperture=vec4(mat3(modelMatrix)*offsetNormal,shelter.w);
       #endif
       site=(modelMatrix*anchor).xyz;`)
     s.fragmentShader=lampGLSL+gridGLSL+`
       #ifdef LOCAL_APERTURE
         varying vec4 aperture;
       #endif
       `+'uniform bool linearOutput; varying vec3 site;varying float vertical; uniform sampler2D pigment,finish; uniform vec3 surf;\n'+s.fragmentShader
       .replace('#include <color_fragment>','#include <color_fragment>\n'+surfaceCode)
       .replace('#include <roughnessmap_fragment>',`
          float roughnessFactor=clamp(coatRough,.17,.97);`)
       .replace('#include <metalnessmap_fragment>','float metalnessFactor=clamp(coatMetal,0.,1.);')
       .replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replaceAll('vNormalMapUv','grain'))
       .replace('#include <normal_fragment_maps>',surfaceNormal)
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
 return {material,pending}
}
