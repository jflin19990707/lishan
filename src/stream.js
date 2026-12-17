// A network handover can cancel many parallel texture downloads at once.
// Retry only the missing files and stagger their requests.
export async function loadRoomAsset(read){
 for(const delay of [800,2600]){
   try{return await read()}
   catch{await new Promise(resolve=>setTimeout(resolve,delay+Math.random()*450))}
 }
 return read()
}
