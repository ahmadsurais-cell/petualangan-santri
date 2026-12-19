/* ---------- v8.0: pindahkan tokoh, barang, bos, dan area cerita dari peta lama ke peta baru ---------- */
NOSTAND.add('δ');
(function remap8() {
  const M = MAPS.halaman, A = MAP8.anchors, W = M.w, Hh = M.h;
  const okT = (x, y) => x >= 0 && y >= 0 && x < W && y < Hh && !SOLID.has(M.g[y][x]) && !NOSTAND.has(M.g[y][x]);
  const reach = new Uint8Array(W * Hh), q = [[M.entry[0], M.entry[1]]]; reach[M.entry[1] * W + M.entry[0]] = 1;
  while (q.length) { const [x, y] = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < W && Y < Hh && !reach[Y * W + X] && !SOLID.has(M.g[Y][X])) { reach[Y * W + X] = 1; q.push([X, Y]); } }); }
  const taken = new Set();
  M.warps.forEach(w => { for (let a = -1; a <= 1; a++) for (let b = 0; b <= 2; b++) taken.add((w.x + a) + ',' + (w.y + b)); });
  taken.add(MAP8.raid.join(',')); [[0, 1], [1, 0], [-1, 0], [0, -1]].forEach(([a, b]) => taken.add((MAP8.raid[0] + a) + ',' + (MAP8.raid[1] + b)));
  function spot(x, y, keep) {
    x = clamp(Math.round(x), 1, W - 2); y = clamp(Math.round(y), 1, Hh - 2);
    for (let r = 0; r < 30; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const X = x + dx, Y = y + dy, k = X + ',' + Y;
      if (okT(X, Y) && reach[Y * W + X] && !taken.has(k) && M.g[Y][X] !== 'S') { if (!keep) taken.add(k); return [X, Y]; }
    }
    return [M.entry[0], M.entry[1]];
  }
  function map8(om, ox, oy, keep) {
    let best = null, bd = 1e9;
    A.forEach(a => { if (a[0] !== om) return; const d = (a[1] - ox) ** 2 + (a[2] - oy) ** 2; if (d < bd) { bd = d; best = a; } });
    if (!best) return spot(M.entry[0], M.entry[1], keep);
    return spot(best[4] + (ox - best[1]), best[5] + (oy - best[2]), keep);
  }
  const conv = o => { if (o && (o.map === 'halaman' || o.map === 'sekolah')) { const [x, y] = map8(o.map, o.x, o.y); o.map = 'halaman'; o.x = x; o.y = y; } };
  CH.forEach(c => c.steps.forEach(s => { if (s.type === 'boss') conv(s); }));
  NPCS.forEach(n => { conv(n); if (n.hx !== undefined) { n.hx = n.x; n.hy = n.y; } });
  ITEMS.forEach(conv);
  CH.forEach(c => c.steps.forEach(s => { if (s.area) conv(s.area); }));
  BOSS_TILES = null;
  R8.drop = map8('halaman', 7, 33, true);
  R8.map8 = map8; R8.spot = spot;
  const i = PLACE_ORDER.indexOf('sekolah'); if (i >= 0) PLACE_ORDER.splice(i, 1);
  PLACE_INFO.halaman = 'Lapangan, masjid, asrama, sekolah SMP-SMA, Kedai Santri';
  PLACE_INFO.koperasi = 'Umi Mida, Ustadzah Anita (di Kedai Santri)';
})();
