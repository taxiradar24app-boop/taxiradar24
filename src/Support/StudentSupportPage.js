import React from "react";
import {Link,Navigate,useLocation} from "react-router-dom";
import {useAuth} from "@/context/AuthContext";
import {canUseStudentSupport} from "./supportModel";
import SupportConversation from "./SupportConversation";
import "./support.css";

export default function StudentSupportPage(){
 const {user,userData,isAdmin,loading,subscriptionLoading,subscription}=useAuth();
 const location=useLocation();
 if(loading||subscriptionLoading)return <main className="tr24-support-page"><p role="status">Cargando acceso…</p></main>;
 if(!user)return <Navigate to="/login" state={{redirectTo:location.pathname,source:"support"}} replace />;
 if(isAdmin===true)return <Navigate to="/academia/admin" replace />;
 const supportBackLink = (
  <Link to={subscription?.active === true ? "/academia/pro" : "/academia/demo"}
    style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.65rem 0.9rem",marginBottom:"1rem",border:"1px solid rgba(20,134,111,0.42)",borderRadius:"0.7rem",background:"rgba(20,134,111,0.10)",color:"inherit",fontWeight:600,textDecoration:"none"}}>
    <span aria-hidden="true">←</span> Volver a la Academia
  </Link>
 );
 if(!canUseStudentSupport(user,userData))return <main className="tr24-support-page">{supportBackLink}<h1>Atención administrativa</h1><p>El servicio está disponible para cuentas registradas con una identidad verificada.</p></main>;
 return <main className="tr24-support-page">
  {supportBackLink}
  <header className="tr24-support-header"><h1>Atención administrativa</h1><p>Registro, pagos, reclamaciones e incidencias de la plataforma. Este canal no ofrece tutoría académica.</p></header>
  <SupportConversation key={user.uid} user={user} targetUid={user.uid} title="Tu conversación"/>
  <p className="tr24-support-muted">No compartas contraseñas, códigos de verificación ni datos completos de tarjetas.</p>
 </main>;
}
