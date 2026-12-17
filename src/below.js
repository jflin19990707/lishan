import {closeup} from './closeups.js'
import * as T from 'three'
import {lightControls} from './lightControls.js'
import {buildTomb} from './tomb.js'
import {buildPit} from './pit.js'
import {buildBronze} from './bronze.js'
const $=id=>document.getElementById(id)
const zones={
 tomb:['封土下的主墓室','尚未发掘　·　文献推想',buildTomb],
 pit:['一号兵马俑坑','陵园东侧　·　东端局部复原',buildPit],
 bronze:['二号铜车马','封土西侧出土　·　虚拟展台',buildBronze]
}
export function createBelow(host,renderer,active,change,asset,unpack){
 const lights=lightControls(renderer)
 const detail=$('bDetail')
 let study=null
 let zoom=0,elevated=false,zone,kind,drag,padPointer,x=0,z=0,yaw=0,tilt=0,y=0,last=0,anchor=-1,dirty=true
 const views={},keys=new Set(),stick=[0,0],pad=$('bStick'),c=new T.PerspectiveCamera(64,1,.035,185)
 const clamp=p=>Math.min(1.41,Math.max(-1.42,p))
 const body=$('below'),label=$('bName')
 function clear(){
    keys.clear();last=0;drag=padPointer=null;stick.fill(0)
    pad.firstElementChild.style.transform=''
 }
 function select(i){
    anchor=i
    const spot=zone.stops[i]
    if(location.protocol!=='file:'){
      const suffix=!i?'':kind==='tomb'&&i===1?'/overview':kind==='tomb'&&i===4?'/cutaway':'/'+(i+1)
      history.replaceState(null,'',location.pathname+location.search+'#'+kind+suffix+(study?(i?'/detail':'/1/detail'):''))
    }
    label.textContent=spot.name+ (spot.quote?'  ·  「'+spot.quote+'」':'')
    $('bText').textContent=study?.note??spot.note
    detail.hidden=kind!=='tomb'
    detail.setAttribute('aria-pressed',String(!!study))
    detail.lastElementChild.textContent=study?'返回':'近看'
    Array.from($('bStops').children).forEach((e,k)=>e.classList.toggle('sel',i===k))
 }
 function jump(i,close=false,walking=false){
    if(!walking)clear()
    zoom=0
    const step=zone.stops[i]
    study=close&&kind==='tomb'?closeup(i):null
    ;[x,z,yaw,tilt=-.1]=step.portrait&&innerWidth/innerHeight<.61?step.portrait:step.at
    if(study){x=study.x;z=study.z;yaw=study.yaw;tilt=study.pitch}
    elevated=!!step.eye||!!study
    zone.cutaway?.(step.cut)
    y=study?.y??step.eye??zone.height(x,z)+1.62;dirty=true
    select(i)
    const list=$('bStops'),item=list.children[i]
    list.scrollLeft=item.offsetLeft-list.clientWidth*.5+item.offsetWidth*.5
 }
 function toggleDetail(){
   if(kind==='tomb')jump(anchor,!study)
 }
 detail.onclick=toggleDetail
 function reportLoading(done,total,missing){
   const status=$('bStreaming')
   status.hidden=done===total&&!missing
   status.textContent=done<total?'加载材质与光影　'+done+' / '+total:missing?'部分材质或光影未加载，刷新可重试':''
 }
 function open(k,which=0,close=false){
   kind=k;zone=views[k]??=zones[k][2](asset,unpack,reportLoading)
   lights.open(zone)
   body.dataset.room=k
   $('bTitle').textContent=zones[k][0];$('bBadge').textContent=zones[k][1]
   for(let b of document.querySelectorAll('#rooms button'))b.classList.toggle('sel',k===b.dataset.room)
   $('bStops').replaceChildren(...zone.stops.map((s,i)=>{
      const b=document.createElement('button')
      b.textContent=s.name;b.onclick=()=>jump(i);b.title='前往'+s.name;return b
   }))
   jump(zone.stops[which]?which:0,close)
 }
 document.querySelectorAll('#rooms button').forEach(b=>b.onclick=()=>change(b.dataset.room))
 function clean(value){
    lights.close()
    document.body.classList.toggle('clean',value)
    body.classList.toggle('clean',value)
    $('bHide').textContent=value?'显示界面':'净览'
 }
 $('bHide').onclick=()=>clean(!body.classList.contains('clean'))
 host.addEventListener('wheel',e=>{if(enabled()){e.preventDefault();zoom=Math.max(-9,Math.min(34,zoom-e.deltaY*.034))}},{passive:false})
 const enabled=()=>active()&&!document.querySelector('dialog[open]')
 addEventListener('blur',clear);document.addEventListener('visibilitychange',clear)
 addEventListener('keydown',e=>{
   if(!enabled()||e.altKey||e.ctrlKey||e.metaKey)return
   const k=e.code
   if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowRight','ArrowDown','ShiftLeft','ShiftRight'].includes(k)){
      e.preventDefault();keys.add(k)
   }
   if(k==='KeyV'&&!e.repeat&&$('lightPanel').hidden)toggleDetail()
   if(k==='KeyH'&&!e.repeat)$('bHide').click()
   if(k==='Space'){e.preventDefault();if(!e.repeat)jump((anchor+1)%zone.stops.length)}
 })
 addEventListener('keyup',e=>keys.delete(e.code))
 host.addEventListener('pointerdown',e=>{
    if(!enabled()||drag)return
    host.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY}
 })
 host.addEventListener('pointermove',e=>{
    if(!enabled()||drag?.id!==e.pointerId)return
    let f=2.75/Math.max(435,Math.min(innerWidth,innerHeight))
    yaw-=(e.clientX-drag.x)*f;tilt=clamp(tilt+(e.clientY-drag.y)*f)
    drag.x=e.clientX;drag.y=e.clientY
 })
 for(let event of ['lostpointercapture','pointercancel','pointerup']){
   host.addEventListener(event,e=>{if(e.pointerId===drag?.id)drag=null})
   pad.addEventListener(event,e=>{if(e.pointerId===padPointer){stick.fill(0);padPointer=null;pad.firstElementChild.style.transform=''}})
 }
 function joy(e){
    const p=pad.getBoundingClientRect()
    const a=e.clientX-p.x-p.width/2,b=e.clientY-p.y-p.height/2,d=Math.max(p.width*.35,Math.hypot(a,b))
    stick[0]=a/d;stick[1]=-b/d
    pad.firstElementChild.style.transform='translate('+a/d*24+'px,'+b/d*24+'px)'
 }
 pad.onpointerdown=e=>{padPointer=e.pointerId;pad.setPointerCapture(e.pointerId);joy(e)}
 pad.onpointermove=e=>{if(e.pointerId===padPointer)joy(e)}
 host.addEventListener('dblclick',()=>{if(enabled())jump(anchor)})
 const key=k=>Number(keys.has(k))
 function draw(ms){
    if(!enabled()||!zone||document.hidden){clear();return}
    const dt=last?Math.min(.075,(ms-last)/1000):1/60;last=ms
    const rotation=key('ArrowLeft')-key('ArrowRight')
    yaw+=dt*1.96*rotation
    const a=key('KeyD')-key('KeyA')+stick[0],f=key('KeyW')-key('KeyS')+key('ArrowUp')-key('ArrowDown')+stick[1]
    const speed=(kind==='bronze'?1.43:kind==='pit'?2.17:3.1)*dt*(key('ShiftLeft')||key('ShiftRight')?1.86:1)
    const length=speed/Math.max(1,Math.hypot(a,f))
    if(a||f){
       if(study)jump(anchor,false,true)
       if(elevated){
         elevated=false;dirty=true;zone.cutaway?.(false)
         if(zone.stops[anchor].cut){[x,z,yaw,tilt]=zone.stops[3].at;select(3)}
         else {tilt=.08;select(0)}
         y=zone.height(x,z)+1.62
       }
       const n=Math.ceil(speed/.05),dx=length*(Math.cos(yaw)*a-Math.sin(yaw)*f)/n,dz=length*(-Math.sin(yaw)*a-Math.cos(yaw)*f)/n
       for(let j=0;j<n;j++){if(zone.walkable(x+dx,z))x+=dx;if(zone.walkable(x,z+dz))z+=dz}
       let d=kind==='bronze'?.48:kind==='pit'?1.25:1.36
       const portrait=innerWidth/innerHeight<.61
       zone.stops.forEach((s,i)=>{
         const at=portrait&&s.portrait?s.portrait:s.at
         const range=Math.hypot(x-at[0],z-at[1])
         if(!s.eye&&range<d&&!(kind==='tomb'&&Math.hypot(x,z-25.5)<1.44)){if(i!==anchor)select(i);d=range}
       })
    }
    const h=elevated?(study?.y??zone.stops[anchor].eye):zone.height(x,z)+1.62
    y+=(h-y)*(1-Math.exp(-dt*21))
    c.position.set(x,y,z)
    c.rotation.set(tilt,yaw,0,'YXZ')
    c.aspect=innerWidth/innerHeight
    const lens=study?study.fov+Math.max(0,1-c.aspect)*38:innerWidth<720?78:kind==='bronze'?56:64
    c.fov=Math.max(24,lens-zoom)
    c.userData.focus=study?.focus??0
    c.updateProjectionMatrix()
    zone.update(ms*.001,c)
    if(dirty)renderer.shadowMap.needsUpdate=true
    if(zone.render)zone.render(renderer,c)
    else renderer.render(zone.scene,c)
    dirty=false
 }
 return {open,draw,clear(){clear();clean(false)},refresh(){dirty=true}}
}
