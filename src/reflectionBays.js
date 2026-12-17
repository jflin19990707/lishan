import * as T from 'three'

// Specular probes follow the architecture. Only the nearby gallery is
// captured. Transition through the full-hall probe at the edge of a bay.
const bays=[
 [0,3.45,6.25,8,6,7], [0,3.45,-6.25,8,6,7], [0,4.65,.12,5,6,7],
 [0,1.64,25.5,5,5,9], [0,1.64,-25.5,5,5,9], [0,2.45,-32,11,6,7],
 [0,1.6,15,6,6,7], [0,1.6,-15,6,6,7]
]
for(const side of [-1,1]){
  for(const z of [-28,-14,0,14,28])bays.push([side*16.55,1.87,z,8.2,6,9.6])
  for(const z of [-8.76,8.76])bays.push([side*7.52,2.45,z,6,6,9])
}
export function reflectionUniforms(){
 return {
   chamberLocal:{value:null},localOrigin:{value:new T.Vector3()},
   localSpan:{value:new T.Vector3(1,1,1)},localBlend:{value:0}
 }
}
export const bayGLSL=`
 uniform sampler2D chamberLocal;
 uniform vec3 localOrigin,localSpan;
 uniform float localBlend;
`
export const localGlint=`
   if(localBlend>0. && roughnessFactor<.69){
      vec3 q=site-localOrigin;
      vec3 dist=abs(q/localSpan);
      float weight=localBlend*(1.-smoothstep(.62,1.,max(max(dist.x,dist.y),dist.z)));
      vec3 wall=sign(rayWorld)*localSpan;
      vec3 t=(wall-q)/(rayWorld+vec3(.000001));
      float reach=max(.0,min(t.x,min(t.y,t.z)));
      vec3 corrected=normalize(q+reach*rayWorld);
      vec3 local=textureCubeUV(chamberLocal,envMapRotation*corrected,roughnessFactor).rgb;
      radiance=mix(radiance,local*envMapIntensity,weight*(1.-smoothstep(.33,.69,roughnessFactor)));
   }
`
export function localReflections(scene,renderer,field){
 const cache=new Map(),generator=new T.PMREMGenerator(renderer)
 const cube=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType})
 const probe=new T.CubeCamera(.055,64,cube)
 const water=scene.getObjectByName('江海镜面')
 const inspection=scene.children.find(c=>c.isSpotLight&&c.castShadow)
 const u=field.reflections
 let active=-1,building=-1,face=0
 const limit=navigator.maxTouchPoints>1?2:5
 probe.coordinateSystem=renderer.coordinateSystem;probe.updateCoordinateSystem()
 function capture(index){
    const b=bays[index]
    if(building!==index){
      probe.position.set(...b.slice(0,3));probe.updateMatrixWorld()
      face=0;building=index
    }
    // Budget one face per frame. Capture static lighting only.
    const target=renderer.getRenderTarget(),gain=u.localBlend.value
    const intensity=inspection?.intensity
    u.localBlend.value=0
    if(inspection)inspection.intensity=0
    water.visible=false
    try{
      renderer.setRenderTarget(cube,face)
      renderer.render(scene,probe.children[face])
    }finally{
      renderer.setRenderTarget(target)
      if(inspection)inspection.intensity=intensity
      water.visible=true;u.localBlend.value=gain
    }
    if(++face===6){
       if(cache.size>=limit){
          const oldest=cache.keys().next().value
          cache.get(oldest).dispose();cache.delete(oldest)
       }
       cache.set(index,generator.fromCubemap(cube.texture))
       building=-1
    }
 }
 return camera=>{
   const {x,z}=camera.position
   let best=1.35,index=-1
   if(field.settings.quality!=='fast'){
     if(field.lamps.uniforms.liftLid.value)index=2
     else for(let i=0;i<bays.length;i++){
       if(i===2)continue
       const b=bays[i],d=((x-b[0])/b[3])**2+((z-b[2])/b[5])**2
       if(d<best){best=d;index=i}
     }
   }
   if(index!==active){
     u.localBlend.value=Math.max(0,u.localBlend.value-.14)
     if(u.localBlend.value===0){active=index;u.chamberLocal.value=null}
   }
   if(active===-1||active!==index)return
   if(!cache.has(index))capture(index)
   if(cache.has(index)){
     const b=bays[index]
     u.chamberLocal.value=cache.get(index).texture
     u.localOrigin.value.fromArray(b);u.localSpan.value.fromArray(b,3)
     u.localBlend.value=Math.min(.79,u.localBlend.value+.083)
   }
 }
}
