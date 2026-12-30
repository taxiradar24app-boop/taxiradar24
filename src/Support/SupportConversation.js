import React,{useEffect,useRef,useState} from "react";
import {categories,mergeMessages} from "./supportModel";
import {supportRequest} from "./supportApi";
import {useSupportNotifications} from "./SupportNotifications";

const api="/academy/support",adminApi="/academy/admin/support";
const formatDate=ms=>Number.isFinite(Number(ms))?new Date(Number(ms)).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"}):"";
export default function SupportConversation({user,targetUid,admin=false,title,onUpdated}){
 const [messages,setMessages]=useState([]),[nextBefore,setNextBefore]=useState(null);
 const [loading,setLoading]=useState(true),[error,setError]=useState(""),[sendError,setSendError]=useState("");
 const [text,setText]=useState(""),[category,setCategory]=useState("incidencia");
 const [sending,setSending]=useState(false),[olderBusy,setOlderBusy]=useState(false);
 const mounted=useRef(false),pending=useRef(null),lastRead=useRef(0),hasOlder=useRef(false),sendingRef=useRef(false);
 const notifications=useSupportNotifications(),refreshRef=useRef(notifications.refresh),updatedRef=useRef(onUpdated);
 const messageBox=useRef(null),followLatest=useRef(true);
 const newestId=messages[messages.length-1]?.id;
 useEffect(()=>{const box=messageBox.current;if(box&&followLatest.current)box.scrollTop=box.scrollHeight;},[newestId]);
 refreshRef.current=notifications.refresh;updatedRef.current=onUpdated;
 const historyPath=(before)=>{
  const params=new URLSearchParams();
  if(admin)params.set("uid",targetUid);
  if(before!==undefined&&before!==null)params.set("before",String(before));
  const query=params.toString();
  return (admin?adminApi+"/thread":api+"/me")+(query?"?"+query:"");
 };
 const readLatest=async(signal)=>{
  const data=await supportRequest(user,historyPath(),{signal});
  if(!Array.isArray(data.messages))throw Error("Respuesta no válida.");
  if(!mounted.current||signal?.aborted)return;
  setMessages(prev=>mergeMessages(prev,data.messages));
  if(!hasOlder.current)setNextBefore(data.nextBefore??null);
  setError("");setLoading(false);
  const latest=data.messages[data.messages.length-1];
  if(!document.hidden&&data.unread>0&&latest?.id>lastRead.current){
   const old=lastRead.current;lastRead.current=latest.id;
   try{
    await supportRequest(user,admin?adminApi+"/read":api+"/read",{signal,body:{...(admin?{uid:targetUid}:{}),throughId:latest.id}});
    if(mounted.current&&!signal?.aborted){refreshRef.current();updatedRef.current?.();}
   }catch{if(lastRead.current===latest.id)lastRead.current=old;}
  }
 };
 useEffect(()=>{
  mounted.current=true;let busy=false;
  const controller=new AbortController();
  async function poll(){
   if(document.hidden||busy)return;
   busy=true;
   try{await readLatest(controller.signal);}
   catch(e){if(mounted.current&&!controller.signal.aborted){setError(e.message);setLoading(false);}}
   finally{busy=false;}
  }
  poll();const interval=setInterval(poll,20000);
  document.addEventListener("visibilitychange",poll);
  return()=>{mounted.current=false;controller.abort();clearInterval(interval);document.removeEventListener("visibilitychange",poll);};
 },[user,targetUid,admin]);
 async function loadOlder(){
  if(!nextBefore||olderBusy)return;
  setOlderBusy(true);
  try{
   const data=await supportRequest(user,historyPath(nextBefore));
   if(!mounted.current)return;
   hasOlder.current=true;
   setMessages(prev=>mergeMessages(prev,data.messages));setNextBefore(data.nextBefore??null);
  }catch(e){if(mounted.current)setError(e.message);}
  finally{if(mounted.current)setOlderBusy(false);}
 }
 async function send(event){
  event.preventDefault();
  const value=text.trim();
  if(!value||value.length>2000||sendingRef.current)return;
  const signature=JSON.stringify([targetUid,category,value]);
  if(pending.current?.signature!==signature)pending.current={signature,id:crypto.randomUUID()};
  sendingRef.current=true;setSending(true);setSendError("");
  try{
   const body={text:value,clientId:pending.current.id,...(admin?{uid:targetUid}:{category})};
   const data=await supportRequest(user,admin?adminApi+"/reply":api+"/message",{body});
   if(!mounted.current)return;
   followLatest.current=true;setMessages(prev=>mergeMessages(prev,[data.message]));
   pending.current=null;setText("");refreshRef.current();updatedRef.current?.();
   try{await readLatest();}catch(e){if(mounted.current)setError(e.message);}
  }catch(e){if(mounted.current)setSendError(e.message+" Puedes reintentar sin duplicar el mensaje.");}
  finally{sendingRef.current=false;if(mounted.current)setSending(false);}
 }
 return <section className="tr24-support-card tr24-support-conversation" aria-label="Conversación">
  <h2>{title}</h2>
  {loading&&<p role="status">Cargando conversación…</p>}
  {error&&<p className="tr24-support-error" role="alert">{error}</p>}
  {nextBefore&&<button className="tr24-support-secondary" disabled={olderBusy} onClick={loadOlder}>{olderBusy?"Cargando…":"Ver mensajes anteriores"}</button>}
  {!loading&&!messages.length&&!error&&<p className="tr24-support-muted">Todavía no hay mensajes. Escribe tu consulta administrativa.</p>}
  <div className="tr24-support-messages" ref={messageBox} onScroll={e=>{const el=e.currentTarget;followLatest.current=el.scrollHeight-el.scrollTop-el.clientHeight<60;}} role="log" aria-live="polite">
   {messages.map(m=>{
    const own=m.sender===(admin?"admin":"student");
    const label=categories.find(c=>c.id===m.category)?.label;
    return <article key={m.id} className={"tr24-support-message"+(own?" tr24-support-own":"")}>
     <div className="tr24-support-message-meta"><strong>{own?"Tú":m.sender==="admin"?"Atención administrativa":"Alumno"}</strong><time>{formatDate(m.created_at)}</time></div>
     {label&&<small>{label}</small>}
     <p>{m.body}</p>
    </article>;
   })}
  </div>
  <form className="tr24-support-form" onSubmit={send}>
   {!admin&&<label>Motivo de contacto<select value={category} disabled={sending} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></label>}
   <label>{admin?"Respuesta":"Mensaje"}<textarea value={text} onChange={e=>setText(e.target.value)} maxLength={2000} rows={4} disabled={sending} placeholder={admin?"Escribe una respuesta…":"Describe tu incidencia…"} required /></label>
   {sendError&&<p className="tr24-support-error" role="alert">{sendError}</p>}
   <div className="tr24-support-form-actions"><small>{text.length}/2000</small><button className="tr24-support-primary" type="submit" disabled={sending||!text.trim()}>{sending?"Enviando…":"Enviar mensaje"}</button></div>
  </form>
 </section>;
}
