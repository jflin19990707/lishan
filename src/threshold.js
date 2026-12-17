import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Speculative bronze door fittings. The closed suspension loop is in the
// vertical plane perpendicular to the free ring. All relief is geometry.
function facePlate(){
 const pieces=[],warm=0xbc9656,bronze=0x8a7350,patina=0x50645c,shadow=0x3c3931
 const {PI,sin,cos}=Math
 function part(g,colour,x=0,y=0,z=0){
   if(g.index)g=g.toNonIndexed()
   const pos=g.attributes.position,values=new Float32Array(pos.count*3)
   const tint=new T.Color(colour)
   for(let i=0;i<pos.count;i++)tint.toArray(values,i*3)
   g.setAttribute('color',new T.BufferAttribute(values,3))
   pieces.push(g.translate(x,y,z))
 }
 function oval(x,y,z,w,h,d,angle,col){
   part(new T.SphereGeometry(1,16,9).scale(w,h,d).rotateZ(angle),col,x,y,z)
 }
 function ridge(points,r,col){
   const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
   part(new T.TubeGeometry(path,points.length*3,r,7,false),col)
 }
 const outline=[[0,.309],[.076,.277],[.148,.302],[.191,.252],[.303,.262],[.326,.186],[.281,.144],[.331,.043],[.285,-.033],[.29,-.116],[.196,-.124],[.159,-.202],[.055,-.177],[0,-.221]]
 const shape=new T.Shape(outline.concat(outline.slice(1,-1).reverse().map(([x,y])=>[-x,y])).map(p=>new T.Vector2(...p)))
 part(new T.ExtrudeGeometry(shape,{depth:.065,bevelThickness:.012,bevelSize:.012,bevelSegments:2}),patina)
 part(new T.ExtrudeGeometry(shape,{depth:.021,bevelThickness:.01,bevelSize:.008,bevelSegments:2}).scale(.935,.924,1),bronze,0,0,.063)
 for(const s of [-1,1]){
   const cord=(a,r,c)=>ridge(a.map(([x,y,z])=>[x*s,y,z]),r,c)
   // Paired curled horns, recessed brows, tear channels and cheeks.
   cord([[.01,.143,.105],[.101,.214,.105],[.186,.193,.106],[.258,.209,.113],[.26,.241,.115],[.217,.234,.112]],.026,patina)
   cord([[.02,.15,.13],[.105,.221,.13],[.179,.202,.13],[.255,.213,.139],[.259,.239,.138]],.006,warm)
   oval(s*.138,.041,.093,.122,.089,.032,s*.24,shadow)
   oval(s*.136,.049,.118,.078,.053,.022,s*.27,bronze)
   oval(s*.127,.046,.137,.039,.037,.018,0,shadow)
   oval(s*.127,.046,.144,.022,.023,.017,0,warm)
   cord([[.018,.074,.133],[.083,.132,.143],[.158,.148,.14],[.23,.131,.126],[.28,.104,.094]],.032,bronze)
   cord([[.025,.078,.167],[.087,.132,.174],[.162,.143,.17],[.23,.131,.155],[.267,.119,.124]],.006,warm)
   cord([[.053,.04,.123],[.099,-.017,.132],[.172,-.027,.127],[.243,.013,.108],[.247,.067,.114]],.012,warm)
   cord([[.063,-.037,.117],[.139,-.094,.129],[.211,-.087,.11],[.218,-.057,.12],[.185,-.06,.126]],.017,patina)
   cord([[.032,.108,.112],[.046,.172,.123],[.123,.269,.104]],.011,warm)
   for(const [x,y] of [[.153,.243],[.278,.043],[.118,-.132]])oval(s*x,y,.098,.016,.016,.013,0,warm)
 }
 oval(0,.056,.118,.048,.185,.064,0,bronze)
 for(let i=0;i<6;i++)oval(0,.196-.041*i,.157+.02*sin(PI*i/6),.049,.01,.013,0,warm)
 part(new T.TorusGeometry(.103,.032,10,40).rotateY(PI/2),bronze,0,-.098,.17)
 oval(0,-.048,.177,.073,.064,.062,0,bronze)
 for(const s of [-1,1])oval(s*.033,-.059,.228,.019,.011,.009,s*.32,shadow)
 // A subtly oval section and two raised wires at the grip.
 part(new T.TorusGeometry(.258,.041,14,72).scale(1,1.04,.92),warm,0,-.366,.186)
 for(const s of [-1,1]){
   const a=s*.53
   const p=[.258*sin(a),-.366-.268*cos(a),.186]
   part(new T.TorusGeometry(.041,.007,8,22).rotateY(PI/2).rotateZ(a),bronze,...p)
 }
 return mergeGeometries(pieces)
}
export function threshold({material,add,joinery,box,trim,copper,ash,black,red,gold}){
 const plate=facePlate(),metal=material(0xf8efda,{vertexColors:true},'bronze')
 const stud=new T.CylinderGeometry(1,.91,1,16).rotateX(Math.PI/2)
 const bead=new T.SphereGeometry(1,12,7)
 const pitch=Math.atan(.16/.428)
 // Leave a full opening on either side where the river bridges land.
 const rails=[[6.12,7.73],[9.79,10.29]].map(([lo,hi])=>{
   const length=(hi-lo)/Math.cos(pitch)
   return {z:(lo+hi)/2,stone:new RoundedBoxGeometry(.272,.197,length,1,.024),
      edge:new RoundedBoxGeometry(.228,.06,length+.012,1,.014)}
 })
 for(const s of [-1,1]){
   const x=s*.493
   add(plate,metal,x,2.906,-35.976)
   for(let i=0;i<6;i++)for(let j=0;j<4;j++){
     const u=s*(.23+.48*i),v=.32+j*1.52
     add(stud,copper,u,v,-35.802,.086,.086,.026)
     add(bead,gold,u,v,-35.782,.058,.058,.033)
   }
   joinery(black,s*3.006,2.651,-35.873,.24,5.34,.309,.024)
   for(let j=0;j<4;j++){
     const y=.32+j*1.52
     joinery(copper,2.748*s,y,-35.766,.467,.218,.109,.027)
     add(stud,copper,2.997*s,y,-35.688,.141,.141,.38,0,0,Math.PI/2)
     for(const d of [-1,1])add(stud,gold,2.997*s,y+d*.193,-35.688,.148,.148,.034,0,0,Math.PI/2)
   }
   // Low sloping curbs flank the ten steps. The walking strip and sight
   // line down the central axis are left clear.
   for(const end of [-1,1]){
     const x=2.215*s
     for(const {z,stone,edge} of rails){
       const h=.945+(8.20-z)*.16/.428
       add(stone,ash,x,h,z*end,1,1,1,0,0,pitch*end)
       add(edge,black,x,h+.12,z*end,1,1,1,0,0,pitch*end)
     }
     for(let i=0;i<10;i++){
       const y=.094+i*.16,z=end*(10.13-i*.428)
       if(Math.abs(Math.abs(z)-8.76)>1.05)box(ash,x,y-.036,z,.258,.235,.433)
       for(let j=0;j<2;j++)add(bead,copper,s*(2.018-.12*j),y+.055,z+.194*end,.021,.018,.016)
     }
     for(const [z,y] of [[10.237,0],[6.163,1.58]]){
       joinery(ash,x,y+.096,z*end,.407,.187,.397,.015)
       joinery(black,x,y+.222,z*end,.357,.079,.352)
       joinery(red,x,y+.409,z*end,.267,.359,.265)
       box(trim,x,y+.444,z*end,.281,.094,.279)
       joinery(copper,x,y+.608,z*end,.336,.083,.334,.019)
       joinery(black,x,y+.676,z*end,.295,.061,.294,.018)
       joinery(copper,x,y+.716,z*end,.231,.044,.23,.016)
     }
   }
 }
}
