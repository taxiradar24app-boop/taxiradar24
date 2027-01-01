// Identidad del dispositivo, compartida con el Service Worker mediante IndexedDB.
// Nunca se escriben tokens Firebase, endpoint en claro, claves de cifrado ni mensajes.
const DB_NAME="taxiradar24-support-push-v1";
const STORE="state";

function transact(mode,operation){
 return new Promise((resolve,reject)=>{
  const open=globalThis.indexedDB.open(DB_NAME,1);
  open.onupgradeneeded=()=>{if(!open.result.objectStoreNames.contains(STORE))open.result.createObjectStore(STORE);};
  open.onerror=()=>reject(open.error);
  open.onblocked=()=>reject(Error("Push storage blocked"));
  open.onsuccess=()=>{
   const db=open.result;
   try{
    const tx=db.transaction(STORE,mode);
    const req=operation(tx.objectStore(STORE));
    let result;
    req.onsuccess=()=>{result=req.result;};
    tx.oncomplete=()=>{db.close();resolve(result);};
    tx.onabort=tx.onerror=()=>{db.close();reject(tx.error||Error("Push storage unavailable"));};
   }catch(e){db.close();reject(e);}
  };
 });
}

export const pushBindingState={
 read:()=>transact("readonly",store=>store.get("binding")),
 write:binding=>transact("readwrite",store=>store.put(binding,"binding")),
 clear:()=>transact("readwrite",store=>store.clear())
};
