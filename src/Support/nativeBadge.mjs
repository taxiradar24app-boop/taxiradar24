// null significa esperar a que termine la autenticacion.
export function resolveNativeBadgeCount({key,snapshot,userUid,loading,subscriptionLoading}){
 if(loading||(userUid&&subscriptionLoading))return null;
 if(!key||snapshot?.key!==key||snapshot.denied)return 0;
 return Number.isSafeInteger(snapshot.count)&&snapshot.count>=0?snapshot.count:0;
}

// Serializa las escrituras: un borrado posterior no queda detras de una escritura antigua.
let pending=Promise.resolve();
export function updateNativeBadge(count,nav=globalThis.navigator){
 if(!Number.isSafeInteger(count)||count<0)return Promise.resolve(false);
 const apply=async()=>{
  try{
   if(count===0&&typeof nav?.clearAppBadge==="function"){
    await nav.clearAppBadge();
    return true;
   }
   if(typeof nav?.setAppBadge==="function"){
    await nav.setAppBadge(count);
    return true;
   }
  }catch{}
  return false;
 };
 const next=pending.then(apply,apply);
 pending=next;
 return next;
}
