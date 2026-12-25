export async function resolveAuth(load){
  const value=await load();
  const auth=value?.auth ?? value;
  if(!auth || typeof auth!=="object" || !("currentUser" in auth))throw Error("Firebase Auth no disponible");
  return auth;
}
export function observe(load,subscribe,change,fail){
  let alive=true,stop;
  const error=()=>{if(alive)fail();};
  resolveAuth(load).then(auth=>{
    if(!alive)return;
    const off=subscribe(auth,user=>{if(alive)change(user?.uid||null);},error);
    if(alive)stop=off;else off?.();
  }).catch(error);
  return ()=>{alive=false;stop?.();};
}
