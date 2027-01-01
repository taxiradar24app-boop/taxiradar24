const valid = new Set(["default","granted","denied"]);

// No solicita permisos: consulta exclusivamente el estado del dispositivo.
export function getNotificationPermission(scope=globalThis){
 try{
  if(scope.isSecureContext!==true || typeof scope.Notification?.requestPermission!=="function")return "unsupported";
  const permission=scope.Notification.permission;
  return valid.has(permission)?permission:"unsupported";
 }catch{return "unsupported";}
}

// Debe invocarse directamente desde una accion del usuario, sin esperas previas.
export async function requestNotificationPermission(scope=globalThis){
 const before=getNotificationPermission(scope);
 if(before!=="default")return before;
 const result=await scope.Notification.requestPermission();
 return valid.has(result)?result:getNotificationPermission(scope);
}
