import * as T from 'three'
import {reflectionUniforms,bayGLSL,localGlint} from './reflectionBays.js'
import {lampField} from './lamps.js'

// A 64 x 24 x 100 array of ambient cubes. Six directional lobes and one
// in-scattering field are packed along Y, with explicit half-texel margins.
export function lightField(unpack){
 const lamps=lampField(unpack)
 const dummy=new T.Data3DTexture(new Uint8Array([0,0,0,255]),1,1,1)
 dummy.needsUpdate=true
 const grid={value:dummy},strength={value:0},time={value:0}
 const settings={ev:0,lantern:false,bounce:true,air:true,reflection:true,quality:'auto'}
 let active=false,detail=null
 const ready=unpack?.('irradiance').then(raw=>{
   const size=64*24*100*7*4
   if(raw.byteLength<size)throw new Error('Unexpected irradiance dimensions')
   detail=new Uint8Array(raw,size)
   const field=new T.Data3DTexture(new Uint8Array(raw,0,size),64,168,100)
   field.minFilter=field.magFilter=T.LinearFilter
   field.needsUpdate=true;grid.value=field;dummy.dispose()
   active=true;strength.value=settings.bounce?1:0
 }).catch(e=>console.warn('间接光数据暂不可用',e))
 return {takeDetail(){const out=detail;detail=null;return out},reflections:reflectionUniforms(),grid,strength,settings,time,lamps,ready:Promise.all([ready,lamps.ready]),hdr:{value:false},get active(){return active},update(t){
    lamps.update(t,settings)
    time.value=t;strength.value=active&&settings.bounce?1:0
 }}
}

export const gridGLSL=bayGLSL+`
 uniform highp sampler3D roomField;
 uniform float bounce;
 vec3 fieldPos(vec3 P){
    vec3 bounds=vec3(.5/64.,.5/24.,.5/100.);
    // Inverse of y=18*t*(.45+.55*t) in the irradiance bake.
    float h=(sqrt(.2025+2.2*max(0.,P.y+.025)/18.)-.45)/1.1;
    vec3 q=clamp(vec3(P.x/50.+.5,h,P.z/80.+.5),bounds,1.-bounds);
    q.y/=7.;
    return q;
 }
 vec4 ambientCube(vec3 p,vec3 n){
    vec3 f=(vec3(.0,2.,4.)+step(vec3(.0),n))*(1./7.);
    vec4 a=texture(roomField,p+vec3(0.,f.x,0.));
    vec4 b=texture(roomField,p+vec3(0.,f.y,0.));
    vec4 c=texture(roomField,p+vec3(0.,f.z,0.));
    // Decode the three directional lobes before integrating them.
    a.rgb*=a.rgb;b.rgb*=b.rgb;c.rgb*=c.rgb;
    vec4 result=a*n.x*n.x+b*n.y*n.y+c*n.z*n.z;
    return result;
 }`

export const roomIrradiance=`
 vec3 worldN=inverseTransformDirection(normal,viewMatrix);
 vec3 samplePos=fieldPos(site+basisN*vec3(.279,.16,.279));
 vec3 gatherNormal=worldN;
 float openFraction=1.;
 #ifdef LOCAL_APERTURE
    gatherNormal=normalize(worldN+.69*aperture.xyz);
    openFraction=1.-.82*aperture.w;
 #endif
 vec4 bounced=ambientCube(samplePos,gatherNormal);
 bounced.rgb*=openFraction;
 float localAO=mix(1.,openFraction*smoothstep(.09,.96,bounced.w),bounce);
 // Receive coloured light from the facing hemisphere, including the underside
 // of beams, where the indirect component is normally the most apparent.
 irradiance*=mix(1.,.16+.39*localAO,bounce);
 irradiance+=bounce*PI*bounced.rgb*vec3(1.83,2.04,2.23);
 #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
   iblIrradiance*=mix(1.,.12+.16*localAO,bounce);
   vec3 rayWorld=normalize(mix(reflect(normalize(site-cameraPosition),worldN),worldN,roughnessFactor*roughnessFactor));
   ${localGlint}
   vec4 localSpec=ambientCube(samplePos,rayWorld);
   float blend=smoothstep(.16,.74,roughnessFactor);
   radiance=mix(radiance,(radiance*(1.-.6*blend)+localSpec.rgb*(.65+blend))*openFraction,bounce);
 #endif
 reflectedLight.directDiffuse*=.43+.57*localAO;
 reflectedLight.directSpecular*=.67+.33*localAO;
`

// Project the reflected ray onto the walls of the chamber before sampling
// the cubemap. This removes the assumption that the eye is at the probe.
export const boxCorrection=`
   vec3 edge=mix(vec3(-24.5,.0,-39.5),vec3(24.5,17.5,39.5),step(vec3(0.),reflectVec));
   vec3 reach=(edge-site)/(reflectVec+vec3(.00001));
   float travel=max(0.,min(min(reach.x,reach.y),reach.z));
   vec3 hit=site+travel*reflectVec-vec3(0.,4.93,5.4);
   reflectVec=normalize(mix(reflectVec,normalize(hit),.89));
`
