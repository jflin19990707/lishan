import * as T from 'three'

// Each shared cast, clay figure and roof has a single local visibility field.
// The sign of the offset is relative to the unperturbed surface normal.
export function sculptureMeshes(scene){
 const geometries=new Set()
 scene.traverseVisible(o=>{
   if(o.isMesh&&o.material.vertexColors&&o.material.side===T.DoubleSide&&o.geometry.attributes.color){
     geometries.add(o.geometry)
   }
 })
 return [...geometries]
}

// Reject a stale field even if the number of vertices has not changed.
export function meshStamp(g){
 let hash=2166136261
 const a=g.attributes.position.array
 for(let i=0;i<a.length;i+=11)hash=Math.imul(hash^Math.round(a[i]*100000),16777619)
 return hash>>>0
}
export function installAperture(scene,field){
 const shapes=sculptureMeshes(scene)
 for(const g of shapes){
   const data=new Int8Array(4*g.attributes.position.count)
   g.setAttribute('shelter',new T.BufferAttribute(data,4,true))
 }
 field.ready.then(()=>{
   const buffer=field.takeDetail()
   if(!buffer)return
   const view=new DataView(buffer.buffer,buffer.byteOffset,buffer.byteLength)
   let offset=0
   for(const g of shapes){
     const a=g.attributes.shelter
     if(offset+8+a.array.length>view.byteLength||view.getUint32(offset,true)!==meshStamp(g)||view.getUint32(offset+4,true)!==a.count){
       console.warn('近景遮挡数据与模型版本不一致')
       break
     }
     offset+=8
     a.array.set(buffer.subarray(offset,offset+a.array.length))
     a.needsUpdate=true;offset+=a.array.length
   }
 })
}
