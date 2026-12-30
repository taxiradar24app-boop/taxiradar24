import React,{useEffect,useState} from "react";
import {supportRequest} from "./supportApi";
import {SupportBadge} from "./SupportNotifications";

const labels={no_payment:"Acceso ADMIN",none:"Sin suscripción",active:"Activa y vigente",expired:"Vencida",trialing:"Periodo de prueba",canceled_valid:"Cancelada · aún vigente",canceled:"Cancelada",past_due:"Incidencia de pago",review:"Revisar estado"};
const date=value=>value&&!Number.isNaN(Date.parse(value))?new Date(value).toLocaleDateString("es-ES"):"—";
const tenure=value=>{const t=Date.parse(value);if(!Number.isFinite(t))return "—";const days=Math.max(0,Math.floor((Date.now()-t)/86400000));return days+" "+(days===1?"día":"días");};
// TR24_ORDEN_ALUMNOS: orden global, no solamente de la pagina visible.
const PAGE_SIZE=40;
const roleOrder={ADMIN:0,PRO:1,DEMO:2};
const groupName={ADMIN:"Administrador",PRO:"Alumnos PRO",DEMO:"Alumnos DEMO"};
const registeredTime=s=>{const t=Date.parse(s.registeredAt);return Number.isFinite(t)?t:-Infinity;};
function sortStudents(students){
 return [...students].sort((a,b)=>
  (roleOrder[a.role]??3)-(roleOrder[b.role]??3)||
  (registeredTime(b)-registeredTime(a))||
  String(a.uid).localeCompare(String(b.uid)));
}
async function loadStudents(user,signal){
 const all=new Map(),seen=new Set();
 let token=null;
 do{
  if(signal.aborted)throw new Error("Consulta cancelada");
  if(seen.has(token)||seen.size>=100)throw new Error("No se pudo completar el listado. Actualiza para reintentar.");
  seen.add(token);
  const suffix=token?"?pageToken="+encodeURIComponent(token):"";
  const result=await supportRequest(user,"/academy/admin/dashboard/students"+suffix,{signal});
  if(!Array.isArray(result.students))throw new Error("Listado no disponible.");
  for(const s of result.students)all.set(s.uid,s);
  token=result.nextPageToken||null;
 }while(token);
 return sortStudents([...all.values()]);
}
export default function AdminDashboard({user,onOpenThread}){
 const [summary,setSummary]=useState(null),[summaryError,setSummaryError]=useState("");
 const [students,setStudents]=useState(null),[pageError,setPageError]=useState("");
 const [pageIndex,setPageIndex]=useState(0),[version,refresh]=useState(0);
 const totalPages=Math.max(1,Math.ceil((students?.length||0)/PAGE_SIZE));
 const visible=students?.slice(pageIndex*PAGE_SIZE,(pageIndex+1)*PAGE_SIZE);
 useEffect(()=>{
  let alive=true;const c=new AbortController();setSummaryError("");setSummary(null);
  supportRequest(user,"/academy/admin/dashboard/summary",{signal:c.signal}).then(d=>{if(alive)setSummary(d);}).catch(e=>{if(alive)setSummaryError(e.message);});
  return()=>{alive=false;c.abort();};
 },[user,version]);
 useEffect(()=>{
  let alive=true;const c=new AbortController();setPageError("");setStudents(null);setPageIndex(0);
  loadStudents(user,c.signal).then(d=>{if(alive)setStudents(d);}).catch(e=>{if(alive)setPageError(e.message);});
  return()=>{alive=false;c.abort();};
 },[user,version]);
 const metrics=[
  ["Perfiles registrados",summary?.registered,"Firestore · incluye ADMIN"],
  ["PRO vigentes",summary?.proAccess,"Acceso por suscripción D1"],
  ["Incidencias de pago",summary?.paymentIssues,"Suscripciones past_due / unpaid"],
  ["Activas pero vencidas",summary?.activeExpired,"Revisión de vigencia"],
  ["Canceladas",summary?.canceled,"Incluye canceladas aún vigentes"],
  ["Mensajes sin leer",summary?.unread,"Atención administrativa"]
 ];
 return <section aria-label="Resumen de administración">
  <div className="tr24-admin-toolbar"><h2>Situación de la Academia</h2><button className="tr24-support-secondary" type="button" onClick={()=>refresh(n=>n+1)}>Actualizar</button></div>
  {summaryError&&<p role="alert" className="tr24-support-error">{summaryError}</p>}
  <div className="tr24-admin-metrics">
   {metrics.map(([label,value,note])=><article key={label} className="tr24-support-card tr24-admin-metric"><span>{label}</span><strong>{value??"—"}</strong><small>{note}</small></article>)}
  </div>
  <section className="tr24-support-card tr24-admin-students">
   <div className="tr24-admin-toolbar"><h2>Perfiles registrados</h2><small>Página {pageIndex+1} de {totalPages}</small></div>
   {pageError&&<p role="alert" className="tr24-support-error">{pageError}</p>}
   {!students&&!pageError&&<p role="status">Cargando perfiles…</p>}
   {students&&<div className="tr24-admin-table-scroll"><table className="tr24-admin-table">
    <thead><tr><th>Alumno</th><th>Alta</th><th>Antigüedad</th><th>Acceso</th><th>Suscripción</th><th>Vencimiento</th><th>Chat</th></tr></thead>
    <tbody>{visible.map((s,i)=><React.Fragment key={s.uid}>
     {(i===0||visible[i-1].role!==s.role)&&<tr><th colSpan={7} scope="rowgroup" style={{textAlign:"left",background:"var(--support-surface-alt, transparent)",fontWeight:700}}>{groupName[s.role]||s.role}</th></tr>}
     <tr>
     <td><strong>{s.displayName||"Sin nombre"}</strong><small>{s.email||"—"}</small></td>
     <td>{date(s.registeredAt)}</td><td>{tenure(s.registeredAt)}</td>
     <td><span className={"tr24-admin-role tr24-admin-role-"+s.role.toLowerCase()}>{s.role}</span></td>
     <td>{labels[s.paymentState]||"Revisar estado"}</td><td>{date(s.expiresAt)}</td>
     <td>{s.hasConversation?<button type="button" className="tr24-support-secondary" onClick={()=>onOpenThread(s)}>Abrir <SupportBadge count={s.unread}/></button>:"—"}</td>
    </tr></React.Fragment>)}</tbody>
   </table>{students.length===0&&<p>No hay perfiles en esta página.</p>}</div>}
   <div className="tr24-admin-toolbar tr24-admin-pagination">
    <button className="tr24-support-secondary" type="button" disabled={pageIndex===0||!students} onClick={()=>setPageIndex(n=>Math.max(0,n-1))}>Anterior</button>
    <button className="tr24-support-secondary" type="button" disabled={!students||pageIndex+1>=totalPages} onClick={()=>setPageIndex(n=>Math.min(totalPages-1,n+1))}>Siguiente</button>
   </div>
  </section>
  <p className="tr24-support-muted">Los estados reflejan la información registrada en D1, no una conciliación contable de Stripe. Los perfiles de Firestore pueden incluir cuentas que todavía no han contratado la Academia.</p>
 </section>;
}
