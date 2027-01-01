export function createPushLifecycle(client,storage,keyFor,{logoutTimeoutMs=5000}={}){
 let pending=null;
 function revoke(user,role){
  if(pending)return pending;
  const task=client.revoke(user,role).catch(()=>({cleared:false,browserRemoved:false,serverRemoved:false})).finally(()=>{if(pending===task)pending=null;});
  pending=task;
  return task;
 }
 async function beforeLogout(user){
  let timer;
  try{
   await Promise.race([revoke(user),new Promise(resolve=>{timer=setTimeout(resolve,logoutTimeoutMs);})]);
  }catch{}finally{clearTimeout(timer);}
 }
 async function prepare(...args){
  if(pending)await pending;
  return client.prepare(...args);
 }
 function activate(...args){
  if(pending)return Promise.reject(Error("La desvinculación anterior sigue en curso."));
  return client.activate(...args);
 }
 async function reconcile(user,role,isCurrent=()=>true){
  try{
   const binding=await storage.read();
   if(!binding||!isCurrent())return;
   const expected=user?.uid&&role?await keyFor(user.uid,role):null;
   if(!isCurrent())return;
   if(binding.recipientKey!==expected||binding.role!==role)await revoke(null);
  }catch{}
 }
 return {revoke,beforeLogout,prepare,activate,reconcile};
}
