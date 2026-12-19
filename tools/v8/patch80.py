#!/usr/bin/env python3
"""SantriQuest v8.0: peta baru NURUL HAYAH 4, gerak analog, realtime, Mode Guru, Panel Admin.
Pakai: python3 patch80.py index_v7.3.html map8.js index_v8.0.html  (jalankan di folder tools/v8)"""
import sys, re, os
src, mapjs, dst = sys.argv[1:4]
D = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
rd = lambda f: open(os.path.join(D, f), encoding='utf8').read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n < 1 or (count and n != count): raise SystemExit(f'pola {n}x (harap {count}): {old[:90]!r}')
    s = s.replace(old, new)

def rx(pat, new, flags=re.S):
    global s
    s2, n = re.subn(pat, lambda m: new, s, count=1, flags=flags)
    if n != 1: raise SystemExit('regex gagal: ' + pat[:80])
    s = s2

# ---------- versi ----------
rep('SMP-SMA NURUL HAYAH 4 · v7.3</div>', 'SMP-SMA NURUL HAYAH 4 · v8.0</div>')
rep('Bab 1 sampai 40 · Menanam & Memancing · Misi Guru', 'Peta Baru · Main Realtime · Mode Guru · Bab 1-40')
rep('Tombol arah: berjalan · A: bicara · B: menu', 'Joystick / tombol arah: berjalan bebas · A: bicara · B: menu')

# ---------- CSS & HTML ----------
CSS = '''
/* v8.0 joystick analog, mode guru, panel admin */
#dpad{background:radial-gradient(circle,rgba(255,255,255,.12),rgba(0,0,0,.30));border:2px solid rgba(217,180,74,.55);touch-action:none}
#dpad .ring{position:absolute;inset:20px;border-radius:50%;border:2px dashed rgba(255,233,168,.35);pointer-events:none}
#dpad .knob{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#3fae6e,#0E7A4F);border:3px solid #F5B301;box-shadow:0 3px 8px rgba(0,0,0,.4);transition:transform .12s;pointer-events:none}
#dpad.on .knob{transition:none}
#staffP{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);width:min(560px,calc(100vw - 16px));max-height:calc(100vh - 20px);overflow:auto;z-index:16;padding:10px}
#staffP .top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px}
#staffHead{font-weight:700;color:#ffe27a;font-size:13px}
.sTabs{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 8px}.sTabs .btn{padding:6px 9px;font-size:12px}.sTabs .btn.on,.btn.on{background:#2f8a52;color:#fff}
.sQuick{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}.sOpts{display:flex;flex-direction:column;gap:4px;margin:6px 0}.sOpt{display:flex;gap:6px;align-items:center}.sOpt input{flex:1}
#btnStaff{background:#F5B301;color:#1b1b1b}
input.sIn{text-transform:none!important;letter-spacing:normal!important;text-align:left!important;font-size:14px!important}
#miniMap{width:100%;max-width:420px;image-rendering:pixelated;border:2px solid #d9b44a;border-radius:8px;display:block;margin:4px auto 8px}
'''
rep('</style>', CSS + '</style>')
rep('<button class="ibtn" id="btnNet" aria-label="Main bareng">',
    '<button class="ibtn hidden" id="btnStaff" aria-label="Mode guru">🎓</button>\n  <button class="ibtn" id="btnNet" aria-label="Main bareng">')
rep('<div id="chat" class="panel hidden">',
    '<div id="staffP" class="panel hidden"><div class="top"><span id="staffHead"></span><button class="btn small" id="staffX">✖</button></div><div id="staffBody"></div></div>\n<div id="chat" class="panel hidden">')

# ---------- peta baru ----------
rep('const PLACE_ORDER = [', open(mapjs, encoding='utf8').read() + rd('v8_map.js') + '\nconst PLACE_ORDER = [')

# ---------- joystick analog (ganti d-pad) ----------
rx(r"\(function \(\) \{\n  const dp = \$\('dpad'\); let ptr = null, cur = null;.*?\n\}\)\(\);\n", rd('v8_stick.js'))

# ---------- gerak analog ----------
rx(r"const MOVE_MS = 150;\nfunction placePlayer\(\).*?\nfunction onStep\(\) \{", rd('v8_move.js') + 'function onStep() {')
rep("if (G && G.map === n.map && ((G.x === x && G.y === y) || (Pl.moving && Pl.tx === x && Pl.ty === y))) return false;",
    "if (G && G.map === n.map && hbTiles(Pl.px, Pl.py).some(([a, b]) => a === x && b === y)) return false;")
rep("function interact() {\n  if (Pl.moving || busy) return;\n  const [fx, fy] = facing();",
    "function interact() {\n  if (busy) return;\n  const [fx, fy] = facing();")
rep("  let npc = npcAt(fx, fy);\n", "  let npc = npcAt(fx, fy) || nearNPC();\n")
rep("if (npc) { if (npc.mv) npc.mv = null; npc.wait = 2500; npc.dir = OPP[G.dir];",
    "if (npc) { if (npc.mv) { npc.mv = null; } npc.wait = 2500; { const ddx = npc.x * TS - Pl.px, ddy = npc.y * TS - Pl.py; G.dir = Math.abs(ddx) > Math.abs(ddy) ? (ddx > 0 ? 'right' : 'left') : (ddy > 0 ? 'down' : 'up'); } npc.dir = OPP[G.dir];")
rep("    case '?': L('Dinding kelas yang bersih dan bercat cerah.'); break;\n",
    "    case '?': L('Dinding kelas yang bersih dan bercat cerah.'); break;\n"
    "    case 'β': { const bd = M.bAt && M.bAt[fx + ',' + fy]; if (!bd) break;\n"
    "      if (bd.id === 'pos') say([{ n: 'Mang Dede', t: 'Ini Pos Security, Dik. Mang Dede jaga di sini siang dan malam. Tamu wajib lapor.' }]);\n"
    "      else if (bd.id === 'wudhu') { healP(10); Snd.sfx('heal'); updHUD(); L('Kamu berwudhu di Tempat Wudhu. Airnya sejuk dan menyegarkan. Semangat +10.'); }\n"
    "      else L(bd.n.toUpperCase() + '\\n' + bd.d); break; }\n"
    "    case 'ω': L('Tembok keliling Pondok Pesantren NURUL HAYAH 4.'); break;\n"
    "    case 'ψ': L('Pagar seng biru di depan Kedai Santri.'); break;\n"
    "    case 'ϕ': L('Pohon pisang di kebun pondok. Buahnya mulai menguning.'); break;\n"
    "    case 'κ': L('Jl. Prabu Siliwangi.'); break;\n")
rep("function openMenu(tab) {\n  if (mode !== 'world' || Pl.moving || busy) return;",
    "function openMenu(tab) {\n  if (mode !== 'world' || busy) return;\n  if (G && G.staff && !tab) { Staff.open(); return; }")
rep("  else if (mode === 'menu') closeMenu();\n  else if (mode === 'creator') closeCreator();",
    "  else if (mode === 'menu') closeMenu();\n  else if (mode === 'staffp') Staff.close();\n  else if (mode === 'creator') closeCreator();")
# masuk game tanpa layar hitam
rep("  await fade(true); hideOverlays(); $('title').classList.add('hidden'); placePlayer(); setMode('world'); updHUD(); Snd.setTrack(musicFor()); await fade(false);",
    "  if (sv && !G.v8) { if (G.map === 'halaman' || G.map === 'sekolah') { const [x, y] = R8.map8(G.map, G.x, G.y, true); G.map = 'halaman'; G.x = x; G.y = y; } G.v8 = 1; }\n"
    "  if (!sv) G.v8 = 1;\n"
    "  hideOverlays(); $('title').classList.add('hidden'); placePlayer(); setMode('world'); updHUD(); Snd.setTrack(musicFor());")
rep("  if (sv) { G = sv; if (blocked(G.x, G.y)) {", "  if (sv) { G = sv; if (!G.v8 && (G.map === 'halaman' || G.map === 'sekolah')) { const [x, y] = R8.map8(G.map, G.x, G.y, true); G.map = 'halaman'; G.x = x; G.y = y; G.v8 = 1; } if (blocked(G.x, G.y)) {")
rep("  else toast(`Ahlan wa sahlan kembali, ${G.name}!`);\n",
    "  else if (!G.staff && !G.flags.v8) { G.flags.v8 = true; save(true); say([{ t: `Ahlan wa sahlan kembali, ${G.name}! SantriQuest kini memakai peta baru Pondok NURUL HAYAH 4, sesuai denah aslinya.` }, { t: 'Halaman pondok dan sekolah kini menyatu: Masjid di dekat gerbang, asrama putri di barat, asrama putra di timur, dan Gedung Sekolah SMP-SMA di utara.' }, { t: 'Gerakkan joystick ke segala arah untuk berjalan bebas. Teman dan guru yang sedang bermain kini terlihat bergerak langsung.' }]); }\n"
    "  else if (!G.staff) toast(`Ahlan wa sahlan kembali, ${G.name}!`);\n")
rep("function save(silent) {", "function save(silent) {\n  if (G && G.staff) return;")
rep("function tryEncounter() {\n  const M = curMap(); if (!M.outdoor) return;", "function tryEncounter() {\n  const M = curMap(); if (!M.outdoor || G.staff) return;")
rep("  const s = step(); if (!s) return '🌟 Semua bab selesai!", "  if (G.staff) return '🎓 Mode ' + (G.staff.r === 'admin' ? 'Admin' : G.staff.r === 'mudir' ? \"Mudir 'Am\" : 'Guru') + ': sapa santri, tekan 🎓 untuk pengumuman, kuis, dan poin';\n  const s = step(); if (!s) return '🌟 Semua bab selesai!")
rep("function questGoal() {\n", "function questGoal() {\n  const nc = window.Net && Net.callGoal(); if (nc) return nc;\n")
rep("return MAPS[G.map].outdoor ? null : { map: 'halaman', x: 7, y: 33 };", "return MAPS[G.map].outdoor ? null : { map: 'halaman', x: R8.drop[0], y: R8.drop[1] };")
# gambar gedung
rep("  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) ctx.drawImage(hq(tileImg(M, x, y, T)), x * TS - cx, y * TS - cy, TS, TS);\n",
    "  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) ctx.drawImage(hq(tileImg(M, x, y, T)), x * TS - cx, y * TS - cy, TS, TS);\n  drawBlds(M, cx, cy, w, h);\n")
rep("  ents.sort((a, b2) => a.y - b2.y).forEach(e => e.draw());\n", "  ents.sort((a, b2) => a.y - b2.y).forEach(e => e.draw());\n  drawBldTops(M, cx, cy);\n")
# Menu > Peta: peta kecil
rep("    add('<h3>Pindah tempat</h3><p class=\"note\">Pilih tempat yang sudah pernah kamu kunjungi. 📍 = tujuan misi.</p>');",
    "    add('<h3>Peta Pondok NURUL HAYAH 4</h3><canvas id=\"miniMap\"></canvas><p class=\"note\">Titik merah = kamu, kuning = tujuan, putih = teman, emas = guru.</p>'); drawMiniMap($('miniMap'));\n"
    "    add('<h3>Pindah tempat</h3><p class=\"note\">Pilih tempat yang sudah pernah kamu kunjungi. 📍 = tujuan misi.</p>');")

# ---------- Tani: kolam & hiasan event ----------
rep("{ map: 'halaman', x: 16, y: 16 }", "{ map: 'halaman', x: MAP8.fishGoal[0], y: MAP8.fishGoal[1] }")
i0 = s.index('function drawDeco(cx, cy) {'); i1 = s.index('\n  }\n', s.index("c.deco === 'adha'", i0))
seg = s[i0:i1]
seg = seg.replace('const xs = [4, 9, 14, 19, 37, 42, 47, 52];', 'const xs = MAP8.deco.xs;')
seg = seg.replace('9 * TS', 'MAP8.deco.y * TS').replace('2 * TS - cx', 'MAP8.deco.x0 * TS - cx').replace('54 * TS - cx', 'MAP8.deco.x1 * TS - cx')
seg = seg.replace('[[24, 17], [26, 17], [31, 17], [33, 17]]', 'MAP8.deco.adha')
s = s[:i0] + seg + s[i1:]

# ---------- pindahkan isi cerita ke peta baru ----------
rep("showTitle(); syncSoundUI();\nrequestAnimationFrame(loop);", rd('v8_init.js') + "showTitle(); syncSoundUI();\nrequestAnimationFrame(loop);")

# ---------- NET: realtime, masuk otomatis, peran guru ----------
rep("const RAID_MAP = 'halaman', RAID_X = 48, RAID_Y = 23;", "const RAID_MAP = 'halaman', RAID_X = MAP8.raid[0], RAID_Y = MAP8.raid[1];")
rep("Letaknya di Halaman Pondok, kanan bawah dekat Ruang Makan.", "Letaknya di Lapangan Depan, dekat gerbang.")
rep("    remote: {}, seenMsg: {},", "    remote: {}, seenMsg: {}, seenU: {}, seenK: {}, call: null, kuisQ: null, roleOk: null, lastKey: '',")
rep("  let tokP = null;\n  function token(force) {", "  let tokP = null, staffA = null;\n  function token(force) {\n    if (staffA) return staffA.tok(force).then(t => { st.idTok = t; return t; });")
rep("  const uid = () => st.auth && st.auth.uid;", "  const uid = () => staffA ? staffA.uid : (st.auth && st.auth.uid);")
rx(r"  function me\(\) \{\n.*?\n  \}\n  async function send\(force\) \{.*?\n  \}\n\n",
   '''  function me() {
    const o = { n: clean(G.staff ? G.staff.n : G.name).slice(0, 14) || 'Santri', s: playerChar(), m: G.map, x: Math.max(0, Math.round(Pl.px / TS * 100) / 100), y: Math.max(0, Math.round(Pl.py / TS * 100) / 100), d: G.dir, lv: Math.min(999, G.lvl | 0), b: mode === 'battle' || mode === 'battlestart', t: { '.sv': 'timestamp' } };
    if (G.staff && st.roleOk !== false) o.r = G.staff.r;
    return o;
  }
  /* v8.0: kirim letak per piksel, lebih sering saat bergerak (tetap hemat kuota saat ruang ramai) */
  async function send(force) {
    if (!st.want || st.status === 'off' || !G || !uid()) return;
    if (st.sendBusy) { st.sendAgain = true; return; }
    const wait = clamp(players().length * 30, 90, 650) - (Date.now() - st.lastSend);
    if (!force && wait > 0) { if (!st.sendT) st.sendT = setTimeout(() => { st.sendT = 0; send(true); }, wait + 10); return; }
    const o = me(), key = [o.m, o.x, o.y, o.d, o.b, o.lv, o.n, o.s].join('|');
    if (key === st.lastKey && Date.now() - st.lastSend < 4500) return;
    st.sendBusy = true; st.lastSend = Date.now(); const t0 = Date.now();
    try {
      let r = await req('PUT', `ruang/${st.code}/pemain/${uid()}`, o);
      if (!r.ok && o.r && (r.status === 400 || r.status === 403 || r.status === 401)) { st.roleOk = false; delete o.r; r = await req('PUT', `ruang/${st.code}/pemain/${uid()}`, o); }
      else if (r.ok && o.r) st.roleOk = true;
      if (r.ok) { st.lastKey = key; const d = await r.json(); if (d && d.t) st.skew = d.t - (t0 + Date.now()) / 2; }
      else if (r.status === 401 || r.status === 403) fail(new Error('izin'));
    } catch (e) { }
    st.sendBusy = false; if (st.sendAgain) { st.sendAgain = false; send(false); }
  }

''')
rx(r"      seen\[id\] = 1; let r = st\.remote\[id\];\n.*?\n      r\.n = clean",
   '''      seen[id] = 1; let r = st.remote[id];
      if (!r) r = st.remote[id] = { id, dx: p.x, dy: p.y, x: p.x, y: p.y, m: p.m, walk: 0, mv: 0 };
      if (r.m !== p.m || Math.abs(p.x - r.dx) + Math.abs(p.y - r.dy) > 8) { r.dx = p.x; r.dy = p.y; }
      r.x = p.x; r.y = p.y; r.m = p.m; r.r = ['guru', 'mudir', 'admin'].includes(p.r) ? p.r : '';
      r.n = clean''')
rep("    // bos bersama\n    st.boss = tr.bos && typeof tr.bos === 'object' ? tr.bos : null;",
    '''    staffSync(tr, now);
    // bos bersama
    st.boss = tr.bos && typeof tr.bos === 'object' ? tr.bos : null;''')
STAFF_NET = r'''
  /* ---------- v8.0: pengumuman, panggilan, kuis kilat, hadiah poin dari guru ---------- */
  const RNAME = r => r === 'admin' ? 'Admin' : r === 'mudir' ? "Mudir 'Am" : 'Guru';
  function staffSync(tr, now) {
    if (tr.blok && uid() && tr.blok[uid()] && !staffA) { leave(true); store.auto = false; keep(); toast('Kamu dikeluarkan dari ruang oleh guru.'); return; }
    const U = tr.umum || {};
    Object.keys(U).sort((a, b) => ((U[a] || {}).t || 0) - ((U[b] || {}).t || 0)).forEach(k => {
      if (st.seenU[k]) return; st.seenU[k] = 1; const a = U[k]; if (!a || typeof a.m !== 'string') return;
      const nm = clean(a.n).slice(0, 30) || 'Guru', m = clean(a.m).slice(0, 160), fresh = now - (+a.t || 0) < 120000;
      st.chat.push({ sys: true, m: `📢 ${nm}: ${m}` }); if (st.chat.length > 40) st.chat.shift(); chatRender();
      if (fresh && !(staffA && a.u === uid())) { banner('📢 ' + nm, m); tick(`${nm}: ${m}`); try { Snd.sfx('levelup'); } catch (e) { } }
      if (fresh && typeof a.x === 'number' && typeof a.y === 'number' && MAPS[a.mp] && !(staffA && a.u === uid())) st.call = { map: a.mp, x: Math.round(a.x), y: Math.round(a.y), until: Date.now() + 90000 };
    });
    const me_ = uid(), Hd = (tr.hadiah || {})[me_] || {};
    store.hd = store.hd || [];
    Object.keys(Hd).forEach(k => {
      req('DELETE', `ruang/${st.code}/hadiah/${me_}/${k}`).catch(() => { });
      if (store.hd.includes(k)) return; store.hd.push(k); if (store.hd.length > 60) store.hd.shift(); keep();
      const a = Hd[k] || {}, p = clamp(+a.p | 0, 1, 100), nm = clean(a.n).slice(0, 24) || 'Guru', m = clean(a.m).slice(0, 80);
      if (!G || G.staff) return; G.poin += p; save(true); updHUD(); try { Snd.sfx('levelup'); } catch (e) { }
      banner(`⭐ +${p} poin`, `dari ${nm}${m ? ': ' + m : ''}`); st.chat.push({ sys: true, m: `⭐ ${nm} memberimu ${p} poin${m ? ': ' + m : ''}` }); chatRender();
    });
    const K = tr.kuis;
    if (K && typeof K === 'object' && K.id && !st.seenK[K.id] && Array.isArray(K.o) && K.o.length === 4 && now - (+K.t || 0) < 150000 && G && !G.staff) {
      st.seenK[K.id] = 1; if (!(tr.jawab && tr.jawab[K.id] && tr.jawab[K.id][me_])) st.kuisQ = K;
    }
  }
  function showKuis() {
    const K = st.kuisQ; if (!K || mode !== 'world' || busy || !G) return; st.kuisQ = null;
    const nm = clean(K.n).slice(0, 24) || 'Guru';
    say([{ n: '📝 Kuis kilat dari ' + nm, t: clean(K.q).slice(0, 160), choices: K.o.map((o, i) => ({ label: clean(o).slice(0, 60), fn: () => {
      const ok = i === K.a; req('PUT', `ruang/${st.code}/jawab/${K.id}/${uid()}`, { n: clean(G.name).slice(0, 14) || 'Santri', b: i, t: { '.sv': 'timestamp' } }).catch(() => { });
      if (ok) { G.poin += 10; Snd.sfx('correct'); save(true); updHUD(); return [{ n: nm, t: 'Jawaban benar! Barakallah. +10 poin ⭐' }]; }
      Snd.sfx('wrong'); return [{ n: nm, t: `Belum tepat. Jawaban yang benar: ${clean(K.o[K.a]).slice(0, 60)}.` }];
    } })) }]);
  }
  const staffApi = {
    async umum(m, loc) {
      m = clean(m).slice(0, 140); if (!m || st.status !== 'on') { toast(st.status !== 'on' ? 'Belum tersambung ke ruang' : 'Tulis pengumuman dulu'); return false; }
      const o = { u: uid(), n: (RNAME(G.staff.r) === 'Guru' ? '' : RNAME(G.staff.r) + ' ') + clean(G.staff.full || G.staff.n).slice(0, 24), m, t: { '.sv': 'timestamp' } };
      o.n = o.n.slice(0, 30); if (loc) { o.mp = G.map; o.x = G.x; o.y = G.y; }
      try { const r = await req('POST', `ruang/${st.code}/umum`, o); if (!r.ok) throw new Error(r.status); return true; } catch (e) { toast('Gagal mengirim. Aturan server v8 sudah dipasang?'); return false; }
    },
    async kuis(q, o, a) {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      try { const r = await req('PUT', `ruang/${st.code}/kuis`, { id, q: clean(q).slice(0, 160), o: o.map(x => clean(x).slice(0, 60)), a, n: clean(G.staff.full || G.staff.n).slice(0, 24), t: { '.sv': 'timestamp' } }); if (!r.ok) throw new Error(r.status); return true; } catch (e) { toast('Gagal mengirim kuis. Aturan server v8 sudah dipasang?'); return false; }
    },
    async beri(to, p, m) {
      try { const r = await req('POST', `ruang/${st.code}/hadiah/${to}`, { p: clamp(p | 0, 1, 100), n: clean(G.staff.full || G.staff.n).slice(0, 24), m: clean(m).slice(0, 80), t: { '.sv': 'timestamp' } }); if (!r.ok) throw new Error(r.status); return true; } catch (e) { toast('Gagal memberi poin. Aturan server v8 sudah dipasang?'); return false; }
    },
    async kick(to) { try { await req('PUT', `ruang/${st.code}/blok/${to}`, true); await req('DELETE', `ruang/${st.code}/pemain/${to}`); delete st.remote[to]; } catch (e) { toast('Gagal'); } },
    async hapusPesan(id) { try { await req('DELETE', `ruang/${st.code}/obrolan/${id}`); } catch (e) { toast('Gagal'); } }
  };
  const lobi = () => store.lobi || 'NUHA4';
  const cleanCode = c => { c = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); return c.length >= 4 ? c : ''; };
  async function serverInfo() {
    try {
      const [a, b] = await Promise.all([req('GET', 'setelan'), req('GET', 'info')]);
      const S = a.ok ? await a.json() : null, I = b.ok ? await b.json() : null;
      if (S && typeof S === 'object') { if (cleanCode(S.lobi)) store.lobi = cleanCode(S.lobi); if (S.bareng === false && store.auto === undefined) store.auto = false; keep(); }
      if (I && I.a && typeof I.m === 'string' && store.infoT !== I.t) { store.infoT = I.t; keep(); setTimeout(() => { if (mode === 'world') say([{ n: '📢 ' + (clean(I.oleh).slice(0, 40) || 'Pondok'), t: clean(I.m).slice(0, 200) }]); else banner('📢 Pengumuman', clean(I.m).slice(0, 120)); }, 1200); }
    } catch (e) { }
  }
'''
rep("  /* ---------- obrolan ---------- */\n  function sys(t) {", STAFF_NET + "\n  /* ---------- obrolan ---------- */\n  function sys(t) {")
rx(r"    players\(\)\.forEach\(r => \{\n      if \(r\.m !== G\.map\) return;\n.*?\n    \}\);\n",
   '''    players().forEach(r => {
      if (r.m !== G.map) return;
      const x = r.dx * TS, y = r.dy * TS; r.px = x; r.py = y;
      const fr = r.mv ? [1, 0, 2, 0][Math.floor(r.walk * 4) % 4] : 0;
      list.push({ y, draw: () => { if (r.r) { ctx.fillStyle = 'rgba(245,179,1,.35)'; ctx.beginPath(); ctx.ellipse(Math.round(x) - cx + 8, Math.round(y) - cy + 15, 8, 3, 0, 0, 7); ctx.fill(); } drawChar(r.ch, r.d, fr, Math.round(x) - cx, Math.round(y) - cy); } });
    });
''')
rep("    L.forEach(r => label(r.px + 8 - cx, r.py - cy - 1, (r.b ? '⚔ ' : '') + r.n, '#fff'));",
    "    L.forEach(r => r.r ? label(r.px + 8 - cx, r.py - cy - 1, '🎓 ' + RNAME(r.r) + ' ' + r.n, '#1b1b1b', 'rgba(245,179,1,.95)') : label(r.px + 8 - cx, r.py - cy - 1, (r.b ? '⚔ ' : '') + r.n, '#fff'));\n"
    "    if (G.staff) label(Pl.px + 8 - cx, Pl.py - cy - 1, '🎓 ' + G.staff.n, '#1b1b1b', 'rgba(245,179,1,.95)');")
rep("      Object.values(st.remote).forEach(r => { if (r.k < 1) r.k = Math.min(1, r.k + dt / (150 * (r.len || 1))); });",
    "      const kk = 1 - Math.exp(-dt / 80);\n"
    "      Object.values(st.remote).forEach(r => { const ex = r.x - r.dx, ey = r.y - r.dy, d = Math.hypot(ex, ey); if (d < .03) { r.dx = r.x; r.dy = r.y; r.mv = 0; return; } const stp = Math.max(Math.min(d, dt * .0075), d * kk); r.dx += ex / d * stp; r.dy += ey / d * stp; r.walk += stp; r.mv = 1; });\n"
    "      if (st.kuisQ) showKuis(); if (st.call && Date.now() > st.call.until) st.call = null;")
rep("    gameStarted() { if (store.auto && store.code && ready() && st.status === 'off') join(store.code); },",
    "    gameStarted() { if (!ready() || (G && G.staff)) return; serverInfo().then(() => { if (st.status === 'off' && store.auto !== false && G && !G.staff) join(store.code || lobi()); }); },\n"
    "    setStaff(a) { staffA = a; st.idTok = ''; st.exp = 0; st.roleOk = null; },\n"
    "    callGoal() { const c = st.call; return c && Date.now() < c.until && G && !G.staff ? { map: c.map, x: c.x, y: c.y } : null; },\n"
    "    players, staffApi, lobi, cleanCode,")
rep("    store.code = code; store.auto = true; keep(); ui(); openStream();", "    if (!staffA) { store.code = code; store.auto = true; } keep(); ui(); openStream();")
rep("  function leave(quiet) {\n    const was = st.want && st.code && uid();", "  function leave(quiet) {\n    if (staffA) quiet = true;\n    const was = st.want && st.code && uid();")
rep("    l2.appendChild(mbtn('⚙ Atur server', () => { cfgOpen = true; renderMenu(); }));",
    "    l2.appendChild(mbtn('🔁 Masuk ruang otomatis saat main: ' + (store.auto === false ? 'Tidak' : 'Ya') + '<br><span class=\"note\">Langsung tersambung tanpa layar memuat. Ruang umum: ' + esc(lobi()) + '</span>', () => { store.auto = store.auto === false; keep(); if (store.auto && st.status === 'off') join(store.code || lobi()); renderMenu(); }));\n"
    "    if (st.status === 'off' || st.code !== lobi()) l2.appendChild(mbtn('🌐 Masuk ruang umum ' + esc(lobi()), () => join(lobi())));\n"
    "    l2.appendChild(mbtn('⚙ Atur server', () => { cfgOpen = true; renderMenu(); }));")
rep("  function openMenuTab() { if (mode === 'world' && !Pl.moving && !busy) openMenu('bareng');", "  function openMenuTab() { if (mode === 'world' && !busy) openMenu('bareng');")

# ---------- KELAS: peran admin, daftar akun, tombol Mode Guru & Panel Admin ----------
k0 = s.index('var Kelas = (function () {'); ks = s[k0:]
ks = ks.replace("P.peran === 'mudir'", "(P.peran === 'mudir' || P.peran === 'admin')")
ks = ks.replace("const role = () => (P.peran === 'mudir' || P.peran === 'admin') ? \"Mudir 'Am\" : 'Guru';", "const role = () => P.peran === 'admin' ? 'Admin' : P.peran === 'mudir' ? \"Mudir 'Am\" : 'Guru';")
ks = ks.replace("const peranOk = () => P.peran === 'guru' || (P.peran === 'mudir' || P.peran === 'admin');", "const peranOk = () => P.peran === 'guru' || P.peran === 'mudir' || P.peran === 'admin';")
old = "      if (!peranOk()) { P.view = 'tolak'; P.busy = false; render(); return; }"
assert old in ks
ks = ks.replace(old, "      if (!peranOk()) { gReq('PUT', 'daftar/' + sess.uid, { e: String(sess.email || '').slice(0, 80), t: { '.sv': 'timestamp' } }).catch(() => { }); P.view = 'tolak'; P.busy = false; render(); return; }")
old = "<p class=\"note\">Kirim kode akun di bawah ke admin sekolah supaya didaftarkan sebagai guru atau Mudir \\u2019Am:</p>"
assert old in ks, 'tolak'
ks = ks.replace(old, "<p class=\"note\">Permintaan akun sudah dikirim ke Panel Admin. Minta Mudir \\u2019Am atau Admin menyetujuinya, atau kirim kode akun di bawah ini:</p>")
old = "      if ((P.peran === 'mudir' || P.peran === 'admin')) r.appendChild(btn('📊 Rekap semua', () => { P.view = 'rekap'; P.msg = ''; render(); }));"
assert old in ks, 'rekap'
ks = ks.replace(old, old + "\n      r.appendChild(btn('🎮 Masuk ke SantriQuest', () => { P.view = 'masuk'; P.msg = ''; render(); }, 'primary'));\n      if ((P.peran === 'mudir' || P.peran === 'admin')) r.appendChild(btn('🛡 Panel Admin', () => { P.view = 'admin'; P.msg = ''; render(); }));")
old = "    if (P.view === 'form') return form(B, add, row);"
assert old in ks
ks = ks.replace(old, old + "\n    if (P.view === 'masuk') return Staff.entryForm(B, add, row);\n    if (P.view === 'admin') return Admin.render(B, add, row);")
old = "if (P.view === 'form' || P.view === 'hasil' || P.view === 'rekap') { P.view = 'home'; render(); }"
assert old in ks
ks = ks.replace(old, "if (P.view === 'form' || P.view === 'hasil' || P.view === 'rekap' || P.view === 'masuk' || P.view === 'admin') { P.view = 'home'; render(); }")
old = "    tab, choices, arrive, goal, marks, refresh, show,"
assert old in ks
ks = ks.replace(old, "    tab, choices, arrive, goal, marks, refresh, show, render, gReq, dbUrl, tok: gToken, get sess() { return sess; },")
ks = ks.replace("    const m = open().find(x => x.jn === 'pergi' && x.tp === map); if (!m) return;", "    const m = open().find(x => x.jn === 'pergi' && (x.tp === map || (x.tp === 'sekolah' && map === 'halaman'))); if (!m) return;")
ks = ks.replace("if (m.jn === 'pergi') { const M = MAPS[m.tp]; return M ? { map: m.tp,", "if (m.jn === 'pergi') { const tp = m.tp === 'sekolah' ? 'halaman' : m.tp, M = MAPS[tp]; return M ? { map: tp,")
s = s[:k0] + ks
rep("\n</script>\n</body>", "\n" + rd('v8_staff.js') + "\n</script>\n</body>")

open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
