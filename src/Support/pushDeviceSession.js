import {supportRequest} from "./supportApi";
import {getNotificationPermission} from "./notificationPermission.mjs";
import {pushBindingState} from "./pushBindingState.mjs";
import {createPushDeviceClient,pushRecipientKey} from "./pushDeviceClient.mjs";
import {createPushLifecycle} from "./pushLifecycle.mjs";
import {updateNativeBadge} from "./nativeBadge.mjs";
import {clearWorkerSupportBadge} from "./supportBadgeSync.mjs";

async function requestWithTimeout(user,path,options={}){
 const controller=new AbortController();
 let timer;
 try{
  return await Promise.race([
   supportRequest(user,path,{...options,signal:controller.signal}),
   new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error("No se pudo contactar con el servidor de avisos."));},4000);})
  ]);
 }finally{clearTimeout(timer);}
}
const client=createPushDeviceClient({
 request:requestWithTimeout,
 storage:pushBindingState,
 getRegistration:async()=>globalThis.navigator?.serviceWorker?.getRegistration(),
 getPermission:getNotificationPermission
});
export const pushDeviceSession=createPushLifecycle(client,pushBindingState,pushRecipientKey);
export async function revokePushBeforeLogout(user){
 // No se bloquea el cierre de sesion si falta IndexedDB, permiso, red o dispositivo.
 void updateNativeBadge(0);
 await pushDeviceSession.beforeLogout(user);
 clearWorkerSupportBadge();
}
