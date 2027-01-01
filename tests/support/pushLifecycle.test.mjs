import test from 'node:test';
import assert from 'node:assert/strict';
import {createPushLifecycle} from '../../src/Support/pushLifecycle.mjs';
function fixture(binding={recipientKey:'a:student',role:'student'}){
 let release;
 const log=[];
 const client={revoke:async(user,role)=>{log.push(['revoke',user,role]);await new Promise(r=>{release=r;});return {cleared:true};},prepare:async(...a)=>{log.push(['prepare',...a]);return 'prepared';},activate:async(...a)=>{log.push(['activate',...a]);return true;}};
 const lifecycle=createPushLifecycle(client,{read:async()=>binding},async(uid,role)=>uid+':'+role,{logoutTimeoutMs:10});
 return {lifecycle,log,release:()=>release()};
}
test('logout inicia revocacion antes de resolver',async()=>{
 const f=fixture();const p=f.lifecycle.beforeLogout({uid:'a'});
 assert.equal(f.log[0][0],'revoke');f.release();await p;
});
test('la red no impide cerrar sesion tras limite de espera',async()=>{
 const f=fixture();await f.lifecycle.beforeLogout({uid:'a'});assert.equal(f.log.length,1);f.release();
});
test('preparacion espera revocacion pendiente',async()=>{
 const f=fixture();const r=f.lifecycle.revoke({uid:'a'});const p=f.lifecycle.prepare({uid:'b'},'student');
 assert.equal(f.log.length,1);f.release();await r;assert.equal(await p,'prepared');
});
test('activacion bloqueada durante revocacion',async()=>{
 const f=fixture();const r=f.lifecycle.revoke({uid:'a'});await assert.rejects(f.lifecycle.activate({}),/curso/);f.release();await r;
});
test('identidad igual no modifica suscripcion',async()=>{
 const f=fixture();await f.lifecycle.reconcile({uid:'a'},'student');assert.equal(f.log.length,0);
});
test('reconciliacion desvincula identidad diferente sin usar UID anterior',async()=>{
 const f=fixture();const p=f.lifecycle.reconcile({uid:'b'},'student');
 await Promise.resolve();await Promise.resolve();assert.deepEqual(f.log[0],['revoke',null,undefined]);f.release();await p;
});
test('reconciliacion cancelada no actua sobre nueva sesion',async()=>{
 const f=fixture();await f.lifecycle.reconcile({uid:'b'},'student',()=>false);assert.equal(f.log.length,0);
});
test('sin vinculo local no altera navegador',async()=>{
 const f=fixture(null);await f.lifecycle.reconcile(null,null);assert.equal(f.log.length,0);
});
