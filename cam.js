// Caméra : vignettes des visages, envoyées par les relais (quelques images par seconde)
window.SalleCam = (() => {
  let net = null, send = null, stream = null, vid = null, timer = null, selfName = '';
  const tiles = {}, W = 176, H = 132, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d');
  const strip = () => { let s = document.getElementById('camstrip'); if (!s) { s = document.createElement('div'); s.id = 'camstrip'; s.setAttribute('aria-label', 'Caméras'); document.body.appendChild(s); } return s; };
  function tile(pid, name, mine) {
    let t = tiles[pid]; if (!t) { const el = document.createElement('figure'); el.className = 'camt' + (mine ? ' me' : ''); el.innerHTML = '<img alt=""><figcaption></figcaption>'; strip().appendChild(el); t = tiles[pid] = { el, img: el.querySelector('img'), cap: el.querySelector('figcaption'), seen: 0 }; }
    t.cap.textContent = name; return t;
  }
  function drop(pid) { const t = tiles[pid]; if (t) { t.el.remove(); delete tiles[pid]; } toggleStrip(); }
  function toggleStrip() { strip().classList.toggle('on', Object.keys(tiles).length > 0); }
  function onFrame(d, pid) {
    if (!d || typeof d !== 'object') return; if (d.off) { drop(pid); return; }
    if (typeof d.i !== 'string' || !d.i.startsWith('data:image/jpeg') || d.i.length > 60000) return;
    const t = tile(pid, (window.__salle && window.__salle.nameOf ? window.__salle.nameOf(pid) : '') || 'Participant'); t.img.src = d.i; t.seen = Date.now(); toggleStrip();
  }
  setInterval(() => { const now = Date.now(); for (const pid in tiles) if (pid !== 'me' && now - tiles[pid].seen > 6000) drop(pid); }, 2000);
  function grab() {
    if (!vid || vid.readyState < 2) return; const vw = vid.videoWidth, vh = vid.videoHeight, r = Math.max(W / vw, H / vh), sw = W / r, sh = H / r;
    cx.drawImage(vid, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, W, H); const url = cv.toDataURL('image/jpeg', .6);
    const me = tile('me', selfName + ' (vous)', true); me.img.src = url; toggleStrip(); if (send) send({ i: url });
  }
  async function start() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('Caméra indisponible sur cet appareil.');
    stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 320 }, height: { ideal: 240 }, facingMode: 'user', frameRate: { ideal: 10 } }, audio: false });
    vid = document.createElement('video'); vid.muted = true; vid.playsInline = true; vid.srcObject = stream; await vid.play().catch(() => {});
    timer = setInterval(grab, 400);
  }
  function stop() { clearInterval(timer); timer = null; if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; vid = null; drop('me'); if (send) send({ off: 1 }); }
  return {
    init(n, name) { net = n; selfName = name || ''; const [s, h] = net.fast('cam'); send = s; h(onFrame); },
    leave: drop, isOn: () => !!stream,
    async toggle() { if (stream) { stop(); return false; } await start(); return true; },
  };
})();
