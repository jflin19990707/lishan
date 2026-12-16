import * as T from 'three'
import {createTraveler} from './traveler.js'
import {createRoute,stations,dist} from './route.js'
import {buildWalkWorld} from './walkscene.js'
const $=id=>document.getElementById(id)
const {sin,cos,min,max,PI,hypot}=Math
const clamp=(x,a,b)=>min(max(x,a),b)
const approach=(a,b,r)=>a+(b-a)*r
const turn=(a,b,r)=>a+Math.atan2(sin(b-a),cos(b-a))*r
const bearing=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])
const fmt=n=>String(n).padStart(2,'0')
function createRadar(nav){
 const chart=document.createElement('canvas')
 chart.width=2161;chart.height=4501
 const g=chart.getContext('2d')
 const img=g.createImageData(chart.width,chart.height)
 const pixel=new Uint32Array(img.data.buffer)
 for(let i=0;i<pixel.length;i++){
   const v=nav.grid[i]
   pixel[i]=v===255?0xc49cbcc4:v>0?0x554988a0:0
 }
 g.putImageData(img,0,0)
 const c=$('walkRadar').getContext('2d')
 function trace(pts,col,width){
   c.beginPath();for(const [x,y] of pts)c.lineTo(x,y)
   c.lineWidth=width;c.strokeStyle=col;c.lineJoin='round';c.lineCap='round';c.stroke()
 }
 return (pos,yaw,route)=>{
   const [x,y]=pos
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,340,340)
   c.save();c.translate(170,170);c.scale(1.53,-1.53);c.translate(-x,-y)
   c.drawImage(chart,-500,-830,1080.5,2250.5)
   c.setLineDash([3,5]);trace(nav.path,'#ffefbf9c',1.65);c.setLineDash([])
   if(route.length)trace([pos,...route],'#f5b964',3)
   for(const s of stations){
     c.fillStyle='#ffdf9e';c.beginPath();c.arc(...s.at,5,0,2*PI);c.fill()
   }
   c.restore();c.save();c.translate(170,170);c.rotate(yaw)
   const fan=c.createRadialGradient(0,0,5,0,0,126)
   fan.addColorStop(0,'#fff6c890');fan.addColorStop(1,'#f8eebe00')
   c.fillStyle=fan;c.beginPath();c.moveTo(0,0);c.arc(0,0,126,-2.25,-.89);c.fill()
   c.fillStyle='#bd4523';c.strokeStyle='#fff7d8';c.lineWidth=3;c.beginPath();c.moveTo(0,-23);c.lineTo(-14,15);c.lineTo(0,10);c.lineTo(14,15);c.closePath();c.fill();c.stroke();c.restore()
   c.fillStyle='#fff2d6';c.textAlign='center';c.font='bold 25px Georgia';c.fillText('N',170,35)
 }
}

export function startJourney({geometry,detail,parts,wood,grid,renderer,host,panorama,active}){
 const nav=createRoute(grid)
 const {scene,center}=buildWalkWorld(geometry,detail,parts,wood)
 const traveler=createTraveler();scene.add(traveler.root)
 const camera=new T.PerspectiveCamera(55,1,.08,16000)
 const radar=createRadar(nav)
 const keys=new Set(),stick=[0,0]
 let pos=[...stations[0].at],yaw=-PI/2,facing=yaw,pitch=.028,boom=5.3,range=boom,ground=nav.height(...pos)
 let last=0,speed=0,first=false,fast=false,trail=[],target=-1,userDrag=null,lastDrag=0,noticeTimer
 let prevHud='',nextStop=1,pan=-1,prevRadar=0,headLock=null,stickId=null
 const enabled=()=>active()&&!$('sources').open
 function notice(s){
   clearTimeout(noticeTimer);$('walkNotice').hidden=false;$('walkNotice').textContent=s
   noticeTimer=setTimeout(()=>$('walkNotice').hidden=true,2100)
 }
 function stop(){
   trail=[];target=-1;speed=0;headLock=null
 }
 function clearInputs(){
   keys.clear();stick[0]=stick[1]=0;stickId=null;userDrag=null;last=0
   $('joystick').firstElementChild.style.transform=''
 }
 function setStart(i){
   clearInputs();stop()
   pos=i===6?[-195,966]:[...stations[i].at];yaw=facing=i===6?0:stations[i].angle;pitch=.028
   ground=nav.height(...pos);range=boom
   prevHud='';prevRadar=-1e4;lastDrag=-1e4
   hud()
 }
 function go(i){
   if(!enabled())return
   stop();clearInputs()
   trail=nav.plan(pos,i);target=i;lastDrag=-1e4
   if(!trail.length){stop();notice('前方没有通路，请回到开阔处再试。');return}
   headLock=null;pitch=.026;prevHud='';hud()
 }
 function toggle(){if(trail.length){stop();hud()}else go(nextStop)}
 function pov(){first=!first;$('first').classList.toggle('on',first);$('first').querySelector('span').textContent=first?'第三人称':'第一人称';pitch=.025}
 function accelerate(){fast=!fast;$('fast').classList.toggle('on',fast);$('fast').setAttribute('aria-pressed',fast)}
 function visit(){
   if(pan<0)return
   stop();clearInputs();panorama(pan)
 }
 $('first').onclick=pov;$('fast').onclick=accelerate;$('stopAction').onclick=toggle
 $('ringPano').onclick=visit
 $('goStart').onclick=()=>setStart(0)
 for(const [i,s] of stations.entries()){
    let b=document.createElement('button');b.innerHTML='<small>'+fmt(i+1)+'</small>'+s.name
    b.title='步行前往'+s.name;b.onclick=()=>go(i);$('itinerary').appendChild(b)
 }
 addEventListener('blur',clearInputs)
 document.addEventListener('visibilitychange',clearInputs)
 $('sources').addEventListener('close',clearInputs)
 $('info').addEventListener('click',clearInputs)
 const movingKeys=['KeyW','KeyA','KeyS','KeyD','ArrowDown','ArrowUp']
 addEventListener('keydown',e=>{
   if(!enabled()||e.metaKey||e.ctrlKey||e.altKey)return
   const k=e.code
   if(![...movingKeys,'ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','Space','KeyV','KeyE'].includes(k))return
   e.preventDefault()
   if(e.repeat)return
   if(k==='Space'){toggle();return}
   if(k==='KeyV'){pov();return}
   if(k==='KeyE'){if(!$('bNear').hidden)$('bNear').click();else visit();return}
   if(movingKeys.includes(k)&&trail.length)stop()
   if(movingKeys.includes(k))headLock=null
   keys.add(k)
 })
 addEventListener('keyup',e=>keys.delete(e.code))
 const pad=$('joystick')
 function tilt(e){
   const r=pad.getBoundingClientRect(),x=e.clientX-r.x-r.width*.5,y=e.clientY-r.y-r.height*.5
   const div=max(r.width*.35,hypot(x,y))
   stick[0]=x/div;stick[1]=-y/div
   pad.firstElementChild.style.transform='translate('+stick[0]*r.width*.29+'px,'+(-stick[1]*r.height*.29)+'px)'
 }
 pad.onpointerdown=e=>{if(stickId!==null)return;stop();stickId=e.pointerId;pad.setPointerCapture(e.pointerId);tilt(e)}
 pad.onpointermove=e=>{if(e.pointerId===stickId)tilt(e)}
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===stickId){stick[0]=stick[1]=0;stickId=null;pad.firstElementChild.style.transform=''}}
 host.addEventListener('pointerdown',e=>{
   if(!enabled()||userDrag)return
   userDrag={id:e.pointerId,x:e.clientX,y:e.clientY}
   host.setPointerCapture(e.pointerId);headLock=null;lastDrag=performance.now()
 })
 host.addEventListener('pointermove',e=>{
   if(!enabled()||userDrag?.id!==e.pointerId)return
   const scale=2.9/max(440,min(innerWidth,innerHeight))
   yaw-=(e.clientX-userDrag.x)*scale
   pitch=clamp(pitch+(e.clientY-userDrag.y)*scale,-.65,.96)
   userDrag.x=e.clientX;userDrag.y=e.clientY;lastDrag=performance.now()
 })
 const release=e=>{if(e.pointerId===userDrag?.id){userDrag=null;lastDrag=performance.now()}}
 for(const key of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(key,release)
 host.addEventListener('wheel',e=>{if(enabled()){e.preventDefault();boom=clamp(boom+e.deltaY*.004,2.6,7.8)}},{passive:false})
 host.addEventListener('dblclick',()=>{if(enabled()){pitch=.028;headLock=facing}})
 function area(){
   const [x,y]=pos
   if(dist(pos,stations[4].at)<32||x>-159&&x<-97&&y>=218&&y<285)return [4,'寝殿']
   if(y>937&&y<1018&&x>-255&&x<-119)return [5,'内城北墙西门']
   if(y>937&&y<1018&&x>=-49&&x<89)return [5,'内城北墙东门']
   if(y>284&&y<=985&&x>-257&&x<323)return [5,'内城北区']
   if(y>176&&y<=284&&x<186&&x>-225)return [3,'封土北侧']
   if(Math.abs(y)<191&&Math.abs(x)<212)return [3,'封土']
   if(x>=512&&Math.abs(y)<75)return [0,'外东门']
   if(x>=360&&x<512&&Math.abs(y)<74)return [1,'东门三出阙']
   if(x>292&&x<360&&Math.abs(y)<55)return [2,'内东门']
   if(x>=210&&x<=292&&Math.abs(y)<24)return [2,'内城东道']
   if(x<-258&&Math.abs(y)<72)return [-1,'西门道']
   if(x>-258&&x<322&&y>-370&&y<985)return [-1,'内城']
   if(x<-454||x>520||y<-803||y>1384)return [-1,'陵园外']
   return [-1,'内外城间']
 }
 const caption=['一门一道','两侧阙台由高到低','穿过门道便能看见封土','绕封土北行可达寝殿','沿西墙绕行可达北区','寝殿以北的院落群']
 function hud(){
    const [i,label]=area()
    let closest=0
    for(let n=1;n<6;n++)if(dist(pos,stations[n].at)<dist(pos,stations[closest].at))closest=n
    nextStop=i<0?closest:i===5?0:i+1
    const status=trail.length?'前往'+stations[target].name+'　·　余 '+Math.ceil(distanceLeft())+' 米':(i===0?'点地名自动前往，或自由行走':label.includes('北墙')?(label.includes('西门')?'夯台两侧各一道，宽约 4 米':'单一通道由南向北逐渐放宽'):caption[i]||'可选择下方地点返回游线')
    pan=dist(pos,stations[1].at)<46?0:dist(pos,stations[4].at)<14&&pos[1]>219&&Math.abs(pos[0]+128)<23?1:-1
    const nearby=pan!==-1?'':i===0?'pit':x<-172&&x>-255&&Math.abs(y)<150?'bronze':i===3?'tomb':''
    const sig=label+pan+status+nextStop+target+nearby
    if(sig===prevHud)return
    prevHud=sig
    $('bNear').hidden=!nearby
    if(nearby){
      $('bNear').dataset.room=nearby
      $('bNear').textContent=({pit:'东侧 · 一号俑坑',bronze:'封土西侧 · 铜车马',tomb:'封土之下 · 地宫推想'})[nearby]+'　↗'
    }
    $('walkNumber').textContent=i>=0?fmt(i+1)+'　/　06':'LI  SHAN'
    $('landmark').textContent=label
    $('travelStatus').textContent=status
    $('ringPano').hidden=pan===-1
    if(pan!==-1)$('ringPano').textContent='360°　'+(pan===0?'东阙之间':'寝殿前庭')+'　↗'
    for(let k=0;k<6;k++){
      const b=$('itinerary').children[k];b.classList.toggle('active',k===i);b.classList.toggle('goal',k===target)
    }
    const cta=trail.length?'停止行走':'走到'+stations[nextStop].name
    if($('stopAction').dataset.text!==cta){
      $('stopAction').dataset.text=cta
      $('stopAction').innerHTML=trail.length?'Ⅱ　停止行走':cta+'<svg><use href="#arr"/></svg>'
    }
 }
 function distanceLeft(){
    let d=0,p=pos
    for(let q of trail){d+=dist(p,q);p=q}
    return d
 }
 function lookahead(m){
   let p=pos
   for(const q of trail){
     let len=dist(p,q)
     if(len>=m)return [p[0]+(q[0]-p[0])*m/len,p[1]+(q[1]-p[1])*m/len]
     p=q;m-=len
   }
   return p
 }
 function autopilot(dt,t,sprint){
   let remain=distanceLeft()
   let desired=remain<4?max(1.1,remain*2.15):sprint?11:6.55
   const aim=lookahead(4)
   let heading=bearing(pos,aim)
   facing=turn(facing,heading,1-Math.exp(-dt*13))
   if(!userDrag&&t-lastDrag>1700)yaw=turn(yaw,bearing(pos,lookahead(7)),1-Math.exp(-dt*5.8))
   speed=approach(speed,desired,1-Math.exp(-dt*6))
   let budget=speed*dt
   while(trail.length){
     let q=trail[0],d=dist(pos,q)
     if(budget>=d){
       pos=q.slice();trail.shift();budget-=d
     }else{
       pos=[pos[0]+(q[0]-pos[0])*budget/d,pos[1]+(q[1]-pos[1])*budget/d]
       break
     }
   }
   if(!trail.length){
     const s=stations[target]
     stop();headLock=s.angle;pitch=.028
     notice('已抵达 · '+s.name)
   }
 }
 function drive(dt,t){
   const key=(k)=>Number(keys.has(k)),sprint=fast||keys.has('ShiftLeft')||keys.has('ShiftRight')
   const rot=key('ArrowRight')-key('ArrowLeft')
   if(rot){yaw+=rot*dt*1.91;headLock=null;lastDrag=t}
   if(trail.length){autopilot(dt,t,sprint);return}
   if(headLock!==null){
      yaw=turn(yaw,headLock,1-Math.exp(-dt*4.2))
      facing=turn(facing,headLock,1-Math.exp(-dt*8))
   }
   const side=key('KeyD')-key('KeyA')+stick[0]
   const forward=key('KeyW')+key('ArrowUp')-key('KeyS')-key('ArrowDown')+stick[1]
   const effort=hypot(forward,side)
   const wish=effort>.08?min(1,effort)*(sprint?10.3:2.85):0
   if(!wish){speed=0;return}
   speed=approach(speed,wish,1-Math.exp(-dt*10))
   const direction=yaw+Math.atan2(side,forward)
   facing=turn(facing,direction,1-Math.exp(-dt*15))
   const steps=Math.ceil(speed*dt/.14)
   const dx=sin(direction)*speed*dt/steps,dy=cos(direction)*speed*dt/steps
   const startX=pos[0],startY=pos[1]
   for(let j=0;j<steps;j++){
     if(nav.clear(pos[0]+dx,pos[1]))pos[0]+=dx
     if(nav.clear(pos[0],pos[1]+dy))pos[1]+=dy
   }
   if(hypot(pos[0]-startX,pos[1]-startY)<.0001)speed=0
 }
 function draw(t){
   const pause=!enabled()||document.hidden
   if(pause){last=0;return}
   const dt=last?clamp((t-last)*.001,.001,.1):1/60
   last=t;drive(dt,t)
   const [x,y]=pos,dy=nav.height(x,y)
   ground=approach(ground,dy,1-Math.exp(-dt*25))
   const alt=max(ground,dy-.022)
   traveler.animate(dt,speed)
   traveler.root.position.set(x,alt+.003,-y);traveler.root.rotation.y=-facing
   center(x,y,alt,yaw)
   const sx=sin(yaw),sy=cos(yaw)
   let limit=first?0:boom
   // Keep the eye on the player's side of walls and door jambs.
   for(let d=.08;d<limit;d+=.085){
     if(!nav.clear(x-sx*d,y-sy*d)){limit=max(0,d-.12);break}
   }
   range=min(limit,approach(range,limit,1-Math.exp(-dt*9)))
   const eye=first?1.59:1.47+range*.122
   const offY=clamp(-sin(pitch)*range,-1.3,4.3)
   camera.position.set(x-sx*range,alt+eye+offY,-y+sy*range)
   camera.rotation.order='YXZ';camera.rotation.y=-yaw
   camera.rotation.x=first?pitch:Math.atan2(sin(pitch)*range+Math.tan(pitch)*2.7-1.28,range+5.8)
   camera.fov=first?72:innerWidth<700?70:58
   camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
   traveler.root.visible=!first&&range>.71
   if(first)camera.position.y+=Math.sin(t*.014)*.016*min(1,speed)
   hud()
   if(t-prevRadar>70){radar(pos,yaw,trail);prevRadar=t}
   renderer.shadowMap.needsUpdate=true
   renderer.render(scene,camera)
 }
 return {draw,setStart,clearInputs,leave(){clearInputs();stop()},go}
}
