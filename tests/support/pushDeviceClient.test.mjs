import test from 'node:test';
import assert from 'node:assert/strict';
import {createPushDeviceClient,pushRecipientKey} from '../../src/Support/pushDeviceClient.mjs';
const a={uid:'a'},b={uid:'b'};
const key=Buffer.concat([Buffer.from([4]),Buffer.alloc(64,1)]).toString('base64url');
function fixture(){
 let binding=null,sub=null,permission='granted',registered=false,registerFailure=null;
 const calls=[];
 const makeSub=()=>({endpoint:'https://fcm.googleapis.com/fcm/send/test',toJSON(){return{endpoint:this.endpoint,expirationTime:null,keys:{p256dh:'public',auth:'auth'}}},async unsubscribe(){calls.push('unsubscribe');if(sub===this)sub=null;return true;}});
 const manager={getSubscription:async()=>sub,subscribe(options){calls.push('subscribe');assert.equal(options.userVisibleOnly,true);assert.equal(options.applicationServerKey.length,65);sub=makeSub();return Promise.resolve(sub);}};
 const storage={read:async()=>binding,write:async v=>{binding=v;},clear:async()=>{binding=null;calls.push('clear');}};
 const request=async(user,path,options)=>{
  calls.push({uid:user.uid,path,body:options?.body});
  if(path.endsWith('/config'))return{ok:true,publicKey:key};
  if(path.endsWith('/status'))return{ok:true,registered};
  if(path.endsWith('/register')){if(registerFailure)throw registerFailure;registered=true;return{ok:true,registered:true};}
  if(path.endsWith('/unregister')){registered=false;return{ok:true};}
  throw Error('unexpected');
 };
 const client=createPushDeviceClient({request,storage,getRegistration:async()=>({active:{},pushManager:manager}),getPermission:()=>permission});
 return {client,calls,manager,storage,getBinding:()=>binding,getSub:()=>sub,newSub:()=>{sub=makeSub();},permission:v=>{permission=v;},registerFailure:v=>{registerFailure=v;}};
}
test('no prepara sin permiso concedido',async()=>{
 const f=fixture();f.permission('default');await assert.rejects(f.client.prepare(a,'student'),/Autoriza/);assert.equal(f.calls.length,0);
});
test('usuario anonimo no puede preparar alta',async()=>{
 const f=fixture();await assert.rejects(f.client.prepare({...a,isAnonymous:true},'student'),/no autorizada/);
});
test('prepara clave publica sin iniciar suscripcion',async()=>{
 const f=fixture();const p=await f.client.prepare(a,'student');assert.equal(p.existing,null);assert.equal(p.registered,false);assert.equal(f.calls.includes('subscribe'),false);
});
test('suscripcion iniciada directamente antes de resolver promesa',async()=>{
 const f=fixture();const p=await f.client.prepare(a,'student');const result=f.client.activate(p);
 assert.equal(f.calls.at(-1),'subscribe');assert.equal(await result,true);
});
test('alta almacena solo vinculo hash tras confirmacion del servidor',async()=>{
 const f=fixture();await f.client.activate(await f.client.prepare(a,'student'));
 const binding=f.getBinding();assert.deepEqual(Object.keys(binding).sort(),['endpointKey','recipientKey','role','vapidKey']);
 assert.equal(binding.recipientKey,await pushRecipientKey('a','student'));assert.match(binding.endpointKey,/^[a-f0-9]{64}$/);
 assert.equal(JSON.stringify(binding).includes('https:'),false);
});
test('ADMIN usa exclusivamente rutas ADMIN',async()=>{
 const f=fixture();await f.client.activate(await f.client.prepare(a,'admin'));
 assert.ok(f.calls.filter(x=>typeof x==='object').every(x=>x.path.startsWith('/academy/admin/support/push/')));
});
test('reutiliza suscripcion propia confirmada sin resuscribir',async()=>{
 const f=fixture();await f.client.activate(await f.client.prepare(a,'student'));const p=await f.client.prepare(a,'student');
 assert.equal(p.registered,true);await f.client.activate(p);assert.equal(f.calls.filter(x=>x==='subscribe').length,1);
});
test('otro usuario no hereda suscripcion previa',async()=>{
 const f=fixture();await f.client.activate(await f.client.prepare(a,'student'));
 const p=await f.client.prepare(b,'student');assert.equal(p.existing,null);assert.equal(f.getBinding(),null);assert.equal(f.getSub(),null);
});
test('suscripcion sin vinculo local se desvincula antes de reutilizar',async()=>{
 const f=fixture();f.newSub();const p=await f.client.prepare(a,'student');assert.equal(p.existing,null);assert.equal(f.getSub(),null);
});
test('registro fallido deshace suscripcion nueva',async()=>{
 const f=fixture();const p=await f.client.prepare(a,'student');f.registerFailure(Error('503'));
 await assert.rejects(f.client.activate(p),/503/);assert.equal(f.getBinding(),null);assert.equal(f.getSub(),null);
});
test('cambio de sesion impide activar preparacion anterior',async()=>{
 const f=fixture();const p=await f.client.prepare(a,'student');await f.client.revoke(a,'student');await assert.rejects(f.client.activate(p),/sesión/);
});
test('cambio de cuenta durante suscripcion no registra endpoint',async()=>{
 const f=fixture();const p=await f.client.prepare(a,'student');let current=true;
 const promise=f.client.activate(p,()=>current);current=false;
 await assert.rejects(promise,/sesión/);assert.equal(f.getSub(),null);assert.equal(f.getBinding(),null);
 assert.equal(f.calls.some(x=>x?.path?.endsWith('/register')),false);
});
test('desactivacion elimina vinculo, suscripcion y registro',async()=>{
 const f=fixture();await f.client.activate(await f.client.prepare(a,'student'));
 const result=await f.client.revoke(a,'student');
 assert.deepEqual(result,{cleared:true,browserRemoved:true,serverRemoved:true});
 assert.equal(f.getBinding(),null);assert.equal(f.getSub(),null);
});
