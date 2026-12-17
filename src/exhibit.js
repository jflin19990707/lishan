import {createBelow} from './below.js'
import * as T from 'three';
import {startJourney} from './journey.js'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
const $=s=>document.getElementById(s),all=s=>[...document.querySelectorAll(s)];
import sources from './sources.json'
const nums=n=>String(n).padStart(2,'0')
const inline=document.getElementById('inline-media')
const media=inline?JSON.parse(inline.textContent):null
inline?.remove()
function asset(file,type){
 if(!media)return 'media/'+file
 const value=atob(media[file]),data=new Uint8Array(value.length)
 for(let i=0;i<value.length;i++)data[i]=value.charCodeAt(i)
 const blob=new Blob([data],{type})
 delete media[file]
 return URL.createObjectURL(blob)
}
const photos=new Map()
function jpg(n){
 const file=(typeof n==='number'?nums(n):n)+'.jpg'
 if(!photos.has(file))photos.set(file,asset(file,'image/jpeg'))
 return photos.get(file)
}
const labels=['山陵','三出阙','内城东门','寝殿','周垣','骊山北麓','内外城','外城东门','母阙','长廊','檐下','陵侧之寝','北望','覆斗封土'];
const lens=[39,32,27,26,42,32,37,31,29,34,46,58,40,44],features=[6,2,12,4];
let mode='front',page=0,front=0,where=0,pano=0;
function cover(){let n=features[front];$('back').src=jpg(n);$('back').alt=labels[n-1];$('heroNum').innerHTML='<em>'+nums(front+1)+'</em>'+labels[n-1]}
cover()
function choose(sel,i){[...$(sel).children].forEach((b,j)=>{b.classList.toggle('sel',i===j);b.setAttribute('aria-pressed',i===j)})}
function picture(n){
 page=(n+14)%14;$('plate').src=jpg(page+1);$('plate').alt=labels[page];$('cap').textContent=labels[page];$('caption').textContent=nums(page+1)+'  /  14　　'+lens[page]+' mm';
 choose('thumblist',page);$('thumblist').children[page].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'})
}
function move(dx){if(mode==='front'){front=(front+dx+features.length)%features.length;cover()}
else if(mode==='album')picture(page+dx);else if(mode==='model')preset((where+dx+6)%6);else if(mode==='look')point(1-pano)}
all('.next').forEach(b=>b.onclick=()=>move(1));all('.prev').forEach(b=>b.onclick=()=>move(-1))
for(let i=0;i<14;i++){let b=document.createElement('button');b.title=labels[i];b.innerHTML='<img loading="lazy" alt="'+labels[i]+'" src="'+jpg('t'+nums(i+1))+'">';b.onclick=()=>picture(i);$('thumblist').append(b)}
let walk,walkLoading,sandGeo,spawnAt=null,returnToWalk=false
let below,room='tomb'
function enter(k,index=0,detail=false){
   room=k
   show('below',index,detail)
}
function show(m,index=0,detail=false){
 if(mode==='below'&&m!=='below')below?.clear()
 if(m!=='movie'&&location.protocol!=='file:'){
   const dest=m==='below'?room:m==='journey'?'walk':m
   if(location.hash.slice(1)!==dest)history.replaceState(null,'',location.pathname+location.search+(m==='front'?'':'#'+dest))
 }
 if(mode==='journey'&&m!=='journey')walk?.leave()
 if(m!=='look')returnToWalk=false

 if(mode==='movie')$('film').pause()
 mode=m;document.body.classList.toggle('sand',m==='model')
 all('section').forEach(el=>el.hidden=el.id!==m)
 all('nav button').forEach(b=>b.classList.toggle('active',b.dataset.nav===m))
 $('loading').hidden=true
 if(m==='album')picture(page)
 if(m==='model'||m==='look'||m==='journey'||m==='below'){
   if(!renderer)try{init()}catch(e){$('loading').textContent='此浏览器暂时无法启动 WebGL，请使用启用硬件加速的浏览器。';$('loading').hidden=false;return}
   if(m==='below'){
     $('bHost').append(host);resize()
     below??=createBelow(host,renderer,()=>mode==='below',enter,asset,unpack)
     below.open(room,index,detail)
     return
   }
   $(m==='model'?'sandHost':m==='journey'?'footHost':'panoHost').append(host);resize()
   if(m==='model')openMap();else if(m==='journey')openWalk();else{
     $('returnWalk').textContent=returnToWalk?'←　继续行走':'从这里起步　↗'
     point(pano)
   }
 }
}
all('[data-nav]').forEach(b=>b.onclick=()=>{
 if(b.dataset.nav==='below')room='tomb'
 if(b.id==='returnWalk'&&!returnToWalk)spawnAt=pano===0?1:4
 show(b.dataset.nav)
})
$('bNear').onclick=()=>enter($('bNear').dataset.room)
$('bCompare').onclick=()=>{below?.clear();$('sources').showModal();$('compare').scrollIntoView({block:'start'})}
$('mapEnter').onclick=()=>{spawnAt=[0,3,1,4,5,6][where];show('journey')}
$('play').onclick=()=>{show('movie');if(!$('film').src)$('film').src=asset('lishan.mp4','video/mp4')
$('film').currentTime=0;$('film').play().catch(()=>{})}
$('leave').onclick=()=>show('front')
$('film').onended=()=>show('front')
$('info').onclick=()=>{below?.clear();$('sources').showModal();$('sources').scrollTop=0}
$('dismiss').onclick=()=>$('sources').close()
$('sources').onclick=e=>{if(e.target===$('sources')&&e.clientX<$('sources').getBoundingClientRect().left)$('sources').close()}
for(let [label,url] of sources){let a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=label;$('refs').append(a,document.createElement('br'))}
addEventListener('keydown',e=>{
 if($('sources').open)return
 if(e.key==='Escape')show(mode==='below'||mode==='look'&&returnToWalk?'journey':'front')
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')move(e.key==='ArrowLeft'?-1:1)
})
const host=document.createElement('div');host.id='canvasHost'
let renderer,orbit,map,mc,inside,pc,ball,sun,loading,dirty=true;
const landscape=[
 ['双重城垣','外城南北长约 2187 米，内城南北长约 1355 米。图中标出两重城垣的九处门址。2025 年东门区新发现的另一门道尚未建入。','外城  974 × 2187 m',[0,0,258],[2530,2200,-1030]],
 ['覆斗封土','封土在内城南部，轮廓近方形。此处取现存尺度，秦代的原高尚有争议。','参考高度  52.5 m',[0,24,0],[454,308,475]],
 ['东门三出阙','从外东门走向内东门，阙台按早期三出阙说推想。新发掘对南侧附属建筑另有廊庑式高台的解释。','东侧 · 内外城之间',[412,8,0],[130,65,-86]],
 ['寝殿','封土西北侧的寝殿遗址可见高台和回廊。木构殿身与灰瓦屋面，是在基址上作的推想。','参考范围  57 × 62 m',[-128,1,251],[59,53,-74]],
 ['内城北区','内城北墙两门距西北角约 70 米和 275 米。西门两道夹台，东门一道北宽南窄。','西侧院落 · 东侧墓区',[12,-11,609],[247,695,-728]]
,
 ['北墙双门','两处门址均按勘探资料修订，西门中央夯台两侧各有一道。东门内窄外宽。上部建筑仍属推想。','从西北角向东约 70 m 与 275 m',[-96,-20,985],[9,226,-346]]
]
const vec=a=>new T.Vector3(a[0],a[1],-a[2])
function init(){
 renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 host.append(renderer.domElement)
 map=new T.Scene();mc=new T.PerspectiveCamera(36,1,1,18000)
 orbit=new OrbitControls(mc,renderer.domElement)
 orbit.enableDamping=true;orbit.dampingFactor=.16;orbit.rotateSpeed=.64;orbit.maxPolarAngle=1.42;orbit.minPolarAngle=.03;orbit.minDistance=30;orbit.maxDistance=9500;orbit.screenSpacePanning=false;
 orbit.addEventListener('change',()=>{dirty=true})
 let hemi=new T.HemisphereLight(0xfff5e5,0xe7dfd5,1.48);map.add(hemi)
 sun=new T.DirectionalLight(0xfff2da,2.28);sun.castShadow=true;map.add(sun,sun.target)
 sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.000045;sun.shadow.normalBias=.35;sun.shadow.camera.near=15;sun.shadow.camera.far=7200
 inside=new T.Scene();pc=new T.PerspectiveCamera(70,1,.05,10)
 ball=new T.Mesh(new T.SphereGeometry(2,96,64).scale(-1,1,1),new T.MeshBasicMaterial({color:0xffffff}))
 inside.add(ball);setupDrag();update()
}
function resize(){
 if(!renderer)return
 const w=innerWidth,h=innerHeight
 renderer.setPixelRatio(Math.min(devicePixelRatio,mode==='journey'||mode==='below'?1.32:1.7));renderer.setSize(w,h,false)
 for(const camera of [pc,mc]){camera.aspect=w/h;camera.updateProjectionMatrix()}
 mc.setViewOffset(w,h,w<=850?0:-.091*w,w<=850?-.078*h:0,w,h)
 orbit.enabled=mode==='model';dirty=true
}
addEventListener('resize',resize)
function update(){
 requestAnimationFrame(update)
 if(mode==='below'){below?.draw(performance.now());return}
 if(mode==='journey'){walk?.draw(performance.now());return}
 if(mode==='model'){
   orbit.update()
   if(!dirty)return
   mc.near=Math.max(.25,orbit.getDistance()*.008);mc.updateProjectionMatrix()
   $('north').style.transform='rotate('+(orbit.getAzimuthalAngle())+'rad)'
   renderer.render(map,mc)
 }else if(mode==='look'&&dirty){
   pc.rotation.order='YXZ';pc.rotation.y=lon;pc.rotation.x=lat
   pc.fov=zoom;pc.updateProjectionMatrix();renderer.render(inside,pc)
 }else return
 dirty=false
}
async function getMedia(file){
 if(media){
   const str=atob(media[file])
   const bytes=new Uint8Array(str.length)
   for(let i=0;i<str.length;i++)bytes[i]=str.charCodeAt(i)
   return new Response(bytes)
 }
 const res=await fetch('media/'+file+(['irradiance.bin','lamps.bin'].includes(file)?'?v=7':''))
 if(!res.ok)throw new Error(file+' HTTP '+res.status)
 return res
}
async function unpack(name){
 const res=await getMedia(name+'.bin')
 return new Response(res.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()
}
async function openWalk(){
 $('loading').textContent='正在准备步行路线…';$('loading').hidden=false
 if(!walkLoading)walkLoading=(async()=>{
    const [,parts,detail,access,...wood]=await Promise.all([openMap(),getMedia('parts.json').then(r=>r.json()),unpack('detail'),unpack('walk'),unpack('pine'),unpack('elm'),unpack('red')])
    return startJourney({geometry:sandGeo,detail,parts,wood,grid:new Uint8Array(access),renderer,host,
      active:()=>mode==='journey',
      panorama:i=>{pano=i;returnToWalk=true;show('look')}
    })
 })()
 try{
    walk=await walkLoading
    if(mode==='journey'){
      if(spawnAt!==null){walk.setStart(spawnAt);spawnAt=null}
      $('loading').hidden=true
    }
 }catch(e){walkLoading=null;console.error(e);if(mode==='journey'){$('loading').hidden=false;$('loading').textContent='步行场景未能载入，请检查网络后再点「步行游览」。'}}
}
async function openMap(){
 if(!loading){
   loading=(async()=>{
    const ab=await unpack('mesh')
    const input=new Float32Array(ab),cols=new Uint8Array(ab)
    const n=input.length/4,xyz=new Float32Array(n*3),rgb=new Uint8Array(n*3)
    const lut=Array.from({length:256},(_,i)=>Math.round(T.ColorManagement.colorSpaceToWorking(new T.Color(i/255,0,0),T.SRGBColorSpace).r*255))
    for(let i=0;i<n;i++){
     const j=i*3,k=i*4
     xyz[j]=input[k];xyz[j+1]=input[k+2];xyz[j+2]=-input[k+1]
     const l=k*4+12
     rgb[j]=lut[cols[l]];rgb[j+1]=lut[cols[l+1]];rgb[j+2]=lut[cols[l+2]]
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.BufferAttribute(xyz,3));geo.setAttribute('color',new T.BufferAttribute(rgb,3,true))
    geo.computeVertexNormals();geo.computeBoundingSphere();sandGeo=geo
    const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
    mesh.castShadow=mesh.receiveShadow=true;map.add(mesh)
   })()
 }
 if(mode==='model'){$('loading').textContent='正在展开场景…';$('loading').hidden=false}
 try{await loading;if(mode==='model'){preset(where);$('loading').hidden=true}}
 catch(e){loading=null;if(mode!=='model')throw e;console.error(e);$('loading').textContent='模型未能加载，请检查网络后再点「三维沙盘」。'}
}
function preset(i){
 where=i;choose('places',i)
 let [title,story,measure,target,offset]=landscape[i]
 $('chapter').textContent=nums(i+1)+'　/　06';$('focus').textContent=title;$('story').textContent=story;$('measure').textContent=measure
 orbit.reset();orbit.target.copy(vec(target));mc.position.copy(orbit.target).addScaledVector(vec(offset),Math.max(1,(i===0?1.35:1.05)/mc.aspect))
 orbit.update()
 let f=[1820,510,206,155,626,200][i],sh=sun.shadow.camera
 sun.target.position.copy(orbit.target);sun.position.copy(orbit.target).add(new T.Vector3(2110,2150,1850))
 sh.left=sh.bottom=-f;sh.right=sh.top=f;sh.updateProjectionMatrix()
 sun.shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true;dirty=true
}
function scale(t){mc.position.sub(orbit.target).multiplyScalar(t).add(orbit.target);orbit.update();dirty=true}
$('plus').onclick=()=>scale(.74);$('minus').onclick=()=>scale(1.36);$('reset').onclick=()=>preset(where)
;[...$('places').children].forEach((b,i)=>b.onclick=()=>preset(i))
let lat=.11,lon=0,zoom=72
const globes=[]
function recenter(){lat=.105;lon=Math.PI/2;zoom=innerWidth<780?87:69;dirty=true}
function point(i){
 pano=i;choose('panos',pano);$('pName').textContent=i?'寝殿前庭':'东阙之间'
 recenter()
 if(!globes[i]){
  $('loading').textContent='正在加载全景…';$('loading').hidden=false
  let tx=new T.TextureLoader().load(jpg('P'+nums(i+1)),()=>{if(mode==='look'&&pano===i){dirty=true;$('loading').hidden=true}},undefined,()=>{globes[i]=null;if(mode==='look'&&pano===i)$('loading').textContent='全景未能加载，请重新选择机位。'})
  tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=6;globes[i]=tx
 }else $('loading').hidden=!!globes[i].image
 ball.material.map=globes[i];ball.material.needsUpdate=true
}
;[...$('panos').children].forEach((b,i)=>b.onclick=()=>point(i))
function setupDrag(){
 const held=new Map()
 const clip=(x,a,b)=>Math.min(b,Math.max(a,x))
 let span
 const sep=()=>{let [a,b]=held.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
 host.onpointerdown=e=>{if(mode!=='look')return;host.setPointerCapture(e.pointerId);held.set(e.pointerId,[e.clientX,e.clientY]);if(held.size===2)span=sep()}
 host.onpointermove=e=>{
  if(!held.has(e.pointerId)||mode!=='look')return
  let [x,y]=held.get(e.pointerId);held.set(e.pointerId,[e.clientX,e.clientY])
  if(held.size===2){let v=sep();zoom=clip(zoom*span/Math.max(1,v),33,100);span=v}
  else{lon+=(e.clientX-x)*zoom*.017/innerHeight;lat=clip(lat+(e.clientY-y)*zoom*.017/innerHeight,-1.53,1.53)}
  dirty=true
 }
 host.onpointercancel=host.onpointerup=e=>held.delete(e.pointerId)
 host.onwheel=e=>{if(mode==='look'){e.preventDefault();zoom=clip(zoom+e.deltaY*.055,33,100);dirty=true}}
 host.ondblclick=()=>{if(mode==='model')preset(where);if(mode==='look')recenter()}
}

function useHash(){
 const [dest,part,view]=location.hash.slice(1).split('/')
 if(['tomb','pit','bronze'].includes(dest))enter(dest,part==='overview'?1:part==='cutaway'?4:parseInt(part||'1')-1,view==='detail')
 else if(dest==='walk')show('journey')
 else if(['model','look','album','front'].includes(dest))show(dest)
 else show('front')
}
useHash()
addEventListener('hashchange',useHash)
