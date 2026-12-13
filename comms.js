// Salle Fresque du Sol : discussion écrite, notes vocales, micro en direct, main levée.
(function(){
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']},
 {urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}];
const MAXVN=60;

const css=`
.cbtn{background:var(--chrome2);color:#fff;position:relative}
header.bar button{padding:6px 11px;min-height:40px}
.cbtn.on{background:#43a047}.cbtn.hand.on{background:#f39200;color:#2b1300}
.cbtn .badge{position:absolute;top:-6px;right:-6px;background:#e53935;color:#fff;border-radius:999px;font-size:12px;min-width:20px;height:20px;line-height:20px;padding:0 5px}
#chat{position:fixed;top:60px;right:0;bottom:118px;width:min(380px,100vw);background:var(--panel);color:var(--ink);border-inline-start:2px solid var(--line);box-shadow:-8px 0 24px rgba(0,0,0,.25);z-index:60;display:grid;grid-template-rows:auto minmax(0,1fr) auto}
#chat header{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:2px solid var(--line)}
#chat header h3{margin:0;flex:1;font-size:18px}
#chat .hands{padding:8px 12px;border-bottom:2px solid var(--line);font-size:14px;display:grid;gap:6px}
#chat .hands:empty{display:none}
#chat .hands .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#chat .hands button{min-height:34px;padding:4px 10px;font-size:14px}
#clog{overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.msg{background:var(--paper);color:#2b1c14;border-radius:12px;padding:8px 10px;max-width:92%;border:1px solid var(--line);overflow-wrap:anywhere}
.msg.me{align-self:flex-end;background:#fff3e0}
.msg b{font-size:13px}.msg small{color:#8a7466;font-size:11px;margin-inline-start:6px}
.msg audio{width:230px;max-width:100%;margin-top:4px;display:block}
.msg.sys{align-self:center;background:transparent;border:0;color:var(--mute);font-size:13px;text-align:center}
#cform{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px;padding:10px;border-top:2px solid var(--line)}
#cform input{min-height:44px}
#cform .rec{background:#fff;color:#2b1c14;border:2px solid var(--line);min-width:48px}
#cform .rec.on{background:#e53935;color:#fff;border-color:#e53935}
#recbar{grid-column:1/-1;font-size:13px;color:#e53935;font-weight:800}
.speakbanner{position:fixed;left:50%;transform:translateX(-50%);top:70px;z-index:120;background:#43a047;color:#fff;padding:12px 18px;border-radius:14px;font-weight:800;box-shadow:0 10px 30px rgba(0,0,0,.35);display:flex;gap:10px;align-items:center;max-width:92vw}
.speakbanner button{background:#fff;color:#2b1c14;min-height:38px}
@media(max-width:900px){#chat{top:auto;height:62vh;bottom:96px}}
`;
window.initComms=function(ctx){
 if(window.__comms)return;window.__comms=true;
 const {r,me,toast,esc,pm}=ctx;const self=r.selfId;const A=me.role==='a';
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const K='fds-chat-'+ctx.roomName;
 let log=[];try{log=JSON.parse(localStorage.getItem(K)||'[]').filter(m=>m&&m.id)}catch(e){}
 const seen=new Set(log.map(m=>m.id));const vnUrl={};
 const saveLog=()=>{try{localStorage.setItem(K,JSON.stringify(log.slice(-150)))}catch(e){}};
 let open=false,unread=0;
 const nameOf=pid=>{const p=pm[pid];return p&&p.presence&&p.presence.n||'Quelqu\'un'};
 const t=ts=>new Date(ts).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});

 // ---------- boutons de la barre du haut ----------
 const bar=document.querySelector('header.bar'),help=document.getElementById('help');
 const mk=(cls,html,title)=>{const b=document.createElement('button');b.className='cbtn '+cls;b.innerHTML=html;b.title=title;b.setAttribute('aria-label',title);bar.insertBefore(b,help);return b};
 const bMic=mk('mic','🎙️ Micro','Ouvrir ou couper mon micro');
 const bHand=mk('hand','✋ Main','Lever ou baisser la main');
 const bChat=mk('chatb','💬 Discussion <span class="badge" hidden>0</span>','Ouvrir la discussion');
 const bSound=mk('sound','🔊 Activer le son','Activer le son des autres');bSound.hidden=true;

 // ---------- panneau discussion ----------
 const box=document.createElement('section');box.id='chat';box.hidden=true;box.setAttribute('aria-label','Discussion');
 box.innerHTML=`<header><h3>Discussion de la salle</h3>${A?'<button class="alt" id="cmute" style="min-height:36px;padding:4px 10px;font-size:14px">Couper tous les micros</button>':''}<button class="alt" id="cclose" aria-label="Fermer" style="min-height:36px;padding:4px 12px">✕</button></header>
 <div class="hands" id="chands"></div><div id="clog" aria-live="polite"></div>
 <form id="cform"><button type="button" class="rec" id="crec" title="Enregistrer une note vocale (cliquer pour démarrer, recliquer pour envoyer)" aria-label="Note vocale">🎤</button><input id="cin" maxlength="500" autocomplete="off" placeholder="Écrire un message…" aria-label="Message"><button type="submit">Envoyer</button><div id="recbar" hidden></div></form>`;
 document.body.appendChild(box);
 const clog=box.querySelector('#clog'),cin=box.querySelector('#cin');
 const place=()=>{if(innerWidth>900){const h=document.querySelector('header.bar').getBoundingClientRect().bottom;box.style.top=Math.round(h)+'px'}else box.style.top=''};addEventListener('resize',place);
 const setOpen=v=>{open=v;box.hidden=!v;place();if(v){unread=0;badge();clog.scrollTop=clog.scrollHeight;setTimeout(()=>cin.focus(),50)}};
 const badge=()=>{const b=bChat.querySelector('.badge');b.hidden=!unread;b.textContent=unread>99?'99+':unread};
 bChat.onclick=()=>setOpen(!open);box.querySelector('#cclose').onclick=()=>setOpen(false);

 function line(m){const d=document.createElement('div');
  if(m.k==='sys'){d.className='msg sys';d.textContent=m.t;return d}
  d.className='msg'+(m.by===me.name?' me':'');
  const head=`<b style="color:${esc(/^#[0-9a-f]{3,8}$/i.test(m.c||'')?m.c:'#2b1c14')}">${esc(m.by)}</b><small>${t(m.ts)}</small>`;
  if(m.k==='vn'){const u=vnUrl[m.id];d.innerHTML=head+(u?`<audio controls preload="metadata" src="${u}"></audio>`:`<div class="small">🎤 Note vocale de ${Math.round(m.dur||0)} s (plus disponible après actualisation)</div>`)}
  else d.innerHTML=head+`<div>${esc(m.t)}</div>`;
  return d}
 function renderLog(){clog.innerHTML='';if(!log.length)clog.appendChild(line({k:'sys',t:'Écrivez un message, ou touchez 🎤 pour laisser une note vocale.'}));log.forEach(m=>clog.appendChild(line(m)));clog.scrollTop=clog.scrollHeight}
 function add(m,remote){if(!m||!m.id||seen.has(m.id))return;seen.add(m.id);log.push(m);log.sort((a,b)=>a.ts-b.ts);if(log.length>150)log=log.slice(-150);saveLog();renderLog();
  if(remote&&!open){unread++;badge();toast(m.by+' : '+(m.k==='vn'?'🎤 note vocale':String(m.t).slice(0,80)))}}
 renderLog();badge();

 const [sMsg,gMsg]=r.makeAction('chat');const [sLog,gLog]=r.makeAction('chatlog');
 gMsg(m=>{if(m&&typeof m.t==='string'&&typeof m.by==='string')add({id:String(m.id),k:'t',by:m.by.slice(0,24),c:m.c,t:m.t.slice(0,500),ts:+m.ts||Date.now()},true)});
 gLog(arr=>{if(!Array.isArray(arr))return;for(const m of arr.slice(-80))if(m&&m.k==='t'&&typeof m.t==='string')add({id:String(m.id),k:'t',by:String(m.by).slice(0,24),c:m.c,t:m.t.slice(0,500),ts:+m.ts||0},false)});
 r.onPeerJoin(pid=>{const txt=log.filter(m=>m.k==='t').slice(-80);if(txt.length)sLog(txt,pid)});
 box.querySelector('#cform').onsubmit=e=>{e.preventDefault();const v=cin.value.trim();if(!v)return;const m={id:self+Date.now().toString(36),k:'t',by:me.name,c:me.color,t:v.slice(0,500),ts:Date.now()};sMsg(m);add(m,false);cin.value=''};

 // ---------- notes vocales ----------
 const [sVn,gVn]=r.makeAction('vn');const parts={};
 gVn(p=>{if(!p||typeof p.v!=='string'||typeof p.b!=='string'||!(p.n>0&&p.n<200))return;const o=parts[p.v]=parts[p.v]||{a:[],got:0};if(o.a[p.i]==null){o.a[p.i]=p.b;o.got++}
  if(o.got===p.n){delete parts[p.v];try{const bin=atob(o.a.join(''));const u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
   const mime=/^audio\/[a-z0-9.;=, -]+$/i.test(p.mime||'')?p.mime:'audio/webm';vnUrl[p.v]=URL.createObjectURL(new Blob([u8],{type:mime}));
   add({id:p.v,k:'vn',by:String(p.by).slice(0,24),c:p.c,dur:+p.dur||0,ts:+p.ts||Date.now()},true)}catch(e){}}});
 let rec=null,recT=null,recStart=0;const bRec=box.querySelector('#crec'),recbar=box.querySelector('#recbar');
 async function startRec(){let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){toast("Micro refusé : autorisez le micro pour ce site dans le navigateur.");return}
  const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||'';
  try{rec=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:24000}:{})}catch(e){toast("Votre navigateur ne sait pas enregistrer de note vocale.");stream.getTracks().forEach(t=>t.stop());return}
  const chunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  rec.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());clearInterval(recT);recbar.hidden=true;bRec.classList.remove('on');bRec.textContent='🎤';
   const dur=(Date.now()-recStart)/1000;const cancel=rec._cancel;rec=null;if(cancel||dur<0.8||!chunks.length)return;
   const blob=new Blob(chunks,{type:chunks[0].type||mime||'audio/webm'});
   const b64=await new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]||'');fr.readAsDataURL(blob)});
   const v=self+'v'+Date.now().toString(36),SZ=16000,n=Math.ceil(b64.length/SZ),ts=Date.now();
   for(let i=0;i<n;i++){sVn({v,i,n,b:b64.slice(i*SZ,(i+1)*SZ),mime:blob.type,dur,by:me.name,c:me.color,ts});if(i%4===3)await new Promise(r=>setTimeout(r,60))}
   vnUrl[v]=URL.createObjectURL(blob);add({id:v,k:'vn',by:me.name,c:me.color,dur,ts},false)};
  rec.start(500);recStart=Date.now();bRec.classList.add('on');bRec.textContent='⏹';recbar.hidden=false;
  const tick=()=>{const s=Math.floor((Date.now()-recStart)/1000);recbar.textContent=`● Enregistrement ${s} s / ${MAXVN} s : touchez ⏹ pour envoyer`;if(s>=MAXVN)rec&&rec.stop()};tick();recT=setInterval(tick,500)}
 bRec.onclick=()=>{if(rec){rec.stop()}else startRec()};

 // ---------- main levée ----------
 const setHand=v=>{bHand.classList.toggle('on',v);bHand.innerHTML=v?'✋ Main levée':'✋ Main';ctx.pres({h:v?Date.now():0});ctx.renderPeers();renderHands()};
 bHand.onclick=()=>setHand(!ctx.myPres.h);
 const [sCtl,gCtl]=r.makeAction('ctl');
 function renderHands(){const el=box.querySelector('#chands');const hs=[];for(const pid in pm){const p=pm[pid].presence||{};if(p.h)hs.push({pid,n:p.n,h:p.h})}if(ctx.myPres.h)hs.push({pid:self,n:me.name,h:ctx.myPres.h});hs.sort((a,b)=>a.h-b.h);
  el.innerHTML=hs.length?`<b>✋ Mains levées (ordre d'arrivée)</b>`+hs.map(x=>`<div class="row"><span>${esc(x.n)}</span>${A&&x.pid!==self?`<button data-speak="${esc(x.pid)}">Donner la parole</button>`:''}</div>`).join(''):'';
  el.querySelectorAll('[data-speak]').forEach(b=>b.onclick=()=>{sCtl({k:'speak'},b.dataset.speak);sMsg(sys(`${me.name} donne la parole à ${nameOf(b.dataset.speak)}.`))})}
 const sys=t=>{const m={id:self+Date.now().toString(36)+Math.random().toString(36).slice(2,5),k:'t',by:'Salle',c:'#6f5b50',t,ts:Date.now()};add(m,false);return m};
 setInterval(renderHands,1500);
 gCtl((m,pid)=>{if(!m)return;const from=pm[pid]&&pm[pid].presence;if(!from||from.r!=='a')return;
  if(m.k==='speak'){setHand(false);const d=document.createElement('div');d.className='speakbanner';d.innerHTML=`<span>🎙️ L'animateur vous donne la parole</span>`;const b=document.createElement('button');b.textContent=micOn?'Votre micro est ouvert':'Ouvrir mon micro';b.onclick=()=>{if(!micOn)toggleMic();d.remove()};d.appendChild(b);document.body.appendChild(d);setTimeout(()=>d.remove(),15000)}
  if(m.k==='muteall'&&micOn){toggleMic();toast("L'animateur a coupé les micros.")}
  if(m.k==='lowerall')setHand(false)});
 if(A){box.querySelector('#cmute').onclick=()=>{sCtl({k:'muteall'});sCtl({k:'lowerall'});toast('Micros coupés et mains baissées pour tous.')}}

 // ---------- micro en direct (audio pair-à-pair, signalisation par le relais) ----------
 const [sRtc,gRtc]=r.makeAction('rtc');const pcs={},audios={};let micStream=null,micTrack=null,micOn=false;
 function needSound(){bSound.hidden=false}
 bSound.onclick=()=>{Object.values(audios).forEach(a=>a.play().catch(()=>{}));bSound.hidden=true};
 function mkPc(pid,init){if(pcs[pid])return pcs[pid];const pc=new RTCPeerConnection({iceServers:ICE});const o={pc,pid,sender:null,makingOffer:false,polite:self>pid};pcs[pid]=o;
  if(init){const tr=pc.addTransceiver('audio',{direction:'sendrecv'});o.sender=tr.sender;if(micTrack)tr.sender.replaceTrack(micTrack)}
  pc.onicecandidate=e=>{if(e.candidate)sRtc({c:e.candidate.toJSON()},pid)};
  pc.ontrack=e=>{let a=audios[pid];if(!a){a=document.createElement('audio');a.autoplay=true;a.setAttribute('playsinline','');audios[pid]=a;document.body.appendChild(a)}a.srcObject=e.streams[0]||new MediaStream([e.track]);a.play().catch(needSound)};
  pc.onnegotiationneeded=async()=>{try{o.makingOffer=true;await pc.setLocalDescription();sRtc({d:pc.localDescription.toJSON()},pid)}catch(e){}finally{o.makingOffer=false}};
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'){try{pc.restartIce()}catch(e){}}};
  return o}
 function closePc(pid){const o=pcs[pid];if(o){try{o.pc.close()}catch(e){}delete pcs[pid]}const a=audios[pid];if(a){a.remove();delete audios[pid]}}
 gRtc(async(m,pid)=>{if(!m)return;const o=mkPc(pid,false),pc=o.pc;try{
  if(m.d&&typeof m.d.type==='string'){const coll=m.d.type==='offer'&&(o.makingOffer||pc.signalingState!=='stable');if(coll&&!o.polite)return;
   await pc.setRemoteDescription(m.d);if(o.q){for(const c of o.q.splice(0))try{await pc.addIceCandidate(c)}catch(e){}}
   if(m.d.type==='offer'){const tr=pc.getTransceivers().find(x=>x.receiver.track&&x.receiver.track.kind==='audio');if(tr&&!o.sender){tr.direction='sendrecv';o.sender=tr.sender;if(micTrack)await tr.sender.replaceTrack(micTrack)}
    await pc.setLocalDescription();sRtc({d:pc.localDescription.toJSON()},pid)}}
  else if(m.c){if(!pc.remoteDescription){(o.q=o.q||[]).push(m.c);return}try{await pc.addIceCandidate(m.c)}catch(e){}}}catch(e){}});
 const connectTo=pid=>{if(self<pid&&!pcs[pid])mkPc(pid,true)};
 r.onPeerJoin(pid=>setTimeout(()=>connectTo(pid),400));
 r.onPeerLeave(closePc);
 setInterval(()=>{for(const pid in pm)connectTo(pid)},5000);
 async function toggleMic(){
  if(!micOn){if(!micStream){try{micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){toast("Micro refusé : autorisez le micro pour ce site dans le navigateur.");return}
    micTrack=micStream.getAudioTracks()[0];for(const pid in pcs){const s=pcs[pid].sender;if(s)s.replaceTrack(micTrack).catch(()=>{})}}
   micTrack.enabled=true;micOn=true}
  else{if(micTrack)micTrack.enabled=false;micOn=false}
  bMic.classList.toggle('on',micOn);bMic.innerHTML=micOn?'🎙️ Micro ouvert':'🎙️ Micro';ctx.pres({m:micOn});ctx.renderPeers();
  Object.values(audios).forEach(a=>a.play().catch(()=>{}))}
 bMic.onclick=toggleMic;
 window.__fdsDebug={pcs,audios,log:()=>log};
};
})();
