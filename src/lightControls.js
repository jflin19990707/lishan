import * as T from 'three'

// Optional inspection light. Unlike the baked fixture lighting it casts a
// moving shadow; the static directional shadow need not be redrawn with it.
export function companionLight(scene,settings,beam){
 const lamp=new T.SpotLight(0xffdda9,0,14,1.05,.96,1.78)
 lamp.name='随身提灯'
 lamp.castShadow=true
 lamp.shadow.mapSize.setScalar(innerWidth<720?512:1024)
 lamp.shadow.camera.near=.09;lamp.shadow.normalBias=.009;lamp.shadow.bias=-.00022
 lamp.shadow.focus=1;lamp.shadow.radius=2
 lamp.position.set(0,2,20);lamp.target.position.set(0,1,16)
 beam.shadow.autoUpdate=false;beam.shadow.needsUpdate=true
 scene.add(lamp,lamp.target)
 const pose=new T.Matrix4()
 return (renderer,camera)=>{
   // If a cutaway or scene switch requested a shadow update, include the key.
   if(renderer.shadowMap.needsUpdate)beam.shadow.needsUpdate=true
   if(!settings.lantern){lamp.intensity=0;return}
   camera.updateMatrixWorld()
   if(!lamp.intensity||!pose.equals(camera.matrixWorld)){
     pose.copy(camera.matrixWorld)
     lamp.position.set(-.38,-.29,-.04).applyMatrix4(pose)
     lamp.target.position.set(.02,.0,-3.8).applyMatrix4(pose)
     renderer.shadowMap.needsUpdate=true
   }
   lamp.intensity=28
 }
}

export function lightControls(renderer){
 const $=id=>document.getElementById(id)
 const panel=$('lightPanel'),opener=$('bLight'),slider=$('exposure'),readout=$('lightEV')
 const opts=[...panel.querySelectorAll('[data-effect]')],modes=[...panel.querySelectorAll('[data-quality]')]
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 let view,defaults
 function close(){
   panel.hidden=true;opener.setAttribute('aria-expanded','false')
 }
 function show(){
   if(!view)return
   if(!panel.hidden)return close()
   panel.hidden=false;opener.setAttribute('aria-expanded','true');sync()
 }
 function sync(){
   if(!view)return
   const v=view.settings
   readout.value=(v.ev>0?'+':'')+v.ev.toFixed(1)+' EV'
   slider.value=v.ev
   for(const button of opts){
     const effect=button.dataset.effect
     const indirect=effect==='air'||effect==='bounce'
     button.disabled=(!hdr&&(effect==='air'||effect==='reflection'))||
       (effect==='reflection'&&v.quality==='fast')||(indirect&&view.hasField===false)
     button.setAttribute('aria-pressed',String(!button.disabled&&v[effect]))
   }
   for(const button of modes)button.setAttribute('aria-pressed',String(v.quality===button.dataset.quality))
   $('qChoices').hidden=!hdr
   opener.classList.toggle('lit',v.lantern)
   opener.title=v.lantern?'光影设置 · 随身提灯已开启':'光影设置'
 }
 function toggle(name){
    if(!view)return
    view.settings[name]=!view.settings[name]
    view.refreshLight();sync()
 }
 opener.onclick=show
 $('lightClose').onclick=()=>{close();opener.focus()}
 $('lightReset').onclick=()=>{Object.assign(view.settings,defaults);view.refreshLight();sync()}
 slider.oninput=()=>{view.settings.ev=Number(slider.value);sync()}
 opts.forEach(b=>b.onclick=()=>toggle(b.dataset.effect))
 modes.forEach(b=>b.onclick=()=>{view.settings.quality=b.dataset.quality;sync()})
 document.addEventListener('pointerdown',e=>{
   if(!panel.hidden&&!panel.contains(e.target)&&!opener.contains(e.target))close()
 },true)
 document.addEventListener('keydown',e=>{
   if(!view||$('below').hidden||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return
   if(e.key==='Escape'&&!panel.hidden){close();e.preventDefault();e.stopPropagation();opener.focus();return}
   if(e.code==='KeyF'&&!e.repeat){toggle('lantern');e.preventDefault()}
   if(e.code==='KeyL'&&!e.repeat&&!$('below').classList.contains('clean')){show();e.preventDefault()}
   if(!panel.hidden&&panel.contains(e.target)&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.stopPropagation()
 },true)
 return {close,open(zone){
   close()
   view=zone.settings?zone:null
   opener.hidden=!view
   if(view){
     defaults??={...view.settings}
     sync();view.lightReady.then(sync)
   }
 }}
}
