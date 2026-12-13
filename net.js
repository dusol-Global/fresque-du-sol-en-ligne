// Salle Fresque du Sol : transport multijoueur par relais MQTT publics (WebSocket).
// Tous les messages passent par des relais : ça marche aussi en 4G et derrière les box.
(function(){
const q=new URLSearchParams(location.search).get('broker');
const BROKERS=q?[q]:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const APP='dusol-fresque-sol-2026';
function joinRoom(cfg,room){
 const id=Math.random().toString(36).slice(2,10)+Date.now().toString(36);
 const base=APP+'/'+String(room).replace(/[#+\/]/g,'-');
 const h={},seen=new Map(),peers=new Map();const pjs=[],pls=[];const pj=x=>pjs.forEach(f=>f(x)),pl=x=>pls.forEach(f=>f(x));let onState=null,onStatus=()=>{};
 let seq=0,lastState=null;const clients=[];
 const deliver=(m)=>{if(!m||m.from===id)return;if(m.to&&m.to!==id)return;
  if(m.mid){if(seen.has(m.mid))return;seen.set(m.mid,Date.now());if(seen.size>3000){const cut=Date.now()-60000;for(const [k,t] of seen)if(t<cut)seen.delete(k)}}
  const fresh=!peers.has(m.from);peers.set(m.from,Date.now());
  if(fresh){pj(m.from);if(m.k!=='__bye')send('__hi',{},m.from)}
  if(m.k==='__bye'){peers.delete(m.from);pl(m.from);return}
  if(m.k==='__hi')return;
  h[m.k]&&h[m.k](m.d,m.from)};
 const send=(k,d,to)=>{const m={k,d,from:id,to:to||undefined,mid:id+'.'+(seq++)};const s=JSON.stringify(m);
  for(const c of clients)if(c.connected)c.publish(base+'/m',s,{qos:0})};
 const status=()=>onStatus(clients.filter(c=>c.connected).length,BROKERS.length);
 for(const url of BROKERS){try{
  const c=mqtt.connect(url,{clientId:'fds_'+id+'_'+clients.length,reconnectPeriod:3000,connectTimeout:8000,clean:true,keepalive:30});
  c.on('connect',()=>{c.subscribe([base+'/m',base+'/state']);send('__hi',{});status()});
  c.on('close',status);c.on('error',()=>{});
  c.on('message',(t,buf)=>{let m;try{m=JSON.parse(buf.toString())}catch(e){return}
   if(t===base+'/state'){if(onState&&m&&m.d)onState(m.d);return}deliver(m)});
  clients.push(c)}catch(e){}}
 setInterval(()=>{const now=Date.now();for(const [p,t] of peers)if(now-t>20000){peers.delete(p);pl(p)}},5000);
 return{
  makeAction:k=>[(d,to)=>send(k,JSON.parse(JSON.stringify(d)),to),f=>{h[k]=f}],
  selfId:id,onPeerJoin:f=>{pjs.push(f)},onPeerLeave:f=>{pls.push(f)},
  onStatus:f=>{onStatus=f;status()},
  // état complet gardé par le relais pour ceux qui arrivent quand la salle est vide
  saveState:(d)=>{const s=JSON.stringify({d});if(s===lastState)return;lastState=s;for(const c of clients)if(c.connected)c.publish(base+'/state',s,{qos:0,retain:true})},
  onSavedState:f=>{onState=f},
  leave(){send('__bye',{});setTimeout(()=>clients.forEach(c=>c.end(true)),200)}
 }}
window.SalleNet={joinRoom};
})();
