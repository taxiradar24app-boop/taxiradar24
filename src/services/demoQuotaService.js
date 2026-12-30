import { getAuth } from './firebaseConfig';
import { getApiBase } from './subscriptionService';
export async function fetchDemoQuota(uid,module,attemptId){
 const auth=await getAuth(), user=auth.currentUser;
 if(!uid||!user||user.uid!==uid)throw Error('No authenticated user');
 const token=await user.getIdToken();
 const write=attemptId!==undefined;
 const res=await fetch(getApiBase()+'/academy/demo/quota'+(write?'':'?module='+encodeURIComponent(module)),{
  method:write?'POST':'GET',headers:{Authorization:'Bearer '+token,...(write?{'Content-Type':'application/json'}:{})},
  ...(write?{body:JSON.stringify({module,attemptId})}:{})
 });
 if(!res.ok)throw Error('Quota unavailable');
 const q=await res.json();
 if(q.ok!==true||!Number.isSafeInteger(q.used)||q.used<0||!Array.isArray(q.ids)||q.locked!==(q.used>=3)||(write&&typeof q.accepted!=='boolean'))throw Error('Invalid quota response');
 return q;
}
