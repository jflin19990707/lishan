import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

const vertexShader=`
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`

// Gather luminous areas in linear light before tone mapping. Three small
// buffers keep the broad aureole independent of display resolution.
const haloShader=`
 varying vec2 vUv;
 uniform sampler2D color;
 uniform vec2 stepSize;
 uniform bool threshold;
 void main(){
   vec3 c=texture2D(color,vUv).rgb*4.;
   c+=texture2D(color,vUv+stepSize).rgb;
   c+=texture2D(color,vUv-stepSize).rgb;
   c+=texture2D(color,vUv+vec2(-stepSize.x,stepSize.y)).rgb;
   c+=texture2D(color,vUv+vec2(stepSize.x,-stepSize.y)).rgb;
   c*=.125;
   if(threshold)c*=smoothstep(.45,1.7,max(c.r,max(c.g,c.b)));
   gl_FragColor=vec4(min(c,vec3(9.)),1.);
 }`

const contactShader=`
 varying vec2 vUv;
 uniform sampler2D distances;
 uniform vec2 clipPlanes,projection,texel;
 vec3 positionAt(vec2 uv){
   float d=texture2D(distances,uv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   return vec3((uv*2.-1.)*projection,-1.)*z;
 }
 // Reconstruct a foreground normal from the more continuous side of each
 // depth discontinuity. Sample a spiral with a radius in view-space metres.
 float occlusion(vec3 p,float noise){
   vec3 a=positionAt(vUv+vec2(texel.x,0.))-p;
   vec3 b=p-positionAt(vUv-vec2(texel.x,0.));
   vec3 c=positionAt(vUv+vec2(0.,texel.y))-p;
   vec3 d=p-positionAt(vUv-vec2(0.,texel.y));
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec2 dir=vec2(cos(noise*6.283),sin(noise*6.283));
   vec2 reach=.5/projection*min(.29,.78/-p.z);
   float sum=0.;
   for(int i=0;i<SAMPLES;i++){
     float r=(float(i)+.52)/float(SAMPLES);
     vec2 delta=dir*(reach*r*r+texel*1.25);
     vec3 q=positionAt(vUv+floor(delta/texel+.5)*texel)-p;
     float len2=dot(q,q);
     float above=max(0.,(dot(N,q)-.003)*inversesqrt(.00001+len2)-.061);
     sum+=above*(1.-smoothstep(.0,.91,len2));
     dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
   }
   return max(.29,exp(-5.6*sum/float(SAMPLES)));
 }
 void main(){
   vec3 p=positionAt(vUv);
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   gl_FragColor=vec4(occlusion(p,noise),-p.z,0.,1.);
 }`

// Bilateral upsampling suppresses noise without bleeding shadow across edges.
const resolveShader=`
 varying vec2 vUv;
 uniform sampler2D color,distances,glow,glowWide,contacts;
 uniform vec2 clipPlanes;
 void main(){
   float d=texture2D(distances,vUv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   vec2 size=vec2(textureSize(contacts,0));
   vec2 ij=floor(vUv*size);
   float total=.025,weights=.025;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 uv=(ij+vec2(float(x),float(y))+.5)/size;
     vec2 sampleAO=texture2D(contacts,uv).rg;
     vec2 offset=(uv-vUv)*size;
     float dz=(z-sampleAO.g)/(.028+.013*z);
     float w=1./(1.+dot(offset,offset)+dz*dz);
     weights+=w;total+=w*sampleAO.r;
   }
   float ao=total/weights;
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec3 c=texture2D(color,vUv).rgb;
   c*=mix(ao,1.,smoothstep(.84,3.,max(c.r,c.g)));
   c+=.142*texture2D(glow,vUv).rgb+.207*texture2D(glowWide,vUv).rgb;
   // A mild cool toe retains detail in the black lacquer and unlit aisles.
   float energy=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(energy),c,.855);
   c*=mix(vec3(.86,1.0,1.11),vec3(1.,.983,.961),smoothstep(.0,.38,energy));
   vec2 q=2.*vUv-1.;
   c*=1.-.205*smoothstep(.12,1.82,dot(q,q));
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   gl_FragColor.rgb+=(noise-.5)*.013;
 }`

function createPasses(lightweight){
 const distances=new T.DepthTexture(1,1,T.UnsignedIntType)
 const frame=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:distances,samples:lightweight?0:2})
 const chain=[4,8,16].map(()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false}))
 const blur={color:{value:null},threshold:{value:true},stepSize:{value:new T.Vector2()}}
 const halo=new FullScreenQuad(new T.ShaderMaterial({vertexShader,fragmentShader:haloShader,uniforms:blur,depthTest:false,depthWrite:false,toneMapped:false}))
 const contacts=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const optics={contacts:{value:contacts.texture},color:{value:frame.texture},distances:{value:distances},glow:{value:chain[1].texture},glowWide:{value:chain[2].texture},
   texel:{value:new T.Vector2()},clipPlanes:{value:new T.Vector2()},projection:{value:new T.Vector2()}}
 const contact=new FullScreenQuad(new T.ShaderMaterial({vertexShader,fragmentShader:contactShader,uniforms:optics,depthTest:false,depthWrite:false,toneMapped:false,defines:{SAMPLES:lightweight?10:16}}))
 const resolve=new FullScreenQuad(new T.ShaderMaterial({vertexShader,fragmentShader:resolveShader,uniforms:optics,depthTest:false,depthWrite:false}))
 const size=new T.Vector2()
 return (renderer,camera,scene)=>{
   renderer.getDrawingBufferSize(size)
   const scale=Math.min(1,Math.sqrt((lightweight?1024000:2560000)/(size.x*size.y)))
   const w=Math.ceil(size.x*scale),h=Math.ceil(size.y*scale)
   frame.setSize(w,h)
   renderer.setRenderTarget(frame)
   renderer.render(scene,camera)
   let source=frame
   for(const [i,dst] of chain.entries()){
     dst.setSize(Math.ceil(w/(4<<i)),Math.ceil(h/(4<<i)))
     blur.threshold.value=i===0;blur.color.value=source.texture
     blur.stepSize.value.set(.48/dst.width,.48/dst.height)
     renderer.setRenderTarget(dst);halo.render(renderer);source=dst
   }
   optics.clipPlanes.value.set(camera.near,camera.far)
   optics.projection.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
   optics.texel.value.set(1/w,1/h)
   const sampleScale=lightweight?.5:.72
   contacts.setSize(Math.ceil(w*sampleScale),Math.ceil(h*sampleScale))
   renderer.setRenderTarget(contacts)
   contact.render(renderer)
   renderer.setRenderTarget(null)
   resolve.render(renderer)
 }
}

export function chamberLens(scene,loaded,relief){
 let ready=false,probe,draw
 loaded.then(()=>{ready=true;relief.invalidate()})
 return (renderer,camera)=>{
   const hdr=renderer.extensions.has('EXT_color_buffer_float')
   if(ready&&!probe){
     // Capture a single room probe. Excluding the river avoids recursion.
     const cube=new T.WebGLCubeRenderTarget(128,{type:hdr?T.HalfFloatType:T.UnsignedByteType})
     probe=new T.CubeCamera(.08,88,cube);probe.position.set(0,4.93,5.4)
     const water=scene.getObjectByName('江海镜面')
     water.visible=false
     probe.update(renderer,scene)
     water.visible=true
     scene.environment=cube.texture
     scene.environmentIntensity=1.08
   }
   const mode=renderer.toneMapping,ev=renderer.toneMappingExposure
   renderer.toneMapping=T.ACESFilmicToneMapping
   renderer.toneMappingExposure=1.17
   try{
     if(hdr){
       draw??=createPasses(Math.min(innerWidth,innerHeight)<580||navigator.maxTouchPoints>1)
       draw(renderer,camera,scene)
     }else renderer.render(scene,camera)
   }finally{
     renderer.setRenderTarget(null)
     renderer.toneMapping=mode;renderer.toneMappingExposure=ev
   }
 }
}
