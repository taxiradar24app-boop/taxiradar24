import {useEffect,useState} from "react";
import {fetchDemoQuota} from "../services/demoQuotaService";
export default function useDemoCallejero(uid,finishedId){
 const [state,setState]=useState(null);
 const [retry,again]=useState(0);
 useEffect(()=>{
  let live=true;
  const hasId=finishedId!==undefined&&finishedId!==null&&finishedId!=="";
  if(!uid)return;
  fetchDemoQuota(uid,"callejero",hasId?finishedId:undefined)
   .then(q=>{if(live)setState({uid,finishedId,retry,quota:{used:q.used,ids:q.ids},error:false});})
   .catch(()=>{if(live)setState({uid,finishedId,retry,quota:null,error:true});});
  return()=>{live=false;};
 },[uid,finishedId,retry]);
 const current=state?.uid===uid&&state?.finishedId===finishedId&&state?.retry===retry?state:null;
 return {quota:current?.quota??null,error:!uid||!!current?.error,retry:()=>again(x=>x+1)};
}
