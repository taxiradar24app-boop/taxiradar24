import {useEffect,useRef,useState} from "react";
import {fetchDemoQuota} from "../services/demoQuotaService";
const MAX=3;
export default function useDemoSimulador(uid){
 const [state,setState]=useState(null);
 const active=useRef(null);
 useEffect(()=>{
  const session={uid,pending:null,inflight:null,used:null};
  active.current=session;
  if(uid)fetchDemoQuota(uid,"simulador").then(q=>{
   if(active.current===session){session.used=q.used;setState({uid,used:q.used,error:false});}
  }).catch(()=>{if(active.current===session)setState({uid,used:null,error:true});});
  return()=>{if(active.current===session)active.current=null;};
 },[uid]);
 const selected=uid&&state?.uid===uid?state:null;
 const loadingDemo=!!uid&&!selected;
 const demoAttempts=selected?.used??0;
 const isLocked=!uid||loadingDemo||selected?.error||demoAttempts>=MAX;
 async function registerAttempt(){
  const session=active.current;
  if(!uid||!session||session.uid!==uid)return {ok:false,reason:"NO_UID"};
  if(session.inflight)return session.inflight;
  if(session.used===null)return {ok:false,reason:"UNAVAILABLE"};
  if(session.used>=MAX&&!session.pending)return {ok:false,reason:"LOCKED"};
  session.pending ||= crypto.randomUUID();
  session.inflight=(async()=>{
   try{
    const q=await fetchDemoQuota(uid,"simulador",session.pending);
    if(active.current!==session)return {ok:false,reason:"NO_UID"};
    session.pending=null;session.used=q.used;
    setState({uid,used:q.used,error:false});
    return q.accepted?{ok:true,attempts:q.used}:{ok:false,reason:"LOCKED"};
   }catch{
    if(active.current===session)setState({uid,used:session.used,error:true});
    return {ok:false,reason:"UNAVAILABLE"};
   }finally{session.inflight=null;}
  })();
  return session.inflight;
 }
 return {loadingDemo,demoAttempts,maxAttempts:MAX,remainingAttempts:isLocked?0:Math.max(0,MAX-demoAttempts),isLocked:!!isLocked,registerAttempt};
}
