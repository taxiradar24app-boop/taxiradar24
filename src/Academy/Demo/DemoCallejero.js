import React,{useEffect,useRef,useState} from "react";
import {bank,draw,time,close,format} from "../Pro/CallejeroPalma/manual";
import {ManualList} from "../Pro/CallejeroPalma/CallejeroPalmaStyle";
import {useAuth} from "@/context/AuthContext";
import {useNavigate} from "react-router-dom";
import useDemoCallejero from "@/hooks/UseDemoCallejero";
import data from "../Pro/CallejeroPalma/callejero_respuestas.json";
const pool=bank(data);

export default function DemoCallejero(){
  const {user}=useAuth();
  const navigate=useNavigate();
  if(!user?.uid)return <ManualList className="tr24-lista">
    <h1>Callejero de Palma</h1>
    <button className="primary" onClick={()=>navigate("/login",{state:{from:"/academia/demo/callejero",reason:"demo"}})}>Iniciar sesión para practicar</button>
  </ManualList>;
  return <Demo key={user.uid} uid={user.uid}/>;
}

function Demo({uid}){
  const navigate=useNavigate();
  const key="tr24:callejero:demo:v3:"+uid;
  const count=10;
  const storage=()=>window.localStorage;
  const [s,set]=useState(()=>{
    try{return JSON.parse(storage().getItem(key))||{};}catch{return {};}
  });
  const [now,tick]=useState(Date.now);
  const {quota,error,retry}=useDemoCallejero(uid,s.end!=null?s.id:null);
  const [message,msg]=useState("");
  const ref=useRef(null);
  const active=!!s.rows;
  const v=active?time(s,now):null;
  function persist(next){
    try{storage().setItem(key,JSON.stringify(next));}
    catch{msg("No se pudo conservar el ejercicio en este navegador. Comprueba el almacenamiento.");}
    set(next);
  }
  useEffect(()=>{
    const sync=e=>{if(e.key===key&&e.newValue){try{set(JSON.parse(e.newValue));tick(Date.now());}catch{}}};
    window.addEventListener("storage",sync);
    return ()=>window.removeEventListener("storage",sync);
  },[key]);
  useEffect(()=>{
    if(!active||s.end!=null)return;
    const update=()=>{
      const t=Date.now();tick(t);
      if(time(s,t).done)persist(close(s,t));
    };
    update();
    const timer=setInterval(update,200);
    document.addEventListener("visibilitychange",update);
    window.addEventListener("pageshow",update);
    return ()=>{
      clearInterval(timer);
      document.removeEventListener("visibilitychange",update);
      window.removeEventListener("pageshow",update);
    };
  },[s,active]);
  useEffect(()=>{
    const el=ref.current;
    const position=()=>{
      const top=Math.max(0,...Array.from(new Set([...document.querySelectorAll('header,nav,[role="banner"]'),...document.elementsFromPoint(window.innerWidth/2,8)])).filter(h=>!el.contains(h)&&["fixed","sticky"].includes(getComputedStyle(h).position)&&h.getBoundingClientRect().top<=12).map(h=>h.getBoundingClientRect().bottom));
      el.style.setProperty("--calle-top",Math.min(top,window.innerHeight/3)+"px");
    };
    position();window.addEventListener("resize",position);
    el.scrollIntoView({block:"start"});position();
    return ()=>window.removeEventListener("resize",position);
  },[active,s.end,quota]);
  function start(){
    const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");
    const rows=draw(pool,s.previous,Math.random,count);
    const start=Date.now();
    tick(start);msg("");persist({id,start,rows,end:null,score:null});
  }
  function next(){
    msg("");persist({previous:s.rows.map(x=>x.key),lastTime:v.seconds,lastScore:s.score??null});
  }
  function finishReview(){
    next();
    navigate("/academia/demo");
  }

  const accepted=quota?.ids.includes(s.id);
  const blocked=quota?.used>=3&&!accepted;
  return <ManualList className="tr24-lista" ref={ref} style={{scrollMarginTop:"var(--calle-top, 5rem)"}}>
    
    {error?<><p role="alert">No se pudo confirmar el intento. Comprueba tu conexión.</p><button onClick={retry}>Reintentar</button></>:
      !quota?<p>Consultando intentos…</p>:
      blocked?<><p>Has completado los tres intentos de la DEMO.</p>
  <button className="primary" onClick={()=>navigate("/academia/demo")}>
    Volver a la Academia
  </button></>:
      v?.done&&!accepted?<p role="status">Confirmando intento…</p>:
      !active?<><h1>Callejero de Palma</h1>
      <p>DEMO · Intentos disponibles {3-quota.used} de 3</p>
      <p>Prepara papel, lápiz y callejero. Tienes 10 minutos para localizar {count} direcciones. Anota el plano, la letra y el número de cuadrícula. Ejemplo: 25 – D1.</p>
      {s.lastTime!=null&&<p>Último tiempo en este dispositivo · {format(s.lastTime)}</p>}
      {count>0&&pool.length>=count?<button className="primary" onClick={start}>Comenzar examen</button>:<p>Faltan direcciones válidas.</p>}</>:
      <>
      {v.done?<><h1>{v.left?"Soluciones":"Tiempo agotado · Soluciones"}</h1>
      <p>Tiempo empleado {format(v.seconds)} · Restante {format(v.left)}</p></>:
      <header style={{color:v.color}}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10"/><path d="M12 5v7l5 3"/></svg><strong role="timer" aria-label="Tiempo restante">{format(v.left)}</strong></header>}
      <ol className={v.done?"answers":""}>{s.rows.map((x,i)=><li key={x.key}><small>{String(i+1).padStart(2,"0")}</small><span>{x.label}</span>{v.done&&<b>{x.solution}</b>}</li>)}</ol>
      {!v.done?<button onClick={()=>{if(window.confirm("¿Finalizar y ver las soluciones?"))persist(close(s,Date.now()));}}>Finalizar examen</button>:
      <><p>Autoevaluación voluntaria · Un acierto por cada respuesta completa.</p>
      <div className="actions">{Array.from({length:11},(_,n)=><button key={n} aria-pressed={s.score===n} onClick={()=>persist({...s,score:n})}>{n}</button>)}</div>
      <p role="status">{s.score==null?"La nota solo se conserva en este navegador.":"Autoevaluación "+s.score+"/10"}</p>
      {quota.used<3?<button onClick={next}>Nuevo ejercicio</button>:<p>Has completado los tres intentos de la DEMO.</p>}
  <button className="primary" onClick={finishReview}>
    Finalizar y volver a la Academia
  </button></>}
      </>}
    {message&&<p role="alert">{message}</p>}
  </ManualList>;
}
