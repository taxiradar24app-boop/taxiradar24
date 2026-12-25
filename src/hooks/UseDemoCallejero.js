import {useEffect,useState} from "react";
import {getDoc,doc,runTransaction,serverTimestamp} from "firebase/firestore";
import {getDb} from "@/services/firebaseConfig";

function readQuota(snapshot){
  const c=snapshot.data()?.callejero || {};
  const used=c.demoAttempts ?? 0;
  if(!Number.isSafeInteger(used)||used<0)throw Error("Contador no válido");
  return {used,ids:Array.isArray(c.demoManualIds)?c.demoManualIds.slice(-3):[]};
}

async function finish(uid,id){
  const db=await getDb();
  const ref=doc(db,"progress",uid);
  return runTransaction(db,async tx=>{
    const snap=await tx.get(ref);
    const q=readQuota(snap);
    if(q.ids.includes(id)||q.used>=3)return q;
    const ids=[...q.ids,id].slice(-3);
    const used=q.used+1;
    const initial=snap.exists()?{}:{userId:uid,createdAt:serverTimestamp()};
    tx.set(ref,{...initial,callejero:{
      ...(snap.exists()?{}:{attempts:0,avgScore:0}),
      demoAttempts:used,demoManualIds:ids,lastDemoAt:serverTimestamp()
    }},{merge:true});
    return {used,ids};
  });
}

export default function useDemoCallejero(uid,finishedId){
  const [quota,setQuota]=useState(null);
  const [error,setError]=useState(false);
  const [retry,again]=useState(0);
  useEffect(()=>{
    let live=true;
    async function check(){
      const q=finishedId?await finish(uid,finishedId):
        readQuota(await getDoc(doc(await getDb(),"progress",uid)));
      if(live)setQuota(q);
    }
    check().catch(()=>{if(live)setError(true);});
    return ()=>{live=false;};
  },[uid,finishedId,retry]);
  return {quota,error,retry:()=>{setError(false);again(x=>x+1);}};
}
