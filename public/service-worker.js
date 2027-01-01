const CACHE_NAME = "taxiradar24-cache-v61";

const APP_SHELL_CACHE = CACHE_NAME;
const RUNTIME_CACHE = `${CACHE_NAME}-runtime`;
const IMAGE_CACHE = `${CACHE_NAME}-images`;
const JSON_CACHE = `${CACHE_NAME}-json`;

const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/assets/favicon.ico",
  "/assets/favicon-16x16.png",
  "/assets/favicon-32x32.png",
  "/assets/logo192.v3.png",
  "/assets/logo512.v3.png",
  "/assets/maskable-icon.v3.png",
  "/assets/apple-touch-icon.v3.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(APP_SHELL_CACHE).then((cache) => cache.addAll(STATIC_ASSETS))
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys.map((key) => {
          if (
            key !== APP_SHELL_CACHE &&
            key !== RUNTIME_CACHE &&
            key !== IMAGE_CACHE &&
            key !== JSON_CACHE
          ) {
            return caches.delete(key);
          }
          return null;
        })
      );

      await self.clients.claim();

      const clients = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });

      for (const client of clients) {
        client.postMessage({
          type: "SW_ACTIVATED",
          version: CACHE_NAME,
        });
      }
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  const isFirebaseInternal = url.pathname.startsWith("/__/");
  if (isFirebaseInternal) {
    event.respondWith(fetch(request));
    return;
  }

  const isSensitiveRequest =
    url.pathname.startsWith("/api/") ||
    url.hostname.includes("workers.dev") ||
    url.hostname.includes("googleapis.com") ||
    url.hostname.includes("firebaseapp.com") ||
    url.hostname.includes("firebaseio.com") ||
    url.hostname.includes("gstatic.com") ||
    url.hostname.includes("google.com") ||
    url.hostname.includes("stripe.com");

  if (isSensitiveRequest) {
    event.respondWith(fetch(request));
    return;
  }

  const isNavigationRequest =
    request.mode === "navigate" ||
    request.destination === "document" ||
    (request.headers.get("accept") || "").includes("text/html");

  if (isNavigationRequest) {
    event.respondWith(
      fetch(request).catch(async () => {
        const cached =
          (await caches.match("/index.html")) || (await caches.match("/"));
        if (cached) return cached;
        throw new Error("No cached app shell available");
      })
    );
    return;
  }

  const isImageRequest =
    request.destination === "image" || url.pathname.startsWith("/assets/");

  if (isImageRequest) {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }

  const isStaticCodeRequest =
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".woff2") ||
    url.pathname.endsWith(".woff") ||
    url.pathname.endsWith(".ttf");

  if (isStaticCodeRequest) {
    event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE));
    return;
  }

  const isJsonRequest = url.pathname.endsWith(".json");
  if (isJsonRequest) {
    event.respondWith(networkFirst(request, JSON_CACHE));
    return;
  }

  event.respondWith(networkFirst(request, RUNTIME_CACHE));
});

// Web Push de soporte. Solo acepta el destinatario vinculado en IndexedDB.
const SUPPORT_DB="taxiradar24-support-push-v1";
const SUPPORT_STORE="state";
const SUPPORT_TAG="academy-support";
const SUPPORT_HASH=/^[a-f0-9]{64}$/;
let supportQueue=Promise.resolve();

function supportRole(role){return role==="student"||role==="admin";}
function validSignal(data,isPush){
 return !!data&&SUPPORT_HASH.test(data.recipientKey)&&supportRole(data.role)&&
 Number.isSafeInteger(data.unread)&&data.unread>=0&&
 Number.isSafeInteger(data.latestIncomingId)&&data.latestIncomingId>=0&&
 data.unread<=data.latestIncomingId&&
 (!isPush||(data.type==="academy-support"&&Number.isSafeInteger(data.messageId)&&data.messageId>0&&data.messageId<=data.latestIncomingId&&data.unread>0));
}
function sameRecipient(binding,data){
 return !!binding&&binding.recipientKey===data.recipientKey&&binding.role===data.role&&SUPPORT_HASH.test(binding.endpointKey);
}
function supportDecision(binding,previous,data,isPush){
 if(!validSignal(data,isPush)||!sameRecipient(binding,data))return null;
 const old=previous&&previous.recipientKey===binding.recipientKey&&previous.endpointKey===binding.endpointKey?previous:null;
 if(old&&data.latestIncomingId<old.latestIncomingId)return null;
 const unread=old&&data.latestIncomingId===old.latestIncomingId?Math.min(old.unread,data.unread):data.unread;
 const lastPush=old?.lastPushMessageId||0;
 const notify=isPush&&unread>0&&data.messageId>lastPush&&(!old||data.messageId>=old.latestIncomingId);
 return {notify,state:{recipientKey:binding.recipientKey,endpointKey:binding.endpointKey,role:binding.role,
  latestIncomingId:data.latestIncomingId,unread,lastPushMessageId:isPush?Math.max(lastPush,data.messageId):lastPush}};
}

function supportStore(mode,operation){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open(SUPPORT_DB,1);
  open.onupgradeneeded=()=>{if(!open.result.objectStoreNames.contains(SUPPORT_STORE))open.result.createObjectStore(SUPPORT_STORE);};
  open.onerror=()=>reject(open.error);
  open.onblocked=()=>reject(Error("Support storage blocked"));
  open.onsuccess=()=>{
   const db=open.result;
   try{
    const tx=db.transaction(SUPPORT_STORE,mode),store=tx.objectStore(SUPPORT_STORE);
    let value;
    operation(store,v=>{value=v;});
    tx.oncomplete=()=>{db.close();resolve(value);};
    tx.onabort=tx.onerror=()=>{db.close();reject(tx.error||Error("Support storage unavailable"));};
   }catch(e){db.close();reject(e);}
  };
 });
}
function readSupportBinding(){
 return supportStore("readonly",(store,done)=>{const r=store.get("binding");r.onsuccess=()=>done(r.result);});
}
function commitSupportSignal(data,isPush){
 return supportStore("readwrite",(store,done)=>{
  const r=store.get("binding");
  r.onsuccess=()=>{
   const binding=r.result;
   if(!sameRecipient(binding,data)){done(null);return;}
   const c=store.get("cursor");
   c.onsuccess=()=>{
    const result=supportDecision(binding,c.result,data,isPush);
    if(result)store.put(result.state,"cursor");
    done(result);
   };
  };
 });
}
function enqueueSupport(operation){
 const pending=supportQueue.then(operation,operation).catch(()=>{});
 supportQueue=pending;
 return pending;
}
async function setWorkerBadge(unread){
 try{
  if(unread===0&&typeof self.navigator?.clearAppBadge==="function"){await self.navigator.clearAppBadge();return true;}
  if(typeof self.navigator?.setAppBadge==="function"){await self.navigator.setAppBadge(unread);return true;}
 }catch{}
 return false;
}
async function closeSupportNotifications(){
 try{for(const n of await self.registration.getNotifications({tag:SUPPORT_TAG}))n.close();}catch{}
}
async function handleSupportSignal(data,isPush,port){
 if(!validSignal(data,isPush))return;
 const decision=await commitSupportSignal(data,isPush);
 if(!decision)return;
 // Recomprueba el vinculo tras actualizar el cursor; un logout pudo borrarlo.
 const binding=await readSupportBinding();
 if(!sameRecipient(binding,data)||binding.endpointKey!==decision.state.endpointKey)return;
 const count=decision.state.unread;
 const applied=await setWorkerBadge(count);
 if(!applied&&port)port.postMessage({type:"TR24_SUPPORT_BADGE_FALLBACK",unread:count});
 if(count===0&&!isPush)await closeSupportNotifications();
 if(isPush){
  try{for(const client of await self.clients.matchAll({type:"window"}))client.postMessage({type:"TR24_SUPPORT_REFRESH"});}catch{}
 }
 if(decision.notify){
  const current=await readSupportBinding();
  if(!sameRecipient(current,data)||current.endpointKey!==decision.state.endpointKey)return;
  await self.registration.showNotification("TaxiRadar24 Academia",{
   body:"Tienes nuevos mensajes de soporte.",icon:"/assets/logo192.v3.png",badge:"/assets/logo192.v3.png",
   tag:SUPPORT_TAG,renotify:false,data:{type:"academy-support",recipientKey:data.recipientKey,role:data.role}
  });
 }
}
self.addEventListener("push",event=>{
 event.waitUntil(enqueueSupport(async()=>{
  let data;try{data=event.data?.json();}catch{return;}
  await handleSupportSignal(data,true);
 }));
});
self.addEventListener("message",event=>{
 const data=event.data;
 if(data?.type!=="TR24_SUPPORT_SYNC"&&data?.type!=="TR24_SUPPORT_CLEAR")return;
 try{if(new URL(event.source?.url).origin!==self.location.origin)return;}catch{return;}
 event.waitUntil(enqueueSupport(async()=>{
  if(data.type==="TR24_SUPPORT_CLEAR"){
   if(!await readSupportBinding()){await setWorkerBadge(0);await closeSupportNotifications();}
   return;
  }
  await handleSupportSignal(data,false,event.ports?.[0]);
 }));
});
self.addEventListener("notificationclick",event=>{
 if(event.notification.tag!==SUPPORT_TAG)return;
 event.notification.close();
 event.waitUntil((async()=>{
  const data=event.notification.data;
  let binding;try{binding=await readSupportBinding();}catch{}
  const valid=data?.type==="academy-support"&&sameRecipient(binding,data);
  const target=new URL(valid?(data.role==="admin"?"/academia/admin":"/atencion-administrativa"):"/",self.location.origin).href;
  const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for(const client of windows){
   try{
    if(new URL(client.url).origin!==self.location.origin)continue;
    const dest=client.url===target?client:await client.navigate(target);
    if(dest){await dest.focus();return;}
   }catch{}
  }
  await self.clients.openWindow(target);
 })().catch(()=>{}));
});

async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (isCacheable(response)) {
    const cache = await caches.open(cacheName);
    await cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request, cacheName) {
  try {
    const response = await fetch(request);
    if (isCacheable(response)) {
      const cache = await caches.open(cacheName);
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;
    throw error;
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cached = await caches.match(request);

  const fetchPromise = fetch(request)
    .then(async (response) => {
      if (isCacheable(response)) {
        const cache = await caches.open(cacheName);
        await cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  return cached || fetchPromise;
}

function isCacheable(response) {
  return !!response && response.status === 200;
}