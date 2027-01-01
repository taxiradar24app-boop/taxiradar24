import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveNativeBadgeCount,updateNativeBadge} from '../../src/Support/nativeBadge.mjs';

const key='student:student';
const state={key,userUid:'student',loading:false,subscriptionLoading:false,snapshot:{key,count:3,denied:false}};
test('total autorizado del alumno',()=>assert.equal(resolveNativeBadgeCount(state),3));
test('total autorizado del ADMIN',()=>assert.equal(resolveNativeBadgeCount({...state,key:'admin:admin',snapshot:{key:'admin:admin',count:8}}),8));
test('espera durante carga de autenticacion',()=>assert.equal(resolveNativeBadgeCount({...state,loading:true}),null));
test('espera durante carga de permisos',()=>assert.equal(resolveNativeBadgeCount({...state,subscriptionLoading:true}),null));
test('lectura completa elimina contador',()=>assert.equal(resolveNativeBadgeCount({...state,snapshot:{key,count:0}}),0));
test('cierre de sesion elimina contador',()=>assert.equal(resolveNativeBadgeCount({...state,key:null,userUid:null,subscriptionLoading:true}),0));
test('cambio de usuario no hereda contador',()=>assert.equal(resolveNativeBadgeCount({...state,key:'other:student'}),0));
test('403 elimina contador',()=>assert.equal(resolveNativeBadgeCount({...state,snapshot:{key,count:3,denied:true}}),0));
test('sin API no rompe la aplicacion',async()=>assert.equal(await updateNativeBadge(3,{}),false));
test('rechazo de permisos no rompe la aplicacion',async()=>assert.equal(await updateNativeBadge(3,{setAppBadge:async()=>{throw Error('denied')}}),false));
test('API recibe total y despues borra',async()=>{
 const calls=[];const nav={setAppBadge:async n=>calls.push(n),clearAppBadge:async()=>calls.push('clear')};
 assert.equal(await updateNativeBadge(3,nav),true);
 assert.equal(await updateNativeBadge(0,nav),true);
 assert.deepEqual(calls,[3,'clear']);
});
test('borrado posterior a escritura asincrona',async()=>{
 const calls=[];let release;
 const nav={setAppBadge:async n=>{await new Promise(r=>{release=r});calls.push(n)},clearAppBadge:async()=>calls.push('clear')};
 const a=updateNativeBadge(4,nav),b=updateNativeBadge(0,nav);
 await Promise.resolve();release();await Promise.all([a,b]);
 assert.deepEqual(calls,[4,'clear']);
});
test('contador invalido no invoca la API',async()=>{
 const nav={setAppBadge:async()=>assert.fail('unexpected API')};
 for(const n of [-1,NaN,1.2,'3'])assert.equal(await updateNativeBadge(n,nav),false);
});
