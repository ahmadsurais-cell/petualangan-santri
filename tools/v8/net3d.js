// ---------- SantriQuest 3D: main bareng realtime dengan pemain 2D (protokol sama dengan SantriQuest v8.0) ----------
// Ruang: ?ruang=KODE di alamat, bawaan NUHA4. Koordinat 2D (ubin) <-> 3D (meter): X = (x + 0.5) * 2 - 96, Z = (y + 0.75) * 2 - 86.
const NET3D = (function () {
  const CFG = { apiKey: 'AIzaSyDUa_mv0dQUmgAe7eaSGwukCz9hC9af6eo', databaseURL: 'https://petualangan-santri-default-rtdb.asia-southeast1.firebasedatabase.app' };
  try { const c = JSON.parse(localStorage.getItem('petualanganSantri_online') || '{}'); if (c.cfg && c.cfg.apiKey) Object.assign(CFG, c.cfg); } catch (e) { }
  const qs = new URLSearchParams(location.search), code = (qs.get('ruang') || 'NUHA4').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  const st = { tok: '', exp: 0, uid: '', es: null, remote: {}, last: 0, name: (qs.get('nama') || localStorage.getItem('sq3d_nama') || 'Santri 3D').slice(0, 14), on: false };
  const KEY = 'sq3d_auth';
  const to2d = (X, Z) => [Math.max(0, Math.round(((X + 96) / 2 - 0.5) * 100) / 100), Math.max(0, Math.round(((Z + 86) / 2 - 0.75) * 100) / 100)];
  const to3d = (x, y) => [(x + 0.5) * 2 - 96, (y + 0.75) * 2 - 86];
  const dbBase = () => { const u = new URL(CFG.databaseURL); return { b: u.origin + u.pathname.replace(/\/+$/, ''), ns: u.searchParams.get('ns') }; };
  const url = p => { const { b, ns } = dbBase(); const q = []; if (ns) q.push('ns=' + ns); if (st.tok) q.push('auth=' + encodeURIComponent(st.tok)); return b + '/' + p + '.json?' + q.join('&'); };
  async function token() {
    if (st.tok && Date.now() < st.exp - 120000) return st.tok;
    const a = JSON.parse(localStorage.getItem(KEY) || 'null'), k = encodeURIComponent(CFG.apiKey); let r, d;
    if (a && a.ref) { r = await fetch((CFG.tokenHost || 'https://securetoken.googleapis.com') + '/v1/token?key=' + k, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.ref) }); if (r.ok) { d = await r.json(); st.tok = d.id_token; st.uid = d.user_id; st.exp = Date.now() + 3500000; localStorage.setItem(KEY, JSON.stringify({ ref: d.refresh_token })); return st.tok; } }
    r = await fetch((CFG.authHost || 'https://identitytoolkit.googleapis.com') + '/v1/accounts:signUp?key=' + k, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}' });
    d = await r.json(); st.tok = d.idToken; st.uid = d.localId; st.exp = Date.now() + 3500000; localStorage.setItem(KEY, JSON.stringify({ ref: d.refreshToken })); return st.tok;
  }
  const tree = {};
  function setAt(path, val) { const s = path.split('/').filter(Boolean); if (!s.length) { Object.keys(tree).forEach(k => delete tree[k]); Object.assign(tree, val || {}); return; } let o = tree; for (let i = 0; i < s.length - 1; i++) { o = o[s[i]] = (o[s[i]] && typeof o[s[i]] === 'object') ? o[s[i]] : {}; } if (val === null) delete o[s[s.length - 1]]; else o[s[s.length - 1]] = val; }
  async function start() {
    try { await token(); } catch (e) { toast('Tidak bisa menghubungi server SantriQuest'); return; }
    const es = new EventSource(url('ruang/' + code)); st.es = es;
    es.addEventListener('put', e => { const d = JSON.parse(e.data); setAt(d.path, d.data); st.on = true; });
    es.addEventListener('patch', e => { const d = JSON.parse(e.data); Object.keys(d.data || {}).forEach(k => setAt(d.path + '/' + k, d.data[k])); });
    es.onerror = () => { st.on = false; };
    toast('Tersambung ke ruang ' + code + ' (main bareng dengan SantriQuest 2D)');
  }
  function labelSprite(text, gold) {
    const t = signTex(text, gold ? '#F5B301' : 'rgba(14,122,79,.92)', gold ? '#1b1b1b' : '#ffffff', 256, 48);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(3.2, 0.6, 1); s.position.y = 2.9; s.renderOrder = 9; return s;
  }
  const DIR = { up: 0, down: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 };
  function step(dt) {
    if (!st.uid) return;
    const P = (tree.pemain) || {}, now = Date.now(), seen = {};
    Object.keys(P).forEach(id => {
      const p = P[id]; if (id === st.uid || !p || p.m !== 'halaman' || typeof p.x !== 'number' || now - (+p.t || 0) > 80000) return; seen[id] = 1;
      let r = st.remote[id]; const [X, Z] = to3d(p.x, p.y);
      if (!r) { const f = /^lk_f_|^pf/.test(p.s || ''); r = st.remote[id] = { g: makeChar(f), x: X, z: Z, walk: 0, n: '' }; r.g.children.find(c => c.geometry && c.geometry.type === 'RingGeometry').visible = false; scene.add(r.g); }
      if (r.n !== p.n + (p.r || '')) { if (r.lbl) r.g.remove(r.lbl); r.n = p.n + (p.r || ''); r.lbl = labelSprite((p.r ? '🎓 ' : '') + String(p.n || 'Santri').slice(0, 14), !!p.r); r.g.add(r.lbl); }
      const dx = X - r.x, dz = Z - r.z, d = Math.hypot(dx, dz), k = 1 - Math.exp(-dt / 0.09);
      if (d > 16) { r.x = X; r.z = Z; } else { r.x += dx * k; r.z += dz * k; }
      const mv = d > 0.05; r.walk += mv ? dt * 10 : 0;
      r.g.position.set(r.x, mv ? Math.abs(Math.sin(r.walk)) * 0.1 : 0, r.z);
      r.g.rotation.y = mv ? Math.atan2(dx, dz) : (DIR[p.d] !== undefined ? DIR[p.d] : r.g.rotation.y);
      const sw = mv ? Math.sin(r.walk) * 0.6 : 0; r.g.userData.arms[0].rotation.x = sw; r.g.userData.arms[1].rotation.x = -sw;
    });
    Object.keys(st.remote).forEach(id => { if (!seen[id]) { scene.remove(st.remote[id].g); delete st.remote[id]; } });
    // kirim letak sendiri
    if (st.on && now - st.last > 160) {
      const [x, y] = to2d(player.x, player.z), a = ((player.dir % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const d = a < Math.PI / 4 || a > Math.PI * 7 / 4 ? 'up' : a < Math.PI * 3 / 4 ? 'right' : a < Math.PI * 5 / 4 ? 'down' : 'left';
      const o = { n: st.name, s: player.female ? 'lk_f_gamis_ef5fa7' : 'lk_m_koko_1fa58a', m: 'halaman', x, y, d, lv: 1, b: false, t: { '.sv': 'timestamp' } };
      const key = [x, y, d, o.s].join('|');
      if (key !== st.key || now - st.last > 5000) { st.last = now; st.key = key; fetch(url(`ruang/${code}/pemain/${st.uid}`), { method: 'PUT', body: JSON.stringify(o) }).catch(() => { }); }
    }
  }
  addEventListener('pagehide', () => { if (st.uid) fetch(url(`ruang/${code}/pemain/${st.uid}`), { method: 'DELETE', keepalive: true }); });
  return { start, step, get state() { return st; } };
})();

window.NET3D = NET3D;
