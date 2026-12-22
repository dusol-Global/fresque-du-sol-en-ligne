document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded',()=>{
 const jc=document.getElementById('jcount');if(jc){const d=Math.ceil((new Date(2026,11,19)-new Date(new Date().toDateString()))/864e5);jc.textContent=d>1?'J-'+d:d===1?'Demain':d===0?"C'est aujourd'hui !":'';if(!jc.textContent)jc.remove()}
 const h=document.querySelector('.hero');if(h&&!matchMedia('(prefers-reduced-motion: reduce)').matches)for(let i=0;i<14;i++){const s=document.createElement('i');s.className='spore';s.style.left=(Math.random()*100)+'%';s.style.bottom=(90+Math.random()*80)+'px';s.style.animationDelay=(-Math.random()*9)+'s';s.style.animationDuration=(7+Math.random()*6)+'s';const z=4+Math.random()*7;s.style.width=s.style.height=z+'px';h.appendChild(s)}
 const els=document.querySelectorAll('.lsec');els.forEach(e=>e.classList.add('reveal'));
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('in'));
});
'use strict';
/* Page d'accueil : animation de découverte, vidéo, guides participant et animateur. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const PH=window.FDS_PH||[];

/* ================= ANIMATION « LA FRESQUE DU SOL EN 1 MINUTE » ================= */
const dots=n=>Array.from({length:n},(_,i)=>`<i class="dotlife" style="left:${8+((i*37)%84)}%;top:${48+((i*23)%46)}%;animation-delay:${(i*0.37)%2.4}s"></i>`).join('');
const SC=[
{d:10,say:"Sous nos pieds se cache un monde vivant : le sol. Des couches de terre, des racines, des vers, et des milliards d'êtres vivants.",
 cap:"Sous nos pieds, un monde <b>vivant</b> : couches de terre, racines, vers de terre et milliards de micro-organismes.",
 html:`<div class="tree" style="left:56%"><svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="44" y="55" width="12" height="45" fill="#6b4a2a"/><circle cx="50" cy="38" r="30" fill="#4f8a2f"/><circle cx="30" cy="50" r="18" fill="#5f9e3a"/><circle cx="70" cy="50" r="18" fill="#5f9e3a"/></svg></div>
 <div class="hz h0"><span>Humus</span></div><div class="hz h1"><span>Terre arable</span></div><div class="hz h2"><span>Sous-sol</span></div><div class="hz h3"><span>Roche mère</span></div>
 <div class="grass"></div>
 <svg class="roots" style="left:52%" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M18 0 C18 20 10 30 6 55"/><path d="M18 0 C20 25 30 35 34 70"/><path d="M18 5 C14 20 22 40 18 90"/><path d="M18 10 C26 18 40 22 48 40"/></svg>
 ${dots(18)}<div class="worm"></div>
 <div class="ttl" style="color:#1f2a18;text-shadow:none"><small style="color:#5b3a12">La Fresque du Sol</small>Le sol, c'est vivant</div>`},
{d:9,say:"Le sol se forme très lentement : il faut jusqu'à mille ans pour former un seul centimètre de sol. À l'échelle d'une vie humaine, il ne se renouvelle pas.",
 cap:"Il se forme très lentement : jusqu'à <b>1 000 ans pour 1 cm</b> de sol (FAO). À l'échelle d'une vie, il ne se renouvelle pas.",
 html:`<div class="s2bg"></div><div class="clockic"></div><div class="ruler"><i></i><b>1 cm</b></div>
 <div class="bigN"><strong>1 000</strong><span>ans pour 1 cm de sol</span></div>
 <div class="ttl"><small>Une ressource lente</small>Le sol met des siècles à naître</div>`},
{d:11,say:"Le sol nous nourrit : environ quatre-vingt-quinze pour cent de notre alimentation en dépend. Il filtre l'eau, stocke le carbone, et abrite plus de la moitié des espèces vivantes.",
 cap:"Il nous rend des <b>services</b> chaque jour : manger, boire une eau filtrée, limiter le réchauffement, abriter la vie.",
 html:`<div class="s3bg"></div><div class="ttl"><small>Ce que le sol fait pour nous</small>Il nous nourrit et nous protège</div>
 <div class="svc"><div><em>🌾</em><strong>95 %</strong><span>de notre alimentation vient des sols</span></div><div><em>💧</em><strong>Filtre</strong><span>l'eau de pluie avant les nappes</span></div><div><em>🌳</em><strong>Carbone</strong><span>stocké dans la matière organique</span></div><div><em>🐛</em><strong>59 %</strong><span>des espèces vivent dans le sol</span></div></div>`},
{d:10,say:"Mais le sol est menacé. Érosion, tassement, pollution, béton : environ un tiers des sols du monde sont déjà dégradés.",
 cap:"Mais il est <b>menacé</b> : érosion, tassement, pollution, béton. Environ <b>un tiers</b> des sols du monde sont dégradés (FAO).",
 html:`<div class="s4bg"></div><svg class="crack" viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M5 0 L12 14 L8 26 L16 40 L13 60"/><path d="M40 0 L36 12 L44 24 L38 38"/><path d="M62 0 L68 10 L63 22 L70 36 L66 50"/><path d="M12 14 L24 18"/><path d="M44 24 L54 28"/></svg>
 <div class="threats"><span>Érosion</span><span>Tassement</span><span>Pollution</span><span>Béton</span></div>
 <div class="third">1/3</div>
 <div class="ttl" style="top:auto;bottom:30%;left:5%;right:35%"><small>Ce qui l'abîme</small>Un trésor fragile</div>`},
{d:11,say:"La Fresque du Sol est un atelier collaboratif. En trois heures, avec cinquante cartes, un groupe de huit personnes et un animateur construisent ensemble une grande fresque qui relie le sol, ses fonctions, ses services, ses menaces et les solutions.",
 cap:"<b>La Fresque du Sol</b> : en équipe, on pose 50 cartes et on trace les liens de cause à effet pour comprendre le sol.",
 html:`<div class="s5bg"></div><div class="table5"><div class="tb5"><svg class="links5" viewBox="0 0 300 100"><defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#4C371D"/></marker></defs>
 <path d="M51 26 C70 16 82 16 95 22" style="animation-delay:2s"/><path d="M111 38 C114 42 118 44 122 46" style="animation-delay:2.3s"/><path d="M148 50 C160 46 168 43 179 40" style="animation-delay:2.6s"/><path d="M207 34 C216 26 224 24 233 26" style="animation-delay:2.9s"/><path d="M69 70 C90 80 112 80 131 73" style="animation-delay:3.2s"/><path d="M159 73 C180 80 198 80 209 75" style="animation-delay:3.5s"/></svg>
 ${[['01',8,14],['05',32,10],['18',40,38],['26',60,26],['29',78,14],['33',14,56],['37',44,58],['44',70,60],['12',86,48]].map((c,i)=>`<div class="fc" style="background-image:url(c/${c[0]}.jpg);left:${c[1]}%;top:${c[2]}%;animation-delay:${0.2+i*0.18}s"></div>`).join('')}</div></div>
 <div class="facts5"><span>50 cartes</span><span>8 joueurs</span><span>1 animateur</span><span>3 heures</span></div>
 <div class="ttl" style="top:4%"><small style="color:#8a5a12">L'atelier</small>Une fresque, à plusieurs</div>`},
{d:11,say:"Vous allez comprendre comment fonctionne le sol, relier les causes et les conséquences, puis imaginer des actions concrètes. Et vous, quel sera votre premier petit pas ?",
 cap:"Comprendre, relier, agir. <b>Et vous, quel sera votre petit pas ?</b> Rejoignez une salle ci-dessous.",
 html:`<div class="s6bg"></div><div class="ttl"><small>Ce que vous allez vivre</small>Comprendre, relier, agir</div>
 <div class="path6"><div><em>🔎</em><div><strong>Comprendre</strong><span>De quoi est fait un sol, ce qu'il fait</span></div></div><div><em>🔗</em><div><strong>Relier</strong><span>Services, menaces : causes et effets</span></div></div><div><em>🌱</em><div><strong>Agir</strong><span>Des actions efficaces, et votre petit pas</span></div></div></div>`}
];
function story(root){
 if(!root)return;
 root.innerHTML=`<div class="story"><div class="stage" aria-live="polite">${SC.map((s,i)=>`<div class="scene s${i+1}" data-i="${i}" aria-hidden="true"><div class="cap">${s.cap}</div></div>`).join('')}</div>
 <div class="sbar"><button class="pp" aria-label="Lecture">▶</button><button class="pv" aria-label="Scène précédente">⏮</button><div class="dots">${SC.map((_,i)=>`<i data-i="${i}" title="Scène ${i+1}"><b></b></i>`).join('')}</div><button class="nx" aria-label="Scène suivante">⏭</button><button class="voice" aria-pressed="false" title="Voix off (lecture à voix haute)">🔈 Voix</button></div></div>`;
 const scenes=[...root.querySelectorAll('.scene')],bars=[...root.querySelectorAll('.dots i')];
 const pp=root.querySelector('.pp'),vbtn=root.querySelector('.voice');
 let cur=-1,playing=false,t0=0,raf=0,elapsed=0,voice=false;
 const canSpeak='speechSynthesis' in window;if(!canSpeak)vbtn.hidden=true;
 function speak(txt){if(!voice||!canSpeak)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='fr-FR';u.rate=1.02;const v=speechSynthesis.getVoices().find(v=>/^fr/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}
 function show(i){i=Math.max(0,Math.min(SC.length-1,i));cur=i;elapsed=0;t0=performance.now();
  scenes.forEach((s,k)=>{const on=k===i;if(on){s.innerHTML=SC[k].html+`<div class="cap">${SC[k].cap}</div>`}s.classList.toggle('on',on);s.setAttribute('aria-hidden',on?'false':'true')});
  bars.forEach((b,k)=>{b.classList.toggle('done',k<i);b.firstChild.style.width=k<i?'100%':'0'});
  if(playing)speak(SC[i].say)}
 function tick(now){if(!playing)return;elapsed=(now-t0)/1000;const d=SC[cur].d;bars[cur].firstChild.style.width=Math.min(100,elapsed/d*100)+'%';
  if(elapsed>=d){if(cur<SC.length-1)show(cur+1);else{stop();bars[cur].firstChild.style.width='100%';pp.textContent='↻';pp.setAttribute('aria-label','Revoir');return}}raf=requestAnimationFrame(tick)}
 function play(){if(cur<0||(cur===SC.length-1&&elapsed>=SC[cur].d))show(0);playing=true;t0=performance.now()-elapsed*1000;pp.textContent='❚❚';pp.setAttribute('aria-label','Pause');speak(SC[cur].say);cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
 function stop(){playing=false;cancelAnimationFrame(raf);pp.textContent='▶';pp.setAttribute('aria-label','Lecture');if(canSpeak)speechSynthesis.cancel()}
 pp.onclick=()=>playing?stop():play();
 root.querySelector('.pv').onclick=()=>{show(cur-1);if(playing){t0=performance.now()}};
 root.querySelector('.nx').onclick=()=>{show(cur+1);if(playing){t0=performance.now()}};
 bars.forEach(b=>b.onclick=()=>{show(+b.dataset.i);if(playing)t0=performance.now()});
 vbtn.onclick=()=>{voice=!voice;vbtn.setAttribute('aria-pressed',voice);vbtn.textContent=voice?'🔊 Voix':'🔈 Voix';if(voice&&playing)speak(SC[cur].say);else if(canSpeak)speechSynthesis.cancel()};
 show(0);
 // lecture automatique quand l'animation devient visible (sans voix, qui demande un geste)
 if('IntersectionObserver' in window){let auto=false;new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!auto&&!matchMedia('(prefers-reduced-motion: reduce)').matches){auto=true;play()}else if(!e.isIntersecting&&playing)stop()})},{threshold:.5}).observe(root)}
 window.FDS_story={play,stop};
}

/* ================= VIDÉO (chargée seulement au clic) ================= */
function video(root){if(!root)return;const id=root.dataset.yt;
 root.innerHTML=`<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><div class="play"><span>▶</span></div>`;
 const go=()=>{if(window.FDS_story)window.FDS_story.stop();root.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Vidéo Fresque du Sol" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`};
 root.onclick=go;root.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};root.tabIndex=0;root.setAttribute('role','button');root.setAttribute('aria-label','Lire la vidéo')}

/* ================= GUIDE PARTICIPANT ================= */
const QZ=[
 {q:"Vous recevez une carte. Que faites-vous ?",o:["Je la garde pour moi en attendant mon tour","Je la lis, puis je l'explique aux autres avec mes mots et je la pose près des cartes liées","J'attends que l'animateur la pose à ma place"],a:1,ok:"Exactement : c'est vous qui faites vivre vos cartes.",ko:"Pas tout à fait : vos cartes n'existent pour le groupe que si vous les expliquez."},
 {q:"Un autre joueur pose un service que votre carte menace abîme.",o:["Je réagis tout de suite : je parle ou je lève la main, et je pose ma carte à côté avec une flèche","J'attends la fin du lot","Je ne dis rien, il a déjà posé sa carte"],a:0,ok:"Oui : la réactivité fait avancer la fresque.",ko:"Mieux vaut réagir tout de suite : c'est en reliant les cartes qu'on comprend."},
 {q:"Fonction écologique ou service écosystémique ?",o:["C'est la même chose","Fonction = ce que le sol fait ; service = ce que nous, humains, en retirons","Service = ce que le sol fait ; fonction = ce que nous en retirons"],a:1,ok:"Bravo, c'est la clé du lot 2.",ko:"Retenez : la fonction, c'est ce que le sol fait ; le service, ce que nous en retirons."},
 {q:"Je ne connais rien aux sols.",o:["Je ne peux pas vraiment participer","Aucun souci : on construit la réponse ensemble, il n'y a pas de mauvaise réponse"],a:1,ok:"C'est l'esprit de la fresque : on apprend en discutant.",ko:"Au contraire ! La fresque est faite pour les non-spécialistes."}
];
function guideP(){return `<div class="guide">
<h3>Pourquoi vous êtes là</h3>
<p class="intro">En équipe, avec <b>50 cartes</b>, vous allez comprendre ce qu'est un sol, ce qu'il fait pour nous, ce qui le menace, puis chercher <b>les actions les plus faciles et les plus efficaces</b> pour le préserver. Pas besoin d'être expert : on apprend en discutant, et chaque idée compte.</p>
<h3>Ce qu'on attend de vous</h3>
<div class="cards4"><div><em>🗣️</em><b>Parler</b><p>Lisez vos cartes à voix haute et expliquez-les avec vos mots, au micro ou par écrit.</p></div><div><em>👂</em><b>Écouter</b><p>Bienveillance : pas de mauvaise réponse, on laisse chacun finir son idée.</p></div><div><em>🔗</em><b>Relier</b><p>Cherchez les liens de cause à effet entre votre carte et celles des autres.</p></div><div><em>⚡</em><b>Être réactif</b><p>Une carte touche la vôtre ? Réagissez tout de suite : micro, ✋ ou message.</p></div></div>
<h3>Les 4 familles de cartes</h3>
<div class="kinds"><div style="background:#6cc04a"><b>15</b><span>Composantes : de quoi est fait un sol</span></div><div style="background:#a88b5e"><b>7</b><span>Fonctions : ce que le sol fait</span></div><div style="background:#f39200"><b>15</b><span>Services : ce que nous en retirons</span></div><div style="background:#4b2a6b"><b>13</b><span>Menaces : ce qui l'abîme</span></div></div>
<p class="small" style="margin:8px 0 0">À la fin, chacun reçoit aussi une <b>carte rôle</b> (élu, agriculteur, journaliste…) pour imaginer des solutions.</p>
<h3>Le déroulé en 5 temps</h3>
<ol class="tl">
<li><b>1</b><div><strong>Se présenter</strong><span>Accueil, puis chacun partage un lien avec le sol depuis ce matin (repas, vêtements, maison…).</span></div><time>20 min</time></li>
<li><b>2</b><div><strong>Comprendre le sol</strong><span>Lot 1 : on devine ensemble les 15 définitions. Lot 2 : les 7 fonctions du sol.</span></div><time>30 min</time></li>
<li><b>3</b><div><strong>Services et menaces</strong><span>Lots 3 à 5 : sols agricoles et forestiers, villes, eau et air. Les services d'abord, les menaces réagissent.</span></div><time>40 min</time></li>
<li><b>4</b><div><strong>Relier et ressentir</strong><span>Conséquences sur nos vies, organisation de la fresque, puis chacun dit ce qu'il ressent.</span></div><time>30 min</time></li>
<li><b>5</b><div><strong>Agir</strong><span>Jeu de rôles pour trouver des solutions, votre petit pas personnel, et un titre pour la fresque.</span></div><time>70 min</time></li>
</ol>
<p class="small" style="margin:8px 0 0">Durées du format officiel de 3 h. L'animateur peut utiliser un format plus court.</p>
<h3>Vos gestes dans la salle en ligne</h3>
<div class="demos">
<div class="demo"><div class="dv d-place"><div class="mini-hand"></div><div class="mini-card"></div><span class="finger">👆</span></div><div class="dt"><b>Poser une carte</b>Glissez une carte de votre main (en bas) vers la table. Tout le monde la voit arriver.</div></div>
<div class="demo"><div class="dv d-link"><div class="mini-card c"></div><div class="mini-card"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M34 40 C46 26 56 26 64 44"/></svg></div><div class="dt"><b>Relier deux cartes</b>Outil « Relier » : touchez une carte, puis la carte liée. Une flèche de cause à effet apparaît.</div></div>
<div class="demo"><div class="dv d-zoom"><div class="mini-card m"></div></div><div class="dt"><b>Lire une carte</b>Touchez une carte pour l'agrandir. « 📢 Montrer à tous » l'affiche sur tous les écrans.</div></div>
<div class="demo"><div class="dv d-mic"><div class="mic">🎙️</div></div><div class="dt"><b>Parler en direct</b>Bouton 🎙️ : autorisez le micro. Des écouteurs évitent l'écho.</div></div>
<div class="demo"><div class="dv d-chat"><div class="bub">Ma carte : le tassement 👀</div><div class="bub">Elle abîme l'infiltration !</div><div class="bub">🎤 Note vocale · 0:12</div></div><div class="dt"><b>Écrire ou laisser un vocal</b>Onglet 💬 Discussion : messages écrits et notes vocales jusqu'à 60 s.</div></div>
<div class="demo"><div class="dv d-hand"><div class="hand">✋</div><small>L'animateur vous donne la parole</small></div><div class="dt"><b>Demander la parole</b>Bouton ✋. Quand l'animateur vous la donne, votre micro s'ouvre.</div></div>
</div>
<h3>Prêt à jouer ? 4 questions</h3>
<div class="quiz" data-quiz>${QZ.map((q,i)=>`<div class="qz" data-q="${i}"><p>${i+1}. ${esc(q.q)}</p><div class="opts">${q.o.map((o,k)=>`<button type="button" data-k="${k}">${esc(o)}</button>`).join('')}</div><p class="fb" hidden></p></div>`).join('')}<p class="qres" hidden></p></div>
<div class="gend"><a href="salle.html?role=p" data-go="rejoindre" data-role="p">Je rejoins une salle comme participant →</a></div>
</div>`}

/* ================= GUIDE ANIMATEUR ================= */
const CHECK=["Lire le guide d'animation officiel (PDF ci-dessous), au moins les phases du jeu","Choisir le format : 3 h (officiel) ou version courte (à valider avec l'ADEME)","Choisir un nom de salle et envoyer le lien d'invitation (8 participants maximum)","Tester son micro avec des écouteurs, sur l'appareil qui servira le jour J","Préparer 2 ou 3 exemples et chiffres du territoire (Togo, région) pour ancrer l'atelier dans le réel","Ouvrir la salle 10 minutes avant et accueillir les participants au fil de l'eau"];
function guideA(){const done=LS.get('fds-check')||{};
 const fmt=m=>m>=60?Math.floor(m/60)+' h'+(m%60?(' '+String(m%60).padStart(2,'0')):''):m+' min';
 const tot=PH.reduce((s,p)=>s+(p.m||0),0),tot1=PH.reduce((s,p)=>s+(p.m1||0),0);
 return `<div class="guide">
<h3>Votre rôle</h3>
<p class="intro">Vous êtes <b>facilitateur, pas professeur</b>. Vous ne faites pas la fresque à la place du groupe : vous distribuez les cartes au bon moment, vous gérez le temps, vous faites parler tout le monde et vous apportez une précision quand le groupe bloque. La salle en ligne vous guide à chaque étape : l'onglet <b>Animation</b> dit toujours quoi faire et quoi dire.</p>
<h3>Avant la session</h3>
<ul class="check">${CHECK.map((c,i)=>`<li><label><input type="checkbox" data-ck="${i}" ${done[i]?'checked':''}><span>${esc(c)}</span></label></li>`).join('')}</ul>
<h3>Pendant la session, étape par étape</h3>
<p class="small" style="margin:0 0 10px">Format officiel : ${fmt(tot)} · format court de la salle : ${fmt(tot1)}. Touchez une étape pour voir le détail.</p>
<div class="steps2">${PH.map((p,i)=>`<details><summary><b>${i+1}</b><span>${esc(p.n)}</span><time>${p.m} min · court ${p.m1} min</time></summary><div class="sd">
<h4>Les participants</h4><p style="margin:0">${esc(p.p||'')}</p>
${p.a&&p.a.length?`<h4>Vous</h4><ul>${p.a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
${p.lot?`<h4>Dans la salle</h4><p style="margin:0">${p.lot===1?'Onglet Animation › « Poser les 15 cartes face texte » : elles apparaissent sur la table, à retourner par le groupe.':`Onglet Animation › « Distribuer le lot ${p.lot} » : les cartes arrivent dans les mains des participants.`}</p>`:''}
${p.roles?`<h4>Dans la salle</h4><p style="margin:0">Onglet Animation › « Distribuer les rôles » : chacun reçoit une carte rôle.</p>`:''}
${p.say?`<h4>À dire</h4><p class="say">« ${esc(p.say)} »</p>`:''}</div></details>`).join('')}</div>
<h3>Vos commandes dans la salle</h3>
<div style="overflow-x:auto"><table class="cmd"><thead><tr><th>Pour…</th><th>Faites</th></tr></thead><tbody>
<tr><td>Passer à l'étape suivante</td><td>Onglet <b>Animation</b> › « Étape suivante → ». Le minuteur et la consigne changent chez tout le monde.</td></tr>
<tr><td>Gérer le temps</td><td>Onglet Animation : « Démarrer », « Pause », « +1 min ». Le minuteur s'affiche en haut chez tout le monde, avec un signal à la fin.</td></tr>
<tr><td>Distribuer les cartes</td><td>Bouton du lot dans l'onglet Animation. Les cartes sont réparties entre les participants connectés.</td></tr>
<tr><td>Donner la parole</td><td>Onglet <b>Participants</b> : 🎙️ à côté du prénom. « Baisser toutes les mains », « Couper tous les micros ».</td></tr>
<tr><td>Montrer quelque chose</td><td>« Montrer ma vue à tous » ou « Guider la vue de tout le monde en continu » ; sur une carte, « 📢 Montrer à tous ».</td></tr>
<tr><td>Inviter</td><td>Menu ☰ › « Inviter des participants » copie le lien de la salle.</td></tr>
<tr><td>Garder une trace</td><td>Menu ☰ › image de la fresque, bilan de la session (post-its, actions, petits pas).</td></tr>
<tr><td>Terminer</td><td>Menu ☰ › <b>« Clôturer la session »</b> : la salle se ferme pour tous, avec un écran de fin.</td></tr>
</tbody></table></div>
<h3>Conseils d'animateurs</h3>
<div class="tips">
<div><b>Sondez le niveau</b> du groupe dès l'accueil pour doser vos explications.</div>
<div><b>Notez une timeline</b> avec l'heure de début de chaque lot : le temps file vite.</div>
<div><b>Faites parler les plus discrets</b> : donnez-leur la parole nommément avec 🎙️.</div>
<div><b>Proposez un scribe</b> qui note dans la discussion les questions et phrases fortes.</div>
<div><b>Un retardataire ?</b> Demandez au groupe de lui raconter où il en est : c'est une révision gratuite.</div>
<div><b>Ne donnez pas les réponses</b> trop vite : relancez avec une question (« Qu'est-ce qui se passe si… ? »).</div>
</div>
<h3>Documents officiels</h3>
<div class="docs"><a href="docs/guide-animation.pdf" target="_blank" rel="noopener">📘 Guide d'animation (ADEME)</a><a href="docs/check-list-animateur.pdf" target="_blank" rel="noopener">✅ Check-list de l'animateur</a><a href="docs/annexes.pdf" target="_blank" rel="noopener">📎 Annexes (bienveillance, émotions…)</a><a class="alt" href="https://fresquedusol.com/" target="_blank" rel="noopener">fresquedusol.com ↗</a></div>
<p class="small" style="margin:8px 0 0">Documents © ADEME, licence CC BY-NC-ND 3.0 FR, reproduits sans modification.</p>
<div class="gend"><a href="salle.html?role=a" data-go="rejoindre" data-role="a">J'ouvre une salle comme animateur →</a></div>
</div>`}

function wire(root){
 root.querySelectorAll('[data-quiz]').forEach(qz=>{let score={};qz.querySelectorAll('.qz').forEach(box=>{const q=QZ[+box.dataset.q];box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=k===q.a;box.querySelectorAll('.opts button').forEach(x=>x.classList.remove('ok','ko'));b.classList.add(ok?'ok':'ko');if(!ok)box.querySelector(`[data-k="${q.a}"]`).classList.add('ok');const fb=box.querySelector('.fb');fb.hidden=false;fb.textContent=ok?'✔ '+q.ok:'✘ '+q.ko;fb.style.color=ok?'var(--green)':'#a5321f';if(!(box.dataset.q in score))score[box.dataset.q]=ok;
  const n=Object.keys(score).length;if(n===QZ.length){const g=Object.values(score).filter(Boolean).length;const r=qz.querySelector('.qres');r.hidden=false;r.textContent=g===QZ.length?`🌱 ${g}/${QZ.length} : vous êtes prêt·e, à vous de jouer !`:`${g}/${QZ.length} bonnes réponses du premier coup. Relisez les réponses en vert, et c'est parti !`;LS.set('fds-ready',1)}})})});
 root.querySelectorAll('[data-ck]').forEach(c=>c.onchange=()=>{const d=LS.get('fds-check')||{};d[c.dataset.ck]=c.checked;LS.set('fds-check',d)});
 root.querySelectorAll('[data-go]').forEach(a=>a.onclick=e=>{const ov=$('#guideOv');if(ov){e.preventDefault();ov.remove();return}if(!document.getElementById(a.dataset.go))return;e.preventDefault();if(a.dataset.role){const r=document.querySelector(`input[name=role][value=${a.dataset.role}]`);if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}}const t=document.getElementById(a.dataset.go);if(t)t.scrollIntoView({behavior:'smooth'});setTimeout(()=>{const f=$('#fname');if(f&&!f.value)f.focus({preventScroll:true})},600)});
}
function guides(){const body=$('#guideBody');if(!body)return;if(body.dataset.role){body.innerHTML=body.dataset.role==='a'?guideA():guideP();wire(body);return}const tabs=[...document.querySelectorAll('.gtabs button')];
 const set=r=>{tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.g===r));body.innerHTML=r==='a'?guideA():guideP();wire(body)};
 tabs.forEach(t=>t.onclick=()=>set(t.dataset.g));
 document.querySelectorAll('[data-guide]').forEach(a=>a.addEventListener('click',()=>set(a.dataset.guide)));
 set(location.hash==='#animateur'?'a':'p')}

/* guide plein écran depuis la salle */
window.FDSGuide={open(role){let ov=$('#guideOv');if(ov)ov.remove();ov=document.createElement('div');ov.id='guideOv';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Guide');
 ov.innerHTML=`<div class="gh"><b>${role==='a'?"📘 Guide de l'animateur":'📘 Guide du participant'}</b><button type="button" data-x>Fermer ✕</button></div><div class="lsec">${role==='a'?guideA():guideP()}</div>`;
 document.body.appendChild(ov);ov.querySelector('[data-x]').onclick=()=>ov.remove();
 ov.querySelectorAll('.gend a').forEach(a=>{a.textContent='Retour à la salle';});wire(ov);ov.querySelector('[data-x]').focus()}};

/* ================= NAVIGATION DE L'ACCUEIL ================= */
function nav(){document.querySelectorAll('#lobby a[href^="#"]').forEach(a=>{if(a.dataset.go)return;a.addEventListener('click',e=>{const id=a.getAttribute('href').slice(1);const t=document.getElementById(id);if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth'});if(a.dataset.play&&window.FDS_story)setTimeout(()=>window.FDS_story.play(),500)})});
 // conseil selon le rôle choisi
 const hint=$('#rolehint');const upd=()=>{const r=(document.querySelector('input[name=role]:checked')||{}).value;if(!hint)return;
  hint.innerHTML=r==='a'?`Première fois comme animateur ? <a href="animer.html">Lisez le guide de l'animateur</a> (déroulé, quoi dire, commandes).`:(LS.get('fds-ready')?'Vous avez fait le quiz : vous êtes prêt·e. Bonne fresque !':`Première fois ? <a href="participer.html">Voyez comment ça marche</a> en 3 minutes.`)};
 document.querySelectorAll('input[name=role]').forEach(r=>r.addEventListener('change',upd));upd()}

function init(){const pr=new URLSearchParams(location.search).get('role');if(pr==='a'||pr==='p'){const r=document.querySelector(`input[name=role][value=${pr}]`);if(r)r.checked=true}
 const rs=$('#resume'),me=LS.get('fds-me');if(rs&&me&&me.in&&me.room){rs.innerHTML=`<div class="resume"><span>Vous étiez dans la salle <b>${esc(me.room)}</b> en tant que ${me.r==='a'?'animateur':'participant'}.</span><a href="salle.html">Reprendre ma session →</a></div>`;const lnav=document.querySelector('.lnav');if(lnav)lnav.after(rs)}
const qs=new URLSearchParams(location.search).get('salle');if(qs){const b2=document.querySelector('.hero .b2');if(b2)b2.textContent='Rejoindre la salle « '+qs.slice(0,40)+' »'}
story($('#story'));video($('#yt'));guides();nav()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
