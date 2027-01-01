import test from 'node:test';
import assert from 'node:assert/strict';
import {getNotificationPermission,requestNotificationPermission} from '../../src/Support/notificationPermission.mjs';

function mock(permission,result=permission){
 let calls=0;
 const Notification={permission,requestPermission(){calls++;return Promise.resolve(result)}};
 return {scope:{isSecureContext:true,Notification},calls:()=>calls};
}
test('sin navegador compatible',()=>assert.equal(getNotificationPermission({}), 'unsupported'));
test('rechaza contexto inseguro',async()=>{
 const m=mock('default','granted');m.scope.isSecureContext=false;
 assert.equal(await requestNotificationPermission(m.scope),'unsupported');assert.equal(m.calls(),0);
});
test('consulta permiso pendiente sin solicitarlo',()=>{
 const m=mock('default');assert.equal(getNotificationPermission(m.scope),'default');assert.equal(m.calls(),0);
});
test('consulta concedido sin solicitar de nuevo',async()=>{
 const m=mock('granted');assert.equal(await requestNotificationPermission(m.scope),'granted');assert.equal(m.calls(),0);
});
test('respeta permiso denegado sin insistir',async()=>{
 const m=mock('denied');assert.equal(await requestNotificationPermission(m.scope),'denied');assert.equal(m.calls(),0);
});
test('solicitud directa y concesion',async()=>{
 const m=mock('default','granted');const result=requestNotificationPermission(m.scope);
 assert.equal(m.calls(),1);assert.equal(await result,'granted');
});
test('usuario rechaza solicitud',async()=>{
 const m=mock('default','denied');assert.equal(await requestNotificationPermission(m.scope),'denied');
});
test('usuario cierra dialogo',async()=>{
 const m=mock('default','default');assert.equal(await requestNotificationPermission(m.scope),'default');
});
test('respuesta no reconocida vuelve a estado real',async()=>{
 const m=mock('default','invalid');assert.equal(await requestNotificationPermission(m.scope),'default');
});
test('error de navegador propagado a interfaz',async()=>{
 const m=mock('default');m.scope.Notification.requestPermission=()=>Promise.reject(Error('browser'));
 await assert.rejects(requestNotificationPermission(m.scope),/browser/);
});
test('API parcial sin solicitud',()=>{
 assert.equal(getNotificationPermission({isSecureContext:true,Notification:{permission:'granted'}}),'unsupported');
});
test('consulta protegida ante API que lanza error',()=>{
 const scope={isSecureContext:true,get Notification(){throw Error('blocked')}};
 assert.equal(getNotificationPermission(scope),'unsupported');
});
