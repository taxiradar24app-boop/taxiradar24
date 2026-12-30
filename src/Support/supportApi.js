import { getApiBase } from "../services/subscriptionService";
export async function supportRequest(user,path,{body,signal}={}){
 if(!user?.uid)throw new Error("Inicia sesión.");
 const token=await user.getIdToken();
 const method=body===undefined?"GET":"POST";
 const res=await fetch(getApiBase()+path,{method,signal,cache:"no-store",
  headers:{Authorization:"Bearer "+token,...(body===undefined?{}:{"Content-Type":"application/json"})},
  ...(body===undefined?{}:{body:JSON.stringify(body)})
 });
 const data=await res.json().catch(()=>({}));
 if(!res.ok||data.ok!==true){
  const error=new Error(res.status===401?"Tu sesión ha caducado.":res.status===403?"No tienes acceso a esta conversación.":res.status===429?"Demasiados mensajes o consultas. Espera un momento.":"No se ha podido completar la operación.");
  error.status=res.status;throw error;
 }
 return data;
}
