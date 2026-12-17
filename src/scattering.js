import {gridGLSL} from './radiance.js'

// Trace short reflected rays against the visible depth field. The ambient
// cube + box-corrected room probe are still present where the ray misses.
export const atmosphereShader=gridGLSL+`
 varying vec2 vUv;
 uniform sampler2D distances,color;
 uniform vec2 texel,projection,clipPlanes;
 uniform mat4 eye;
 uniform bool air,reflectSurface;
 uniform float seed;
 float depthAt(vec2 p){
   return (clipPlanes.x*clipPlanes.y)/mix(clipPlanes.y,clipPlanes.x,texture(distances,p).r);
 }
 vec3 surfaceAt(vec2 uv){
   return vec3((uv*2.-1.)*projection,-1.)*depthAt(uv);
 }
 vec3 reflection(vec3 p,float strength,float rand){
   if(strength<.026||strength>.94||-p.z>28.)return vec3(0.);
   vec3 a=surfaceAt(vUv+vec2(texel.x,0.))-p;
   vec3 b=p-surfaceAt(vUv-vec2(texel.x,0.));
   vec3 c=surfaceAt(vUv+vec2(0.,texel.y))-p;
   vec3 d=p-surfaceAt(vUv-vec2(0.,texel.y));
   vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   vec3 ray=reflect(normalize(p),N);
   float incidence=dot(ray,N);
   if(incidence<.028)return vec3(0.);
   vec3 start=p+N*(.018-.0015*p.z);
   float t=.06,stepSize=.067+.04*rand;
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
       if(abs(err)<.068+.018*t){
         float fade=smoothstep(.0,.12,min(edge.x,edge.y))*smoothstep(.062,.64,t)*(1.-smoothstep(8.,20.,t));
         float fresnel=.14+1.64*pow(1.-incidence,3.);
         vec3 sampleColor=texture(color,uv).rgb;
         return min(sampleColor,vec3(1.78,.95,.59))*strength*fade*fresnel;
       }
       break;
     }
     stepSize*=1.184;
   }
   return vec3(0.);
 }
 void main(){
   vec3 p=surfaceAt(vUv);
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
       float rho=.33+.67*exp(-.32*max(0.,pos.y-1.));
       scatter+=illumination.rgb*illumination.rgb*(rho*illumination.a*exp(-.049*t));
     }
     extra=scatter*stepSize*vec3(.0042,.0041,.0042);
   }
   if(reflectSurface)extra+=reflection(p,texture(color,vUv).a,rand);
   gl_FragColor=vec4(extra,-p.z);
 }`
