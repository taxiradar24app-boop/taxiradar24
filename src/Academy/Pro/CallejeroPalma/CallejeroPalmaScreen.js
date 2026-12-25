import React,{useEffect,useState} from "react";
import {getAuth} from "@/services/firebaseConfig";
import {onAuthStateChanged} from "firebase/auth";
import {observe,resolveAuth} from "./sesionManual";
import {bank} from "./manual";
import Exercise from "./EjercicioManual";
import {ManualList} from "./CallejeroPalmaStyle";
import data from "./callejero_respuestas.json";
import save from "./saveCallejeroProgress";

const pool=bank(data);
async function submitScore(params){
  const auth=await resolveAuth(getAuth);
  if(!params.uid||auth.currentUser?.uid!==params.uid)throw Error("Sesión modificada");
  return save(params);
}
export default function CallejeroPalmaScreen(){
  const [uid,setUid]=useState(undefined);
  const [failed,setFailed]=useState(false);
  useEffect(()=>observe(getAuth,onAuthStateChanged,user=>{setUid(user);setFailed(false);},()=>setFailed(true)),[]);
  if(failed)return <ManualList className="tr24-lista"><p role="alert">No se pudo comprobar la sesión. Recarga la página para volver a intentarlo.</p></ManualList>;
  if(uid===undefined)return <ManualList className="tr24-lista"><p role="status">Comprobando sesión…</p></ManualList>;
  if(!uid)return <ManualList className="tr24-lista"><p>Inicia sesión para practicar el callejero.</p></ManualList>;
  return <Exercise key={uid} uid={uid} pool={pool} save={submitScore}/>;
}
