// Coordinates on the walk are east/north in metres. Height is sampled separately.
export const stations=[
 {name:'外东门',at:[554,0],angle:-Math.PI/2},
 {name:'三出阙',at:[453,0],angle:-Math.PI/2},
 {name:'内东门',at:[344,0],angle:-Math.PI/2},
 {name:'封土',at:[195,0],angle:-Math.PI/2},
 {name:'寝殿',at:[-128,231],angle:0},
 {name:'北区',at:[-128,358],angle:0}
]
const W=2161,H=4501
export const index=(x,y)=>Math.round((y+830)*2)*W+Math.round((x+500)*2)
export const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const fromCell=k=>[(k%W)/2-500,Math.floor(k/W)/2-830]
// A return leg out of the hall's only entrance, followed by a turn around the west gallery.
const corners=[stations[0].at,stations[1].at,stations[2].at,stations[3].at,
 [195,193],[-128,193],stations[4].at,[-128,201],[-173,201],[-173,288],[-128,288],stations[5].at]
export function createRoute(grid){
 const cell=(x,y)=>x<-499||x>579||y<-829||y>1419?255:grid[index(x,y)]
 const clear=(x,y)=>cell(x,y)<255
 const height=(x,y)=>.006*x-.021*y+Math.min(.34,cell(x,y)*.01)
 function line(a,b,rad=0){
  const N=Math.ceil(dist(a,b)*5)
  for(let j=0;j<=N;j++){
   let [x,y]=lerp(a,b,j/(N||1))
   if(!clear(x,y)||(rad&&(!clear(x-rad,y)||!clear(x+rad,y)||!clear(x,y+rad)||!clear(x,y-rad))))return false
  }
  return true
 }
 const path=[],ids=[]
 for(let i=0;i<corners.length;i++){
   const p=corners[i],si=stations.findIndex(s=>s.at===p)
   if(si>=0){ids[si]=path.length;path.push(p);continue}
   const a=corners[i-1],b=corners[i+1]
   for(let r=10;r>=0;r-=2){
     const start=lerp(p,a,r/dist(a,p)),end=lerp(p,b,r/dist(p,b))
     const c=Array.from({length:13},(_,j)=>lerp(lerp(start,p,j/12),lerp(p,end,j/12),j/12))
     if(c.every((v,j)=>line(j?c[j-1]:path.at(-1),v,.15))&&line(end,b)){path.push(...c);break}
   }
 }
 // Return to the pedestrian route by line of sight, or search a half-metre
 // occupancy grid for a way back through an open entrance when off route.
 const samples=new Map()
 for(let i=0;i<path.length-1;i++){
  const len=Math.ceil(dist(path[i],path[i+1])*3)
  for(let j=0;j<=len;j++){const p=lerp(path[i],path[i+1],j/len);samples.set(index(...p),i)}
 }
 function attach(start,goal){
  let best=Infinity,link
  for(let i=0;i<path.length-1;i++){
   const a=path[i],b=path[i+1],dx=b[0]-a[0],dy=b[1]-a[1]
   const u=Math.min(1,Math.max(0,((start[0]-a[0])*dx+(start[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
   const p=lerp(a,b,u),cost=dist(start,p)+.00001*Math.abs(i+u-goal)
   if(cost<best&&line(start,p,.1)){best=cost;link={path:[p],i}}
  }
  if(link)return link
  const begin=index(...start),parent=new Int8Array(grid.length),queue=new Int32Array(grid.length)
  const offsets=[1,-1,W,-W,W+1,W-1,1-W,-W-1]
  queue[0]=begin;parent[begin]=9
  let count=1
  for(let j=0;j<count;j++){
   const k=queue[j]
   if(samples.has(k)){
    const chain=[]
    for(let cur=k;cur!==begin;cur-=offsets[parent[cur]-1])chain.push(fromCell(cur))
    chain.reverse()
    const simple=[];let a=start
    for(let t=0;t<chain.length;){
      let z=Math.min(chain.length-1,t+90)
      while(z>t&&!line(a,chain[z],.14))z--
      a=chain[z];simple.push(a);t=z+1
    }
    return {path:simple,i:samples.get(k)}
   }
   for(let n=0;n<8;n++){
    const x=k+offsets[n]
    if(parent[x]||grid[x]===255)continue
    if(n>=4&&(grid[k+offsets[n%2]]===255||grid[k+offsets[n<6?2:3]]===255))continue
    parent[x]=n+1;queue[count++]=x
   }
  }
 }
 function plan(start,target){
   const goal=ids[target],end=path[goal]
   if(dist(start,end)<40&&line(start,end,.1))return [end]
   const entry=attach(start,goal)
   if(!entry)return []
   const {i}=entry,tail=goal>i?path.slice(i+1,goal+1):path.slice(goal,i+1).reverse()
   const result=[...entry.path,...tail]
   // When the user is already partway along the approach, avoid doubling back.
   let first=0
   for(let j=0;j<result.length&&dist(start,result[j])<22;j++)if(line(start,result[j],.45))first=j
   const compact=[]
   for(const p of result.slice(first)){
    if(compact.length&&dist(p,compact.at(-1))<.001)continue
    compact.push(p)
   }
   return compact
 }
 return {cell,clear,height,line,path,plan,grid}
}
