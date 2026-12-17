import * as T from 'three'

// Each lamp owns six 192² faces in a single layer. The ten central
// lamps have a second set with the lid removed, avoiding phantom shadows.
export function lampField(unpack){
 const width=576,height=384
 const atlas=new T.DataArrayTexture(new Uint16Array([0]),1,1,1)
 atlas.type=T.HalfFloatType;atlas.format=T.RedFormat;atlas.needsUpdate=true
 const lamps=Array.from({length:84},()=>new T.Vector4())
 const indices=new Uint8Array(256*200*4)
 const grid=new T.DataTexture(indices,256,200)
 grid.needsUpdate=true
 const uniforms={
   lampDepth:{value:atlas},fixtureIndex:{value:grid},sources:{value:lamps},
   shadowDetail:{value:0},liftLid:{value:false},fixtureTime:{value:0}
 }
 let loaded=false,cap
 const ready=unpack?.('lamps').then(buffer=>{
   const b=new Uint8Array(buffer),pixels=width*height*94
   if(b.length!==2*pixels)throw Error('lamp depth dimensions')
   const out=new Uint16Array(buffer)
   // A separate plane holds the upper bytes. Decode to a single R16F texture.
   const high=b.slice(pixels)
   for(let i=pixels-1;i>=0;i--)out[i]=b[i]+high[i]*256
   for(let layer=0;layer<94;layer++){
     let depth=0
     for(let i=layer*width*height,stop=i+width*height;i<stop;i++)out[i]=depth=(depth+out[i])&65535
   }
   atlas.dispose();atlas.source=new T.Source({data:out,width,height,depth:94})
   atlas.needsUpdate=true;loaded=true
 }).catch(e=>console.warn('灯影采用简化模式',e))
 function set(embers,lid){
   if(embers.length!==lamps.length)throw Error('Rebuild the oil lamp index')
   cap=lid
   const ids=embers.map(([x,y,z,r],i)=>{
     const h=r/2.75
     const power=h*h*(3.22+.42*Math.cos(i*13.45)+.39*Math.sin(i*8.39))
     lamps[i].set(x,y,z,power)
     return i
   })
   // Eight nearby lights per tile. Use a small insertion list to build the
   // clusters once, independent of the camera; no switches down the aisle.
   const distance=new Float32Array(84)
   for(let z=0;z<200;z++)for(let x=0;x<128;x++){
     const offset=8*(128*z+x),X=(x+.5)*50/128-25,Z=(z+.5)*.4-40
     let count=0
     for(const i of ids){
       const v=lamps[i],d=(X-v.x)**2+(Z-v.z)**2
       distance[i]=d
       if(count===8&&d>=distance[indices[offset+7]])continue
       let j=Math.min(7,count)
       while(j>0&&distance[indices[offset+j-1]]>d){
         indices[offset+j]=indices[offset+j-1];j--
       }
       indices[offset+j]=i;count++
     }
   }
   grid.needsUpdate=true
 }
 const mobile=typeof navigator!=='undefined'&&navigator.maxTouchPoints>1
 return {uniforms,set,ready,get active(){return loaded},update(t,settings){
   uniforms.liftLid.value=!!cap&&!cap.visible
   uniforms.fixtureTime.value=t
   uniforms.shadowDetail.value=!loaded?0:settings.quality==='fast'?1:settings.quality==='fine'?3:mobile?1:2
 }}
}

export const lampGLSL=`
 uniform highp sampler2DArray lampDepth;
 uniform highp sampler2D fixtureIndex;
 uniform vec4 sources[84];
 uniform int shadowDetail;
 uniform bool liftLid;
 uniform float fixtureTime;

 // Slope-aware receiver-plane comparison. Estimate penumbra width from
 // separation between the blocker and this receiver, in light space.
 float fixtureMask(vec3 ray,vec3 N,int id,float distanceToEye){
   if(shadowDetail==0)return smoothstep(-.37,-.16,-ray.y/length(ray));
   if(liftLid&&id>=66&&id<76)id+=18;
   vec3 b=-ray+N*(.002+.0022*length(ray));
   vec3 a=abs(b);
   int axis=a.x>a.y&&a.x>a.z?0:a.y>a.z?1:2;
   vec3 p=axis==0?b.yzx:axis==1?b.zxy:b;
   vec3 n=axis==0?N.yzx:axis==1?N.zxy:N;
   float z=abs(p.z);
   vec2 r=p.xy/max(.001,z);
   ivec3 tile=ivec3(192*axis,p.z<0.?192:0,id);
   vec2 uv=(r+1.)*96.;
   float slope=dot(n,p);
   vec2 grad=-n.xy*z*z/((slope>0.?1.:-1.)*max(.24*z,abs(slope))*96.);
   float depth=z-.0018-.0023*z;
   ivec2 pixel=clamp(ivec2(uv),ivec2(0),ivec2(191));
   float occ=texelFetch(lampDepth,tile+ivec3(pixel,0),0).r;
   float root=depth+dot(grad,vec2(pixel)+.5-uv);
   float clear=step(root,occ);
   if(shadowDetail==1||distanceToEye>20.)return clear;
   // Integrate a small disk on a light-facing plane; never cross atlas tiles.
   float blockers=1.-clear,sum=blockers*occ;
   vec2 k=vec2(.97,.21);
   const mat2 spin=mat2(-.73737,-.67549,.67549,-.73737);
   for(int i=0;i<4;i++){
     ivec2 m=clamp(ivec2(uv+2.1*k),ivec2(0),ivec2(191));
     float v=texelFetch(lampDepth,tile+ivec3(m,0),0).r;
     float blocked=step(v,depth+dot(grad,vec2(m)+.5-uv)-.008);
     blockers+=blocked;sum+=v*blocked;k=spin*k;
   }
   if(blockers<.5)return 1.;
   float blocker=max(.08,sum/blockers);
   float radius=clamp(2.83*(z-blocker)/max(.001,blocker*z),1.,5.);
   if(blockers>4.5&&radius<2.15)return 0.;
   int taps=shadowDetail==3?13:7;
   for(int i=0;i<13;i++){
     if(i>=taps)break;
     float d=sqrt((float(i)+.4)/float(taps));
     ivec2 m=clamp(ivec2(uv+radius*d*k),ivec2(0),ivec2(191));
     float v=texelFetch(lampDepth,tile+ivec3(m,0),0).r;
     clear+=step(depth+dot(grad,vec2(m)+.5-uv),v);k=spin*k;
   }
   return clear/(1.+float(taps));
 }
 vec3 fixtureLight(vec3 site,vec3 N,vec3 geometric,vec3 eye,vec3 albedo,vec3 spec,float rough){
   if(site.y>11.)return vec3(0.);
   ivec2 cell=clamp(ivec2((site.xz+vec2(25.,40.))*vec2(2.56,2.5)),ivec2(0),ivec2(127,199));
   cell.x*=2;
   ivec4 nearby=ivec4(texelFetch(fixtureIndex,cell,0)*255.+.5);
   ivec4 other=ivec4(texelFetch(fixtureIndex,cell+ivec2(1,0),0)*255.+.5);
   vec3 total=vec3(0.);
   float viewDistance=length(site-cameraPosition);
   float alpha=rough*rough;
   float nv=max(.04,dot(N,eye));
   for(int i=0;i<8;i++){
      int id=i<4?nearby[i]:other[i-4];
      vec4 source=sources[id];
      vec3 ray=source.xyz-site;
      float d2=dot(ray,ray);
      if(d2>63.5)continue;
      vec3 L=normalize(mat3(viewMatrix)*ray);
      float nl=max(0.,dot(N,L));
      float phase=dot(source.xz,vec2(6.21,15.77));
      float flame=1.+.047*sin(fixtureTime*9.54+phase)+.028*sin(fixtureTime*4.7+phase);
      float power=source.w*flame*(1.-smoothstep(16.,63.5,d2));
      vec3 radiance=vec3(1.,.492+.014*sin(phase),.186)*power/(.18+d2);
      if(nl>.001&&dot(geometric,ray)>-.012){
        float mask=fixtureMask(ray,geometric,id,viewDistance);
        vec3 halfDir=normalize(L+eye);
        float nh=max(0.,dot(halfDir,N));
        float area=clamp(alpha+.039/(.16+d2),.077,1.);
        float denom=nh*nh*(area*area-1.)+1.;
        float visibility=.5/max(.07,mix(2.*nl*nv,nl+nv,area));
        float fresnel=pow(clamp(1.-dot(halfDir,L),0.,1.),5.);
        vec3 F=mix(spec,vec3(1.),fresnel);
        vec3 reflection=F*(area*area*visibility/(denom*denom));
        total+=mask*nl*radiance*(albedo+.56*reflection);
      }
      // Allow a soft contribution from the bowl interior near the wick.
      total+=albedo*radiance*.014*(1.-smoothstep(.09,2.1,d2));
   }
   return total;
 }
`
export const oilLights=`
 vec3 solidN=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
 outgoingLight+=fixtureLight(site,normal,solidN,geometryViewDir,material.diffuseColor,material.specularColor,roughnessFactor);
`
