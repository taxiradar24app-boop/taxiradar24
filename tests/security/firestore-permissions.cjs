const assert = require('node:assert/strict');
const host=process.env.FIRESTORE_EMULATOR_HOST;
if(host!=='127.0.0.1:8089' && host!=='localhost:8089') throw Error('Solo se permite el emulador local 8089');
const base=`http://${host}/v1/projects/demo-academia/databases/(default)/documents`;
const enc=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
const token=uid=>`${enc({alg:'none',typ:'JWT'})}.${enc({sub:uid,user_id:uid,aud:'demo-academia',iss:'https://securetoken.google.com/demo-academia',iat:Math.floor(Date.now()/1000),exp:Math.floor(Date.now()/1000)+3600,email:uid+'@example.test',email_verified:true,firebase:{sign_in_provider:'password'}})}.`;
const fields=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v===null?{nullValue:null}:typeof v==='boolean'?{booleanValue:v}:typeof v==='number'?{integerValue:String(v)}:{stringValue:v}]));
async function req(method,path,uid,data,mask){const headers={'Content-Type':'application/json'};if(uid)headers.Authorization='Bearer '+(uid==='owner'?'owner':token(uid));const url=base+'/'+path+(mask?'?updateMask.fieldPaths='+encodeURIComponent(mask):'');const r=await fetch(url,{method,headers,body:data?JSON.stringify({fields:fields(data)}):undefined});return {status:r.status,body:await r.text()};}
let passed=0;
async function check(name,method,path,uid,data,mask,expected=403){const r=await req(method,path,uid,data,mask);assert.equal(r.status,expected,`${name}: ${r.body}`);console.log('OK '+name);passed++;}
(async()=>{const a='student-a',b='student-b';for(const uid of [a,b]){const r=await req('PATCH','users/'+uid,'owner',{uid,email:uid+'@example.test',emailVerifiedSnapshot:true,phoneVerified:false,registrationStep:'phone_verification_pending',displayName:'Alumno'});assert.equal(r.status,200,r.body);const p=await req('PATCH','progress/'+uid,'owner',{userId:uid,overall:0});assert.equal(p.status,200,p.body);}const i=await req('PATCH','phoneIndex/test-phone','owner',{ownerUid:a});assert.equal(i.status,200,i.body);
await check('Visitante denegado','GET','users/'+a,null);
await check('Perfil propio','GET','users/'+a,a,undefined,undefined,200);
await check('Perfil ajeno denegado','GET','users/'+b,a);
await check('Escritura ajena denegada','PATCH','users/'+b,a,{displayName:'Cambio'},'displayName');
await check('Autoasignacion ADMIN denegada','PATCH','users/'+a,a,{role:'ADMIN'},'role');
await check('Falsificacion telefono denegada','PATCH','users/'+a,a,{phoneVerified:true},'phoneVerified');
await check('phoneIndex denegado','GET','phoneIndex/test-phone',a);
await check('Progreso propio permitido','PATCH','progress/'+a,a,{overall:1},'overall',200);
await check('Progreso ajeno denegado','PATCH','progress/'+b,a,{overall:1},'overall');
await check('Borrado ajeno denegado','DELETE','users/'+b,a);
console.log(`${passed}/10 pruebas superadas`);
})().catch(e=>{console.error(e);process.exitCode=1;});
