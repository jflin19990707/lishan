import {gridGLSL} from './radiance.js'

// Trace short reflected rays against the visible depth field. The ambient
// cube + box-corrected room probe are still present where the ray misses.
export const atmosphereShader=gridGLSL+`
 #include <packing>
 varying vec2 vUv;
 uniform sampler2D distances,color;
 uniform vec2 texel,projection,clipPlanes;
 uniform mat4 eye;
 uniform bool air,reflectSurface;
 uniform float seed;
 uniform bool torch;
 uniform sampler2D lampDepth;
 uniform mat4 lampMatrix;
 uniform vec3 lampColor;
 uniform vec4 lampShape;
 float depthAt(vec2 p){
   return (clipPlanes.x*clipPlanes.y)/mix(clipPlanes.y,clipPlanes.x,texture(distances,p).r);
 }
 vec3 surfaceAt(vec2 uv){
   return vec3((uv*2.-1.)*projection,-1.)*depthAt(uv);
 }
 vec3 reflection(vec2 screen,vec3 p,float strength,float rand){
   if(strength<.026||strength>.94||-p.z>28.)return vec3(0.);
   vec3 a=surfaceAt(screen+vec2(texel.x,0.))-p;
   vec3 b=p-surfaceAt(screen-vec2(texel.x,0.));
   vec3 c=surfaceAt(screen+vec2(0.,texel.y))-p;
   vec3 d=p-surfaceAt(screen-vec2(0.,texel.y));
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec3 ray=reflect(normalize(p),N);
   float incidence=dot(ray,N);
   if(incidence<.028)return vec3(0.);
   vec3 start=p+N*(.009-.0011*p.z);
   float t=.035,stepSize=.054+.029*rand;
   for(int i=0;i<RAY_STEPS;i++){
     t+=stepSize;
     vec3 s=start+ray*t;
     if(s.z>-.14)break;
     vec2 uv=.5-.5*s.xy/(s.z*projection);
     vec2 edge=min(uv,1.-uv);
     if(min(edge.x,edge.y)<.002)break;
     float err=-s.z-depthAt(uv);
     if(err>0.){
       float lo=t-stepSize,hi=t;
       for(int j=0;j<4;j++){
         float m=(lo+hi)*.5;
         s=start+m*ray;uv=.5-.5*s.xy/(s.z*projection);
         err=-s.z-depthAt(uv);
         if(err<0.)lo=m;else hi=m;
       }
       if(abs(err)<.044+.014*t){
         float fade=smoothstep(.0,.12,min(edge.x,edge.y))*smoothstep(.04,.26,t)*(1.-smoothstep(7.,16.,t));
         float fresnel=.147+1.26*pow(1.-incidence,4.);
         vec3 sampleColor=texture(color,uv).rgb;
         float hot=max(sampleColor.r,max(sampleColor.g,sampleColor.b));
         return sampleColor*(strength*fade*fresnel/(1.+.41*hot));
       }
       break;
     }
     stepSize*=1.197;
   }
   return vec3(0.);
 }
 // Reuse the carried spotlight's actual projection and shadow. March in
 // view space with a quadratic spacing, concentrating samples at arm's
 // length where distance falloff changes most quickly.
 vec3 lampFog(vec3 ray,float distanceToEye,float rand){
   vec4 origin=lampMatrix[3],direction=lampMatrix*vec4(ray,0.);
   float extent=min(lampShape.w,distanceToEye);
   float sum=0.;
   const int taps=AIR_STEPS/2;
   for(int i=0;i<taps;i++){
     float u=(float(i)+rand)/float(taps);
     float t=extent*u*u;
     vec4 q=origin+direction*t;
     if(q.w<=.14)continue;
     vec3 p=q.xyz/q.w;
     vec2 off=(2.*p.xy-1.)*lampShape.x;
     float cosine=inversesqrt(1.+dot(off,off));
     if(cosine<=lampShape.y)continue;
     float z=unpackRGBAToDepth(textureLod(lampDepth,p.xy,0.));
     float clear=smoothstep(-.00034,.00008,z-p.z);
     float r=q.w/cosine;
     float profile=smoothstep(lampShape.y,lampShape.z,cosine);
     float falloff=(1.-smoothstep(.44*lampShape.w,lampShape.w,r))/(1.+r*r);
     sum+=u*clear*profile*falloff*smoothstep(.35,1.32,t);
   }
   return lampColor*(.00074*sum*2.*extent/float(taps));
 }
 void main(){
   vec2 screen=(floor(vUv/texel)+.5)*texel;
   vec3 p=surfaceAt(screen);
   float rand=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+seed);
   vec3 extra=vec3(0.);
   if(air){
     // Integrate incident lamp energy until the first visible surface. The
     // occluded field contains the shadows of the walls and columns.
     vec3 dir=mat3(eye)*normalize(p);
     float reach=min(62.,length(p)),stepSize=reach/float(AIR_STEPS);
     vec3 scatter=vec3(0.);
     for(int i=0;i<AIR_STEPS;i++){
       float t=(float(i)+rand)*stepSize;
       vec3 pos=eye[3].xyz+dir*t;
       vec4 illumination=texture(roomField,fieldPos(pos)+vec3(0.,6./7.,0.));
       float rho=.31+.69*exp(-.36*max(0.,pos.y-1.));
       scatter+=illumination.rgb*illumination.rgb*(rho*illumination.a*exp(-.059*t));
     }
     extra=scatter*stepSize*vec3(.00364,.00355,.00357);
     if(torch)extra+=lampFog(normalize(p),reach,rand);
   }
   if(reflectSurface)extra+=reflection(screen,p,texture(color,screen).a,rand);
   gl_FragColor=vec4(extra,-p.z);
 }`
