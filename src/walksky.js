// Mount Li and the Wei valley. All colours are independent of the courtyard lights.
// The central opening matches the 61 × 106 vertices exported by sandbox.py.
import * as T from 'three';
import {elevation} from './ranges.js';

function atmosphereNoise(){
  // Periodic, band-limited value noise. Make the mip chain once and share it
  // between the cloud layers and the ground cover.
  let state=13979103;
  const sample=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)-.5;
  const n=512, tmp=new Float32Array(n*n);
  for(let grid=8,amplitude=.65;grid<=n;grid*=2,amplitude*=.586){
    const r=Float32Array.from({length:grid*grid},sample);
    const mask=grid-1;
    for(let i=0;i<n;i++){
      const v=i*grid/n, j=v|0, y=v-j, t=y*y*(3-2*y);
      const a=j*grid,b=((j+1)&mask)*grid;
      for(let k=0;k<n;k++){
        const u=k*grid/n,l=u|0,m=(l+1)&mask,x=u-l,s=x*x*(3-2*x);
        const p=r[a+l]*(1-s)+r[a+m]*s, q=r[b+l]*(1-s)+r[b+m]*s;
        tmp[i*n+k]+=amplitude*(p+t*(q-p));
      }
    }
  }
  const bytes=new Uint8Array(new Uint8ClampedArray(tmp.map(a=>127.5+255*a)));
  const tex=new T.DataTexture(bytes,n,n,T.RedFormat);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.magFilter=T.LinearFilter; tex.minFilter=T.LinearMipmapLinearFilter;
  tex.generateMipmaps=true;tex.needsUpdate=true;
  return tex;
}

const common=`
uniform sampler2D pattern;
const vec3 lightDir=vec3(.72736,.34454,.59337);
float grain(vec2 q){return texture2D(pattern,q).r;}
float scatter(vec3 d){return clamp(dot(d,lightDir),0.,1.);}
vec3 air(vec3 d){
  float glow=pow(scatter(d),3.8);
  return mix(vec3(.820,.837,.826),vec3(1.,.829,.640),glow);
}
`;
const display=`
  gl_FragColor=sRGBTransferEOTF(vec4(clamp(col,0.,1.),1.));
  #include <colorspace_fragment>
`;
function vault(uniforms){
  const material=new T.ShaderMaterial({
    uniforms,side:T.BackSide,depthWrite:false,depthFunc:T.LessEqualDepth,toneMapped:false,fog:false,
    vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
    }`,
    fragmentShader:common+`
    varying vec3 ray;
    void main(){
      vec3 d=normalize(ray);
      float high=max(0.,d.y), sun=scatter(d);
      float haze=exp(-4.15*high);
      vec3 blue=mix(vec3(.474,.644,.751),vec3(.249,.467,.648),smoothstep(.25,1.,high));
      vec3 horizon=air(d)+vec3(.058,.033,.012);
      vec3 sky=mix(blue,horizon,haze);
      // A high veil crosses the lower, broken sheet. Project on a bowed vault
      // so that the strata compress towards the horizon and have no seams.
      vec2 uv=d.xz*(.305/sqrt(high+.118));
      float curl=grain(uv*1.8+vec2(.23,.41))-.5;
      uv+=curl*vec2(.023,-.035);
      float cloud=grain(uv+vec2(.33,.54))*.67+grain(uv*2.61)*.25+grain(uv*8.13)*.08;
      vec2 veil=uv*vec2(1.61,4.33)+vec2(.41,.35);
      float thin=smoothstep(.36,.88,grain(veil))*.29;
      float density=smoothstep(.347,.812,cloud);
      float edge=grain(uv+lightDir.xz*.013+vec2(.33,.54))-cloud;
      vec3 cloudCol=vec3(.938,.918,.885)+vec3(.19,.157,.115)*edge
                   -vec3(.085,.077,.063)*smoothstep(.57,.86,cloud);
      vec3 col=mix(sky,cloudCol,(density*.75+thin*(1.-density))*smoothstep(.003,.158,high));
      float beam=pow(sun,9.);
      col+=vec3(.245,.126,.035)*beam+vec3(.415,.315,.172)*pow(sun,108.);
      float r=length(d-lightDir);
      col=mix(col,vec3(1.,.993,.944),.80*exp(-22.*r));
      col=mix(col,vec3(1.,1.,.994),1.-smoothstep(.005,.008,r));
      col=mix(horizon,col,smoothstep(-.018,.074,d.y));
      `+display+`
    }`
  });
  const sky=new T.Mesh(new T.SphereGeometry(1,32,16),material);
  sky.name='朝霞 · 天穹';sky.frustumCulled=false;sky.renderOrder=9000;
  return sky;
}

function relief(uniforms){
  const {x,z,h,west,east,north,south}=elevation();
  const w=x.length,n=z.length;
  const geom=new T.BufferGeometry();
  const pos=new Float32Array(3*h.length),shade=new Float32Array(h.length);
  const faces=new Uint16Array(6*((w-1)*(n-1)-(east-west)*(south-north)));
  let next=0;
  for(let j=0;j<n;j++)for(let i=0;i<w;i++){
    const k=j*w+i;
    pos[3*k]=x[i];pos[3*k+1]=h[k];pos[3*k+2]=z[j];
    if(i+1>=w||j+1>=n)continue;
    if(i>=west&&i<east&&j>=north&&j<south)continue;
    faces[next++]=k;faces[next++]=k+w;faces[next++]=k+w+1;
    faces[next++]=k;faces[next++]=k+w+1;faces[next++]=k+1;
  }
  // Bake a short soft shadow along the morning solar azimuth. Sample the
  // nonuniform grid by bilinear interpolation; no extra per-frame shadow pass.
  for(let j=0;j<n;j++)for(let i=0;i<w;i++){
    const k=j*w+i;
    let a=i,b=j,slope=0;
    if(z[j]>-1050)for(let t=62;t<2060;t=t*1.15+26){
      const X=x[i]+.775*t,Z=z[j]+.632*t;
      while(a<w-1&&x[a+1]<X)a++;
      while(b<n-1&&z[b+1]<Z)b++;
      if(a>=w-1||b>=n-1)break;
      const dx=(X-x[a])/(x[a+1]-x[a]),dz=(Z-z[b])/(z[b+1]-z[b]);
      const l=a+b*w;
      const v=(h[l]*(1-dx)+h[l+1]*dx)*(1-dz)+(h[l+w]*(1-dx)+h[l+w+1]*dx)*dz;
      slope=Math.max(slope,(v-h[k]-1)/t);
    }
    shade[k]=1-Math.min(1,Math.max(0,(slope-.301)/.109));
  }
  geom.setAttribute('position',new T.BufferAttribute(pos,3));
  geom.setAttribute('sunlit',new T.BufferAttribute(shade,1));
  geom.setIndex(new T.BufferAttribute(faces,1));geom.computeVertexNormals();
  const material=new T.ShaderMaterial({
    uniforms,toneMapped:false,fog:false,
    vertexShader:`
      attribute float sunlit;varying vec3 p,n;varying float lit;
      void main(){
        p=position;n=normal;lit=sunlit;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:common+`
      varying vec3 p,n;varying float lit;
      void main(){
        vec3 d=p-cameraPosition;float range=length(d);d/=range;
        float altitude=max(0.,p.y);
        vec2 plane=p.xz+vec2(.27,-.73)*p.y;
        float broad=grain(plane*.00052);
        float wood=grain(plane*.00257+vec2(.19,.31));
        float leaves=grain(plane*.017);
        float fine=grain(plane*.071);
        float grass=.48*broad+.29*wood+.16*leaves+.07*fine;
        vec3 up=normalize(n);
        float slope=1.-up.y;
        float massif=smoothstep(58.,254.,altitude+310.*slope+78.*(broad-.5));
        vec3 valley=mix(vec3(.411,.416,.259),vec3(.739,.668,.422),smoothstep(.245,.744,grass));
        vec3 forest=mix(vec3(.178,.239,.201),vec3(.440,.412,.273),smoothstep(.2,.8,grass));
        vec3 cover=mix(valley,forest,massif);
        float direct=max(0.,dot(up,lightDir))*lit;
        float moss=(leaves-.5)*.105+(fine-.5)*.113;
        vec3 col=cover*(.63+1.08*direct)+vec3(.092,.067,.026)*direct+vec3(moss);
        col+=vec3(.008,.033,.069)*(1.-direct);
        // Low haze collects beneath the spurs, leaving the nearby crest dark.
        float density=.000171*mix(1.39,.86,smoothstep(30.,475.,altitude));
        float mist=1.-exp(-range*density);
        vec3 atmosphere=air(d)-vec3(.116,.113,.088);
        atmosphere+=vec3(.098,.062,.027)*pow(scatter(d),8.);
        col=mix(col,atmosphere,mist);
        col=mix(col,air(d)+vec3(.058,.033,.012),smoothstep(4950.,8640.,range)*.96);
        `+display+`
      }`
  });
  const hills=new T.Mesh(geom,material);
  hills.name='骊山北麓与渭河平原 · 地形';hills.renderOrder=8900;
  return hills;
}

export function addSky(scene){
  const uniforms={pattern:{value:atmosphereNoise()}};
  const group=new T.Group();group.name='临潼 · 晓色';
  group.add(relief(uniforms),vault(uniforms));scene.add(group);
  return group;
}
