/* Salle Fresque du Sol : couche réseau.
   Tous les échanges passent par trois relais MQTT publics (WebSocket sécurisé), en parallèle :
   si un relais tombe, les deux autres prennent le relais. Les messages sont dédoublonnés.
   Les données à garder (état de la table, discussion, statut de la session) sont publiées
   en « retained » : le relais les mémorise et les renvoie à toute personne qui arrive. */
(function(){
const q=new URLSearchParams(location.search).get('broker');
const BROKERS=q?q.split(','):['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const APP='dusol-fresque-sol-2026/v2';
const LEAVE_MS=45000;
function join(room){
 const id=Math.random().toString(36).slice(2,10)+Date.now().toString(36);
 const base=APP+'/'+String(room).replace(/[#+\/\s]/g,'-');
 const h={},keepH={},seen=new Map(),peers=new Map(),pjs=[],pls=[],sts=[],lastKept={};
 let seq=0;const clients=[];
 const deliver=m=>{if(!m||typeof m!=='object'||m.from===id||typeof m.from!=='string')return;if(m.to&&m.to!==id)return;
  if(m.mid){if(seen.has(m.mid))return;seen.set(m.mid,Date.now());if(seen.size>5000){const cut=Date.now()-120000;for(const [k,t] of seen)if(t<cut)seen.delete(k)}}
  const fresh=!peers.has(m.from);peers.set(m.from,Date.now());
  if(m.k==='__bye'){if(!fresh){peers.delete(m.from);pls.forEach(f=>f(m.from))}else peers.delete(m.from);return}
  if(fresh){pjs.forEach(f=>f(m.from));send('__hi',{},m.from)}
  if(m.k==='__hi')return;
  const f=h[m.k];if(f)try{f(m.d,m.from)}catch(e){console.warn(e)}};
 const live=()=>clients.filter(c=>c.connected);
 function send(k,d,to,fast){const s=JSON.stringify({k,d,from:id,to:to||undefined,mid:id+'.'+(seq++)});const cs=live();
  for(const c of (fast?cs.slice(0,2):cs))c.publish(base+'/m',s,{qos:0})}
 const status=()=>{const n=live().length;sts.forEach(f=>f(n,BROKERS.length))};
 BROKERS.forEach((url,i)=>{try{
  const c=mqtt.connect(url,{clientId:'fds_'+id+'_'+i,reconnectPeriod:2500,connectTimeout:9000,clean:true,keepalive:25,resubscribe:true});
  c.on('connect',()=>{c.subscribe([base+'/m',base+'/k/+'],{qos:0});send('__hi',{});status()});
  c.on('close',status);c.on('offline',status);c.on('error',()=>{});
  c.on('message',(t,buf)=>{let m;try{m=JSON.parse(buf.toString())}catch(e){return}
   if(t.startsWith(base+'/k/')){const n=t.slice(base.length+3);const f=keepH[n];if(f&&m&&typeof m==='object')try{f(m.d)}catch(e){console.warn(e)}return}
   deliver(m)});
  clients.push(c)}catch(e){}});
 const tick=setInterval(()=>{const now=Date.now();for(const [p,t] of peers)if(now-t>LEAVE_MS){peers.delete(p);pls.forEach(f=>f(p))}},5000);
 return{
  selfId:id,
  action:k=>[(d,to)=>send(k,d,to,false),f=>{h[k]=f}],
  fast:k=>[(d)=>send(k,d,null,true),f=>{h[k]=f}],
  onPeerJoin:f=>pjs.push(f),onPeerLeave:f=>pls.push(f),onStatus:f=>{sts.push(f);status()},
  lastSeen:pid=>peers.get(pid)||0,
  connected:()=>live().length,
  // mémoire côté relais : null efface
  keep:(name,d)=>{const s=d==null?'':JSON.stringify({d});if(lastKept[name]===s)return;if(s)lastKept[name]=s;else delete lastKept[name];
   for(const c of live())c.publish(base+'/k/'+name,s,{qos:0,retain:true})},
  onKeep:(name,f)=>{keepH[name]=f},
  leave(){try{send('__bye',{})}catch(e){}clearInterval(tick);setTimeout(()=>clients.forEach(c=>{try{c.end(true)}catch(e){}}),250)}
 }}
window.SalleNet={join};
})();
