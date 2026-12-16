import * as T from 'three'
export function groves(scene,wood,base,lut){
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const sets=wood.map(raw=>{
   const v=new DataView(raw),count=raw.byteLength/9
   let xyz=new Float32Array(count*3),col=new Uint8Array(count*3)
   for(let j=0;j<count;j++)for(let k=0;k<3;k++){
     xyz[j*3+k]=v.getInt16(j*9+2*k,true)/1024
     col[j*3+k]=lut[v.getUint8(j*9+6+k)]
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.BufferAttribute(xyz,3));g.setAttribute('color',new T.BufferAttribute(col,3,true))
   g.computeVertexNormals()
   const m=new T.InstancedMesh(g,material,130)
   m.frustumCulled=false;m.castShadow=m.receiveShadow=true
   scene.add(m)
   return m
 })
 const list=[],p=base.attributes.position.array,c=base.attributes.color.array
 const distant=new T.BufferGeometry()
 for(const k of ['position','normal','color'])distant.setAttribute(k,base.getAttribute(k))
 let obj=null,ox=1e6,oy=1e6
 function add(start,end){
   let s=start*3,cx=0,cy=0,height=0
   for(let j=0;j<24;j++){cx+=p[s+3*j];cy-=p[s+3*j+2]}
   cx/=24;cy/=24
   let z=p[s+1],r=c[s+24*3+3],g=c[s+24*3+4]
   for(let k=start;k<end;k++)height=Math.max(height,p[3*k+1]-z)
   let kind=r>g*1.29?2:r>g*.94?1:0
   const model=new T.Object3D()
   model.position.set(cx,z+height*.035,-cy)
   model.scale.setScalar(height/10.8)
   model.rotation.y=(cx*177+cy*117)%6.28
   model.updateMatrix()
   list.push([cx,cy,kind,model.matrix,start,end,height])
 }
 function refresh(x,y){
    if((ox-x)**2+(oy-y)**2<16)return
    ox=x;oy=y
    if(!obj){
      distant.setIndex(new T.BufferAttribute(new Uint32Array(list.length*168),1))
      obj=new T.Mesh(distant,material);obj.frustumCulled=false;obj.receiveShadow=true;obj.castShadow=true;scene.add(obj)
    }
    const ib=distant.index.array
    let i=0
    for(const s of sets)s.count=0
    for(const [cx,cy,kind,m,a,b,h] of list){
       const d=(x-cx)**2+(y-cy)**2
       if(d>1024**2)continue
       if(d<Math.min(133,15*h)**2&&sets[kind].count<130){
          const s=sets[kind];s.setMatrixAt(s.count++,m)
       }else for(let j=a;j<b;j++)ib[i++]=j
    }
    for(const s of sets)s.instanceMatrix.needsUpdate=true
    distant.setDrawRange(0,i)
    distant.index.clearUpdateRanges();distant.index.addUpdateRange(0,i);distant.index.needsUpdate=true
 }
 return {add,refresh}
}
