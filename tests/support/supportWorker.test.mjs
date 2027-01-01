import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../../public/service-worker.js',import.meta.url),'utf8');
const recipientKey='a'.repeat(64),endpointKey='b'.repeat(64),binding={recipientKey,endpointKey,role:'student'};
const signal=(unread=3,latestIncomingId=10,messageId=10)=>({type:'academy-support',recipientKey,role:'student',unread,latestIncomingId,messageId});
function fixture(){
 const handlers={},shown=[],badges=[],opened=[];
 const context=vm.createContext({URL,console,self:{location:{origin:'https://taxiradar24.com'},addEventListener:(name,fn)=>{(handlers[name]??=[]).push(fn);},navigator:{setAppBadge:async n=>badges.push(n),clearAppBadge:async()=>badges.push(0)},registration:{showNotification:async(...a)=>shown.push(a),getNotifications:async()=>[]},clients:{matchAll:async()=>[],openWindow:async url=>opened.push(url)}}});
 vm.runInContext(source,context);
 const decide=(b,old,d,push=true)=>context.supportDecision(b,old,d,push);
 return {context,handlers,shown,badges,opened,decide};
}
test('push valido actualiza total y cursor',()=>{
 const f=fixture();const r=f.decide(binding,null,signal());
 assert.equal(r.notify,true);assert.equal(r.state.unread,3);assert.equal(r.state.latestIncomingId,10);
});
test('destinatario distinto o sin vinculo no modifica estado',()=>{
 const f=fixture();assert.equal(f.decide(null,null,signal()),null);assert.equal(f.decide({...binding,recipientKey:'c'.repeat(64)},null,signal()),null);
});
test('rol diferente no modifica estado',()=>{
 const f=fixture();assert.equal(f.decide({...binding,role:'admin'},null,signal()),null);
});
test('push atrasado no recupera contador ya leido',()=>{
 const f=fixture();const prev=f.decide(binding,null,signal(0,12,10),false).state;
 assert.equal(f.decide(binding,prev,signal(3,10,10)),null);
 const same=f.decide(binding,prev,signal(3,12,12));
 assert.equal(same.state.unread,0);assert.equal(same.notify,false);
});
test('snapshot del servidor reduce contador sin perder cursor',()=>{
 const f=fixture();const prev=f.decide(binding,null,signal()).state;
 const r=f.decide(binding,prev,signal(1,10,10),false);
 assert.equal(r.state.unread,1);assert.equal(r.state.latestIncomingId,10);
});
test('duplicado no vuelve a generar aviso',()=>{
 const f=fixture();const prev=f.decide(binding,null,signal()).state;
 assert.equal(f.decide(binding,prev,signal()).notify,false);
});
test('mensaje nuevo permite incrementar contador de nuevo',()=>{
 const f=fixture();const prev=f.decide(binding,null,signal(0,10,10),false).state;
 const r=f.decide(binding,prev,signal(1,11,11));
 assert.equal(r.state.unread,1);assert.equal(r.notify,true);
});
test('snapshot inferior a cursor recibido por push no sobrescribe el total',()=>{
 const f=fixture();const prev=f.decide(binding,null,signal(5,20,20)).state;
 assert.equal(f.decide(binding,prev,signal(0,10,10),false),null);
});
test('nueva vinculacion no hereda cursor anterior',()=>{
 const f=fixture();const prev=f.decide(binding,null,signal(0,20,20),false).state;
 assert.equal(f.decide({...binding,endpointKey:'c'.repeat(64)},prev,signal(1,10,10)).state.unread,1);
});
test('payload malformado o cursor incoherente rechazado',()=>{
 const f=fixture();for(const d of [null,signal(-1,10,10),signal(2,10,11),signal(5,0,1),{...signal(),type:'other'}])assert.equal(f.decide(binding,null,d),null);
});
test('evento push real del worker usa aviso fijo sin contenido privado',async()=>{
 const f=fixture();f.context.commitSupportSignal=async d=>f.decide(binding,null,d);f.context.readSupportBinding=async()=>binding;
 let p;f.handlers.push[0]({data:{json:()=>({...signal(),title:"Privado",body:"Privado"})},waitUntil:v=>{p=v;}});
 await p;assert.deepEqual(f.badges,[3]);assert.equal(f.shown[0][0],'TaxiRadar24 Academia');assert.equal(f.shown[0][1].body,'Tienes nuevos mensajes de soporte.');
});
test('click de alumno dirige a soporte; sin vinculo abre inicio',async()=>{
 const f=fixture();let bound=binding;f.context.readSupportBinding=async()=>bound;
 for(const expected of ['/atencion-administrativa','/']){
  let p;f.handlers.notificationclick[0]({notification:{tag:'academy-support',data:{type:'academy-support',recipientKey,role:'student',url:'https://evil.example'},close(){}},waitUntil:v=>{p=v;}});
  await p;assert.equal(f.opened.at(-1),'https://taxiradar24.com'+expected);bound=null;
 }
});
test('click ADMIN dirige a panel fijo',async()=>{
 const f=fixture();f.context.readSupportBinding=async()=>({...binding,role:'admin'});
 let p;f.handlers.notificationclick[0]({notification:{tag:'academy-support',data:{type:'academy-support',recipientKey,role:'admin'},close(){}},waitUntil:v=>{p=v;}});
 await p;assert.equal(f.opened.at(-1),'https://taxiradar24.com/academia/admin');
});
