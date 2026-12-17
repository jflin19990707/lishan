import {atmosphereShader} from './scattering.js'
import * as T from 'three'
import {localReflections} from './reflectionBays.js'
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
   if(threshold){
      // A smooth shoulder preserves the colour of a very bright wick.
      float peak=max(c.r,max(c.g,c.b));
      c*=smoothstep(.59,1.98,peak)/(1.+max(0.,peak-2.8)*.092);
   }
   gl_FragColor=vec4(c,1.);
 }`

const contactShader=`
 varying vec2 vUv;
 uniform sampler2D distances,color;
 uniform bool localTransport;
 uniform float seed;
 uniform vec2 clipPlanes,projection,texel;
 vec3 positionAt(vec2 uv){
   float d=texture2D(distances,uv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   return vec3((uv*2.-1.)*projection,-1.)*z;
 }
 // Reconstruct a foreground normal from the more continuous side of each
 // depth discontinuity. Sample a spiral with a radius in view-space metres.
 vec4 gather(vec2 uv,vec3 p,float noise){
   vec3 a=positionAt(uv+vec2(texel.x,0.))-p;
   vec3 b=p-positionAt(uv-vec2(texel.x,0.));
   vec3 c=positionAt(uv+vec2(0.,texel.y))-p;
   vec3 d=p-positionAt(uv-vec2(0.,texel.y));
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec2 dir=vec2(cos(noise*6.283),sin(noise*6.283));
   // More taps close to folds and small objects, less distant darkening.
   vec2 reach=.5/projection*min(.31,.63/-p.z);
   float sum=0.,nearby=0.;
   vec3 diffuse=vec3(0.);
   for(int i=0;i<SAMPLES;i++){
     float r=(float(i)+.52)/float(SAMPLES);
     vec2 delta=dir*(reach*r*r+texel*1.25);
     vec2 sampleUV=uv+floor(delta/texel+.5)*texel;
     if(any(greaterThan(abs(sampleUV-.5),vec2(.4999))))continue;
     vec3 q=positionAt(sampleUV)-p;
     float len2=dot(q,q);
     float above=max(0.,(dot(N,q)-.0019)*inversesqrt(.000004+len2)-.076);
     sum+=above*(1.-smoothstep(.0,.50,len2));
     nearby+=above*max(0.,1.-len2*48.);
     // Nearby secondary light at sub-probe scale, including the moving
     // lantern. Reject back-facing emitters and rays behind occluders.
     if(localTransport&&above>.04&&len2>.00016&&len2<.58){
       vec3 center=p+q;
       vec3 sx=positionAt(sampleUV+vec2(texel.x,0.))-center;
       vec3 sy=positionAt(sampleUV+vec2(0.,texel.y))-center;
       vec3 sourceN=cross(sx,sy);
       float facing=max(0.,dot(sourceN,-q)*inversesqrt(max(1e-24,dot(sourceN,sourceN)*len2)));
       vec3 mid=positionAt(.5*(uv+sampleUV));
       float visible=1.-smoothstep(.018,.036+sqrt(len2)*.24,mid.z-(p.z+.5*q.z));
       vec3 source=texture2D(color,sampleUV).rgb;
       float power=above*facing*visible*(1.-smoothstep(.08,.58,len2));
       diffuse+=power*source/(1.+1.8*max(max(source.r,source.g),source.b));
     }
     dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
   }
   float ao=max(.19,exp(-(4.82*sum+3.85*nearby)/float(SAMPLES)));
   return vec4(ao,diffuse*(3.8/float(SAMPLES)));
 }
 void main(){
   vec2 uv=(floor(vUv/texel)+.5)*texel;
   vec3 p=positionAt(uv);
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+seed);
   gl_FragColor=gather(uv,p,noise);
 }`

// Bilateral upsampling suppresses noise without bleeding shadow across edges.
const resolveShader=`
 varying vec2 vUv;
 uniform sampler2D color,distances,glow,glowWide,contacts,airLight;
 uniform sampler2D history;
 uniform float memory;
 uniform vec2 clipPlanes,projection,texel;
 uniform mat4 toPrevious;
 uniform bool moving,torch;
 const vec3 weightsRGB=vec3(.2126,.7152,.0722);

 // History alpha stores axial depth in metres. Test the four neighbours
 // separately so a foreground silhouette cannot bleed into newly exposed
 // surfaces when the camera passes a lamp, a robe or the edge of the lid.
 vec3 validHistory(vec2 uv,float z,out float weight){
   vec2 at=uv/texel-.5;
   vec2 f=fract(at);
   ivec2 size=textureSize(history,0),lo=ivec2(floor(at));
   float band=.004+.009*z;
   vec3 sum=vec3(0.);
   weight=0.;
   for(int y=0;y<2;y++)for(int x=0;x<2;x++){
      ivec2 ij=clamp(lo+ivec2(x,y),ivec2(0),size-1);
      vec4 tap=texelFetch(history,ij,0);
      float w=(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y);
      w*=1.-smoothstep(.28*band,band,abs(tap.w-z));
      sum+=w*tap.rgb;weight+=w;
   }
   return sum/max(.0001,weight);
 }

 vec3 temporal(vec3 c,vec3 source,vec3 transfer,float z){
   if(memory<.01)return c;
   vec3 old;
   float keep=memory;
   if(moving){
     // Match pixel centres on the two unjittered projections. A subpixel
     // projection shift is a fresh sample of this pixel, not eye motion.
     vec3 p=vec3((2.*vUv-1.)*projection,-1.)*z;
     vec4 prev=toPrevious*vec4(p,1.);
     if(prev.w<=clipPlanes.x)return c;
     vec2 uv=.5+.5*prev.xy/prev.w;
     if(any(greaterThan(abs(uv-.5),vec2(.5))))return c;
     float valid;
     old=validHistory(uv,prev.w,valid);
     if(valid<.06)return c;
     float pixels=length((uv-vUv)/texel);
     keep*=smoothstep(.06,.83,valid)*(1.-.65*smoothstep(3.,78.,pixels));
     if(torch)keep*=.83;

     // Bound history by the current cross-shaped neighbourhood, using
     // a common local scattering offset. Clip along the colour difference
     // to prevent turning red and gold edges into coloured fringes.
     vec2 dx=vec2(texel.x,0.),dy=vec2(0.,texel.y);
     vec3 a=texture2D(color,vUv-dx).rgb,b=texture2D(color,vUv+dx).rgb;
     vec3 d=texture2D(color,vUv-dy).rgb,e=texture2D(color,vUv+dy).rgb;
     vec3 lo=min(min(a,b),min(d,e)),hi=max(max(a,b),max(d,e));
     vec3 rel=old-c;
     vec3 margin=.0018+.058*c;
     vec3 limit=margin+max(vec3(0.),mix(source-lo,hi-source,step(0.,rel)))*transfer;
     vec3 excess=abs(rel)/limit;
     float reject=max(excess.r,max(excess.g,excess.b));
     old=c+rel/max(1.,reject);
     keep*=1.-.77*smoothstep(1.,4.,reject);
   }else{
     vec4 h=texture2D(history,vUv);
     old=h.rgb;
     keep*=1.-.67*smoothstep(.005+.009*z,.02+.03*z,abs(h.a-z));
   }
   // Keep flickering wicks, water glints and moving shadows responsive.
   float light=max(dot(c,weightsRGB),dot(old,weightsRGB));
   float change=abs(dot(old-c,weightsRGB))/(.014+light);
   keep*=1.-.76*smoothstep(.64,2.45,light);
   keep*=1.-.71*smoothstep(.26,.8,change);
   return mix(c,old,keep);
 }
 void main(){
   float d=texture2D(distances,vUv).r;
   float z=clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,d);
   vec2 size=vec2(textureSize(contacts,0));
   vec2 ij=floor(vUv*size);
   float total=.025,weights=.025;
   vec3 reflected=vec3(0.),bleed=vec3(0.);
   float norm=.001;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 uv=(ij+vec2(float(x),float(y))+.5)/size;
     vec4 sampleAO=texture2D(contacts,uv);
     vec4 atmosphere=texture2D(airLight,uv);
     vec2 offset=(uv-vUv)*size;
     float dz=(z-atmosphere.a)/(.012+.009*z);
     float w=1./(1.+1.72*dot(offset,offset)+dz*dz);
     weights+=w;total+=w*sampleAO.r;bleed+=w*sampleAO.gba;
     float edge=(z-atmosphere.a)/(.026+.033*z);
     float weight=1./(1.+1.6*dot(offset,offset)+edge*edge);
     reflected+=weight*atmosphere.rgb;norm+=weight;
   }
   float ao=total/weights;
   vec3 source=texture2D(color,vUv).rgb;
   vec3 response=min(vec3(.56),.048+.69*sqrt(max(vec3(0.),source)));
   vec3 c=source+reflected/norm+response*bleed/weights;
   float visibility=mix(ao,1.,smoothstep(.84,3.,max(c.r,c.g)));
   c*=visibility;
   c+=.106*texture2D(glow,vUv).rgb+.126*texture2D(glowWide,vUv).rgb;
   // A mild cool toe retains detail in the black lacquer and unlit aisles.
   float energy=dot(c,weightsRGB);
   c=mix(vec3(energy),c,.915);
   vec2 q=2.*vUv-1.;
   vec3 grade=mix(vec3(.79,.97,1.16),vec3(1.,.99,.992),smoothstep(.0,.38,energy));
   grade*=1.-.182*smoothstep(.12,1.82,dot(q,q));
   gl_FragColor=vec4(temporal(c*grade,source,visibility*grade,z),z);
 }`
const outputShader=`
 varying vec2 vUv;
 uniform sampler2D image;
 uniform float clarity,focus;
 // Depth aware iris for inspection views only. Protect the whole subject
 // and let distant points spread without pulling sharp edges into them.
 vec3 iris(vec3 c,vec2 pixel){
   float d=texture2D(image,vUv).a;
   float separation=1.-focus/max(.001,d);
   float radius=smoothstep(.22,.87,separation)*min(5.6,.0062/pixel.y);
   if(radius<.49)return c;
   vec3 sum=c;float n=1.;
   vec2 direction=vec2(.81,.586);
   for(int i=0;i<16;i++){
     vec2 offset=pixel*direction*radius*sqrt((float(i)+.7)/16.);
     vec4 tap=texture2D(image,vUv+offset);
     float w=smoothstep(.1,.31,1.-focus/max(tap.a,.001));
     sum+=tap.rgb*w;n+=w;
     direction=mat2(-.73737,-.67549,.67549,-.73737)*direction;
   }
   return sum/n;
 }
 void main(){
    vec3 c=texture2D(image,vUv).rgb;
    // Restore small-scale contrast after temporal sampling without
    // producing bright fringes along high-contrast silhouettes.
    vec2 stepSize=1./vec2(textureSize(image,0));
    vec2 x=vec2(stepSize.x,0.),y=vec2(0.,stepSize.y);
    vec3 blur=.25*(texture2D(image,vUv+x).rgb+texture2D(image,vUv-x).rgb+
                   texture2D(image,vUv+y).rgb+texture2D(image,vUv-y).rgb);
    c+=clarity*clamp(c-blur,-.29*c,.28*c);
    if(focus>0.)c=iris(c,stepSize);
    // Retain detail around hot metal before the final ACES transform.
    float shoulder=max(0.,max(c.r,max(c.g,c.b))-1.1);
    c/=1.+.088*shoulder;
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    gl_FragColor.rgb+=(noise-.5)*.011;
 }`
const subpixels=[[0,0],[.25,-.39],[-.25,.39],[.375,.17],[-.375,-.17],[-.125,.06],[.125,-.28],[0,.22]]

function createPasses(lightweight,field){
 const {settings}=field
 const airLight=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 let previous=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
 let next=previous.clone()
 const output={image:{value:null},clarity:{value:.2},focus:{value:0}}
 const display=new FullScreenQuad(new T.ShaderMaterial({vertexShader,fragmentShader:outputShader,uniforms:output,depthTest:false,depthWrite:false}))
 const lastPose=new T.Matrix4(),rest=new T.Matrix4(),prevVP=new T.Matrix4()
 const lastPosition=new T.Vector3(),lastRotation=new T.Quaternion()
 let count=0,lastKey='',lastTime=-1,lantern
 const distances=new T.DepthTexture(1,1,T.UnsignedIntType)
 const frame=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:distances,samples:lightweight?0:2})
 const chain=[4,8,16].map(()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false}))
 const blur={color:{value:null},threshold:{value:true},stepSize:{value:new T.Vector2()}}
 const halo=new FullScreenQuad(new T.ShaderMaterial({vertexShader,fragmentShader:haloShader,uniforms:blur,depthTest:false,depthWrite:false,toneMapped:false}))
 const contacts=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const optics={localTransport:{value:false},memory:{value:0},history:{value:null},airLight:{value:airLight.texture},roomField:field.grid,bounce:field.strength,
   air:{value:true},reflectSurface:{value:true},seed:{value:0},eye:{value:new T.Matrix4()},contacts:{value:contacts.texture},color:{value:frame.texture},distances:{value:distances},glow:{value:chain[1].texture},glowWide:{value:chain[2].texture},
   texel:{value:new T.Vector2()},clipPlanes:{value:new T.Vector2()},projection:{value:new T.Vector2()},
   toPrevious:{value:new T.Matrix4()},moving:{value:false},torch:{value:false},
   lampDepth:{value:null},lampMatrix:{value:new T.Matrix4()},lampColor:{value:new T.Color()},
   lampShape:{value:new T.Vector4()}}
 const contact=new FullScreenQuad(new T.ShaderMaterial({vertexShader,fragmentShader:contactShader,uniforms:optics,depthTest:false,depthWrite:false,toneMapped:false,defines:{SAMPLES:lightweight?10:16}}))
 const atmosphere=new FullScreenQuad(new T.ShaderMaterial({vertexShader,fragmentShader:atmosphereShader,uniforms:optics,depthTest:false,depthWrite:false,toneMapped:false,defines:{AIR_STEPS:lightweight?12:26,RAY_STEPS:lightweight?14:24}}))
 const resolve=new FullScreenQuad(new T.ShaderMaterial({vertexShader,fragmentShader:resolveShader,uniforms:optics,toneMapped:false,depthTest:false,depthWrite:false}))
 const size=new T.Vector2()
 return (renderer,camera,scene)=>{
   renderer.getDrawingBufferSize(size)
   const fast=settings.quality==='fast',fine=settings.quality==='fine'
   const budget=fast?900000:fine?3400000:lightweight?1080000:2360000
   const scale=Math.min(fast?.78:1,Math.sqrt(budget/(size.x*size.y)))
   const w=Math.ceil(size.x*scale),h=Math.ceil(size.y*scale)
   const key=[w,h,settings.quality,field.active,settings.lantern,settings.bounce,settings.air,settings.reflection,scene.environment?.id].join('/')
   camera.updateMatrixWorld()
   // An inspection lamp requests a new shadow map every step. This should
   // not invalidate the camera history unless the view itself jumped.
   const moving=!camera.matrixWorld.equals(lastPose)
   if(key!==lastKey||!camera.projectionMatrix.equals(rest)||field.time.value-lastTime>.17||
      camera.position.distanceToSquared(lastPosition)>.31||Math.abs(camera.quaternion.dot(lastRotation))<.988||
      (renderer.shadowMap.needsUpdate&&(!moving||!settings.lantern)))count=0
   optics.moving.value=moving
   optics.toPrevious.value.multiplyMatrices(prevVP,camera.matrixWorld)
   prevVP.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   lastPosition.copy(camera.position);lastRotation.copy(camera.quaternion)
   lastKey=key;lastPose.copy(camera.matrixWorld);rest.copy(camera.projectionMatrix);lastTime=field.time.value
   camera.userData.restProjection=rest
   const idx=fast?0:count%8,jitter=subpixels[idx]
   optics.seed.value=idx*.618034
   optics.eye.value.copy(camera.matrixWorld)
   optics.air.value=settings.air&&field.active
   optics.reflectSurface.value=settings.reflection&&!fast
   optics.localTransport.value=settings.bounce&&!fast&&(fine||!lightweight)
   camera.projectionMatrix.elements[8]+=jitter[0]*2/w
   camera.projectionMatrix.elements[9]+=jitter[1]*2/h
   camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
   frame.setSize(w,h)
   renderer.setRenderTarget(frame)
   try{renderer.render(scene,camera)}finally{
     camera.projectionMatrix.copy(rest);camera.projectionMatrixInverse.copy(rest).invert()
   }
   let source=frame
   for(const [i,dst] of chain.entries()){
     dst.setSize(Math.ceil(w/(4<<i)),Math.ceil(h/(4<<i)))
     blur.threshold.value=i===0;blur.color.value=source.texture
     blur.stepSize.value.set(.48/dst.width,.48/dst.height)
     renderer.setRenderTarget(dst);halo.render(renderer);source=dst
   }
   optics.clipPlanes.value.set(camera.near,camera.far)
   lantern??=scene.getObjectByName('随身提灯')
   optics.torch.value=!!(settings.lantern&&lantern?.intensity&&lantern.shadow.map)
   if(optics.torch.value){
     optics.lampMatrix.value.multiplyMatrices(lantern.shadow.matrix,camera.matrixWorld)
     optics.lampDepth.value=lantern.shadow.map.texture
     optics.lampColor.value.copy(lantern.color).multiplyScalar(lantern.intensity)
     optics.lampShape.value.set(Math.tan(lantern.angle),Math.cos(lantern.angle),
       Math.cos(lantern.angle*(1.-lantern.penumbra)),lantern.distance)
   }
   optics.projection.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
   optics.texel.value.set(1/w,1/h)
   const sampleScale=fast?.4:fine?.75:lightweight?.46:.59
   contacts.setSize(Math.ceil(w*sampleScale),Math.ceil(h*sampleScale))
   renderer.setRenderTarget(contacts)
   contact.render(renderer)
   airLight.setSize(contacts.width,contacts.height)
   renderer.setRenderTarget(airLight);atmosphere.render(renderer)
   // No history fetch or second full-size colour buffer in fast mode.
   if(fast&&previous.width>1)previous.setSize(1,1)
   next.setSize(w,h)
   optics.history.value=fast||count===0?frame.texture:previous.texture
   optics.memory.value=fast?0:Math.min(.84,count/(count+1))
   renderer.setRenderTarget(next);resolve.render(renderer)
   output.focus.value=fast?0:camera.userData.focus||0
   output.image.value=next.texture;output.clarity.value=fine?.43:fast?.2:moving?.42:.31
   if(!fast){
     const swap=previous;previous=next;next=swap
     count++
   }
   renderer.setRenderTarget(null);display.render(renderer)
 }
}

export function chamberLens(scene,loaded,relief,field){
 let ready=false,probe,draw,updateBays
 loaded.then(()=>{ready=true;relief.invalidate()})
 return (renderer,camera)=>{
   const hdr=renderer.extensions.has('EXT_color_buffer_float')
   field.hdr.value=hdr
   if(ready&&!probe&&hdr){
     // Capture a single room probe. Excluding the river avoids recursion.
     const cube=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType})
     probe=new T.CubeCamera(.08,88,cube);probe.position.set(0,4.93,5.4)
     const water=scene.getObjectByName('江海镜面')
     water.visible=false
     try{probe.update(renderer,scene)}finally{water.visible=true}
     scene.environment=cube.texture
     scene.environmentIntensity=1.08
     updateBays=localReflections(scene,renderer,field)
   }
   updateBays?.(camera)
   const mode=renderer.toneMapping,ev=renderer.toneMappingExposure
   renderer.toneMapping=T.ACESFilmicToneMapping
   renderer.toneMappingExposure=1.12*Math.pow(2,field.settings.ev)
   try{
     if(hdr){
       draw??=createPasses(Math.min(innerWidth,innerHeight)<580||navigator.maxTouchPoints>1,field)
       draw(renderer,camera,scene)
     }else renderer.render(scene,camera)
   }finally{
     renderer.setRenderTarget(null)
     renderer.toneMapping=mode;renderer.toneMappingExposure=ev
   }
 }
}
