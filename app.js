/* Salle Fresque du Sol en ligne · DuSol Togo. Cartes : La Fresque du Sol, © ADEME, CC BY-NC-ND 3.0 FR. */
'use strict';
{
const KIND={c:'Composante',f:'Fonction écologique',s:'Service écosystémique',m:'Menace'};
const KCOL={c:'#6cc04a',f:'#a88b5e',s:'#f39200',m:'#4b2a6b'};
const CARD={};DATA.cards.forEach(c=>CARD[c.id]=c);
const ACTS=[['a-maison','À la maison'],['a-connaitre','Connaître et faire connaître les sols'],['a-cooperer','Coopérer'],['a-pratiques','Développer des pratiques agricoles et sylvicoles durables'],['a-politiques','Encourager des politiques publiques de préservation des sols'],['a-legiferer','Légiférer'],['a-observer','Observer et apprendre à observer'],['a-artif',"Limiter l'artificialisation des sols"]];
const ROLES=[['r-chercheur','Enseignant·e chercheur·se'],['r-agriculteur','Agriculteur·rice, sylviculteur·rice'],['r-etudiant','Étudiant·e'],['r-affaires',"Homme ou femme d'affaires"],['r-commercant','Commerçant·e'],['r-journaliste','Journaliste'],['r-citoyen','Citoyen·ne'],['r-elu','Élu·e'],['r-amenageur','Aménageur·se'],['r-artiste','Artiste']];
ACTS.forEach(([id,t])=>CARD[id]={id,t,l:7,k:'a',b:["Piste d'action à proposer aux joueurs s'ils manquent d'idées."]});
ROLES.forEach(([id,t])=>CARD[id]={id,t,l:6,k:'r',b:["Votre rôle pour la phase « Comment on répare ? ». En tant que "+t.toLowerCase()+", quelle action pouvez-vous mettre en œuvre pour protéger, restaurer ou gérer durablement les sols ? Écrivez-la sur un post-it."]});
const IDS=Object.keys(CARD);
const LOTS={1:[1,15],2:[16,22],3:[23,32],4:[33,41],5:[42,50]};
const lotIds=l=>DATA.cards.filter(c=>c.l===l).map(c=>c.id);
const EMOS=['Inquiet·e','En colère','Triste','Impuissant·e','Surpris·e','Curieux·se','Motivé·e',"Plein·e d'espoir"];
const PCOL=['#e53935','#1e88e5','#43a047','#8e24aa','#f4511e','#00897b','#6d4c41','#d81b60','#3949ab','#7cb342','#fb8c00','#00acc1'];
const NOTECOL=['#fff176','#ffcc80','#a5d6a7','#90caf9','#f48fb1','#ce93d8'];
// phases du guide d'animation ADEME (format 3 h) ; m1 = minutage express à faire valider
const PH=[
{n:'Accueil',m:5,m1:3,p:"L'animateur présente l'atelier. Écoutez, présentez-vous si on vous le demande.",a:["Durée, objectif : comprendre ensemble ce qu'est un sol, ses fonctions, ses services, les menaces et les solutions.","Défi des joueurs : trouver les actions les plus faciles et efficaces pour préserver les sols.","Règles : écouter avec attention, parler avec intention, bienveillance, confiance, respect du cadre.","Sonder le niveau du groupe."],say:"Vous allez construire votre propre représentation des sols sur cette table grâce à 50 cartes que je vais vous distribuer progressivement. Vous pouvez relier les cartes et écrire sur des post-its."},
{n:'Brise-glace : les sols au quotidien',m:15,m1:5,p:"Chacun se présente et partage un lien avec le sol dont il a profité depuis ce matin (repas, vêtements, maison…). Vous pouvez l'écrire sur un post-it.",a:["Tour de table : prénom, lieu d'origine, et un lien direct ou indirect avec le sol depuis le réveil.","Donner son propre exemple d'abord pour lancer la dynamique."],say:"Je m'appelle… et mon premier lien avec le sol ce matin, c'est la bouillie de maïs que j'ai mangée : le maïs pousse dans nos sols."},
{n:"Lot 1 : c'est quoi un sol ?",m:15,m1:8,lot:1,p:"15 cartes sont posées face texte. Ouvrez une carte, lisez la définition à voix haute, débattez ensemble. Quand vous êtes d'accord sur la réponse, retournez la carte. Rangez-les sur la table en gardant de la place : 50 cartes arrivent.",a:["Poser les 15 cartes composantes face texte (bouton ci-dessous).","Une personne lit une définition, le groupe débat, puis retourne la carte.","Insister : la réponse est collective, pas un concours du plus rapide.","Les mots en couleur aident à trouver d'autres cartes et à organiser."],say:"Dans le monde des sols, de tout petits détails ont des conséquences planétaires : ces 15 cartes sont nécessaires pour bien démarrer."},
{n:'Lot 2 : comment fonctionnent les sols ?',m:15,m1:7,lot:2,p:"Vous recevez une carte fonction. Lisez-la pour vous, puis expliquez-la aux autres avec vos mots et posez-la près des cartes qu'elle concerne. Reliez les cartes entre elles.",a:["Demander d'abord la différence entre fonction écologique (ce que le sol fait) et service écosystémique (ce que nous en retirons).","Distribuer les 7 cartes fonctions, une par personne.","Laisser le temps d'organiser et de faire les premiers liens. Rappeler l'outil « Relier ».","Bilan de 2 min : faire raconter l'histoire construite jusqu'ici."],say:"Une fonction, c'est ce que le sol fait. Un service, c'est ce que nous, humains, en retirons."},
{n:'Lot 3 : sols agricoles et forestiers',m:15,m1:6,lot:3,p:"Nouvelles cartes services et menaces. Ceux qui ont un service commencent ; ceux qui ont une menace réagissent quand elle touche ce service. Expliquez, posez, reliez.",a:["Distribuer le lot 3 (cartes 23 à 32), 1 à 2 cartes par joueur.","Thème : services prélevés dans les sols agricoles et sylvicoles, menaces liées aux pratiques trop intensives.","Ancrer dans le réel : exemples locaux (voandzou, maïs, igname, bois de chauffe)."],say:"Ce lot parle de ce que nous tirons des champs et des forêts, et de ce qui les abîme."},
{n:"Lot 4 : l'artificialisation",m:15,m1:6,lot:4,p:"Même principe : services en premier, menaces en réaction. Expliquez, posez, reliez.",a:["Distribuer le lot 4 (cartes 33 à 41).","Thème : services des sols en ville, menaces liées à l'artificialisation."],say:"Ce lot parle des sols sous nos villes, nos routes et nos maisons."},
{n:"Lot 5 : l'eau et l'air",m:10,m1:5,lot:5,p:"Dernier lot. Expliquez, posez, reliez.",a:["Distribuer le lot 5 (cartes 42 à 50).","Thème : liens entre le fonctionnement des sols et la qualité de l'eau et de l'air."],say:"Dernier lot : l'eau que nous buvons, l'air que nous respirons, le climat."},
{n:'Réflexion sur les conséquences',m:10,m1:2,p:"Prenez du recul sur la fresque : si une menace s'intensifie, quelles conséquences sur nos modes de vie et nos sociétés ?",a:["Choisir les menaces les plus parlantes pour le public (tassement, érosion, pollution…).","Partager quelques chiffres clés adaptés au territoire."],say:"Si on reprend le tassement, quelles conséquences sur nos récoltes, sur l'eau, sur nos villes ?"},
{n:'Organisation et connexions',m:10,m1:3,p:"Organisez la fresque : partez d'une menace et reconstruisez les liens de cause à effet, puis une autre. Ajoutez des post-its. À la fin, racontez l'histoire de votre fresque.",a:["Laisser le groupe créatif, ou le guider menace par menace.","Montrer que tout est systémique et que tout ne peut pas être représenté.","Option : afficher les liens suggérés (d'après le dos des cartes) pour comparer.","Faire raconter l'histoire représentée."],say:"Racontez-moi l'histoire que vous avez construite."},
{n:'Émotions',m:10,m1:3,p:"Comment vous sentez-vous face à ce constat ? Choisissez une émotion dans le panneau, puis dites-la en une phrase.",a:["Chacun choisit une émotion ; accueillir sans débattre.","L'animateur peut donner l'exemple."],say:"Je me sens… parce que…"},
{n:'Comment on répare, on préserve ?',m:45,m1:8,roles:true,p:"Vous recevez une carte rôle. Dans ce rôle, écrivez une action par post-it, dites sur quelle menace elle agit, puis placez-la dans la zone Actions selon son efficacité et sa difficulté.",a:["Distribuer une carte rôle à chacun.","Chacun écrit 1 action par post-it, puis tour de partage : sur quelle(s) menace(s) agit-elle ?","Placer les post-its sur le graphe efficacité / complexité et en discuter collectivement.","Si le groupe manque d'idées : montrer une carte piste d'action."],say:"En tant qu'élu, citoyen, agriculteur… quelle action pouvez-vous mettre en œuvre pour protéger les sols ?"},
{n:'À vous d\'agir : prochain petit pas',m:10,m1:2,p:"Sortez du jeu de rôle. Écrivez sur un post-it le petit pas que VOUS ferez en sortant de l'atelier, et posez-le dans la zone « Nos prochains petits pas ».",a:["Faire revenir chacun dans son propre rôle.","Rappeler que ce qui est bon pour les sols l'est aussi pour la biodiversité et le climat."],say:"Quel petit pas concret allez-vous faire dès demain pour les sols ?"},
{n:'Le final : donnez un titre',m:10,m1:2,title:true,p:"Trouvez ensemble un titre pour votre fresque et écrivez-le dans le panneau.",a:["Ne pas intervenir : encourager l'imagination, la poésie."],say:"Quel titre résume ce que vous retenez ?"},
{n:'Avant de se dire au revoir',m:5,m1:1,p:"Merci ! Une capture de la fresque sera partagée.",a:["Télécharger l'image de la fresque et le bilan (menu ☰).","Clôturer la session (menu ☰) : tout le monde voit l'écran de fin.","Inviter à partager l'expérience autour de soi."],say:"Merci à toutes et à tous !"}
];
window.FDS_PH=PH;

// ================= utilitaires =================
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const img=id=>`c/${id}.jpg`;
const rid=()=>Math.random().toString(36).slice(2,9);
const isCol=c=>typeof c==='string'&&/^#[0-9a-f]{3,8}$/i.test(c);
function merge(t,p){for(const k in p){const v=p[k];if(v&&typeof v==='object'&&!Array.isArray(v)&&t[k]&&typeof t[k]==='object')merge(t[k],v);else t[k]=v&&typeof v==='object'?clone(v):v}return t}
function toast(t,ms){const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;$('#toasts').appendChild(d);setTimeout(()=>d.remove(),ms||3500)}
const store={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const fmtT=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const hhmm=ts=>new Date(ts).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});

// ================= état =================
const myKey=store.get('fds-key')||(()=>{const k=rid()+rid();store.set('fds-key',k);return k})();
let me={name:'',role:'p',color:PCOL[0]},roomName='';
const fresh=()=>{const cards={};IDS.forEach(id=>cards[id]={x:0,y:0,f:0,h:'',on:0});return{cards,links:{},notes:{},emo:{}}};
const freshS=()=>({phase:0,tEnd:0,tLeft:PH[0].m*60,run:false,title:'',ref:false,fmt:'3h',sid:rid(),started:Date.now()});
let B=fresh(),S=freshS(),stamp=0;
let net=null,son=null,voice=null,joinedAt=0,closedInfo=null;
const pm={};const myPres={};
let tool='move',linkFrom=null,view={s:.35,x:20,y:20},sideTab='anim',sideOpen=true,follow=true,guiding=false;
let chat=[],unread=0;const chatSeen=new Set(),vnUrl={};
const LKEY=()=>'fds2-'+roomName;
const bump=()=>stamp=Math.max(stamp+1,Date.now());
function saveLocal(){store.set(LKEY(),{B,S,t:stamp})}
function fixB(){const f=fresh();B.cards=B.cards||{};for(const id of IDS)if(!B.cards[id])B.cards[id]=f.cards[id];B.links=B.links||{};B.notes=B.notes||{};B.emo=B.emo||{};S=Object.assign(freshS(),S||{})}

// ================= synchronisation =================
let sPatch,sFull,sWant,sPres,sCtl,sChat,sChatLog,sVn,sSpot,sView,sReact,sEnd;
let keepT=null;
const keepState=()=>{clearTimeout(keepT);keepT=setTimeout(()=>net&&net.keep('state',{B,S,t:stamp}),900)};
// Fusion « dernier qui écrit gagne » élément par élément (carte, post-it, lien, réglage) :
// deux joueurs qui agissent en même temps ne s'écrasent jamais. ep = époque de la partie (remise à zéro).
function stampPatch(w,p){const now=Date.now();
 if(w==='board'){if(p.cards)for(const id in p.cards)p.cards[id].u=now;for(const k of ['notes','links'])if(p[k])for(const id in p[k]){if(p[k][id]===null)p[k][id]={del:1,u:now};else p[k][id].u=now}if(p.emo)p.emoU=now}
 else{p._u={};for(const k in p)if(k!=='_u')p._u[k]=now}return p}
function applyPatch(w,p){if(w==='board'){for(const k of ['cards','notes','links']){if(!p[k]||typeof p[k]!=='object')continue;for(const id in p[k]){const v=p[k][id];if(!v||typeof v!=='object')continue;if(k==='cards'&&!CARD[id])continue;const l=B[k][id];if(l&&(+l.u||0)>(+v.u||0))continue;if(v.del)B[k][id]=v;else{if(l&&l.del)B[k][id]={};B[k][id]=merge(B[k][id]||{},v)}}}
  if(p.emo&&typeof p.emo==='object'&&(+p.emoU||0)>=(+B.emoU||0)){merge(B.emo,p.emo);B.emoU=p.emoU}}
 else{const U=S._u||(S._u={});const pu=p._u||{};for(const k in p){if(k==='_u')continue;if((+U[k]||0)>(+pu[k]||0))continue;S[k]=p[k]&&typeof p[k]==='object'?clone(p[k]):p[k];U[k]=+pu[k]||0}}}
function mergeFull(d){const rB=d.B,rS=d.S;const rep=+rB.ep||0,lep=+B.ep||0;
 if(rep>lep){B=clone(rB)}else if(rep===lep){applyPatch('board',{cards:rB.cards||{},notes:rB.notes||{},links:rB.links||{},emo:rB.emo,emoU:rB.emoU})}
 const sep=+rS.ep||0,lsep=+S.ep||0;if(sep>lsep)S=clone(rS);else if(sep===lsep){const p=Object.assign({},rS);applyPatch('session',p)}}
function patch(w,p){p=stampPatch(w,clone(p));applyPatch(w,p);bump();saveLocal();render();if(net){sPatch({w,p,t:stamp});keepState()}}
function setAll(nb,ns){const ep=Date.now();B=nb;S=ns;B.ep=ep;S.ep=ep;S._u={};fixB();bump();saveLocal();render();if(net){sFull({B,S,t:stamp});keepState()}}
function adopt(d){if(!d||!d.B||typeof d.B.cards!=='object'||!d.S||typeof d.S!=='object')return false;mergeFull(d);stamp=Math.max(stamp,+d.t||0);fixB();saveLocal();render();return true}

// ================= présence et joueurs =================
let presT=null,lastPres=0;
function pres(p,force){Object.assign(myPres,p);if(!net)return;const now=Date.now();clearTimeout(presT);
 if(force||now-lastPres>70){sPres(myPres);lastPres=now}else presT=setTimeout(()=>{sPres(myPres);lastPres=Date.now()},80)}
const online=pid=>net&&Date.now()-net.lastSeen(pid)<15000;
function players(){const out=[];for(const pid in pm){const p=pm[pid];if(!p||typeof p.n!=='string'||!p.n)continue;out.push({pid,n:p.n.slice(0,24),c:isCol(p.c)?p.c:'#888',r:p.r==='a'?'a':'p',h:+p.h||0,m:!!p.m,away:!online(pid),me:false})}
 out.push({pid:'me',n:me.name,c:me.color,r:me.role,h:+myPres.h||0,m:!!myPres.m,away:false,me:true});
 return out.sort((a,b)=>(a.r===b.r?0:a.r==='a'?-1:1)||a.n.localeCompare(b.n))}
function pidOf(name){for(const pid in pm)if(pm[pid]&&pm[pid].n===name)return pid;return null}
function nameOf(pid){return pm[pid]&&pm[pid].n||'Quelqu\'un'}
function isAnimPid(pid){return pm[pid]&&pm[pid].r==='a'}
function checkName(){for(const pid in pm){const p=pm[pid];if(!p||p.n!==me.name||p.k===myKey)continue;
  if((+p.j||0)<joinedAt||((+p.j||0)===joinedAt&&String(p.k)<myKey)){let i=2,n;do{n=me.name.replace(/ \d+$/,'')+' '+i++}while(players().some(x=>x.n===n));
   toast(`Le prénom « ${me.name} » est déjà pris dans la salle : vous apparaissez comme « ${n} ».`,6000);me.name=n;saveMe();pres({n},true);render();return}}}
function saveMe(){store.set('fds-me',{n:me.name,r:me.role,room:roomName,in:1})}

// ================= connexion =================
function connect(){
 const o=store.get(LKEY());if(o&&o.B&&o.B.cards){B=o.B;S=o.S;stamp=+o.t||0;fixB()}
 chat=store.get('fds2-chat-'+roomName,[]).filter(m=>m&&m.id);chat.forEach(m=>chatSeen.add(m.id));
 render();
 if(!window.SalleNet||!window.mqtt){toast('Mode hors ligne : la salle fonctionne sur cet écran seulement.');return}
 net=SalleNet.join('salle-'+roomName);joinedAt=Date.now();
 [sPatch]=act('patch',d=>{if(!d||!d.p||typeof d.p!=='object'||(d.w!=='board'&&d.w!=='session'))return;applyPatch(d.w,d.p);stamp=Math.max(stamp,+d.t||0);saveLocal();render()});
 [sFull]=act('full',adopt);
 [sWant]=act('want',(d,pid)=>{if(stamp>0)sFull({B,S,t:stamp},pid)});
 [sPres]=act('pres',(d,pid)=>{if(!d||typeof d!=='object')return;const was=pm[pid];pm[pid]=d;if(!was&&typeof d.n==='string'&&Date.now()-joinedAt>4000)toast(`${d.n} est entré·e dans la salle.`);checkName();renderPlayers()});
 [sCtl]=act('ctl',onCtl);
 [sChat]=act('chat',d=>addMsg(cleanMsg(d),true));
 [sChatLog]=act('chatlog',arr=>{if(Array.isArray(arr))arr.slice(-100).forEach(m=>addMsg(cleanMsg(m),false))});
 [sVn]=act('vn',onVnPart);
 [sSpot]=act('spot',(d,pid)=>{if(d&&CARD[d.id])spotlight(d.id,nameOf(pid))});
 [sView]=act('view',(d,pid)=>{if(d&&isAnimPid(pid)&&follow&&me.role!=='a')applyView(d)});
 [sReact]=act('react',(d,pid)=>{if(d&&REACTS.includes(d.e))floatReact(d.e,nameOf(pid))});
 [sEnd]=act('end',(d,pid)=>{if(isAnimPid(pid))sessionClosed(d||{},true)});
 net.onKeep('state',d=>{if(!d)return;if(closedInfo)return;adopt(d)});
 net.onKeep('chat',arr=>{if(Array.isArray(arr))arr.slice(-100).forEach(m=>addMsg(cleanMsg(m),false))});
 net.onKeep('closed',d=>{if(d&&d.at)sessionClosed(d,false)});
 net.onPeerJoin(pid=>{sPres(myPres,pid);sWant({},pid);const txt=chat.filter(m=>m.k==='t').slice(-100);if(txt.length)sChatLog(txt,pid)});
 net.onPeerLeave(pid=>{const p=pm[pid];delete pm[pid];if(p&&p.n)toast(`${p.n} a quitté la salle.`);renderPlayers()});
 net.onStatus((n,tot)=>{const el=$('#net');el.className='net '+(n?'ok':'ko');el.textContent=n?'En ligne':'Hors ligne';el.title=`${n} relais connectés sur ${tot}`});
 setTimeout(()=>{if(net&&!net.connected())toast('Impossible de joindre les relais en ligne. Vérifiez la connexion internet : la salle réessaie toute seule.',7000)},12000);
 Object.assign(myPres,{n:me.name,c:me.color,r:me.role,k:myKey,j:joinedAt,h:0,m:false});
 pres({},true);setInterval(()=>pres({},true),4000);
 son=window.SalleSon;
 voice=son.create(net,{toast,onMic:on=>{pres({m:on},true);renderPlayers();renderHeader()},needSound:()=>$('#sound').hidden=false});
 son.onUnlock(()=>{$('#sound').hidden=true});
 setInterval(renderTalk,250);
 window.__salle={stats:()=>voice&&voice.stats(),players:()=>players(),me:()=>me,closed:()=>!!closedInfo};
 addEventListener('pagehide',()=>{try{net.leave()}catch(e){}});
}
function act(k,f){const [s,g]=net.action(k);g(f);return[s,g]}

// ================= commandes de l'animateur =================
function onCtl(d,pid){if(!d||!isAnimPid(pid))return;
 if(d.k==='speak'){setHand(false);speakBanner(nameOf(pid))}
 if(d.k==='mute'&&voice&&voice.isOn()){voice.setMic(false);toast(`${nameOf(pid)} a coupé votre micro.`)}
 if(d.k==='lower')setHand(false);
 if(d.k==='reopen'&&closedInfo){store.set('fds-me',{n:me.name,r:me.role,room:roomName,in:1});location.reload()}
 if(d.k==='kick'){store.set('fds-me',{n:me.name,r:me.role,room:roomName,in:0});try{net.leave()}catch(e){}
  showEnd(`<h2>Vous avez quitté la salle</h2><p>${esc(nameOf(pid))} (animateur) vous a fait sortir de la salle « ${esc(roomName)} ».</p>`)}}
function setHand(v){pres({h:v?Date.now():0},true);renderHeader();renderPlayers()}
function speakBanner(by){const d=document.createElement('div');d.className='banner speak';d.innerHTML=`<span>🎙️ ${esc(by)} vous donne la parole</span>`;
 const b=document.createElement('button');b.textContent=voice&&voice.isOn()?'Mon micro est ouvert':'Ouvrir mon micro';b.onclick=async()=>{if(voice&&!voice.isOn())await voice.setMic(true);d.remove()};
 const x=document.createElement('button');x.className='ghost';x.textContent='Plus tard';x.onclick=()=>d.remove();d.append(b,x);$('#banners').appendChild(d);setTimeout(()=>d.remove(),20000);son&&son.beep(660,.2)}

// ================= discussion =================
function cleanMsg(m){if(!m||typeof m!=='object'||typeof m.id!=='string')return null;
 if(m.k==='t'&&typeof m.t==='string')return{id:m.id.slice(0,40),k:'t',by:String(m.by||'').slice(0,24),c:isCol(m.c)?m.c:'#4C371D',t:m.t.slice(0,600),ts:+m.ts||Date.now(),sys:!!m.sys};
 if(m.k==='vn')return{id:m.id.slice(0,40),k:'vn',by:String(m.by||'').slice(0,24),c:isCol(m.c)?m.c:'#4C371D',dur:+m.dur||0,ts:+m.ts||Date.now()};return null}
let chatKeepT=null;
function addMsg(m,notify){if(!m||chatSeen.has(m.id))return;chatSeen.add(m.id);chat.push(m);chat.sort((a,b)=>a.ts-b.ts);if(chat.length>200)chat=chat.slice(-200);
 store.set('fds2-chat-'+roomName,chat.filter(x=>x.k==='t').slice(-150));
 if(notify&&!(sideTab==='chat'&&sideOpen)){unread++;if(!m.sys){toast(`${m.by} : ${m.k==='vn'?'🎤 note vocale':m.t.slice(0,90)}`);son&&son.beep(990,.08,.05)}}
 renderChat();renderHeader()}
function sendText(t,sys){const m={id:net?net.selfId.slice(0,8)+Date.now().toString(36)+rid().slice(0,3):rid(),k:'t',by:sys?'Salle':me.name,c:sys?'#6f5b50':me.color,t:t.slice(0,600),ts:Date.now(),sys:!!sys};
 addMsg(m,false);if(net){sChat(m);clearTimeout(chatKeepT);chatKeepT=setTimeout(()=>net.keep('chat',chat.filter(x=>x.k==='t').slice(-100)),1500)}}
const vnParts={};
function onVnPart(p){if(!p||typeof p.v!=='string'||typeof p.b!=='string'||!(p.n>0&&p.n<240)||!(p.i>=0&&p.i<p.n))return;const o=vnParts[p.v]=vnParts[p.v]||{a:[],got:0,t:Date.now()};
 if(o.a[p.i]==null){o.a[p.i]=p.b;o.got++}if(o.got!==p.n)return;delete vnParts[p.v];
 try{const bin=atob(o.a.join(''));const u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  const mime=/^audio\/[a-z0-9.;=, -]+$/i.test(p.mime||'')?p.mime:'audio/webm';vnUrl[p.v]=URL.createObjectURL(new Blob([u8],{type:mime}));
  addMsg(cleanMsg({id:p.v,k:'vn',by:p.by,c:p.c,dur:p.dur,ts:p.ts}),true)}catch(e){}}
let rec=null,recT=null,recStart=0;
async function toggleRec(){if(rec){rec.stop();return}
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){toast("Micro refusé : autorisez le micro pour ce site (cadenas à côté de l'adresse).");return}
 const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||'';
 try{rec=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:24000}:{})}catch(e){toast("Ce navigateur ne sait pas enregistrer de note vocale.");stream.getTracks().forEach(t=>t.stop());return}
 const chunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
 rec.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());clearInterval(recT);const dur=(Date.now()-recStart)/1000;rec=null;renderRec();if(dur<0.8||!chunks.length)return;
  const blob=new Blob(chunks,{type:chunks[0].type||mime||'audio/webm'});
  const b64=await new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]||'');fr.readAsDataURL(blob)});
  const v=(net?net.selfId.slice(0,8):'x')+'v'+Date.now().toString(36),SZ=15000,n=Math.ceil(b64.length/SZ),ts=Date.now();
  vnUrl[v]=URL.createObjectURL(blob);addMsg({id:v,k:'vn',by:me.name,c:me.color,dur,ts},false);
  if(net)for(let i=0;i<n;i++){sVn({v,i,n,b:b64.slice(i*SZ,(i+1)*SZ),mime:blob.type,dur,by:me.name,c:me.color,ts});if(i%3===2)await new Promise(r=>setTimeout(r,80))}};
 rec.start(500);recStart=Date.now();renderRec();recT=setInterval(()=>{renderRec();if((Date.now()-recStart)/1000>=60&&rec)rec.stop()},500)}
function renderRec(){const b=$('#crec'),bar=$('#recbar');if(!b)return;b.classList.toggle('on',!!rec);b.textContent=rec?'⏹':'🎤';b.title=rec?'Arrêter et envoyer':'Enregistrer une note vocale';
 bar.hidden=!rec;if(rec)bar.textContent=`● Enregistrement ${Math.floor((Date.now()-recStart)/1000)} s sur 60 : touchez ⏹ pour envoyer`}

// ================= entrée =================
const REACTS=['👍','👏','❤️','😮','❓','💡','😂','🙏'];
(function lobby(){
 const qs=new URLSearchParams(location.search);const qsRoom=(qs.get('salle')||'').trim();
 const o=store.get('fds-me');
 if(o){$('#fname').value=o.n||'';$('#froom').value=o.room||'';const r=document.querySelector(`input[name=role][value="${o.r==='a'?'a':'p'}"]`);if(r)r.checked=true}
 if(qsRoom){$('#froom').value=qsRoom;$('#invited').hidden=false;$('#invited').textContent=`Vous êtes invité·e dans la salle « ${qsRoom} ». Tapez votre prénom pour entrer.`}
 if(!$('#froom').value)$('#froom').value='fresque-'+Math.floor(1000+Math.random()*9000);
 $('#newroom').onclick=()=>{$('#froom').value='fresque-'+Math.floor(1000+Math.random()*9000)};
 $('#joinf').addEventListener('submit',e=>{e.preventDefault();enter()});
 if(o&&o.in&&o.n&&(!qsRoom||qsRoom===o.room))setTimeout(enter,0);else setTimeout(()=>$('#fname').focus({preventScroll:true}),50);
})();
function enter(){
 me.name=$('#fname').value.trim().replace(/\s+/g,' ').slice(0,24);if(!me.name){$('#fname').focus();return}
 me.role=document.querySelector('input[name=role]:checked').value==='a'?'a':'p';
 roomName=($('#froom').value||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9_.-]+/g,'-').replace(/^[^a-z0-9]+|-+$/g,'').slice(0,40)||'fresque';
 let h=0;for(const ch of me.name)h=(h*31+ch.charCodeAt(0))>>>0;me.color=PCOL[h%PCOL.length];
 saveMe();
 if(window.SalleSon)SalleSon.unlock();
 $('#lobby').hidden=true;$('#app').hidden=false;document.title='Salle '+roomName+' · Fresque du Sol';
 history.replaceState(null,'',location.pathname+'?salle='+encodeURIComponent(roomName)+(new URLSearchParams(location.search).get('broker')?'&broker='+encodeURIComponent(new URLSearchParams(location.search).get('broker')):''));
 $('#roomname').textContent='Salle '+roomName;
 fit();connect();render();renderChat();openSide(innerWidth>900);
 if(!store.get('fds-tut'))tutorial();
}

// ================= vue =================
const vp=$('#vp'),world=$('#world');
function applyTransform(){world.style.transform=`translate(${view.x}px,${view.y}px) scale(${view.s})`;renderCursors()}
function fit(){const r=vp.getBoundingClientRect();const s=Math.max(.1,Math.min((r.width-20)/3200,(r.height-60)/2000));view={s,x:(r.width-3200*s)/2,y:50};applyTransform();viewChanged(true)}
function zoom(f,cx,cy){const r=vp.getBoundingClientRect();cx=cx??r.width/2;cy=cy??r.height/2;const ns=Math.min(2.4,Math.max(.1,view.s*f));view.x=cx-(cx-view.x)*ns/view.s;view.y=cy-(cy-view.y)*ns/view.s;view.s=ns;applyTransform();viewChanged(true)}
function toWorld(cx,cy){const r=vp.getBoundingClientRect();return{x:(cx-r.left-view.x)/view.s,y:(cy-r.top-view.y)/view.s}}
function viewChanged(user){if(user&&me.role!=='a'&&guidedRecently()){follow=false;renderFollow()}if(me.role==='a'&&guiding)sendViewSoon()}
let lastGuided=0;const guidedRecently=()=>Date.now()-lastGuided<15000;
function curView(){const r=vp.getBoundingClientRect();const c=toWorld(r.left+r.width/2,r.top+r.height/2);return{cx:Math.round(c.x),cy:Math.round(c.y),w:Math.round(r.width/view.s)}}
let viewT=null;function sendViewSoon(){clearTimeout(viewT);viewT=setTimeout(()=>{if(net)sView(curView())},250)}
function applyView(d){if(!(d.w>100&&d.w<20000&&isFinite(d.cx)&&isFinite(d.cy)))return;const r=vp.getBoundingClientRect();const s=Math.min(2.4,Math.max(.1,r.width/d.w));view={s,x:r.width/2-d.cx*s,y:r.height/2-d.cy*s};lastGuided=Date.now();applyTransform();renderFollow()}
function renderFollow(){const p=$('#followPill');if(me.role==='a'){p.hidden=true;return}p.hidden=!guidedRecently()&&follow;p.innerHTML=follow?`👁️ Vue guidée par l'animateur <button id="unfollow">Me déplacer librement</button>`:`<button id="refollow">👁️ Suivre la vue de l'animateur</button>`;
 const a=$('#unfollow'),b=$('#refollow');if(a)a.onclick=()=>{follow=false;renderFollow()};if(b)b.onclick=()=>{follow=true;renderFollow();toast("Vous suivrez la vue au prochain mouvement de l'animateur.")}}
$('#zin').onclick=()=>zoom(1.25);$('#zout').onclick=()=>zoom(.8);$('#zfit').onclick=fit;
vp.addEventListener('wheel',e=>{e.preventDefault();const r=vp.getBoundingClientRect();zoom(e.deltaY<0?1.12:.89,e.clientX-r.left,e.clientY-r.top)},{passive:false});
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
function setTool(t){tool=t;linkFrom=null;document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool===t));vp.classList.toggle('linking',t==='link');vp.classList.toggle('noting',t==='note');
 hint(t==='link'?'Touchez une première carte, puis la carte qui en dépend (la flèche va de la première vers la seconde).':t==='note'?'Touchez la table là où vous voulez coller le post-it.':'');renderItems()}
function hint(t){const h=$('#hint');h.textContent=t;h.hidden=!t}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#dlg').open){setTool('move');$('#menu').hidden=true;$('#reactMenu').hidden=true}});

// ================= rendu de la table =================
const els={};const remoteDrag={};
function cardEl(id){let el=els[id];if(!el){el=document.createElement('div');el.dataset.id=id;el.tabIndex=0;els[id]=el;$('#items').appendChild(el)}return el}
function renderItems(){const live=new Set();
 for(const id of IDS){const c=B.cards[id];if(!c||c.on!==2)continue;live.add(id);const el=cardEl(id);const k=CARD[id].k;const txt=c.f===1;const want=txt?'t':'i';
  if(el.dataset.face!==want){el.dataset.face=want;if(txt){el.className='card txt';el.style.borderColor=KCOL[k]||'#6cc04a';el.innerHTML=`<b>Carte ${esc(CARD[id].n||'')} · à deviner</b><span>${esc((CARD[id].b||[]).join(' '))}</span>`}else{el.className='card';el.style.borderColor='';el.innerHTML=`<img src="${img(id)}" alt="${esc(CARD[id].t)}" draggable="false">`}}
  el.classList.toggle('sel',linkFrom===id);el.setAttribute('aria-label',txt?'Carte à deviner':CARD[id].t);
  if(drag&&drag.id===id&&drag.moved)continue;const rd=remoteDrag[id];el.style.left=(rd?rd.x:c.x)+'px';el.style.top=(rd?rd.y:c.y)+'px';el.style.zIndex=c.z||1;el.classList.toggle('remote',!!rd);if(rd)el.style.setProperty('--pc',rd.c)}
 for(const nid in B.notes){const n=B.notes[nid];if(!n||n.del||typeof n.t!=='string')continue;const key='n:'+nid;live.add(key);let el=els[key];if(!el){el=document.createElement('div');el.className='note';el.dataset.nid=nid;el.tabIndex=0;els[key]=el;$('#items').appendChild(el)}
  const html=`${esc(n.t)}<small>${esc(n.by)}</small>`;if(el.dataset.h!==html){el.dataset.h=html;el.innerHTML=html}el.style.background=NOTECOL.includes(n.c)?n.c:NOTECOL[0];
  if(drag&&drag.nid===nid&&drag.moved)continue;el.style.left=(+n.x||0)+'px';el.style.top=(+n.y||0)+'px';el.style.zIndex=(n.z||1)+1}
 for(const k in els)if(!live.has(k)){els[k].remove();delete els[k]}
 renderLinks()}
function pos(id){const c=B.cards[id];if(!c||c.on!==2)return null;const el=els[id];if(el&&drag&&drag.id===id&&drag.moved)return{x:parseFloat(el.style.left)+75,y:parseFloat(el.style.top)+75};const rd=remoteDrag[id];if(rd)return{x:rd.x+75,y:rd.y+75};return{x:c.x+75,y:c.y+75}}
function seg(a,b){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,r=82;return{x1:a.x+dx/d*r,y1:a.y+dy/d*r,x2:b.x-dx/d*r,y2:b.y-dy/d*r}}
function renderLinks(){let h='';for(const lid in B.links){const l=B.links[lid];if(!l||l.del||!CARD[l.a]||!CARD[l.b])continue;const a=pos(l.a),b=pos(l.b);if(!a||!b)continue;const s=seg(a,b);
  h+=`<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#4C371D" stroke-width="5" marker-end="url(#ar)"/><line class="hit" data-lid="${esc(lid)}" x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}"><title>Toucher pour supprimer ce lien</title></line>`}
 $('#linkg').innerHTML=h;let r='';if(S.ref)for(const [x,y] of DATA.ref){const a=pos(x),b=pos(y);if(!a||!b)continue;const s=seg(a,b);r+=`<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#DFA851" stroke-width="4" stroke-dasharray="12 10" marker-end="url(#ar2)" opacity=".9"/>`}$('#refg').innerHTML=r}
function renderCursors(){let h='';const now=Date.now();let moved=false;const seenD=new Set();
 for(const pid in pm){const p=pm[pid];if(!p||!online(pid))continue;const col=isCol(p.c)?p.c:'#09f';
  if(p.d&&typeof p.d==='object'&&CARD[p.d.id]&&isFinite(p.d.x)&&isFinite(p.d.y)){seenD.add(p.d.id);const o=remoteDrag[p.d.id];if(!o||o.x!==+p.d.x||o.y!==+p.d.y){remoteDrag[p.d.id]={x:+p.d.x,y:+p.d.y,c:col};moved=true}}
  if(p.cur&&isFinite(p.cur.x)&&isFinite(p.cur.y)&&typeof p.n==='string')h+=`<div class="cursor" style="left:${+p.cur.x}px;top:${+p.cur.y}px;transform:scale(${1/view.s})"><svg viewBox="0 0 24 24"><path d="M2 2l8 20 3-8 8-3z" fill="${esc(col)}" stroke="#fff" stroke-width="1.5"/></svg><span style="background:${esc(col)}">${esc(p.n)}</span></div>`}
 for(const id in remoteDrag)if(!seenD.has(id)){delete remoteDrag[id];moved=true}
 $('#cursors').innerHTML=h;if(moved)renderItems()}
function renderHand(){const mine=IDS.filter(id=>B.cards[id]&&B.cards[id].on===1&&B.cards[id].h===me.name);
 $('#handtitle').innerHTML=`Ma main <b>${mine.length}</b>`;
 $('#hand').innerHTML=mine.length?mine.map(id=>`<button class="hc" data-id="${id}" aria-label="${esc(CARD[id].t)}"><img src="${img(id)}" alt=""></button>`).join(''):`<span class="empty">${me.role==='a'?"Vous animez : distribuez les cartes depuis l'onglet Animation.":"Pas encore de carte. L'animateur va distribuer les lots."}</span>`}

// ================= minuteur et phases =================
const left=()=>S.run?Math.max(0,Math.round((S.tEnd-Date.now())/1000)):(+S.tLeft||0);
const dur=i=>(S.fmt==='1h'?PH[i].m1:PH[i].m)*60;
let endedFor=0,lastPhase=null;
function renderClock(){const l=left(),P=PH[S.phase]||PH[0];$('#clock').textContent=fmtT(l);$('#clock').classList.toggle('late',l<=60&&(S.run||l===0));$('#clock').classList.toggle('run',!!S.run);$('#phname').textContent=`Étape ${S.phase+1}/${PH.length} · ${P.n}`;
 if(S.run&&l===0&&endedFor!==S.tEnd){endedFor=S.tEnd;$('#clock').classList.add('flash');setTimeout(()=>$('#clock').classList.remove('flash'),4000);if(son){son.beep(880,.18);setTimeout(()=>son.beep(880,.18),300);setTimeout(()=>son.beep(1175,.35),600)}toast(`⏰ Temps écoulé pour l'étape « ${P.n} ».`,5000)}}
setInterval(()=>{if(!$('#app').hidden)renderClock()},500);
function phaseBanner(){const P=PH[S.phase];const d=document.createElement('div');d.className='banner phase';d.innerHTML=`<small>Étape ${S.phase+1} sur ${PH.length}</small><b>${esc(P.n)}</b><span>${esc(P.p)}</span>`;$('#banners').querySelectorAll('.phase').forEach(x=>x.remove());d.title='Toucher pour fermer';d.onclick=()=>d.remove();$('#banners').appendChild(d);setTimeout(()=>d.remove(),9000);son&&son.beep(523,.12,.05)}

// ================= rendu général =================
function render(){if($('#app').hidden)return;
 const t=S.title&&String(S.title).trim();const tb=$('#titleban');tb.textContent=t?String(S.title):'Titre de la fresque : à trouver à la fin';tb.classList.toggle('empty',!t);
 if(lastPhase!==null&&lastPhase!==S.phase)phaseBanner();lastPhase=S.phase;
 renderItems();renderHand();renderClock();renderHeader();renderPlayers();
 const ae=document.activeElement;if(!(ae&&ae.closest&&ae.closest('#paneAnim')&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)))renderAnim()}
function renderHeader(){const ps=players().filter(p=>!p.away);$('#nPeople').textContent=ps.length;$('#bPeople').title=`${ps.length} personne(s) connectée(s)`;
 const on=voice&&voice.isOn();$('#bMic').classList.toggle('on',!!on);$('#bMic').querySelector('span').textContent=on?'Micro ouvert':'Micro';$('#bMic').setAttribute('aria-pressed',on?'true':'false');
 const h=!!myPres.h;$('#bHand').classList.toggle('on',h);$('#bHand').querySelector('span').textContent=h?'Main levée':'Main';$('#bHand').setAttribute('aria-pressed',h?'true':'false');
 const b=$('#badge');b.hidden=!unread;b.textContent=unread>99?'99+':unread;$('#tabChat .badge').hidden=!unread;$('#tabChat .badge').textContent=unread;
 const nh=players().filter(p=>p.h&&!p.away).length;const hb=$('#tabPeople .badge');hb.hidden=!(me.role==='a'&&nh);hb.textContent='✋'+nh;
 document.querySelectorAll('.anim-only').forEach(e=>e.hidden=me.role!=='a');renderNavSoon()}
function renderTalk(){if(!voice)return;const names=[];for(const pid in pm)if(voice.talking(pid))names.push(pm[pid].n);if(voice.talking('me'))names.push('vous');
 const el=$('#speaking');el.hidden=!names.length;el.textContent='🔊 '+names.join(', ')+(names.length>1?' parlent':names[0]==='vous'?' parlez':' parle');
 document.querySelectorAll('#plist [data-pid]').forEach(r=>r.classList.toggle('talk',voice.talking(r.dataset.pid)));
 const lv=voice.isOn()?Math.min(1,voice.level()*12):0;$('#bMic').style.setProperty('--lv',lv.toFixed(2))}

// ================= panneau latéral =================
function setTab(t){sideTab=t;document.querySelectorAll('.tabs [role=tab]').forEach(b=>{const on=b.dataset.tab===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
 $('#paneAnim').hidden=t!=='anim';renderNavSoon();$('#paneChat').hidden=t!=='chat';$('#panePeople').hidden=t!=='people';
 if(t==='chat'){unread=0;renderHeader();const l=$('#clog');l.scrollTop=l.scrollHeight}openSide(true)}
function openSide(v){sideOpen=v;$('#app').classList.toggle('noside',!v);$('#sidetog').textContent=v?'⟩':'⟨';$('#sidetog').title=v?'Masquer le panneau':'Afficher le panneau';setTimeout(()=>{renderCursors()},50);renderNavSoon()}
document.querySelectorAll('.tabs [role=tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
$('#sidetog').onclick=()=>openSide(!sideOpen);
$('#bChat').onclick=()=>{if(sideTab==='chat'&&sideOpen)openSide(false);else setTab('chat')};
$('#bPeople').onclick=()=>{if(sideTab==='people'&&sideOpen)openSide(false);else setTab('people')};
$('#bHand').onclick=()=>{setHand(!myPres.h);if(myPres.h)toast("Main levée : l'animateur voit votre demande.")};
$('#bMic').onclick=async()=>{if(!voice){toast('Le micro sera disponible une fois connecté.');return}const on=await voice.toggle();if(on)toast('Micro ouvert : tout le monde vous entend. Conseil : utilisez des écouteurs pour éviter l\'écho.',5000)};
$('#sound').onclick=()=>{SalleSon.unlock();$('#sound').hidden=true};
$('#bReact').onclick=e=>{e.stopPropagation();const m=$('#reactMenu');m.hidden=!m.hidden;$('#menu').hidden=true};
$('#reactMenu').innerHTML=REACTS.map(r=>`<button data-r="${r}" aria-label="Réagir ${r}">${r}</button>`).join('');
$('#reactMenu').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;floatReact(b.dataset.r,'vous');if(net)sReact({e:b.dataset.r});$('#reactMenu').hidden=true};
$('#bMenu').onclick=e=>{e.stopPropagation();const m=$('#menu');m.hidden=!m.hidden;$('#reactMenu').hidden=true};
document.addEventListener('click',e=>{if(!e.target.closest('#menu,#bMenu'))$('#menu').hidden=true;if(!e.target.closest('#reactMenu,#bReact'))$('#reactMenu').hidden=true});
$('#menu').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;$('#menu').hidden=true;({react:()=>{setTimeout(()=>{$('#reactMenu').hidden=false},0)},invite,png:()=>exportPNG(),bilan:downloadBilan,help:tutorial,guide:()=>window.FDSGuide&&window.FDSGuide.open(me.role),quit:quitRoom,close:closeSession,reset:resetBoard})[b.dataset.m]()};
function floatReact(e,by){const d=document.createElement('div');d.className='react';d.style.left=(8+Math.random()*30)+'%';d.innerHTML=`<b>${esc(e)}</b><small>${esc(by)}</small>`;$('#reactLayer').appendChild(d);setTimeout(()=>d.remove(),3200)}
function invite(){const u=location.origin+location.pathname+'?salle='+encodeURIComponent(roomName);
 const done=()=>toast('Lien d\'invitation copié : collez-le dans WhatsApp, un mail ou Meet.',5000);
 if(navigator.share&&innerWidth<900)navigator.share({title:'Fresque du Sol',text:`Rejoignez la salle « ${roomName} » de la Fresque du Sol`,url:u}).catch(()=>{});
 else navigator.clipboard.writeText(u).then(done,()=>openDlg(`<div class="pad"><h3>Lien d'invitation</h3><input readonly value="${esc(u)}" onclick="this.select()"></div>`,''))}
function quitRoom(){confirmDlg('Quitter la salle ?','Vous pourrez revenir avec le même prénom et le même nom de salle : vos cartes vous attendront.','Quitter',()=>{store.set('fds-me',{n:me.name,r:me.role,room:roomName,in:0});try{voice&&voice.setMic(false);net&&net.leave()}catch(e){}setTimeout(()=>location.href=location.pathname,300)})}

// ---- participants
function renderPlayers(){if($('#app').hidden)return;const ps=players();const cnt={};for(const id in B.cards){const c=B.cards[id];if(c.on===1&&c.h)cnt[c.h]=(cnt[c.h]||0)+1}const A=me.role==='a';
 const hands=ps.filter(p=>p.h).sort((a,b)=>a.h-b.h);
 let h=`<p class="small">${ps.filter(p=>!p.away).length} connecté·e·s · ${ps.filter(p=>p.r==='a').length} animateur·rice · ${ps.filter(p=>p.r==='p').length} participant·e·s. Une salle accueille au plus 8 participants.</p>`;
 if(hands.length)h+=`<div class="hands"><b>✋ Mains levées, par ordre d'arrivée</b>${hands.map((p,i)=>`<div class="row"><span>${i+1}. ${esc(p.n)}${p.me?' (vous)':''}</span>${A&&!p.me?`<button data-act="speak" data-pid="${esc(p.pid)}">Donner la parole</button>`:''}</div>`).join('')}</div>`;
 h+=`<ul id="plist">${ps.map(p=>`<li data-pid="${esc(p.pid)}" class="${p.away?'away':''}"><i style="background:${esc(p.c)}">${esc(p.n.slice(0,1).toUpperCase())}</i><div><b>${esc(p.n)}${p.me?' <small>(vous)</small>':''}</b><small>${p.r==='a'?'Animateur·rice':(cnt[p.n]||0)+' carte(s) en main'}${p.away?' · connexion perdue':''}</small></div><span class="st">${p.h?'✋':''}${p.m?'🎙️':''}<em class="wave" aria-hidden="true"></em></span>${A&&!p.me?`<span class="pacts"><button data-act="speak" data-pid="${esc(p.pid)}" title="Donner la parole">🎙️</button>${p.m?`<button data-act="mute" data-pid="${esc(p.pid)}" title="Couper son micro">🔇</button>`:''}<button data-act="kick" data-pid="${esc(p.pid)}" title="Faire sortir de la salle">⨯</button></span>`:''}</li>`).join('')}</ul>`;
 if(A)h+=`<div class="row wrap"><button class="alt" id="lowerAll">Baisser toutes les mains</button><button class="alt" id="muteAll">Couper tous les micros</button></div>`;
 h+=`<div class="row wrap"><button class="alt" id="inviteBtn">🔗 Inviter des participants</button></div>`;
 $('#panePeople').innerHTML=h;
 $('#panePeople').querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{const pid=b.dataset.pid,n=nameOf(pid);if(!net)return;
  if(b.dataset.act==='speak'){sCtl({k:'speak'},pid);sendText(`${me.name} donne la parole à ${n}.`,true)}
  if(b.dataset.act==='mute'){sCtl({k:'mute'},pid);toast(`Micro de ${n} coupé.`)}
  if(b.dataset.act==='kick')confirmDlg(`Faire sortir ${n} ?`,`${n} reviendra à l'accueil. Il ou elle peut revenir avec le lien de la salle.`,'Faire sortir',()=>{sCtl({k:'kick'},pid);sendText(`${n} a été retiré·e de la salle par ${me.name}.`,true)})});
 const la=$('#lowerAll'),ma=$('#muteAll');if(la)la.onclick=()=>{sCtl({k:'lower'});setHand(false);toast('Toutes les mains sont baissées.')};if(ma)ma.onclick=()=>{sCtl({k:'mute'});voice&&voice.setMic(false);toast('Tous les micros sont coupés.')};
 $('#inviteBtn').onclick=invite;renderHeader()}

// ---- discussion
function renderChat(){const l=$('#clog');if(!l)return;const atEnd=l.scrollHeight-l.scrollTop-l.clientHeight<60;
 l.innerHTML=chat.length?chat.map(m=>{if(m.sys)return`<div class="msg sys">${esc(m.t)} <small>${hhmm(m.ts)}</small></div>`;const mine=m.by===me.name;
  const body=m.k==='vn'?(vnUrl[m.id]?`<audio controls preload="metadata" src="${vnUrl[m.id]}"></audio><small>Note vocale · ${Math.round(m.dur)} s</small>`:`<div class="small">🎤 Note vocale de ${Math.round(m.dur)} s (non disponible sur cet appareil après actualisation)</div>`):`<div>${esc(m.t)}</div>`;
  return`<div class="msg${mine?' me':''}"><b style="color:${esc(m.c)}">${esc(m.by)}</b><small>${hhmm(m.ts)}</small>${body}</div>`}).join(''):`<div class="msg sys">Écrivez un message, ou touchez 🎤 pour laisser une note vocale. Pour parler en direct, ouvrez votre micro en haut.</div>`;
 if(atEnd||sideTab==='chat')l.scrollTop=l.scrollHeight}
$('#cform').onsubmit=e=>{e.preventDefault();const v=$('#cin').value.trim();if(!v)return;sendText(v);$('#cin').value=''};
$('#crec').onclick=toggleRec;

// ---- animation
function renderAnim(){const P=PH[S.phase]||PH[0];const A=me.role==='a';let h='';
 h+=`<div class="box now"><small>Étape ${S.phase+1} sur ${PH.length}</small><h3>${esc(P.n)}</h3><p>${esc(P.p)}</p></div>`;
 if(S.phase===9)h+=`<div class="box"><h3>Mon émotion</h3><div class="emos">${EMOS.map(e=>`<button data-emo="${esc(e)}" class="${B.emo[me.name]===e?'on':''}">${esc(e)}</button>`).join('')}</div><p class="small">${Object.entries(B.emo).filter(([n,e])=>EMOS.includes(e)).map(([n,e])=>esc(n)+' : '+esc(e)).join(' · ')||'Personne n\'a encore choisi.'}</p></div>`;
 if(P.title)h+=`<div class="box"><h3>Titre de la fresque</h3><div class="row"><input id="ttl" maxlength="80" value="${esc(S.title)}" aria-label="Titre de la fresque"><button id="ttlok">Valider</button></div></div>`;
 if(A){h+=`<div class="box"><h3>Piloter</h3><div class="row wrap"><button id="tplay">${S.run?'⏸ Pause':'▶ Démarrer le minuteur'}</button><button class="alt" id="trst">↺ Remettre</button><button class="alt" id="tplus">+1 min</button></div>
  <div class="row wrap"><button class="alt" id="prev" ${S.phase?'':'disabled'}>← Étape précédente</button><button id="next" ${S.phase<PH.length-1?'':'disabled'}>Étape suivante →</button></div>
  <div class="row wrap">${P.lot===1?`<button id="lot1">Poser les 15 cartes face texte</button><button class="alt" data-deal="1">Distribuer plutôt</button>`:''}${P.lot>1?`<button data-deal="${P.lot}">Distribuer le lot ${P.lot}</button>`:''}${P.roles?`<button id="roles">Distribuer les rôles</button><button class="alt" id="hintc">Montrer une piste d'action</button>`:''}</div>
  <div class="say">« ${esc(P.say)} »</div><ul>${P.a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
  <div class="box"><h3>Guider la vue</h3><div class="row wrap"><button class="alt" id="gather">👁️ Montrer ma vue à tous</button></div><label class="chk"><input type="checkbox" id="guide" ${guiding?'checked':''}> Guider la vue de tout le monde en continu</label></div>
  <details class="box" id="setd" ${setOpen?'open':''}><summary><b>Réglages de la partie</b></summary>
  <label class="small" style="display:grid;gap:4px;margin-top:8px">Minutage<select id="fmt"><option value="3h" ${S.fmt!=='1h'?'selected':''}>Officiel ADEME, environ 3 h</option><option value="1h" ${S.fmt==='1h'?'selected':''}>Express 1 h (à faire valider par l'ADEME)</option></select></label>
  <div class="row wrap"><button class="alt" id="ref">${S.ref?'Masquer':'Afficher'} les liens suggérés</button></div><p class="small">Liens suggérés : relations évoquées au dos des cartes, à titre indicatif. ${linkScore()}</p>
  <div class="row wrap"><button class="alt" id="resetB">Recommencer la partie</button><button class="danger" id="closeS">Clôturer la session</button></div></details>`}
 else h+=`<div class="box"><h3>Comment jouer</h3><ul><li>Touchez une carte de votre main pour la lire, puis expliquez-la aux autres avec vos mots (micro ou discussion).</li><li>Glissez-la sur la table, près des cartes liées.</li><li>« Relier » trace une flèche de cause à effet ; « Post-it » ajoute une idée.</li><li>✋ pour demander la parole, 😀 pour réagir.</li></ul></div>`;
 h+=`<div class="box"><h3>Où en est la table</h3><p class="small">${stats()}</p><div class="row wrap"><button class="alt" id="pngB">🖼️ Télécharger l'image</button><button class="alt" id="bilB">📝 Bilan</button></div></div>`;
 $('#paneAnim').innerHTML=h;bindAnim()}
let setOpen=false;
function stats(){let t=0,hd=0,txt=0;for(const id in B.cards){const c=B.cards[id];if(CARD[id].l>5)continue;if(c.on===2){t++;if(c.f===1)txt++}if(c.on===1)hd++}const L=Object.values(B.links).filter(l=>l&&!l.del).length,N=Object.values(B.notes).filter(n=>n&&!n.del).length;return`${t} carte(s) sur 50 posée(s) dont ${txt} face texte, ${hd} en main, ${L} lien(s), ${N} post-it(s).`}
function linkScore(){const set=new Set(DATA.ref.map(([a,b])=>[a,b].sort().join('-')));const mine=Object.values(B.links).filter(l=>l&&!l.del);const hit=mine.filter(l=>set.has([l.a,l.b].sort().join('-'))).length;return mine.length?`Vos liens qui en font partie : ${hit} sur ${mine.length}.`:''}
function bindAnim(){const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 const sd=$('#setd');if(sd)sd.ontoggle=()=>{setOpen=sd.open};
 on('tplay',()=>{if(S.run)patch('session',{run:false,tLeft:left()});else patch('session',{run:true,tEnd:Date.now()+Math.max(1,left())*1000})});
 on('trst',()=>patch('session',{run:false,tLeft:dur(S.phase)}));
 on('tplus',()=>{if(S.run)patch('session',{tEnd:S.tEnd+60000});else patch('session',{tLeft:left()+60})});
 on('prev',()=>goPhase(S.phase-1));on('next',()=>goPhase(S.phase+1));
 on('lot1',placeLot1);on('roles',dealRoles);on('hintc',showHint);
 on('ref',()=>patch('session',{ref:!S.ref}));on('resetB',resetBoard);on('closeS',closeSession);
 on('pngB',()=>exportPNG());on('bilB',downloadBilan);
 on('gather',()=>{if(net){sView(curView());toast('Tout le monde voit maintenant la même partie de la table que vous.')}});
 const g=$('#guide');if(g)g.onchange=()=>{guiding=g.checked;if(guiding&&net)sView(curView())};
 on('ttlok',()=>{patch('session',{title:($('#ttl').value||'').trim().slice(0,80)});toast('Titre enregistré.')});
 const f=$('#fmt');if(f)f.onchange=()=>{const fmt=f.value==='1h'?'1h':'3h';patch('session',{fmt,run:false,tLeft:(fmt==='1h'?PH[S.phase].m1:PH[S.phase].m)*60})};
 document.querySelectorAll('#paneAnim [data-deal]').forEach(b=>b.onclick=()=>deal(+b.dataset.deal));
 document.querySelectorAll('#paneAnim [data-emo]').forEach(b=>b.onclick=()=>patch('board',{emo:{[me.name]:b.dataset.emo}}))}
function goPhase(i){if(i<0||i>=PH.length)return;patch('session',{phase:i,run:false,tLeft:dur(i)})}
function dealTargets(){const ps=players().filter(p=>p.r==='p'&&!p.away).map(p=>p.n);return ps.length?ps:[me.name]}
function deal(l){const ids=lotIds(l).filter(id=>B.cards[id].on===0);if(!ids.length){toast('Ce lot est déjà distribué.');return}const ps=dealTargets();const p={cards:{}};ids.forEach((id,i)=>p.cards[id]={on:1,h:ps[i%ps.length],f:0});patch('board',p);toast(`Lot ${l} : ${ids.length} cartes distribuées à ${ps.length} joueur(s).`);sendText(`Lot ${l} distribué : regardez votre main en bas de l'écran.`,true)}
function placeLot1(){const ids=lotIds(1).filter(id=>B.cards[id].on===0);if(!ids.length){toast('Les cartes du lot 1 sont déjà en jeu.');return}const p={cards:{}};ids.forEach((id,i)=>p.cards[id]={on:2,h:'',f:1,x:80+(i%5)*190,y:200+Math.floor(i/5)*190,z:1});patch('board',p)}
function dealRoles(){const ids=ROLES.map(r=>r[0]).filter(id=>B.cards[id].on===0).sort(()=>Math.random()-.5);const ps=dealTargets();if(!ids.length){toast('Les rôles sont déjà distribués.');return}const p={cards:{}};ps.forEach((n,i)=>{if(ids[i])p.cards[ids[i]]={on:1,h:n}});patch('board',p);toast('Rôles distribués.')}
function showHint(){const ids=ACTS.map(a=>a[0]).filter(id=>B.cards[id].on===0);if(!ids.length){toast('Toutes les pistes sont déjà montrées.');return}const k=ACTS.length-ids.length;patch('board',{cards:{[ids[0]]:{on:2,f:0,h:'',x:2380+(k%4)*190,y:1260+Math.floor(k/4)*180,z:1}}})}
function resetBoard(){confirmDlg('Recommencer la partie ?','Toutes les cartes reviennent dans la pioche, les liens et post-its sont effacés pour toute la salle. La discussion est conservée.','Recommencer',()=>setAll(fresh(),{...freshS(),fmt:S.fmt,sid:S.sid,tLeft:dur(0)}))}
function bilanText(){const notes=Object.values(B.notes).filter(n=>n&&!n.del&&typeof n.t==='string');const act=notes.filter(n=>n.x>2330&&n.y<1150),pas=notes.filter(n=>n.x>2330&&n.y>=1150),other=notes.filter(n=>n.x<=2330);
 const L=Object.values(B.links).filter(l=>l&&!l.del&&CARD[l.a]&&CARD[l.b]);
 return`Fresque du Sol · salle ${roomName} · ${new Date().toLocaleDateString('fr-FR')}\nTitre : ${S.title||'(sans titre)'}\nParticipants : ${players().map(p=>p.n).join(', ')}\n\nActions proposées :\n${act.map(n=>'- '+n.t+' ('+n.by+')').join('\n')||'-'}\n\nProchains petits pas :\n${pas.map(n=>'- '+n.t+' ('+n.by+')').join('\n')||'-'}\n\nAutres idées :\n${other.map(n=>'- '+n.t+' ('+n.by+')').join('\n')||'-'}\n\nÉmotions : ${Object.entries(B.emo).filter(([n,e])=>e).map(([n,e])=>n+' : '+e).join(', ')||'-'}\n\nLiens tracés (${L.length}) :\n${L.map(l=>'- '+CARD[l.a].t+' → '+CARD[l.b].t).join('\n')||'-'}\n\nCartes : La Fresque du Sol, © ADEME, CC BY-NC-ND 3.0 FR.`}
function download(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}
function downloadBilan(){const t=bilanText();openDlg(`<div class="pad"><h3>Bilan de la fresque</h3><textarea rows="14" readonly>${esc(t)}</textarea></div>`,'<button data-cp>Copier</button><button class="alt" data-dl>Télécharger (.txt)</button>');
 $('#dlgf [data-cp]').onclick=()=>navigator.clipboard.writeText(t).then(()=>toast('Bilan copié.'),()=>toast('Copie impossible : sélectionnez le texte.'));
 $('#dlgf [data-dl]').onclick=()=>download(`bilan-fresque-${roomName}.txt`,new Blob([t],{type:'text/plain;charset=utf-8'}))}
async function exportPNG(snap){const b=snap||B,s=snap?closedInfo&&closedInfo.S||S:S;const W=3200,H=2000,k=.6;const cv=document.createElement('canvas');cv.width=W*k;cv.height=H*k;const g=cv.getContext('2d');g.scale(k,k);
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.strokeStyle='#d9c6b5';g.setLineDash([14,10]);g.lineWidth=3;[[30,150,2240,1820],[2330,150,840,1000],[2330,1200,840,770]].forEach(r=>{g.strokeRect(...r)});g.setLineDash([]);
 g.fillStyle='#8a6a55';g.font='600 30px Montserrat,sans-serif';g.fillText('Notre fresque',50,140);g.fillText('Actions : efficacité / complexité',2350,140);g.fillText('Nos prochains petits pas',2350,1190);
 g.fillStyle='#4C371D';g.fillRect(40,24,2220,90);g.fillStyle='#fff';g.font='800 46px Montserrat,sans-serif';g.textAlign='center';g.fillText(s.title||'Fresque du Sol',1150,84);g.textAlign='left';
 const ims={};await Promise.all(IDS.filter(id=>b.cards[id]&&b.cards[id].on===2&&b.cards[id].f!==1).map(id=>new Promise(r=>{const i=new Image();i.onload=()=>{ims[id]=i;r()};i.onerror=r;i.src=img(id)})));
 const P=id=>{const c=b.cards[id];return c&&c.on===2?{x:c.x+75,y:c.y+75}:null};
 g.strokeStyle='#4C371D';g.fillStyle='#4C371D';g.lineWidth=5;for(const l of Object.values(b.links||{})){if(!l||l.del)continue;const a=P(l.a),c=P(l.b);if(!a||!c)continue;const q=seg(a,c);g.beginPath();g.moveTo(q.x1,q.y1);g.lineTo(q.x2,q.y2);g.stroke();const an=Math.atan2(q.y2-q.y1,q.x2-q.x1);g.beginPath();g.moveTo(q.x2,q.y2);g.lineTo(q.x2-18*Math.cos(an-.4),q.y2-18*Math.sin(an-.4));g.lineTo(q.x2-18*Math.cos(an+.4),q.y2-18*Math.sin(an+.4));g.fill()}
 for(const id of IDS){const c=b.cards[id];if(!c||c.on!==2)continue;if(ims[id])g.drawImage(ims[id],c.x,c.y,150,150);else{g.fillStyle='#6cc04a';g.fillRect(c.x,c.y,150,150);g.fillStyle='#fff';g.font='800 60px Montserrat,sans-serif';g.fillText('?',c.x+58,c.y+98)}}
 for(const n of Object.values(b.notes||{})){if(!n||n.del||typeof n.t!=='string')continue;g.fillStyle=NOTECOL.includes(n.c)?n.c:NOTECOL[0];g.fillRect(n.x,n.y,170,120);g.fillStyle='#2b1c14';g.font='700 16px Montserrat,sans-serif';let line='',y=n.y+24;for(const w of n.t.split(/\s+/)){if(g.measureText(line+w).width>150){g.fillText(line,n.x+10,y);line='';y+=19;if(y>n.y+110)break}line+=w+' '}if(y<=n.y+110)g.fillText(line,n.x+10,y)}
 g.fillStyle='#8a6a55';g.font='500 20px Montserrat,sans-serif';g.fillText(`Salle ${roomName} · ${new Date().toLocaleDateString('fr-FR')} · Cartes La Fresque du Sol © ADEME (CC BY-NC-ND) · Salle en ligne DuSol`,40,1990);
 cv.toBlob(bl=>{if(bl)download(`fresque-${roomName}.png`,bl);toast('Image de la fresque téléchargée.')},'image/png')}

// ================= clôture =================
function closeSession(){confirmDlg('Clôturer définitivement la session ?','Tout le monde verra l\'écran de fin avec le bilan. La table et la discussion seront effacées des relais : personne ne pourra plus rejoindre cette session. Pensez à télécharger l\'image de la fresque, elle sera aussi proposée sur l\'écran de fin.','Clôturer la session',()=>{
 const d={at:Date.now(),by:me.name,title:S.title||'',bilan:bilanText(),players:players().map(p=>p.n)};
 if(net){net.keep('closed',d);sEnd(d);net.keep('state',null);net.keep('chat',null)}sessionClosed(d,true)})}
function sessionClosed(d,live){if(closedInfo)return;closedInfo=Object.assign({},d,{B:clone(B),S:clone(S)});try{voice&&voice.setMic(false)}catch(e){}
 store.del(LKEY());store.del('fds2-chat-'+roomName);const hasBoard=live&&IDS.some(id=>B.cards[id]&&B.cards[id].on===2);
 showEnd(`<img src="img/logo-couleur.png" alt="DuSol" class="endlogo"><h2>Session terminée</h2><p>${live?`${esc(d.by||'L\'animateur')} a clôturé la session de la salle « ${esc(roomName)} ».`:`La session de la salle « ${esc(roomName)} » a été clôturée le ${new Date(d.at).toLocaleString('fr-FR',{dateStyle:'long',timeStyle:'short'})}.`}</p>
  ${d.title?`<p class="ftitle">« ${esc(d.title)} »</p>`:''}<p>Merci à toutes et à tous pour votre participation !</p>
  <div class="row wrap center">${hasBoard?'<button id="endPng">🖼️ Télécharger l\'image de la fresque</button>':''}${d.bilan?'<button class="alt" id="endBil">📝 Voir le bilan</button>':''}<button class="alt" id="endHome">Retour à l'accueil</button>${me.role==='a'?'<button class="alt" id="endNew">Ouvrir une nouvelle session dans cette salle</button>':''}</div>`);
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('endPng',()=>exportPNG(closedInfo.B));on('endBil',()=>openDlg(`<div class="pad"><h3>Bilan</h3><textarea rows="14" readonly>${esc(d.bilan)}</textarea></div>`,'<button data-cp>Copier</button>')||($('#dlgf [data-cp]').onclick=()=>navigator.clipboard.writeText(d.bilan).then(()=>toast('Bilan copié.'))));
 on('endHome',()=>{store.set('fds-me',{n:me.name,r:me.role,room:'',in:0});try{net&&net.leave()}catch(e){}location.href=location.pathname});
 on('endNew',()=>{if(!net)return;net.keep('closed',null);closedInfo=null;chat=[];chatSeen.clear();unread=0;stamp=0;setAll(fresh(),{...freshS(),fmt:S.fmt});sCtl({k:'reopen'});$('#endScreen').hidden=true;renderChat();toast('Nouvelle session ouverte : invitez les participants.')})}
function showEnd(html){$('#endScreen').innerHTML=`<div class="endbox">${html}</div>`;$('#endScreen').hidden=false;if($('#dlg').open)$('#dlg').close()}

// ================= dialogues =================
const dlg=$('#dlg');
function openDlg(b,f){$('#dlgb').innerHTML=b;$('#dlgf').innerHTML=f+'<button class="alt" data-close>Fermer</button>';if(!dlg.open)dlg.showModal()}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
function confirmDlg(t,m,okLabel,ok){openDlg(`<div class="pad"><h3>${esc(t)}</h3><p>${esc(m)}</p></div>`,`<button data-ok class="${/Clôturer|sortir/.test(okLabel)?'danger':''}">${esc(okLabel)}</button>`);$('#dlgf [data-ok]').onclick=()=>{dlg.close();ok()}}
function spotlight(id,by){if(dlg.open&&$('#nt')){toast(`📢 ${by} montre la carte « ${CARD[id].t} ».`);return}showCard(id,by);son&&son.beep(740,.1,.05)}
function showCard(id,spotBy){const c=B.cards[id],d=CARD[id];if(!c||!d)return;const txt=c.on===2&&c.f===1;const inHand=c.on===1&&c.h===me.name;
 const body=`${spotBy?`<div class="spot">📢 ${esc(spotBy)} montre cette carte à tout le monde</div>`:''}<div class="dlg">${txt?`<div class="q" style="background:${KCOL[d.k]}">?</div>`:`<img src="${img(id)}" alt="">`}<div>${txt?'<h3>Définition à deviner</h3>':`<h3>${esc(d.t)}</h3><p class="small">${d.k in KIND?esc(KIND[d.k])+' · lot '+d.l+' · carte '+d.n:''}</p>`}${(d.b||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${inHand?'<p class="small">Conseil : lisez dans votre tête, puis expliquez aux autres avec vos mots avant de poser la carte.</p>':''}</div></div>`;
 let f='';if(!spotBy&&(c.on===2||inHand))f+='<button class="alt" data-spot>📢 Montrer à tous</button>';if(txt)f+='<button data-flip>On a trouvé : retourner</button>';
 if(c.on===2&&c.f===0&&d.l===1)f+='<button class="alt" data-unflip>Remettre face texte</button>';if(c.on===2&&me.role==='a')f+='<button class="alt" data-back>Remettre dans la pioche</button>';if(inHand)f+='<button data-place>Poser sur la table</button>';
 openDlg(body,f);const q=s=>$('#dlgf '+s);
 if(q('[data-spot]'))q('[data-spot]').onclick=()=>{if(net)sSpot({id});toast('Carte montrée à tout le monde.')};
 if(q('[data-flip]'))q('[data-flip]').onclick=()=>{patch('board',{cards:{[id]:{f:0}}});dlg.close();sendText(`Carte trouvée : « ${d.t} ».`,true)};
 if(q('[data-unflip]'))q('[data-unflip]').onclick=()=>{patch('board',{cards:{[id]:{f:1}}});dlg.close()};
 if(q('[data-back]'))q('[data-back]').onclick=()=>{const p={cards:{[id]:{on:0,h:'',f:0}},links:{}};for(const lid in B.links){const l=B.links[lid];if(l&&!l.del&&(l.a===id||l.b===id))p.links[lid]=null}patch('board',p);dlg.close()};
 if(q('[data-place]'))q('[data-place]').onclick=()=>{const r=vp.getBoundingClientRect();const w=toWorld(r.left+r.width/2,r.top+r.height/2);placeCard(id,w.x-75+Math.random()*60,w.y-75+Math.random()*60);dlg.close()}}
function noteDlg(nid,at){const n=nid?B.notes[nid]:null;const cur=n?n.c:NOTECOL[0];
 openDlg(`<div class="pad"><h3>${n?'Modifier le post-it':'Nouveau post-it'}</h3><textarea id="nt" rows="4" maxlength="160" aria-label="Texte du post-it">${esc(n?n.t:'')}</textarea><div class="row" style="margin-top:10px" id="ncol">${NOTECOL.map(c=>`<button data-c="${c}" aria-label="Couleur" style="background:${c};min-width:44px;${c===cur?'outline:3px solid #2b1c14':''}">&nbsp;</button>`).join('')}</div></div>`,`${n?'<button class="alt" data-del>Supprimer</button>':''}<button data-ok>Coller</button>`);
 let col=cur;$('#ncol').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;col=b.dataset.c;$('#ncol').querySelectorAll('button').forEach(x=>x.style.outline=x===b?'3px solid #2b1c14':'')};setTimeout(()=>$('#nt').focus(),50);
 $('#dlgf [data-ok]').onclick=()=>{const t=$('#nt').value.trim().slice(0,160);if(!t){dlg.close();return}if(n)patch('board',{notes:{[nid]:{t,c:col}}});else patch('board',{notes:{[rid()]:{t,c:col,by:me.name,x:Math.round(at.x-85),y:Math.round(at.y-55),z:zTop()}}});dlg.close()};
 if(n)$('#dlgf [data-del]').onclick=()=>{patch('board',{notes:{[nid]:null}});dlg.close()}}
function tutorial(){openDlg(`<div class="pad tut"><h2>Bienvenue dans la salle, ${esc(me.name)}</h2><ol>
<li><b>Le principe.</b> Comme en salle : on construit ensemble une fresque qui explique ce qu'est un sol, ses fonctions, les services qu'il nous rend, les menaces et les solutions. Pas de concours : on discute.</li>
<li><b>Votre main</b> (en bas). L'animateur distribue les cartes lot par lot. Touchez une carte pour la lire, puis expliquez-la aux autres.</li>
<li><b>La table</b> (au centre). Glissez la carte vers la table. Tout le monde la voit bouger en direct. « Relier » trace une flèche, « Post-it » ajoute une idée.</li>
<li><b>Parler.</b> 🎙️ Micro pour parler en direct (des écouteurs évitent l'écho), ✋ pour demander la parole, 💬 pour écrire ou laisser une note vocale, 😀 pour réagir.</li>
<li><b>L'animateur</b> pilote les étapes et le minuteur. L'onglet « Animation » dit toujours ce qu'on fait maintenant.</li></ol></div>`,'<button class="alt" data-guidefull>📘 Guide complet</button><button data-close>C\'est parti</button>');const gb=document.querySelector('#dlgf [data-guidefull]');if(gb)gb.onclick=()=>{dlg.close();window.FDSGuide&&window.FDSGuide.open(me.role)};store.set('fds-tut',1)}

// ================= glisser =================
let drag=null,pan=null,pinch=null;const touches=new Map();
function zTop(){let z=1;for(const id in B.cards)z=Math.max(z,B.cards[id].z||1);for(const n in B.notes)if(B.notes[n]&&!B.notes[n].del)z=Math.max(z,B.notes[n].z||1);return z+1}
function placeCard(id,x,y){x=Math.round(Math.min(3040,Math.max(0,x)));y=Math.round(Math.min(1840,Math.max(120,y)));patch('board',{cards:{[id]:{on:2,h:'',x,y,z:zTop()}}})}
vp.addEventListener('pointerdown',e=>{if(e.target.closest('.tools,.pill'))return;touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touches.size===2){const [a,b]=[...touches.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:view.s,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2};pan=null;if(drag){drag=null;renderItems()}return}
 const cardE=e.target.closest('#items .card'),noteE=e.target.closest('#items .note'),hit=e.target.closest('line.hit');
 if(tool==='link'&&cardE){const id=cardE.dataset.id;if(!linkFrom){linkFrom=id;renderItems();hint('Maintenant, touchez la carte liée.')}else if(linkFrom!==id){const a=linkFrom;linkFrom=null;const dup=Object.values(B.links).some(l=>l&&!l.del&&((l.a===a&&l.b===id)||(l.a===id&&l.b===a)));if(!dup)patch('board',{links:{[rid()]:{a,b:id,by:me.name}}});hint('Lien tracé. Touchez une autre carte pour un nouveau lien, ou « Déplacer » pour finir.')}return}
 if(tool==='note'&&!cardE&&!noteE){noteDlg(null,toWorld(e.clientX,e.clientY));setTool('move');return}
 if(hit){const lid=hit.dataset.lid,l=B.links[lid];if(l)confirmDlg('Supprimer ce lien ?',`${CARD[l.a].t} → ${CARD[l.b].t}`,'Supprimer',()=>patch('board',{links:{[lid]:null}}));return}
 if(cardE||noteE){const w=toWorld(e.clientX,e.clientY),el=cardE||noteE;drag={id:cardE?cardE.dataset.id:null,nid:noteE?noteE.dataset.nid:null,el,ox:w.x-parseFloat(el.style.left),oy:w.y-parseFloat(el.style.top),x0:e.clientX,y0:e.clientY,moved:false};el.setPointerCapture(e.pointerId);return}
 pan={x0:e.clientX,y0:e.clientY,vx:view.x,vy:view.y};vp.setPointerCapture(e.pointerId)});
vp.addEventListener('pointermove',e=>{if(touches.has(e.pointerId))touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pinch&&touches.size===2){const [a,b]=[...touches.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const r=vp.getBoundingClientRect();zoom((pinch.s*d/pinch.d)/view.s,pinch.cx-r.left,pinch.cy-r.top);return}
 const w=toWorld(e.clientX,e.clientY);pres({cur:{x:Math.round(w.x),y:Math.round(w.y)}});
 if(pan){view.x=pan.vx+e.clientX-pan.x0;view.y=pan.vy+e.clientY-pan.y0;applyTransform();viewChanged(true);return}
 if(drag){if(!drag.moved&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>5){drag.moved=true;drag.el.style.zIndex=9999}
  if(drag.moved){const x=Math.round(w.x-drag.ox),y=Math.round(w.y-drag.oy);drag.el.style.left=x+'px';drag.el.style.top=y+'px';if(drag.id){pres({d:{id:drag.id,x,y}});renderLinks()}}}});
const endPtr=e=>{touches.delete(e.pointerId);if(touches.size<2)pinch=null;
 if(pan){pan=null;return}if(!drag)return;const d=drag;drag=null;
 if(!d.moved){if(d.id)showCard(d.id);else noteDlg(d.nid);return}
 const x=parseFloat(d.el.style.left),y=parseFloat(d.el.style.top);
 if(d.id){pres({d:null},true);placeCard(d.id,x,y)}else patch('board',{notes:{[d.nid]:{x:Math.round(x),y:Math.round(y),z:zTop()}}})};
vp.addEventListener('pointerup',endPtr);vp.addEventListener('pointercancel',endPtr);
vp.addEventListener('pointerleave',()=>pres({cur:null}));
vp.addEventListener('keydown',e=>{const el=e.target.closest('.card');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showCard(el.dataset.id)}const n=e.target.closest('.note');if(n&&e.key==='Enter'){e.preventDefault();noteDlg(n.dataset.nid)}});
let hd=null;
$('#hand').addEventListener('pointerdown',e=>{const b=e.target.closest('.hc');if(!b)return;hd={id:b.dataset.id,x0:e.clientX,y0:e.clientY,moved:false,g:null};b.setPointerCapture(e.pointerId)});
$('#hand').addEventListener('pointermove',e=>{if(!hd)return;if(!hd.moved&&Math.hypot(e.clientX-hd.x0,e.clientY-hd.y0)>6){hd.moved=true;hd.g=document.createElement('div');hd.g.className='ghost';hd.g.innerHTML=`<img src="${img(hd.id)}" alt="">`;document.body.appendChild(hd.g)}if(hd.moved){hd.g.style.left=e.clientX+'px';hd.g.style.top=e.clientY+'px';const w=toWorld(e.clientX,e.clientY);pres({cur:{x:Math.round(w.x),y:Math.round(w.y)}})}});
$('#hand').addEventListener('pointerup',e=>{if(!hd)return;const d=hd;hd=null;if(d.g)d.g.remove();if(!d.moved){showCard(d.id);return}const r=vp.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;const w=toWorld(e.clientX,e.clientY);placeCard(d.id,w.x-75,w.y-75)});
$('#hand').addEventListener('pointercancel',()=>{if(hd&&hd.g)hd.g.remove();hd=null});
addEventListener('resize',()=>renderCursors());
setInterval(()=>{if(!$('#app').hidden){renderCursors();renderFollow()}},400);

function renderNav(){document.querySelectorAll('#mnav [data-nav]').forEach(b=>b.classList.toggle('on',b.dataset.nav==='table'?!sideOpen:(sideOpen&&b.dataset.nav===sideTab)));const mb=$('#mnav [data-nav=chat] .badge');mb.hidden=!unread;mb.textContent=unread;const pp=$('#mnav [data-nav=people] span');pp.textContent='Groupe ('+players().filter(p=>!p.away).length+')'}
function renderNavSoon(){setTimeout(renderNav,0)}
document.querySelectorAll('#mnav [data-nav]').forEach(b=>b.onclick=()=>{const t=b.dataset.nav;if(t==='table'){openSide(false)}else setTab(t)});

}
