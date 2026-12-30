import React,{useEffect,useRef,useState} from "react";
import {Link,Navigate} from "react-router-dom";
import {useAuth} from "@/context/AuthContext";
import {supportRequest} from "./supportApi";
import {SupportBadge,useSupportNotifications} from "./SupportNotifications";
import SupportConversation from "./SupportConversation";
import AdminDashboard from "./AdminDashboard";
import "./support.css";

export default function AdminSupportPage(){
 const {user,isAdmin}=useAuth();
 if(!user||isAdmin!==true)return <Navigate to="/" replace />;
 return <AdminWorkspace key={user.uid} user={user}/>;
}
function AdminWorkspace({user}){
 const [tab,setTab]=useState("students"),[initialThread,setInitialThread]=useState(null);
 const notifications=useSupportNotifications();
 return <main className="tr24-support-page tr24-support-admin">

  <Link to="/academia/pro"
    style={{
      display:"inline-flex",
      alignItems:"center",
      gap:"0.5rem",
      padding:"0.65rem 0.9rem",
      marginBottom:"1rem",
      border:"1px solid rgba(20,134,111,0.42)",
      borderRadius:"0.7rem",
      background:"rgba(20,134,111,0.10)",
      color:"inherit",
      fontWeight:600,
      textDecoration:"none"
    }}>
    <span aria-hidden="true">←</span> Volver a la Academia
  </Link>
  <header className="tr24-support-header"><h1>Panel ADMIN</h1><p>Gestión de alumnos y atención administrativa</p></header>
  <nav className="tr24-admin-tabs" aria-label="Secciones de administración">
   <button type="button" aria-pressed={tab==="students"} onClick={()=>setTab("students")}>Alumnos y suscripciones</button>
   <button type="button" aria-pressed={tab==="messages"} onClick={()=>setTab("messages")}>Conversaciones <SupportBadge count={notifications.count}/></button>
  </nav>
  {tab==="students"?<AdminDashboard user={user} onOpenThread={student=>{setInitialThread({uid:student.uid,display_name:student.displayName});setTab("messages");}}/>:
  <AdminInbox user={user} initialThread={initialThread}/>}
 </main>;
}
function AdminInbox({user,initialThread}){
 const [threads,setThreads]=useState([]),[selected,setSelected]=useState(initialThread?.uid??null),[nextBefore,setNextBefore]=useState(null);
 const [error,setError]=useState(""),[loading,setLoading]=useState(true),[moreBusy,setMoreBusy]=useState(false),[version,refresh]=useState(0);
 const mounted=useRef(false),loadedOlder=useRef(false);
 const notifications=useSupportNotifications();
 function mergeRows(old,rows){const map=new Map(old.map(t=>[t.uid,t]));for(const row of rows)map.set(row.uid,row);return [...map.values()].sort((a,b)=>b.last_message_id-a.last_message_id);}
 useEffect(()=>{
  mounted.current=true;let alive=true,busy=false;
  const controller=new AbortController();
  async function poll(){
   if(busy||document.hidden)return;
   busy=true;
   try{
    const data=await supportRequest(user,"/academy/admin/support/threads",{signal:controller.signal});
    if(alive){setThreads(prev=>mergeRows(loadedOlder.current?prev:[],data.threads));if(!loadedOlder.current)setNextBefore(data.nextBefore??null);setError("");setLoading(false);}
   }catch(e){if(alive){setError(e.message);setLoading(false);}}
   finally{busy=false;}
  }
  poll();const timer=setInterval(poll,20000);document.addEventListener("visibilitychange",poll);
  return()=>{alive=false;mounted.current=false;controller.abort();clearInterval(timer);document.removeEventListener("visibilitychange",poll);};
 },[user,version]);
 async function older(){
  if(!nextBefore||moreBusy)return;
  setMoreBusy(true);
  try{const data=await supportRequest(user,"/academy/admin/support/threads?before="+encodeURIComponent(nextBefore));if(!mounted.current)return;loadedOlder.current=true;setThreads(prev=>mergeRows(prev,data.threads));setNextBefore(data.nextBefore??null);}
  catch(e){if(mounted.current)setError(e.message);}
  finally{if(mounted.current)setMoreBusy(false);}
 }
 const thread=threads.find(t=>t.uid===selected)||(initialThread?.uid===selected?initialThread:null);
 return <section aria-label="Atención administrativa">
  <div className="tr24-support-inbox">
   <aside className="tr24-support-card tr24-support-threads" aria-label="Conversaciones de alumnos">
    <h2>Conversaciones</h2>
    {loading&&<p role="status">Cargando…</p>}{error&&<p className="tr24-support-error" role="alert">{error}</p>}
    {!loading&&!threads.length&&!error&&<p className="tr24-support-muted">No hay conversaciones todavía.</p>}
    {threads.map(t=><button type="button" key={t.uid} className={"tr24-support-thread"+(selected===t.uid?" tr24-support-thread-selected":"")} aria-pressed={selected===t.uid} onClick={()=>setSelected(t.uid)}>
      <span className="tr24-support-thread-text"><strong>{t.display_name||"Alumno"}</strong><small>{t.last_body}</small></span><SupportBadge count={Number(t.unread)}/>
    </button>)}
    {nextBefore&&<button className="tr24-support-secondary" disabled={moreBusy} onClick={older}>Ver más conversaciones</button>}
   </aside>
   {thread?<SupportConversation key={user.uid+":"+thread.uid} user={user} targetUid={thread.uid} admin title={thread.display_name||"Alumno"} onUpdated={()=>refresh(n=>n+1)}/>:<section className="tr24-support-card tr24-support-empty"><h2>Selecciona una conversación</h2><p>Podrás leer y responder a las consultas de los alumnos.</p></section>}
  </div>
 </section>;
}
