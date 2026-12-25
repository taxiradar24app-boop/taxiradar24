export const duration = 600000;
const text = v => String(v ?? "").trim().replace(/\s+/g," ");
export function bank(data) {
  const unique = new Map(), conflicts = new Set();
  for (const x of Array.isArray(data) ? data : data?.items || []) {
    if (!x || ![x.nombre,x.numero,x.plano_num,x.plano_letra,x.plano_numero].every(v=>text(v))) continue;
    const tipo=text(x.tipo), nombre=text(x.nombre);
    const street=(nombre.toLowerCase().startsWith(tipo.toLowerCase()+" ") ? nombre : text(tipo+" "+nombre));
    const label=street+", "+text(x.numero);
    const key=label.normalize("NFC").toLowerCase();
    const solution=text(x.plano_num)+" – "+text(x.plano_letra).toUpperCase()+text(x.plano_numero);
    if(unique.has(key) && unique.get(key).solution!==solution) conflicts.add(key);
    unique.set(key,{label,key,solution});
  }
  for(const key of conflicts) unique.delete(key);
  return [...unique.values()];
}
export function draw(pool,previous=[],random=Math.random,count=10) {
  if(count<1||count>10||pool.length<count) throw Error("Faltan direcciones válidas");
  const a=pool.slice();
  for(let i=0;i<count;i++){
    const j=i+Math.floor(random()*(a.length-i));
    [a[i],a[j]]=[a[j],a[i]];
  }
  if(a.length>count && a.slice(0,count).every(x=>previous.includes(x.key))) a[count-1]=a[count];
  return a.slice(0,count);
}
export function time(s,now) {
  const used=Math.min(duration,Math.max(0,(s.end??now)-s.start));
  const left=Math.ceil((duration-used)/1000);
  return {left,seconds:600-left,done:s.end!=null||left===0,color:left<=60?"#ff8b89":left<=180?"#ffbe73":"#70ddb8"};
}
export const close=(s,now)=>s.end!=null?s:{...s,end:Math.min(s.start+duration,Math.max(s.start,now))};
export const format=n=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,"0")).join(":");
