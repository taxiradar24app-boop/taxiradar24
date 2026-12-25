import React,{useEffect,useRef,useState} from "react";
import {draw,time,close,format} from "./manual";
import {ManualList} from "./CallejeroPalmaStyle";
export default function Exercise({uid,pool,save,demo=false}){
  const key=demo?"tr24:callejero:demo:v2":"tr24:callejero:manual:v1:"+uid;
  const count=demo?Math.min(pool.length,10):10;
  const storage=()=>demo?window.sessionStorage:window.localStorage;
  const [s,set]=useState(()=>{
    try{return JSON.parse(storage().getItem(key))||{};}catch{return {};}
  });
  const [now,tick]=useState(Date.now);
  const [busy,lock]=useState(false);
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
  },[active,s.end]);
  function start(){
    const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");
    const rows=draw(pool,s.previous,Math.random,count);
    const start=Date.now();
    tick(start);msg("");persist({id,start,rows,end:null,score:null,saved:false});
  }
  async function submit(){
    if(demo||busy||s.saved||s.score==null||s.end==null)return;
    lock(true);msg("");
    try{
      const res=await save({uid,manualId:s.id,correct:s.score,total:10,timeUsedSec:v.seconds});
      if(!res.ok)throw Error();
      persist({...s,saved:true});
    }catch{msg("No se pudo confirmar el guardado. Conserva este intento y vuelve a intentarlo.");}
    finally{lock(false);}
  }
  function next(){
    if(!demo&&!s.saved&&!window.confirm("¿Continuar sin guardar una nota en Progreso?"))return;
    msg("");persist({previous:s.rows.map(x=>x.key),lastTime:v.seconds});
  }
  return <ManualList className="tr24-lista" ref={ref} style={{scrollMarginTop:"var(--calle-top, 5rem)"}}>
    
    {!active?<><h1>Callejero de Palma</h1>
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
      {demo?<p>DEMO · La nota queda en esta pestaña.</p>:null}
      {s.saved?<p role="status">Guardado en Progreso · {s.score}/10</p>:<>
      <div className="actions">{Array.from({length:count+1},(_,n)=><button key={n} disabled={busy} aria-pressed={s.score===n} onClick={()=>persist({...s,score:n})}>{n}</button>)}</div>
      {demo?<p role="status">{s.score==null?"Sin nota":"Autoevaluación "+s.score+"/"+count}</p>:<button className="primary" disabled={busy||s.score==null||s.end==null} onClick={submit}>{busy?"Guardando…":"Guardar nota y tiempo"}</button>}</>}
      <button disabled={busy} onClick={next}>{demo||s.saved?"Nuevo ejercicio":"Continuar sin guardar nota"}</button></>}
      </>}
    {message&&<p role="alert">{message}</p>}
  </ManualList>;
}
