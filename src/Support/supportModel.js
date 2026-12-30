export const categories=[
  {id:"registro",label:"Registro y acceso"},
  {id:"pagos",label:"Pagos y suscripciones"},
  {id:"incidencia",label:"Incidencia técnica"},
  {id:"reclamacion",label:"Reclamación"},
  {id:"otros",label:"Otra consulta administrativa"}
];
export function canUseStudentSupport(user, profile) {
  if(!user?.uid || user.isAnonymous || !profile)return false;
  if(profile.uid && profile.uid!==user.uid)return false;
  return user.emailVerified===true || (typeof user.phoneNumber==="string" && /^\+[1-9]\d{1,14}$/.test(user.phoneNumber));
}
export function mergeMessages(current, incoming){
  const indexed=new Map(current.map(m=>[m.id,m]));
  for(const m of incoming)indexed.set(m.id,m);
  return [...indexed.values()].sort((a,b)=>a.id-b.id);
}
export function badgeText(n){return Number.isSafeInteger(n)&&n>0?(n>99?"99+":String(n)):"";}
