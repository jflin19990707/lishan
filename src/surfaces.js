// File prefix, repeat distance in metres, roughness, metalness, normal
// amplitude, mean linear reflectance (red), mean roughness in the source.
export const finishes={
  paving: ['smooth_concrete_floor',2.34,.44,.025,2.24,.0929,.68],
  stone:  ['sandstone_cracks',2.32,.77,.01,.51,.6425,.908],
  lacquer:['dark_wood',1.83,.337,.065,2.05,.1143,.628],
  wood:   ['dark_wood',2.11,.51,.012,4.12,.1143,.628],
  bronze: ['qin_cast',.78,.401,.81,.93,.498,.41],
  gilt:   ['qin_foil',.49,.294,.91,.56,.498,.30],
  jade:   ['qin_jade',.43,.238,0,.79,.498,.22],
  silk:   ['qin_silk',.095,.595,0,.71,.498,.59],
  mural:  ['red_plaster_weathered',2.13,.78,0,2.1,.2995,.845],
  clay:   ['clay_plaster',.69,.728,0,1.51,.1693,.923]
}

// Spatial maps describe the substrate only. Preserve the separate UVs of
// the painted motifs, and the polychromy applied to the sculptures.
export const surfaceCode=`
  vec3 basisN=inverseTransformDirection(normalize(vNormal),viewMatrix);
  #ifdef DOUBLE_SIDED
    if(!gl_FrontFacing)basisN=-basisN;
  #endif
  // Convex ridges pick up polish. Deposits favour recessed edges. Use
  // inverse metres, so that a camera zoom won't move the worn regions.
  vec3 dpX=dFdx(site),dpY=dFdy(site);
  float bend=(dot(dpX,dFdx(basisN))+dot(dpY,dFdy(basisN)))/
            max(.00000001,dot(dpX,dpX)+dot(dpY,dpY));
  float raised=smoothstep(2.,21.,bend);
  float inset=smoothstep(1.,13.,-bend);
  float dust=smoothstep(.25,.94,basisN.y);
  vec3 axis=basisN*basisN;
  axis*=axis;
  axis/=max(.00001,axis.x+axis.y+axis.z);
  vec3 loc=site*surf.x;
  #if defined(FINISH_STONE) || defined(FINISH_PAVING)
    // Disturb the repeat without changing the physical size of the grain.
    loc+=.082*sin(1.19*site.yzx+.46*site.zxy)+.045*sin(.94*site.zxy+1.73*site);
  #endif
  vec2 grain=loc.zy,grainY=loc.xz,grainZ=loc.xy;
  #if defined(FINISH_LACQUER) || defined(FINISH_WOOD)
    if(vertical>.5){grain=grain.yx;grainZ=grainZ.yx;}
  #endif
  #ifdef FINISH_PAVING
    // Individual slabs have a continuous mineral surface. The bevelled
    // geometry, not the diffuse texture, is responsible for the grout.
    grain=grainY;
    #define READ_COAT(tex,scale,offset) texture2D(tex,grain*scale+offset).rgb
  #else
    #define READ_COAT(tex,scale,offset) (axis.x*texture2D(tex,grain*scale+offset).rgb + axis.y*texture2D(tex,grainY*scale+offset).rgb + axis.z*texture2D(tex,grainZ*scale+offset).rgb)
  #endif
  const vec2 drift=vec2(.32,.17);
  vec3 pat=READ_COAT(pigment,1.,vec2(0.));
  float fleck=pat.r*surf.y;
  float mottling=READ_COAT(pigment,.337,drift).r*surf.y;
  float detailGain=1.;
  #ifdef CRAFT_MAP
    // Linear packed surface. B is specific to each craft, e.g. verdigris.
    float varyingRough=pat.g-surf.z;
  #else
    vec2 polish=READ_COAT(finish,1.,vec2(0.)).rg;
    float varyingRough=polish.g-surf.z;
  #endif
  float coatRough=roughness;
  float coatMetal=metalness;
  #ifdef FINISH_CLAY
    float deposit=READ_COAT(pigment,2.73,vec2(.1)).r*surf.y;
    float cavity=clamp((.978-polish.x)*12.,-.15,.75);
    float fine=clamp(1.+(fleck-1.)*2.7+(deposit-1.)*1.64-.76*cavity,.33,1.48);
    float edge=1.82*(mottling-1.)+1.21*(fleck-1.)+.60*(deposit-1.)-.24*cavity;
    edge+=.019*raised-.018*inset+.023*dust;
    float loss=smoothstep(.096,.175,edge);
    float rim=smoothstep(.065,.101,edge)*(1.-smoothstep(.105,.133,edge));
    float powder=1.-smoothstep(.33,.72,site.y+(mottling-1.)*.61);
    vec3 layer=mix(diffuseColor.rgb,vec3(.076,.036,.019),.67*rim);
    diffuseColor.rgb=mix(layer,vec3(.135,.106,.08),.105+.696*loss+.10*powder)*fine*(1.-.064*inset);
    coatRough+=-.09+.17*loss+.07*powder+.82*varyingRough;
    detailGain=.79+.42*loss+.38*rim;
  #elif defined(FINISH_BRONZE) || defined(FINISH_GILT)
    // Cool nonmetallic corrosion settles in recesses. Wiped high points
    // expose a warmer substrate and a tighter specular highlight.
    float oxide=smoothstep(.22,.93,pat.b+.40*inset+.083*dust-.24*raised+.19*(1.-mottling));
    #ifdef FINISH_GILT
      oxide*=.18;
    #endif
    float rubbed=raised*(1.-oxide);
    diffuseColor.rgb*=clamp(.71*fleck+.29*mottling+.115*rubbed,.42,1.47);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.126,.097)*(.48+.62*fleck),.88*oxide);
    coatRough+=varyingRough+.21*oxide-.091*rubbed+.025*dust;
    coatMetal*=1.-.945*oxide;
    detailGain=1.+.57*oxide-.36*rubbed;
  #elif defined(FINISH_JADE)
    // Cloudy mineral fibres sit beneath a smooth lapped surface.
    diffuseColor.rgb*=mix(vec3(.66,.79,.74),vec3(1.23,1.17,1.19),clamp(.92*fleck+.28*mottling-.61,0.,1.));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.066,.121,.09),.61*pat.b);
    coatRough+=.59*varyingRough+.066*pat.b-.028*raised;
  #elif defined(FINISH_SILK)
    diffuseColor.rgb*=.34+.66*fleck;
    coatRough+=varyingRough+.037*pat.b;
  #elif defined(FINISH_MURAL)
    float ground=clamp(1.+1.84*(fleck-1.)+.93*(mottling-1.),.29,1.43);
    float chip=smoothstep(.075,.13,1.-polish.r-.18*(fleck-1.));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.148,.081,.039),.42*chip)*ground;
    coatRough+=varyingRough*1.9+.11*chip;
    detailGain+=.39*chip;
  #elif defined(FINISH_PAVING)
    float pit=clamp((.913-polish.r)*5.,0.,.84);
    float track=1.-smoothstep(.49,1.92,abs(site.x)+.36*(mottling-1.));
    diffuseColor.rgb*=clamp(.73*fleck+.27*mottling,.35,1.67)*(.935-.38*pit);
    coatRough+=2.47*varyingRough+.15*pit-.074*track+.106*(1.-mottling);
    detailGain=1.+.32*pit-.31*track;
  #elif defined(FINISH_STONE)
    float fissure=1.-smoothstep(.38,.81,polish.r);
    diffuseColor.rgb*=clamp(1.+1.12*(fleck-1.)+.38*(mottling-1.),.27,1.47)*(.99-.29*fissure);
    coatRough+=1.4*varyingRough+.071*fissure-.055*raised;
    detailGain=1.-.19*raised;
  #else
    // Varnish softens the timber relief. At chipped edges, reveal wood
    // beneath the coloured coat and increase both relief and roughness.
    float spots=READ_COAT(finish,2.09,vec2(.165,.317)).g;
    float wear=clamp(.71*fleck+.29*mottling,.22,2.14);
    float rubbed=smoothstep(.683,.754,spots+.043*raised)*smoothstep(1.,1.53,wear+.38*raised);
    float sill=1.-smoothstep(.06,.51,site.y+.13*(mottling-1.));
    #ifdef FINISH_WOOD
      diffuseColor.rgb*=1.+.89*(wear-1.);
    #else
      diffuseColor.rgb*=1.+.51*(wear-1.);
    #endif
    diffuseColor.rgb*=mix(1.,polish.r,.76);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.137,.053,.023)*min(1.22,fleck),.59*rubbed+.09*sill);
    coatRough+=1.6*varyingRough+.134*rubbed+.074*sill+.045*dust+.062*(1.-wear);
    detailGain=.92+.83*rubbed;
  #endif
  #undef READ_COAT
`

// Each tangent normal must be in the same view space before mixing.
// The first tangent frame comes from Three's normal_fragment_begin.
export const surfaceNormal=`
  vec3 gain=vec3(normalScale*detailGain,1.);
  vec3 castX=tbn*((texture2D(normalMap,grain).xyz*2.-1.)*gain);
  #ifdef FINISH_PAVING
    normal=normalize(castX);
  #else
    mat3 frameY=getTangentFrame(-vViewPosition,normal,grainY);
    mat3 frameZ=getTangentFrame(-vViewPosition,normal,grainZ);
    #ifdef DOUBLE_SIDED
      frameY[0]*=faceDirection; frameY[1]*=faceDirection;
      frameZ[0]*=faceDirection; frameZ[1]*=faceDirection;
    #endif
    vec3 castY=frameY*((texture2D(normalMap,grainY).xyz*2.-1.)*gain);
    vec3 castZ=frameZ*((texture2D(normalMap,grainZ).xyz*2.-1.)*gain);
    normal=normalize(axis.x*castX+axis.y*castY+axis.z*castZ);
  #endif
`
