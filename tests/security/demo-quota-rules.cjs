const assert=require('node:assert/strict');
const host=process.env.FIRESTORE_EMULATOR_HOST;
if(!['127.0.0.1:8089','localhost:8089'].includes(host))throw Error('Solo emulador local 8089');
const base='http://'+host+'/v1/projects/demo-academia/databases/(default)/documents/progress/';
const enc=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
const uid='quota-student-'+Date.now();
const time=Math.floor(Date.now()/1000);
const token=enc({alg:'none',typ:'JWT'})+'.'+enc({sub:uid,user_id:uid,aud:'demo-academia',iss:'https://securetoken.google.com/demo-academia',iat:time,exp:time+3600,firebase:{sign_in_provider:'password'}})+'.';
const num=n=>({integerValue:String(n)}), str=stringValue=>({stringValue}),map=fields=>({mapValue:{fields}});
const ids=(...a)=>({arrayValue:{values:a.map(str)}});
let passed=0;
async function check(label,fields,mask,expected,owner=false,method='PATCH'){
 const r=await fetch(base+uid+(mask?'?updateMask.fieldPaths='+encodeURIComponent(mask):''),{
  method,headers:{Authorization:'Bearer '+(owner?'owner':token),'Content-Type':'application/json'},
  ...(method==='PATCH'?{body:JSON.stringify({fields})}:{})
 });
 const body=await r.text();assert.equal(r.status,expected,label+': '+body);console.log('OK '+label);passed++;
}
(async()=>{
 await check('No puede crear cupo consumido',{userId:str(uid),callejero:map({demoAttempts:num(1)})},null,403);
 await check('Creacion inicial con cero',{userId:str(uid),callejero:map({demoAttempts:num(0),attempts:num(0)}),simulador:map({demoAttempts:num(0)})},null,200);
 await check('No puede incrementar Callejero',{callejero:map({demoAttempts:num(1)})},'callejero.demoAttempts',403);
 await check('No puede incrementar Simulador',{simulador:map({demoAttempts:num(1)})},'simulador.demoAttempts',403);
 await check('No puede inventar identificadores',{callejero:map({demoManualIds:ids('fake')})},'callejero.demoManualIds',403);
 await check('Servidor conserva progreso e instala cupo',{userId:str(uid),callejero:map({demoAttempts:num(2),demoManualIds:ids('a','b'),attempts:num(0),lastDemoAt:{timestampValue:'2026-01-01T00:00:00Z'}}),simulador:map({demoAttempts:num(1),demoAttemptIds:ids('c')})},null,200,true);
 await check('No puede reiniciar cupo',{callejero:map({demoAttempts:num(0)})},'callejero.demoAttempts',403);
 await check('No puede borrar mapa',{},'callejero',403);
 await check('No puede sustituir IDs',{simulador:map({demoAttemptIds:ids('fake')})},'simulador.demoAttemptIds',403);
 await check('No puede alterar fecha',{callejero:map({lastDemoAt:{timestampValue:'2026-02-01T00:00:00Z'}})},'callejero.lastDemoAt',403);
 await check('Progreso PRO normal permitido',{callejero:map({attempts:num(9)})},'callejero.attempts',200);
 await check('Lectura propia permitida',null,null,200,false,'GET');
 console.log(passed+'/12 pruebas de cupos superadas');
})().catch(e=>{console.error(e);process.exitCode=1;});
