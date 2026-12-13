/* Salle Fresque du Sol : son.
   Micro en direct transmis par les relais (pas de connexion directe entre appareils, donc
   aucun blocage par les box ou les réseaux 4G). Son compressé en G.711 µ-law à 12 kHz,
   paquets de 200 ms, détection de voix (on n'envoie rien pendant les silences),
   anti-écho simple (on n'envoie pas le son des haut-parleurs quand quelqu'un d'autre parle). */
(function(){
const RATE=12000,FRAME=2400,VAD=0.012,HANG=600;
let ctx=null,outGain=null;
function audio(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;ctx=new C();outGain=ctx.createGain();outGain.gain.value=1;outGain.connect(ctx.destination)}return ctx}
const lockFns=[];
function running(){return ctx&&ctx.state==='running'}
function unlock(){const c=audio();if(c.state!=='running')c.resume().then(()=>lockFns.forEach(f=>f(true))).catch(()=>{});else lockFns.forEach(f=>f(true))}
['pointerdown','keydown','touchend'].forEach(e=>addEventListener(e,unlock,{passive:true,capture:true}));
function beep(f,d,v){try{const c=audio();if(c.state!=='running')return;const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f||880;g.gain.setValueAtTime(v||0.07,c.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+(d||0.15));o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+(d||0.15))}catch(e){}}
// ---- G.711 µ-law
const DEC=new Float32Array(256);
for(let i=0;i<256;i++){const u=~i&0xff,sign=u&0x80,ex=(u>>4)&7,ma=u&0x0f;let s=((ma<<3)+0x84)<<ex;s-=0x84;DEC[i]=(sign?-s:s)/32768}
function enc(x){let s=Math.round(Math.max(-1,Math.min(1,x))*32767);const sign=(s>>8)&0x80;if(sign)s=-s;if(s>32635)s=32635;s+=0x84;const t=(s>>7)&0xff;const ex=t<2?0:Math.floor(Math.log2(t));const ma=(s>>(ex+3))&0x0f;return ~(sign|(ex<<4)|ma)&0xff}
function b64(u8){let s='';for(let i=0;i<u8.length;i+=4096)s+=String.fromCharCode.apply(null,u8.subarray(i,i+4096));return btoa(s)}

function create(net,hooks){
 const [sAu,gAu]=net.fast('au');
 let stream=null,src=null,node=null,sink=null,on=false,seq=0,acc=new Float32Array(0),lastVoice=0,remoteUntil=0,myLevel=0,sending=false;
 const talk={};const play={};
 function pushIn(ch){const n=new Float32Array(acc.length+ch.length);n.set(acc);n.set(ch,acc.length);acc=n;
  const ratio=ctx.sampleRate/RATE,need=Math.ceil(FRAME*ratio)+2;
  while(acc.length>=need){const out=new Float32Array(FRAME);let sum=0;const half=ratio/2;
   for(let k=0;k<FRAME;k++){const c=k*ratio;const a=Math.max(0,Math.floor(c-half)),b=Math.min(acc.length-1,Math.floor(c+half));let v=0;for(let j=a;j<=b;j++)v+=acc[j];v/=(b-a+1);out[k]=v;sum+=v*v}
   acc=acc.slice(Math.floor(FRAME*ratio));frame(out,Math.sqrt(sum/FRAME))}}
 function frame(out,rms){myLevel=rms;if(!on)return;const now=Date.now();
  const echoRisk=now<remoteUntil;if(rms>(echoRisk?VAD*4:VAD))lastVoice=now;
  sending=now-lastVoice<HANG;if(!sending)return;
  const u=new Uint8Array(FRAME);for(let i=0;i<FRAME;i++)u[i]=enc(out[i]*1.4);
  sAu({s:seq++,b:b64(u)})}
 async function start(){
  try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}})}
  catch(e){hooks.toast(e&&e.name==='NotAllowedError'?"Micro refusé : touchez le cadenas à côté de l'adresse du site et autorisez le micro.":"Aucun micro disponible sur cet appareil.");return false}
  const c=audio();try{await c.resume()}catch(e){}
  src=c.createMediaStreamSource(stream);sink=c.createGain();sink.gain.value=0;sink.connect(c.destination);
  try{if(!c.audioWorklet)throw 0;const code="class P extends AudioWorkletProcessor{process(i){const c=i[0]&&i[0][0];if(c)this.port.postMessage(c.slice(0));return true}}registerProcessor('fds-cap',P)";
   await c.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'application/javascript'})));
   node=new AudioWorkletNode(c,'fds-cap');node.port.onmessage=e=>pushIn(e.data)}
  catch(e){node=c.createScriptProcessor(2048,1,1);node.onaudioprocess=e=>pushIn(e.inputBuffer.getChannelData(0).slice(0))}
  src.connect(node);node.connect(sink);return true}
 function stop(){try{src&&src.disconnect();node&&node.disconnect();sink&&sink.disconnect()}catch(e){}if(stream)stream.getTracks().forEach(t=>t.stop());stream=src=node=sink=null;acc=new Float32Array(0);sending=false}
 async function setMic(v){if(v===on)return on;if(v){if(!(await start()))return false;on=true}else{on=false;stop()}hooks.onMic(on);return on}
 gAu((d,pid)=>{if(!d||typeof d.b!=='string'||d.b.length>6000)return;talk[pid]=Date.now();remoteUntil=Date.now()+350;
  if(!running()){hooks.needSound();return}
  const bin=atob(d.b),n=bin.length;const buf=ctx.createBuffer(1,n,RATE);const ch=buf.getChannelData(0);for(let i=0;i<n;i++)ch[i]=DEC[bin.charCodeAt(i)];
  const st=play[pid]||(play[pid]={next:0});const now=ctx.currentTime;if(st.next<now+0.04||st.next>now+1.5)st.next=now+0.25;
  const s=ctx.createBufferSource();s.buffer=buf;s.connect(outGain);s.start(st.next);st.next+=buf.duration;st.count=(st.count||0)+1});
 return{
  setMic,toggle:()=>setMic(!on),isOn:()=>on,
  talking:pid=>pid==='me'?(on&&sending):Date.now()-(talk[pid]||0)<450,
  level:()=>myLevel,stats:()=>({play:Object.fromEntries(Object.entries(play).map(([k,v])=>[k,v.count||0])),seq})
 }}
window.SalleSon={audio,unlock,running,beep,create,onUnlock:f=>lockFns.push(f)};
})();
