/* ================= v8.0: PETA BARU PONDOK NURUL HAYAH 4 =================
   Data peta dari denah & peta 3D (layout_NURUL_HAYAH_4.json, 23 tempat), dibuat tools/v8/gen_map.py.
   Halaman Pondok dan Sekolah kini satu peta luar (id tetap 'halaman'). 1 ubin = 2 meter. */
const R8 = {};
(function buildMap8() {
  const M8 = MAP8;
  Object.assign(paint, {
    bldBase(c, r) { paint.grass(c, r); },
    lawn(c, r, f) { P(c, 0, 0, 16, 16, '#6fbf4b'); P(c, 0, 0, 16, 8, '#78c754'); for (let i = 0; i < 6; i++) P(c, r() * 16 | 0, r() * 16 | 0, 1, 2, '#5aa83c'); },
    aspal(c, r) { P(c, 0, 0, 16, 16, '#6d6e70'); for (let i = 0; i < 10; i++) P(c, r() * 16 | 0, r() * 16 | 0, 1, 1, r() < .5 ? '#7d7e80' : '#5d5e60'); },
    tembok(c, r) { P(c, 0, 0, 16, 16, '#bdb5a6'); P(c, 0, 0, 16, 3, '#e2dccf'); P(c, 0, 15, 16, 1, '#8c8577'); for (let y = 4; y < 15; y += 4) { P(c, 0, y, 16, 1, '#a39b8c'); const o = (y / 4) % 2 ? 0 : 5; for (let x = o; x < 16; x += 10) P(c, x, y, 1, 4, '#a39b8c'); } },
    seng(c, r) { P(c, 0, 0, 16, 16, '#2f6fb5'); for (let x = 0; x < 16; x += 3) P(c, x, 0, 1, 16, '#5b95d6'); P(c, 0, 15, 16, 1, '#1d4a80'); },
    pisang(c, r) {
      paint.grass(c, r); P(c, 7, 7, 2, 9, '#7a8a3a');
      const leaf = (x, y, w, h, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, w, h, (r() - .5) * 1.6, 0, 7); c.fill(); };
      leaf(4, 6, 5, 2.2, '#3f8f2e'); leaf(12, 5, 5, 2.2, '#4aa337'); leaf(8, 3, 2.4, 4.5, '#5cb845'); leaf(5, 10, 4, 1.8, '#357a26'); leaf(11, 9, 4, 1.8, '#3f8f2e');
    }
  });
  const NEW = { 'β': ['bldBase', 2], 'δ': ['stone', 1], 'λ': ['lawn', 2], 'κ': ['aspal', 2], 'ω': ['tembok', 1], 'ψ': ['seng', 1], 'ϕ': ['pisang', 2] };
  let seed = 901;
  for (const ch in NEW) { const [fn, n] = NEW[ch]; TILE_PAINT[ch] = NEW[ch]; TILES[ch] = []; for (let v = 0; v < n; v++) { const c = mk(16, 16); paint[fn](c.getContext('2d'), mulberry32(seed++), 0); TILES[ch].push(c); } }
  'βωψϕκ'.split('').forEach(ch => SOLID.add(ch));

  const g = M8.rows.map(r => r.split(''));
  const H = { id: 'halaman', name: 'Pondok NURUL HAYAH 4', g, w: M8.w, h: M8.h, outdoor: true, music: 'world', flag: M8.flag, signs: M8.signs, warps: [], entry: M8.entry, bld: M8.blds.filter(b => b.x0 !== undefined), bAt: {} };
  H.bld.forEach(b => { for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) H.bAt[x + ',' + y] = b; });
  MAPS.halaman = H; delete MAPS.sekolah;
  const ONLY = { fatimah: 'f', robiah: 'f', ghozaly: 'm', hanafi: 'm' };
  H.bld.forEach(b => (b.doors || []).forEach(([to, dx, dy]) => {
    const I = MAPS[to]; if (!I) return; const [ex, ey] = I.exit;
    I.door = [dx, dy]; I.parent = 'halaman'; I.only = ONLY[to];
    H.warps.push({ x: dx, y: dy, to, tx: ex, ty: ey - 1, dir: 'up', only: ONLY[to] });
    I.warps = [{ x: ex, y: ey, to: 'halaman', tx: dx, ty: dy + 1, dir: 'down' }];
  }));
  const [kx, ky] = M8.kebun;
  H.warps.push({ x: kx, y: ky, to: 'kebun', tx: 1, ty: 13, dir: 'right' });
  MAPS.kebun.warps = [{ x: 0, y: 13, to: 'halaman', tx: kx - 2, ty: ky, dir: 'left' }];
  MAPS.kebun.signs['2,12'] = 'KEBUN BELAKANG\nKebun sayur santri di tepi kebun pisang. Rumputnya tinggi, hati-hati!';
  for (const k in OUTPATH) delete OUTPATH[k];
  OUTPATH.halaman = { kebun: [kx, ky] }; OUTPATH.kebun = { halaman: [0, 13] };
  Object.assign(MAPS.koperasi, { name: 'Kedai Santri & Koperasi' });
  Object.assign(MAPS.makan, { name: 'Ruang Makan (Kedai Santri)' });
  Object.assign(MAPS.dc, { name: 'Gedung Multimedia & Data Center' });
  Object.assign(MAPS.ghozaly, { name: 'Marhalah Al-Ghozaly' });
  Object.assign(MAPS.hanafi, { name: 'Marhalah Al-Hanafi' });
  Object.assign(MAPS.guru, { name: 'Kantor Guru SMP-SMA' });
})();

/* ---------- gambar gedung dari atas (tiga perempat), dibuat sekali lalu disimpan ---------- */
const BLD_LOOK = {
  masjid: { wall: '#fbf3dc', trim: '#f2c230', roof: 'hip', roofColor: '#b5452f' },
  multimedia: { wall: '#efe6cf', trim: '#2f74c0', roof: 'flat', roofTop: '#cfd8e0' },
  pos: { wall: '#ffffff', trim: '#23336b', roof: 'flat', roofTop: '#e4e4e4', low: '#23336b' },
  gudang: { wall: '#8d969b', trim: '#6b7378', roof: 'zinc', roofColor: '#a7b0b5' },
  tandon: { roof: 'tank' },
  gazebo: { roof: 'gazebo' },
  rumah: { wall: '#f4ecdc', trim: '#e0902a', roof: 'gable', roofColor: '#c86a5a' },
  gedung: { wall: '#f3ead8', trim: '#c46a52', roof: 'flat' }
};
function bldSprite(b) {
  if (b._spr) return b._spr;
  const K = 3, tw = b.x1 - b.x0 + 1, th = b.y1 - b.y0 + 1, W = tw * 16, Hh = th * 16;
  const cv2 = mk(W * K, Hh * K), c = cv2.getContext('2d'); c.scale(K, K);
  const L = Object.assign({}, BLD_LOOK[b.t] || BLD_LOOK.gedung, b.st || {});
  if (b.st && b.st.roof === 'gable' && !b.st.roofColor) L.roofColor = '#8a5a4a';
  const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const sh = (hex, f) => { const n = parseInt(String(hex).slice(1, 7), 16); const ch = v => clamp(Math.round(v * f), 0, 255); return `rgb(${ch(n >> 16)},${ch((n >> 8) & 255)},${ch(n & 255)})`; };
  if (L.roof === 'tank') {
    R(0, 0, W, Hh, 'rgba(0,0,0,0)'); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(W / 2 + 1, Hh / 2 + 2, W / 2 - 1, Hh / 2 - 2, 0, 0, 7); c.fill();
    c.fillStyle = '#2f7fd0'; c.beginPath(); c.ellipse(W / 2, Hh / 2, W / 2 - 1.5, Hh / 2 - 1.5, 0, 0, 7); c.fill();
    c.fillStyle = '#5aa0e6'; c.beginPath(); c.ellipse(W / 2 - 1, Hh / 2 - 1, W / 3, Hh / 3, 0, 0, 7); c.fill(); R(W / 2 - 1.5, Hh / 2 - 1.5, 3, 3, '#1d5a99');
    return (b._spr = cv2);
  }
  if (L.roof === 'gazebo') {
    R(0, 0, W, Hh, '#d9d6cf'); for (let y = 0; y < Hh; y += 4) R(0, y, W, .5, '#c4c0b6');
    [[1, 1], [W - 3, 1], [1, Hh - 3], [W - 3, Hh - 3]].forEach(([x, y]) => R(x, y, 2, 2, '#9a9a9a'));
    return (b._spr = cv2);
  }
  const wr = th <= 2 ? 1 : b.t === 'masjid' ? 3 : (b.fl >= 2 ? 3 : 2), rH = (th - wr) * 16;
  // atap
  const rc = L.roofColor || '#b5452f';
  if (L.roof === 'flat') {
    const top = L.roofTop || '#d9d3c5';
    R(0, 0, W, rH, top); R(0, 0, W, 1.5, sh(L.trim, .9)); R(0, rH - 2, W, 2, sh(L.trim, .8)); R(0, 0, 1.5, rH, sh(L.trim, .9)); R(W - 1.5, 0, 1.5, rH, sh(L.trim, .9));
    const rr = mulberry32(b.x0 * 31 + b.y0); for (let i = 0; i < tw * th / 3; i++) R(3 + rr() * (W - 8), 3 + rr() * (rH - 8), 2 + rr() * 3, 1, 'rgba(0,0,0,.06)');
  } else if (L.roof === 'zinc') {
    R(0, 0, W, rH, rc); for (let x = 0; x < W; x += 2.5) R(x, 0, .8, rH, sh(rc, 1.12)); R(0, rH - 1.5, W, 1.5, sh(rc, .7));
  } else {
    const vert = th - wr > tw * 1.2;  // atap memanjang utara-selatan: bubungan tegak
    R(0, 0, W, rH, rc);
    if (vert) { R(0, 0, W / 2, rH, sh(rc, 1.14)); for (let y = 2; y < rH; y += 3) { R(0, y, W, .6, 'rgba(0,0,0,.12)'); } R(W / 2 - .5, 0, 1, rH, sh(rc, .75)); }
    else { R(0, 0, W, rH * .48, sh(rc, 1.14)); for (let y = 2; y < rH; y += 3) R(0, y, W, .6, 'rgba(0,0,0,.12)'); R(0, rH * .48, W, .9, sh(rc, .75)); }
    if (L.roof === 'hip') {  // limas: segitiga ujung lebih gelap
      c.fillStyle = sh(rc, .85); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.min(W, rH) * .45, rH * .5); c.lineTo(0, rH); c.fill();
      c.beginPath(); c.moveTo(W, 0); c.lineTo(W - Math.min(W, rH) * .45, rH * .5); c.lineTo(W, rH); c.fill();
      // menara kecil berkubah di puncak
      const dx = W / 2, dy = rH * .48; R(dx - 4, dy - 2, 8, 6, '#f6eccf'); c.fillStyle = '#2e8b57'; c.beginPath(); c.ellipse(dx, dy - 2, 4.5, 4, 0, Math.PI, 0); c.fill(); R(dx - .5, dy - 10, 1, 4, '#e8b923'); c.fillStyle = '#e8b923'; c.beginPath(); c.arc(dx, dy - 10.5, 1.4, 0, 7); c.fill();
    }
    R(0, rH - 1.5, W, 1.5, sh(rc, .6));
  }
  // dinding depan (selatan)
  const wall = L.wall || '#f3ead8', trim = L.trim || '#c46a52';
  R(0, rH, W, Hh - rH, wall); R(0, rH, W, 1.2, 'rgba(0,0,0,.18)');
  const doorX = (b.doors || []).map(d => d[1] - b.x0);
  for (let row = 0; row < wr; row++) {
    const y = rH + row * 16, ground = row === wr - 1;
    for (let tx = 0; tx < tw; tx++) {
      const x = tx * 16;
      if (L.low && ground) R(x, y + 9, 16, 7, L.low);
      if (L.pillars !== false) R(x, y, 2.2, 16, trim);
      if (ground && doorX.includes(tx)) continue;
      if (!ground && wr >= 3 && row === wr - 2 && (b.fl >= 2 || b.t === 'masjid')) {  // lantai 2: balkon roster
        R(x + 3, y + 2, 12, 7, '#3a3a40'); R(x + 3, y + 9, 12, 5, '#f7f3ea'); for (let k = 4; k < 15; k += 2) R(x + k, y + 10, 1, 3, '#b8ad99'); R(x + 2, y + 14, 14, 1.2, trim);
      } else if (!ground && row === 0 && wr >= 3) {
        R(x + 4, y + 4, 9, 8, '#3d4a52'); R(x + 4, y + 4, 9, 1.4, trim);
      } else if (L.arch || b.t === 'masjid') {
        R(x + 4, y + 6, 10, 10, '#3a2c26'); c.fillStyle = '#3a2c26'; c.beginPath(); c.arc(x + 9, y + 6.5, 5, Math.PI, 0); c.fill();
        c.strokeStyle = trim; c.lineWidth = 1; c.beginPath(); c.arc(x + 9, y + 6.5, 5.5, Math.PI, 0); c.stroke();
      } else {
        R(x + 4, y + 4, 9, 7, '#46565e'); R(x + 4, y + 4, 9, 1.2, '#7d97a3'); R(x + 8, y + 4, 1, 7, sh(wall, .7));
      }
    }
    if (ground) R(0, y + 15, W, 1, sh(wall, .7));
  }
  // pintu
  (b.doors || []).forEach(([to, dx]) => {
    const x = (dx - b.x0) * 16, y = Hh - 16;
    R(x + 2, y, 13, 16, sh(trim, .85)); R(x + 3.5, y + 2, 10, 14, '#6b3f22'); R(x + 8.2, y + 2, .8, 14, '#4a2a16'); R(x + 6.5, y + 8, 1, 2, '#e0c060'); R(x + 10, y + 8, 1, 2, '#e0c060');
    const onl = MAPS[to] && MAPS[to].only; if (onl) { c.fillStyle = onl === 'f' ? '#e05a9a' : '#3a78c8'; c.beginPath(); c.arc(x + 8.5, y - 3, 2.6, 0, 7); c.fill(); }
  });
  if (L.banner) { R(W * .12, rH + 1.5, W * .76, 5, '#c62828'); c.fillStyle = '#fff'; c.font = 'bold 3.6px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(L.banner, W / 2, rH + 4.1); }
  // nama & nomor seperti di denah
  if (rH >= 12 || th >= 3) {
    const ty0 = Math.max(6, rH / 2), maxW = W - 8;
    let fs = 5.4; c.font = `800 ${fs}px system-ui,sans-serif`;
    const words = b.n.split(' '); let lines = [b.n];
    if (c.measureText(b.n).width > maxW) { lines = []; let cur = ''; words.forEach(w => { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); }
    while (lines.some(l => c.measureText(l).width > maxW) && fs > 3) { fs -= .4; c.font = `800 ${fs}px system-ui,sans-serif`; }
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    const y0 = ty0 - (lines.length - 1) * fs * .58;
    if (b.no) { const bx = W / 2, by = y0 - fs * 1.25; c.fillStyle = '#0E7A4F'; c.beginPath(); c.arc(bx, by, 3.2, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = .7; c.stroke(); c.fillStyle = '#fff'; c.font = '800 3.6px system-ui,sans-serif'; c.fillText(String(b.no), bx, by + .2); c.font = `800 ${fs}px system-ui,sans-serif`; }
    lines.forEach((l, i) => { const y = y0 + i * fs * 1.16; c.strokeStyle = 'rgba(20,30,20,.85)'; c.lineWidth = 1.6; c.strokeText(l, W / 2, y); c.fillStyle = '#fff'; c.fillText(l, W / 2, y); });
  }
  return (b._spr = cv2);
}
function drawBlds(M, cx, cy, w, h) {
  if (!M.bld) return;
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  M.bld.forEach(b => {
    const x = b.x0 * TS - cx, y = b.y0 * TS - cy, bw = (b.x1 - b.x0 + 1) * TS, bh = (b.y1 - b.y0 + 1) * TS;
    if (x > w || y > h || x + bw < 0 || y + bh < 0) return;
    if (b.solid && b.t !== 'tandon') { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x + 3, y + 3, bw, bh); }
    ctx.drawImage(bldSprite(b), x, y, bw, bh);
  });
  ctx.imageSmoothingEnabled = false;
}
function drawBldTops(M, cx, cy) {  // atap kanopi gazebo di atas tokoh
  if (!M.bld) return;
  M.bld.forEach(b => {
    if (b.t !== 'gazebo') return;
    const x = b.x0 * TS - cx, y = b.y0 * TS - cy, bw = (b.x1 - b.x0 + 1) * TS, bh = (b.y1 - b.y0 + 1) * TS;
    ctx.fillStyle = 'rgba(250,250,250,.62)'; ctx.fillRect(x - 2, y - 6, bw + 4, bh + 2); ctx.fillStyle = 'rgba(160,160,160,.5)'; for (let i = 0; i < bw + 4; i += 6) ctx.fillRect(x - 2 + i, y - 6, 1, bh + 2);
    ctx.fillStyle = 'rgba(14,122,79,.9)'; ctx.font = '700 6px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Gazebo', x + bw / 2, y + bh / 2 - 2);
  });
}
/* peta kecil untuk Menu > Peta */
function drawMiniMap(cv2) {
  const M = MAPS.halaman, k = 3; cv2.width = M.w * k; cv2.height = M.h * k; const c = cv2.getContext('2d');
  const COL = { '.': '#8fcf6a', ',': '#5ea83e', '=': '#c9a77a', 'o': '#bdb8ae', 'λ': '#6cc04a', 'T': '#2f7a34', '+': '#2f7a34', 'ϕ': '#4f9a3a', 'W': '#4fa8e0', 'ω': '#8c8577', 'κ': '#6d6e70', 'G': '#333', '*': '#8fcf6a', 'ψ': '#2f6fb5' };
  for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) { c.fillStyle = COL[M.g[y][x]] || '#8fcf6a'; c.fillRect(x * k, y * k, k, k); }
  M.bld.forEach(b => {
    const L = Object.assign({}, BLD_LOOK[b.t] || BLD_LOOK.gedung, b.st || {});
    c.fillStyle = b.gr === 'putri' ? '#f4b6c9' : b.gr === 'putra' ? '#9cc3ea' : b.t === 'masjid' ? '#f2d15a' : (L.roofColor || L.roofTop || '#e9a27a');
    c.fillRect(b.x0 * k, b.y0 * k, (b.x1 - b.x0 + 1) * k, (b.y1 - b.y0 + 1) * k); c.strokeStyle = '#333'; c.lineWidth = 1; c.strokeRect(b.x0 * k + .5, b.y0 * k + .5, (b.x1 - b.x0 + 1) * k - 1, (b.y1 - b.y0 + 1) * k - 1);
    if (b.no) { const x = (b.x0 + b.x1 + 1) / 2 * k, y = (b.y0 + b.y1 + 1) / 2 * k; c.fillStyle = '#0E7A4F'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = 'bold 8px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(b.no, x, y + .5); }
  });
  const goal = questGoal(), r = goal && routeTo(goal);
  if (G && G.map === 'halaman' && r) { c.fillStyle = '#ffe27a'; c.strokeStyle = '#2b1d14'; c.lineWidth = 2; c.beginPath(); c.arc(r.x * k + 1.5, r.y * k + 1.5, 6, 0, 7); c.fill(); c.stroke(); }
  if (window.Net) Net.players().forEach(p => { if (p.m !== 'halaman') return; c.fillStyle = p.r ? '#F5B301' : '#ffffff'; c.beginPath(); c.arc(p.x * k + 1.5, p.y * k + 1.5, 3.5, 0, 7); c.fill(); });
  if (G) { const x = G.map === 'halaman' ? (Pl.px / TS) : (MAPS[G.map].door || [G.x])[0], y = G.map === 'halaman' ? (Pl.py / TS) : (MAPS[G.map].door || [0, G.y])[1]; c.fillStyle = '#e53935'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(x * k + 1.5, y * k + 1.5, 5, 0, 7); c.fill(); c.stroke(); }
}
