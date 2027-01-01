import {pushBindingState} from "./pushBindingState.mjs";
import {pushRecipientKey} from "./pushDeviceClient.mjs";
import {updateNativeBadge} from "./nativeBadge.mjs";

// Para dispositivos vinculados el Service Worker serializa el cursor y badge.
// Sin vinculo (o API anterior) se conserva el comportamiento de primer plano.
export async function syncSupportBadge({uid,role,unread,latestIncomingId},isCurrent=()=>true){
 if(!Number.isSafeInteger(unread)||unread<0||!isCurrent())return;
 try{
  const binding=await pushBindingState.read();
  const recipientKey=await pushRecipientKey(uid,role);
  if(!isCurrent())return;
  const controller=globalThis.navigator?.serviceWorker?.controller;
  if(binding?.recipientKey===recipientKey&&binding.role===role&&controller&&Number.isSafeInteger(latestIncomingId)&&latestIncomingId>=0){
   const channel=new MessageChannel();
   const close=()=>channel.port1.close();
   const timer=setTimeout(close,3000);
   channel.port1.onmessage=event=>{
    clearTimeout(timer);close();
    const data=event.data;
    if(isCurrent()&&data?.type==="TR24_SUPPORT_BADGE_FALLBACK"&&Number.isSafeInteger(data.unread)&&data.unread>=0)void updateNativeBadge(data.unread);
   };
   try{controller.postMessage({type:"TR24_SUPPORT_SYNC",recipientKey,role,unread,latestIncomingId},[channel.port2]);}
   catch(e){clearTimeout(timer);close();throw e;}
   return;
  }
 }catch{}
 if(isCurrent())void updateNativeBadge(unread);
}
export function clearWorkerSupportBadge(){
 try{globalThis.navigator?.serviceWorker?.controller?.postMessage({type:"TR24_SUPPORT_CLEAR"});}catch{}
}
