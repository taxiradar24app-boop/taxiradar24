const roles=new Set(["student","admin"]);
const pathFor=(role,action)=>(role==="admin"?"/academy/admin/support/push/":"/academy/support/push/")+action;
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
const hash=async text=>hex(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text))));
export const pushRecipientKey=(uid,role)=>hash(JSON.stringify([uid,role]));
const endpointKey=endpoint=>hash(endpoint);

function decodePublicKey(key){
 if(typeof key!=="string"||!/^[A-Za-z0-9_-]{87}$/.test(key))throw Error("Clave pública Push inválida.");
 const raw=atob(key.replace(/-/g,"+").replace(/_/g,"/").padEnd(88,"="));
 const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
 if(bytes.length!==65||bytes[0]!==4||btoa(raw).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")!==key)throw Error("Clave pública Push inválida.");
 return bytes;
}
function identity(user,role){
 if(!user?.uid||user.isAnonymous||!roles.has(role))throw Error("Cuenta no autorizada.");
}
async function unsubscribeLocally(subscription,manager){
 if(!subscription)return true;
 try{
  await subscription.unsubscribe();
  const remaining=await manager.getSubscription();
  return !remaining||remaining.endpoint!==subscription.endpoint;
 }catch{return false;}
}

// Las dependencias se inyectan para poder ensayar sin navegador ni API real.
export function createPushDeviceClient({request,storage,getRegistration,getPermission}){
 let generation=0;
 const ensure=(g,isCurrent=()=>true)=>{
  if(g!==generation||!isCurrent())throw Error("La sesión ha cambiado.");
 };
 const fetchConfig=async(user,role)=>{
  const config=await request(user,pathFor(role,"config"));
  return {bytes:decodePublicKey(config.publicKey),fingerprint:await hash(config.publicKey)};
 };
 async function prepare(user,role,isCurrent=()=>true){
  identity(user,role);
  if(getPermission()!=="granted")throw Error("Autoriza las notificaciones primero.");
  const g=generation;ensure(g,isCurrent);
  const reg=await getRegistration();
  if(!reg?.active||!reg.pushManager)throw Error("Web Push no disponible en este dispositivo.");
  const manager=reg.pushManager;
  const {bytes,fingerprint}=await fetchConfig(user,role);
  const recipientKey=await pushRecipientKey(user.uid,role);
  let existing=await manager.getSubscription();
  const binding=await storage.read();
  ensure(g,isCurrent);
  let registered=false;
  if(existing){
   const currentEndpointKey=await endpointKey(existing.endpoint);
   ensure(g,isCurrent);
   const same=binding?.recipientKey===recipientKey&&binding.role===role&&binding.endpointKey===currentEndpointKey&&binding.vapidKey===fingerprint;
   if(!same){
    // No se reutiliza ninguna suscripcion que no este vinculada a esta cuenta.
    await storage.clear();
    ensure(g,isCurrent);
    if(!await unsubscribeLocally(existing,manager))throw Error("No se pudo desvincular la suscripción anterior.");
    existing=null;
   }else{
    const result=await request(user,pathFor(role,"status"),{body:{endpoint:existing.endpoint}});
    ensure(g,isCurrent);
    registered=result.registered===true;
   }
  }else if(binding){
   await storage.clear();
  }
  ensure(g,isCurrent);
  return {user,role,manager,bytes,fingerprint,recipientKey,existing,registered,generation:g};
 }
 async function activate(prepared,isCurrent=()=>true){
  if(!prepared)throw Error("Prepara el dispositivo primero.");
  const {user,role,manager,bytes,fingerprint,recipientKey,existing,generation:g}=prepared;
  identity(user,role);ensure(g,isCurrent);
  if(getPermission()!=="granted")throw Error("Permiso de notificaciones no concedido.");
  // La suscripcion se inicia directamente desde el clic; no hay await previo.
  const pending=existing?Promise.resolve(existing):manager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});
  let subscription,binding,serverRegistered=false;
  try{
   subscription=await pending;
   ensure(g,isCurrent);
   const json=subscription?.toJSON?.();
   if(!json||json.endpoint!==subscription.endpoint||!json.keys)throw Error("Suscripción inválida.");
   binding={recipientKey,role,endpointKey:await endpointKey(subscription.endpoint),vapidKey:fingerprint};
   ensure(g,isCurrent);
   const result=await request(user,pathFor(role,"register"),{body:{endpoint:json.endpoint,expirationTime:json.expirationTime??null,keys:{p256dh:json.keys.p256dh,auth:json.keys.auth}}});
   serverRegistered=result.registered===true;
   if(!serverRegistered)throw Error("No se pudo registrar el dispositivo.");
   ensure(g,isCurrent);
   await storage.write(binding);
   ensure(g,isCurrent);
   return true;
  }catch(e){
   // Nunca deja activa una suscripcion nueva sin vinculo local confirmado.
   if(subscription&&(!existing||g!==generation||!isCurrent()||e?.status===409||serverRegistered)){
    // No borra el vinculo de otra cuenta que haya sustituido al anterior.
    try{
     const current=await storage.read();
     if(binding&&current?.recipientKey===binding.recipientKey&&current?.endpointKey===binding.endpointKey)await storage.clear();
    }catch{}
    await unsubscribeLocally(subscription,manager);
    if(serverRegistered){
     try{await request(user,pathFor(role,"unregister"),{body:{endpoint:subscription.endpoint}});}catch{}
    }
   }
   throw e;
  }
 }
 async function revoke(user,role){
  generation++;
  let binding,cleared=false,browserRemoved=false,serverRemoved=false;
  try{binding=await storage.read();}catch{}
  try{await storage.clear();cleared=true;}catch{}
  let reg,sub;
  try{reg=await getRegistration();sub=await reg?.pushManager?.getSubscription();}catch{}
  if(!sub)return {cleared,browserRemoved:!!reg?.pushManager,serverRemoved};
  // El navegador se desvincula aun cuando la red este caida.
  const local=unsubscribeLocally(sub,reg.pushManager).then(ok=>{browserRemoved=ok;});
  let remote=Promise.resolve();
  const ownedRole=roles.has(role)?role:binding?.role;
  if(user?.uid&&!user.isAnonymous&&roles.has(ownedRole)){
   remote=request(user,pathFor(ownedRole,"unregister"),{body:{endpoint:sub.endpoint}}).then(()=>{serverRemoved=true;}).catch(()=>{});
  }
  await Promise.allSettled([local,remote]);
  return {cleared,browserRemoved,serverRemoved};
 }
 return {prepare,activate,revoke};
}
