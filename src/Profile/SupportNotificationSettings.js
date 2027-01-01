import React,{useEffect,useRef,useState} from "react";
import {useAuth} from "@/context/AuthContext";
import {useSupportNotifications} from "@/Support/SupportNotifications";
import {getNotificationPermission,requestNotificationPermission} from "@/Support/notificationPermission.mjs";
import {pushDeviceSession} from "@/Support/pushDeviceSession";
import {Section,SectionTitle,SectionSub,SettingsCard,SettingsRow,RowLabel,RowValueStrong,RowHint,RowActions,PrimaryButton,Button,StatusPill,ActionFeedback} from "./ProfileLayoutStyle";

const labels={default:"Pendiente de autorización",granted:"Permiso concedido",denied:"Permiso bloqueado",unsupported:"No disponible"};
const hints={
 default:"Puedes autorizar al dispositivo para mostrar avisos y el contador de mensajes.",
 granted:"El contador nativo depende de los ajustes de insignias de tu dispositivo. Puedes activar o desactivar aparte los avisos con la aplicación cerrada.",
 denied:"Puedes cambiar el permiso en los ajustes de notificaciones del dispositivo o del navegador.",
 unsupported:"Usa un navegador compatible y una conexión segura. En iPhone o iPad, abre la Academia desde su icono instalado en la pantalla de inicio."
};

function NotificationPermissionCard({refresh,user,role,compact=false}){
 const [permission,setPermission]=useState(getNotificationPermission);
 const [busy,setBusy]=useState(false),[prepared,setPrepared]=useState(null),[checking,setChecking]=useState(false);
 const [error,setError]=useState(""),[revision,bump]=useState(0);
 const busyRef=useRef(false),alive=useRef(false);
 const current=useRef({uid:user.uid,role});current.current={uid:user.uid,role};
 const refreshRef=useRef(refresh);refreshRef.current=refresh;
 useEffect(()=>{
  alive.current=true;
  const sync=()=>{if(!document.hidden&&!busyRef.current){setPermission(getNotificationPermission());bump(n=>n+1);}};
  window.addEventListener("focus",sync);
  document.addEventListener("visibilitychange",sync);
  return()=>{alive.current=false;window.removeEventListener("focus",sync);document.removeEventListener("visibilitychange",sync);};
 },[]);
 useEffect(()=>{
  let valid=true;
  if(permission!=="granted"){setPrepared(null);setChecking(false);return;}
  if(busyRef.current)return;
  setPrepared(null);setChecking(true);
  pushDeviceSession.prepare(user,role,()=>valid&&alive.current&&current.current.uid===user.uid&&current.current.role===role).then(p=>{if(valid)setPrepared(p);}).catch(()=>{
   if(valid)setError("No se pudo preparar el dispositivo. Comprueba la conexión e inténtalo de nuevo.");
  }).finally(()=>{if(valid)setChecking(false);});
  return()=>{valid=false;};
 },[permission,user.uid,role,revision]);

 async function run(action){
  if(busyRef.current)return;
  busyRef.current=true;setBusy(true);setError("");
  const uid=user.uid;
  const isCurrent=()=>alive.current&&current.current.uid===uid&&current.current.role===role;
  try{
   if(action==="authorize"){
    const decision=await requestNotificationPermission();
    if(isCurrent()){
     setPermission(decision);
     if(decision==="granted")refreshRef.current();
    }
   }else if(action==="activate"){
    await pushDeviceSession.activate(prepared,isCurrent);
    if(isCurrent())refreshRef.current();
   }else{
    const result=await pushDeviceSession.revoke(user,role);
    if(isCurrent()&&(!result.cleared||!result.browserRemoved))setError("No se pudo completar la desvinculación. Comprueba los ajustes del dispositivo.");
    else if(isCurrent()&&!result.serverRemoved)setError("Dispositivo desvinculado localmente. El servidor no pudo confirmar la baja.");
   }
  }catch{
   if(isCurrent())setError("No se pudo completar la operación. Vuelve a intentarlo.");
  }finally{
   busyRef.current=false;
   if(isCurrent()){
    setBusy(false);
    if(action!=="authorize"){
     setPrepared(null);
     bump(n=>n+1);
    }
   }
  }
 }
 if(compact){
  const registered=prepared?.registered===true;
  const pushLabel=permission!=="granted"?"Avisos pendientes":busy?
    (registered?"Desvinculando…":"Activando…"):checking?"Comprobando dispositivo…":
    registered?"Avisos activos":prepared?"Avisos desactivados":"Avisos no confirmados";
  return (
   <section className="tr24-support-notification-compact" aria-label="Notificaciones de soporte">
    <strong className="tr24-support-notification-title">
     <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4M3 9a9 9 0 0 1 1-4M21 9a9 9 0 0 0-1-4"/>
     </svg>
     Notificaciones
    </strong>
    <div className="tr24-support-notification-state" data-ok={permission==="granted"} role="status">
     <span className="tr24-support-notification-dot" aria-hidden="true">{permission==="granted"?"✓":"○"}</span>
     {labels[permission]}
    </div>
    <div className="tr24-support-notification-switchrow">
     <span role="status">{pushLabel}</span>
     {permission==="granted"&&prepared&&<button
       type="button" className="tr24-support-switch" role="switch"
       aria-label="Avisos con la aplicación cerrada" aria-checked={registered}
       disabled={busy||checking} onClick={()=>run(registered?"revoke":"activate")}>
       <span aria-hidden="true"/>
      </button>}
    </div>
    {permission==="default"&&<button className="tr24-support-primary tr24-support-notification-action" type="button" disabled={busy} onClick={()=>run("authorize")}>{busy?"Solicitando…":"Autorizar notificaciones"}</button>}
    {permission==="granted"&&!prepared&&!checking&&!busy&&<button className="tr24-support-secondary tr24-support-notification-action" type="button" onClick={()=>bump(n=>n+1)}>Reintentar</button>}
    {(permission==="denied"||permission==="unsupported")&&<small className="tr24-support-muted">{hints[permission]}</small>}
    {error&&<p className="tr24-support-error" role="alert">{error}</p>}
   </section>
  );
 }
 return (
  <Section>
   <SectionTitle>Notificaciones de soporte</SectionTitle>
   <SectionSub>Preferencias de avisos de mensajes en este dispositivo.</SectionSub>
   <SettingsCard>
    <SettingsRow>
     <RowLabel>Notificaciones</RowLabel>
     <div>
      <RowValueStrong>Avisos de atención administrativa</RowValueStrong>
      <RowHint>{hints[permission]}</RowHint>
      {permission==="granted"&&<RowHint role="status">{checking?"Comprobando dispositivo...":prepared?.registered?"Dispositivo registrado.":"Avisos con la aplicación cerrada: no confirmados."}</RowHint>}
      {error&&<ActionFeedback $error role="alert">{error}</ActionFeedback>}
     </div>
     <RowActions>
      <StatusPill $ok={permission==="granted"}>{labels[permission]}</StatusPill>
      {permission==="default"&&<PrimaryButton type="button" disabled={busy} onClick={()=>run("authorize")}>{busy?"Solicitando...":"Autorizar notificaciones"}</PrimaryButton>}
      {permission==="granted"&&prepared&&!prepared.registered&&<PrimaryButton type="button" disabled={busy||checking} onClick={()=>run("activate")}>{busy?"Activando...":"Activar avisos"}</PrimaryButton>}
      {permission==="granted"&&prepared?.registered&&<Button type="button" disabled={busy||checking} onClick={()=>run("revoke")}>{busy?"Desvinculando...":"Desactivar avisos"}</Button>}
      {permission==="granted"&&!prepared&&!checking&&!busy&&<Button type="button" onClick={()=>bump(n=>n+1)}>Reintentar</Button>}
     </RowActions>
    </SettingsRow>
   </SettingsCard>
  </Section>
 );
}

export default function SupportNotificationSettings({compact=false}={}){
 const support=useSupportNotifications();
 const {user}=useAuth();
 return support.enabled&&user?.uid?<NotificationPermissionCard key={user.uid+":"+support.admin} user={user} role={support.admin?"admin":"student"} refresh={support.refresh} compact={compact}/>:null;
}
