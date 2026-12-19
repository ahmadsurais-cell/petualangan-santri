/* ================= v7.0: KEBUN, KOLAM, LANGKAH MISI BARU, BULAN HIJRIAH ================= */
function giftName(k, n) {
  if (k === 'poin') return `${n} poin ⭐`;
  if (k.slice(0, 2) === 'b_') return `${n} bibit ${(Tani.CROPS[k.slice(2)] || { name: k.slice(2) }).name.replace('Pohon ', '')}`;
  return `${n} ${CONS[k] ? CONS[k].name : k}`;
}
var Tani = (function () {
  const MIN = 60000;
  const CROPS = {
    kangkung: { name: 'Kangkung', seed: 5, min: 3, yield: 2 },
    tomat: { name: 'Tomat', seed: 8, min: 6, yield: 3 },
    cabai: { name: 'Cabai', seed: 10, min: 8, yield: 4 },
    mangga: { name: 'Pohon Mangga', seed: 30, min: 60, yield: 4, tree: true, regrow: 30 },
    jambu: { name: 'Pohon Jambu', seed: 25, min: 45, yield: 4, tree: true, regrow: 25 },
    alpukat: { name: 'Pohon Alpukat', seed: 35, min: 90, yield: 3, tree: true, regrow: 40 }
  };
  const FRUIT = { kangkung: '#3e8e2e', tomat: '#e53935', cabai: '#d50000', mangga: '#ffb300', jambu: '#e57373', alpukat: '#558b2f' };
  const FISH = {
    nila: { name: 'Ikan Nila', w: 34, min: 18, max: 34, zone: .24, spd: .9 },
    mujair: { name: 'Ikan Mujair', w: 26, min: 15, max: 26, zone: .22, spd: 1 },
    lele: { name: 'Ikan Lele', w: 18, min: 25, max: 45, zone: .18, spd: 1.25 },
    mas: { name: 'Ikan Mas', w: 12, min: 25, max: 50, zone: .15, spd: 1.45 },
    gurame: { name: 'Ikan Gurame', w: 7, min: 30, max: 55, zone: .12, spd: 1.7 },
    dewa: { name: 'Ikan Dewa', w: 4, min: 45, max: 85, zone: .09, spd: 2.1, only: 'kebun' }
  };
  const HM = ['', 'Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir', 'Jumadil Awal', 'Jumadil Akhir', 'Rajab', "Sya'ban", 'Ramadhan', 'Syawal', "Dzulqa'dah", 'Dzulhijjah'];
  const TIMER_KEY = 'petualanganSantri_waktu';

  /* ---------- data simpanan ---------- */
  function ensure() {
    if (!G) return;
    G.farm = G.farm || {}; G.seed = G.seed || {}; G.fish = G.fish || {}; G.flags = G.flags || {}; G.inv = G.inv || {};
    if (G.ch >= 17) G.flags.kebun = true;
    if (G.ch >= 18) { G.flags.kolam = true; G.inv.joran = true; }
  }

  /* ---------- bulan Hijriah (Umm al-Qura bila tersedia, cadangan: kalender tabular) ---------- */
  function hijri(d) {
    d = d || new Date();
    try {
      const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d);
      const g = t => parseInt((parts.find(p => p.type === t) || {}).value, 10);
      const m = g('month'), y = g('year'), dd = g('day');
      if (m >= 1 && m <= 12) return { d: dd, m, y };
    } catch (e) { }
    const jd = Math.floor(d.getTime() / 86400000 + 2440587.5), l0 = jd - 1948440 + 10632, n = Math.floor((l0 - 1) / 10631), l1 = l0 - 10631 * n + 354;
    const j = Math.floor((10985 - l1) / 5316) * Math.floor(50 * l1 / 17719) + Math.floor(l1 / 5670) * Math.floor(43 * l1 / 15238);
    const l2 = l1 - Math.floor((30 - j) / 15) * Math.floor(17719 * j / 50) - Math.floor(j / 16) * Math.floor(15238 * j / 43) + 29;
    const m = Math.floor(24 * l2 / 709); return { m, d: l2 - Math.floor(709 * m / 24), y: 30 * n + j - 30 };
  }
  function hijriBonus(c) {
    if (!c || !c.hijri) return '';
    const h = hijri(); if (h.m !== c.hijri) return '';
    G.poin += 100; G.flags.hijri = (G.flags.hijri || 0) + 1;
    return ` Bonus bulan ${HM[c.hijri]}: bab ini kamu tamatkan tepat di bulan ${HM[c.hijri]} ${h.y} H. +100 poin ⭐!`;
  }
  function chapterStart() {
    const c = G && CH[G.ch]; if (!c || !c.hijri) return;
    const h = hijri();
    setTimeout(() => toast(h.m === c.hijri ? `🌙 Sekarang benar-benar bulan ${HM[c.hijri]}! Tamatkan bab ini untuk bonus 100 poin.` : `🌙 Bab event bulan ${HM[c.hijri]}. Bonus 100 poin bila ditamatkan saat bulan ${HM[c.hijri]} tiba.`), 1200);
  }

  /* ---------- kebun ---------- */
  const isOpen = () => !!(G && G.flags && G.flags.kebun);
  function plotAt(x, y) {
    if (x >= 10 && x <= 13 && (y === 18 || y === 19)) return 's' + (x - 10 + (y - 18) * 4);
    if (x >= 24 && x <= 27 && (y === 18 || y === 19)) return 'p' + (x - 24);
    return null;
  }
  function plotPos(id) { const i = +id.slice(1); return id[0] === 's' ? [10 + i % 4, 18 + Math.floor(i / 4)] : [24 + i, 19]; }
  function tick(pl) {
    const c = CROPS[pl.c], now = Date.now(), dt = Math.max(0, now - (pl.t || now)), total = c.min * MIN; pl.t = now;
    if (pl.grown) { pl.p = Math.min(total, pl.p + dt); return; }
    if (!pl.wet) return;
    const seg = total / 3, next = (Math.floor(pl.p / seg) + 1) * seg, np = pl.p + dt;
    if (np >= next && next < total - 1) { pl.p = next; pl.wet = false; } else pl.p = Math.min(total, np);
  }
  const ripe = pl => pl.p >= CROPS[pl.c].min * MIN - 1;
  const stage = pl => ripe(pl) ? 3 : Math.min(2, Math.floor(pl.p / (CROPS[pl.c].min * MIN / 3)));
  const leftMin = pl => Math.max(1, Math.ceil((CROPS[pl.c].min * MIN - pl.p) / MIN));
  function plot(id) {
    ensure(); const tree = id[0] === 'p', pl = G.farm[id];
    if (!pl) {
      const opts = Object.keys(CROPS).filter(k => !!CROPS[k].tree === tree && G.seed[k] > 0);
      if (!opts.length) { say([{ t: tree ? 'Petak pohon ini kosong. Bibit pohon mangga, jambu, dan alpukat dijual Umi Mida di Koperasi.' : 'Petak sayur ini kosong. Bibit kangkung, tomat, dan cabai dijual Umi Mida di Koperasi.' }]); return; }
      say([{ t: tree ? 'Petak pohon kosong. Tanam bibit apa?' : 'Petak sayur kosong. Tanam bibit apa?', choices: opts.map(k => ({ label: `🌱 ${CROPS[k].name.replace('Pohon ', '')} (punya ${G.seed[k]}, ${CROPS[k].min} menit)`, fn: () => {
        G.seed[k]--; G.farm[id] = { c: k, p: 0, t: Date.now(), wet: true }; Snd.sfx('pickup'); save(true);
        return [{ t: `Bismillah. Bibit ${CROPS[k].name.replace('Pohon ', '')} ditanam dan disiram. Siram lagi setiap kali tanahnya kering.` }, { t: tree ? 'Pohon butuh waktu lama untuk besar, tapi buahnya bisa dipanen berkali-kali. Menanam pohon adalah sedekah jariyah.' : `Sekitar ${CROPS[k].min} menit lagi siap panen.` }];
      } })).concat([{ label: 'Batal', fn: () => [] }]) }]);
      return;
    }
    tick(pl); const c = CROPS[pl.c], nm = c.name.replace('Pohon ', '');
    if (ripe(pl)) {
      const n = c.yield + (Math.random() < .3 ? 1 : 0);
      G.bag[pl.c] = (G.bag[pl.c] || 0) + n; G.stats.panen = (G.stats.panen || 0) + 1; Snd.sfx('levelup');
      const L = [{ t: `Alhamdulillah, panen ${n} ${CONS[pl.c].name} ${CONS[pl.c].ico}!` }];
      if (c.tree) {
        const first = !pl.grown; pl.grown = true; pl.wet = true; pl.p = Math.max(0, (c.min - c.regrow) * MIN); pl.t = Date.now();
        if (first) {
          G.flags.pohon = (G.flags.pohon || 0) + 1;
          if (!G.titles.includes('Penanam Sedekah Jariyah')) { G.titles.push('Penanam Sedekah Jariyah'); L.push({ t: 'Pohon pertamamu tumbuh besar! Kamu mendapat lencana "Penanam Sedekah Jariyah".' }); }
          L.push({ t: 'Rasulullah ﷺ bersabda: tidaklah seorang muslim menanam pohon, lalu buahnya dimakan manusia, hewan, atau burung, melainkan menjadi sedekah baginya (HR. Bukhari dan Muslim).' });
        }
        L.push({ t: `Pohon ${nm} akan berbuah lagi sekitar ${c.regrow} menit lagi.` });
      } else delete G.farm[id];
      const s = step();
      if (s && s.type === 'tanam') { G.drops++; if (G.drops >= s.n) { save(true); say(L.concat([{ t: s.done }]), () => advance()); return; } L.push({ t: `Panen untuk misi: ${G.drops}/${s.n}.` }); }
      save(true); updHUD(); say(L); return;
    }
    if (!pl.wet) {
      say([{ t: `${nm} tumbuh ${Math.round(100 * pl.p / (c.min * MIN))}%. Tanahnya kering!`, choices: [{ label: '💧 Siram', fn: () => {
        tick(pl); pl.wet = true; pl.t = Date.now(); Snd.sfx('heal'); save(true);
        if (G.ch >= 16 && Math.random() < .15) return [{ t: 'Saat menyiram, kamu melihat ulat menggerogoti daun!' }, { act: () => { setTimeout(() => startBattle('ulat', { intro: 'Ulat Kebun menyerang tanamanmu!', onWin: () => toast('Tanaman selamat dari ulat 🌱') }), 50); } }];
        return [{ t: `Segar! ${nm} kembali tumbuh. Kira-kira ${leftMin(pl)} menit lagi siap panen.` }];
      } }, { label: 'Nanti saja', fn: () => [] }] }]);
      return;
    }
    say([{ t: pl.grown ? `Pohon ${nm} sedang berbuah lagi. Sekitar ${leftMin(pl)} menit lagi bisa dipanen.` : `${nm} tumbuh ${Math.round(100 * pl.p / (c.min * MIN))}%. Tanahnya masih basah. Sekitar ${leftMin(pl)} menit lagi siap panen${c.tree ? '' : ' (siram lagi bila kering)'}.` }]);
  }
  function drawPlant(cx, cy, id, pl, ents) {
    const [px, py] = plotPos(id), x = px * TS - cx, y = py * TS - cy, c = CROPS[pl.c], st = stage(pl), col = FRUIT[pl.c];
    const dry = !pl.wet && !pl.grown && st < 3;
    const ell = (X, Y, rx, ry, f) => { ctx.fillStyle = f; ctx.beginPath(); ctx.ellipse(X, Y, rx, ry, 0, 0, 7); ctx.fill(); };
    if (!c.tree) {
      if (dry) { ctx.fillStyle = 'rgba(120,80,40,.35)'; ctx.fillRect(x + 1, y + 1, 14, 14); }
      const g1 = dry ? '#8d9b3a' : '#3fae3a', g2 = dry ? '#6d7a2a' : '#2e7d32';
      if (st === 0) { ell(x + 6, y + 10, 2.4, 1.4, g1); ell(x + 10, y + 10, 2.4, 1.4, g1); ctx.fillStyle = g2; ctx.fillRect(x + 7.6, y + 10, .8, 3); }
      else if (st === 1) { ell(x + 5, y + 9, 3.2, 2, g1); ell(x + 11, y + 9, 3.2, 2, g1); ell(x + 8, y + 6.5, 2.4, 2.8, g2); ctx.fillStyle = g2; ctx.fillRect(x + 7.5, y + 8, 1, 5); }
      else { ell(x + 8, y + 8, 6.2, 5, g2); ell(x + 6, y + 7, 3.6, 3, g1); ell(x + 10.5, y + 9, 3.6, 3, g1); if (st === 3) { [[5, 6], [10, 5], [8, 10], [11, 10]].forEach(([a, b]) => ell(x + a, y + b, pl.c === 'cabai' ? 1 : 1.6, pl.c === 'cabai' ? 2 : 1.6, col)); } }
    } else {
      ents.push({ y: py * TS, draw: () => {
        if (!pl.grown && st < 3) {
          const h = [5, 8, 11][st]; ctx.fillStyle = '#6d4c2f'; ctx.fillRect(x + 7.3, y + 14 - h, 1.4, h);
          ell(x + 8, y + 14 - h, 2 + st * 1.6, 1.6 + st * 1.2, dry ? '#8d9b3a' : '#43a047');
          if (dry) { ell(x + 13, y + 2, 1.6, 2.2, '#4fc3f7'); }
        } else {
          ctx.fillStyle = '#6d4c2f'; ctx.fillRect(x + 6.5, y - 6, 3, 21);
          ell(x + 8, y - 12, 10, 8.5, '#2e7d32'); ell(x + 4.5, y - 14, 5.5, 4.5, '#43a047'); ell(x + 11.5, y - 10, 5.5, 4.5, '#388e3c');
          if (ripe(pl)) [[2, -12], [12, -15], [6, -7], [13, -8], [8, -16]].forEach(([a, b]) => ell(x + a, y + b, 1.8, 2, col));
        }
      } });
      return;
    }
    if (dry) ell(x + 13, y + 2, 1.6, 2.2, '#4fc3f7');
    if (st === 3 && Math.floor(T / 300) % 3 === 0) { ctx.fillStyle = '#fff6b0'; ctx.fillRect(x + 13, y, 1, 3); ctx.fillRect(x + 12, y + 1, 3, 1); }
  }

  /* ---------- hiasan event di halaman ---------- */
  function drawDeco(cx, cy) {
    const c = CH[G.ch]; if (!c || !c.deco || G.map !== 'halaman') return;
    const ell = (X, Y, rx, ry, f) => { ctx.fillStyle = f; ctx.beginPath(); ctx.ellipse(X, Y, rx, ry, 0, 0, 7); ctx.fill(); };
    const xs = [4, 9, 14, 19, 37, 42, 47, 52];
    if (c.deco === 'ramadhan' || c.deco === 'rajab') {
      ctx.strokeStyle = 'rgba(60,40,20,.7)'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(2 * TS - cx, 9 * TS - cy - 6); ctx.lineTo(54 * TS - cx, 9 * TS - cy - 6); ctx.stroke();
      xs.forEach((tx, i) => {
        const x = tx * TS + 8 - cx, y = 9 * TS - cy - 2 + Math.sin(T / 400 + i) * 1;
        if (c.deco === 'ramadhan') { const cl = ['#ffd54a', '#ef5350', '#66bb6a', '#42a5f5'][i % 4]; ctx.fillStyle = '#2b1d14'; ctx.fillRect(x - 2.5, y - 5, 5, 1); ell(x, y, 3, 4, '#2b1d14'); ell(x, y, 2.2, 3.2, cl); ell(x, y, 1, 1.6, '#fff6c8'); }
        else { ctx.fillStyle = '#2e7d32'; ctx.beginPath(); ctx.moveTo(x - 3, y - 4); ctx.lineTo(x + 3, y - 4); ctx.lineTo(x, y + 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.arc(x, y - 2, 1.2, 0, 7); ctx.fill(); }
      });
    } else if (c.deco === 'fitri') {
      xs.forEach((tx, i) => { const x = tx * TS + 8 - cx, y = 9 * TS - cy - 2 + Math.sin(T / 500 + i) * 1; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#2b1d14'; ctx.fillRect(-3.4, -3.4, 6.8, 6.8); ctx.fillStyle = '#c5a24a'; ctx.fillRect(-2.6, -2.6, 5.2, 5.2); ctx.fillStyle = '#7cb342'; ctx.fillRect(-2.6, -.4, 5.2, .8); ctx.fillRect(-.4, -2.6, .8, 5.2); ctx.restore(); ctx.fillStyle = '#7cb342'; ctx.fillRect(x - .3, y + 4, .6, 3); });
    } else if (c.deco === 'adha') {
      [[24, 17], [26, 17], [31, 17], [33, 17]].forEach(([tx, ty], i) => {
        const x = tx * TS - cx, y = ty * TS - cy + 2, b = Math.floor(T / 600 + i) % 2;
        ell(x + 8, y + 12.5, 5.5, 1.5, 'rgba(0,0,0,.2)'); ctx.fillStyle = '#5d4037'; [4, 6, 10, 12].forEach(a => ctx.fillRect(x + a, y + 8, 1.2, 4));
        ell(x + 8, y + 7, 5.2, 3.4, i % 2 ? '#efebe9' : '#a1887f'); ell(x + 13, y + 4 + b * .5, 2.4, 2, i % 2 ? '#efebe9' : '#a1887f'); ctx.fillStyle = '#2b1d14'; ctx.fillRect(x + 13.6, y + 3.4, .9, .9); ctx.fillStyle = '#8d6e63'; ctx.fillRect(x + 12, y + 1.6, .8, 1.6); ctx.fillRect(x + 14, y + 1.6, .8, 1.6);
      });
    }
  }
  function draw(cx, cy, ents) {
    if (!G) return; ensure(); drawDeco(cx, cy);
    if (G.map !== 'kebun') return;
    Object.keys(G.farm).forEach(id => { const pl = G.farm[id]; if (!CROPS[pl.c]) return; tick(pl); drawPlant(cx, cy, id, pl, ents); });
  }

  /* ---------- memancing ---------- */
  const F = { st: 'idle', fish: null, pond: '', pos: 0, dir: 1, a: 0, b: 0, wait: 0, end: 0, last: 0, raf: 0, dewa: null };
  function rollFish() {
    const keys = Object.keys(FISH).filter(k => !FISH[k].only || FISH[k].only === G.map);
    let r = Math.random() * keys.reduce((s, k) => s + FISH[k].w, 0);
    for (const k of keys) { r -= FISH[k].w; if (r <= 0) return k; } return keys[0];
  }
  function fUI(msg, btn, showBar) { $('fMsg').textContent = msg; $('fPull').textContent = btn; $('fBar').style.visibility = showBar ? 'visible' : 'hidden'; }
  function fishStart() {
    ensure();
    if (!G.inv.joran) { say([{ t: 'Kolam ikan. Ikan-ikan berenang dengan tenang.' }, { t: G.flags.kolam || G.ch >= 17 ? 'Kalau punya joran, kamu bisa memancing di sini. Joran dijual Umi Mida di Koperasi.' : 'Suatu hari nanti kamu bisa memancing di sini.' }]); return; }
    releaseAll(); $('fish').classList.remove('hidden'); setMode('fish'); cast();
    cancelAnimationFrame(F.raf); F.last = performance.now(); F.raf = requestAnimationFrame(fLoop);
  }
  function cast() {
    F.st = 'wait'; F.fish = rollFish(); F.wait = performance.now() + 1400 + Math.random() * 2600;
    fUI('Kail dilempar... Tunggu sampai pelampung bergerak.', '⏳ Tunggu...', false); Snd.sfx('select');
  }
  function fLoop(now) {
    if (mode !== 'fish') return;
    const dt = Math.min(50, now - F.last) / 1000; F.last = now;
    if (F.st === 'wait' && now >= F.wait) {
      const f = FISH[F.fish]; F.st = 'bite'; F.a = .08 + Math.random() * (.84 - f.zone); F.b = F.a + f.zone; F.pos = 0; F.dir = 1; F.end = now + 4800;
      $('fZone').style.left = (F.a * 100) + '%'; $('fZone').style.width = (f.zone * 100) + '%';
      fUI('Pelampung bergerak! Tarik saat jarum di daerah hijau!', '🎣 Tarik!', true); Snd.sfx('encounter');
    }
    if (F.st === 'bite') {
      F.pos += F.dir * FISH[F.fish].spd * .75 * dt; if (F.pos > 1) { F.pos = 1; F.dir = -1; } if (F.pos < 0) { F.pos = 0; F.dir = 1; }
      $('fNeedle').style.left = (F.pos * 100) + '%';
      if (now > F.end) fail('Ikannya lepas karena terlalu lama. Coba lagi!');
    }
    F.raf = requestAnimationFrame(fLoop);
  }
  function fail(t) { F.st = 'done'; Snd.sfx('wrong'); fUI(t, '🎣 Lempar lagi', false); }
  function catchFish() {
    const k = F.fish, f = FISH[k], cm = rnd(f.min, f.max); F.st = 'done'; Snd.sfx('levelup');
    G.stats.ikan = (G.stats.ikan || 0) + 1; G.fish[k] = Math.max(G.fish[k] || 0, cm);
    const s = step(); let extra = '';
    if (s && s.type === 'mancing') { G.drops++; extra = ` Misi: ${Math.min(G.drops, s.n)}/${s.n}.`; }
    if (k === 'dewa') { F.dewa = cm; save(true); stop(); return; }
    G.bag[k] = (G.bag[k] || 0) + 1; save(true); updHUD();
    fUI(`Alhamdulillah! Dapat ${f.name} ${cm} cm 🐟. Aminah akan memasaknya menjadi ${CONS[k].name}.${extra}`, '🎣 Lempar lagi', false);
    if (s && s.type === 'mancing' && G.drops >= s.n) { setTimeout(() => { if (mode === 'fish') stop(); }, 900); }
  }
  function fishA() {
    if (F.st === 'wait') { fail('Terlalu cepat menarik! Ikannya kabur. Tunggu pelampung bergerak dulu.'); return; }
    if (F.st === 'bite') { if (F.pos >= F.a && F.pos <= F.b) catchFish(); else fail('Meleset! Ikannya kabur. Coba lagi.'); return; }
    cast();
  }
  function stop() {
    cancelAnimationFrame(F.raf); F.st = 'idle'; $('fish').classList.add('hidden'); if (mode === 'fish') setMode('world'); updHUD();
    const s = step(), done = s && s.type === 'mancing' && G.drops >= s.n;
    const after = () => { if (done && step() === s) say([{ t: s.done }], () => advance()); };
    if (F.dewa) {
      const cm = F.dewa; F.dewa = null;
      say([{ t: `Masya Allah! Kamu mendapat Ikan Dewa sepanjang ${cm} cm. Sisiknya berkilau keperakan.` }, { t: 'Ikan Dewa dijaga turun-temurun oleh warga Kuningan, seperti di kolam Cibulan. Apa yang akan kamu lakukan?', choices: [
        { label: '🌊 Lepaskan kembali', fn: () => { let L = [{ t: 'Kamu melepaskan Ikan Dewa ke kolam. Ia berenang tenang, seolah berterima kasih.' }]; if (!G.flags.dewa) { G.flags.dewa = true; G.poin += 50; if (!G.titles.includes('Penjaga Alam')) G.titles.push('Penjaga Alam'); L.push({ t: 'Kamu mendapat 50 poin ⭐ dan lencana "Penjaga Alam".' }); } save(true); updHUD(); return L; } },
        { label: '🎒 Bawa pulang', fn: () => [{ t: 'Kamu teringat pesan Abi Fakri: makhluk yang dijaga bersama tidak boleh diambil. Akhirnya kamu melepaskannya kembali.' }, { t: 'Lain kali, langsung lepaskan, ya. Menjaga alam adalah amanah.' }] }
      ] }], after);
      return;
    }
    after();
  }

  /* ---------- langkah misi baru ---------- */
  function fishCount() { return Object.keys(FISH).reduce((s, k) => s + (G.bag[k] || 0), 0); }
  function haveNeed(k) { return k === 'ikan' ? fishCount() : (G.bag[k] || 0); }
  function takeNeed(k, n) {
    if (k !== 'ikan') { G.bag[k] -= n; return; }
    for (const f of ['nila', 'mujair', 'lele', 'mas', 'gurame']) { while (n > 0 && G.bag[f] > 0) { G.bag[f]--; n--; } }
  }
  const needName = k => k === 'ikan' ? 'ikan' : CONS[k].name;
  function pickKuis(s) {
    let pool = QUIZ.filter(q => plainQ(q));
    if (s.match) { const re = new RegExp(s.match, 'i'); const m = pool.filter(q => re.test(q.q + ' ' + q.o[0])); if (m.length >= 3) pool = m; else if (s.subj) pool = pool.filter(q => q.subj === s.subj); }
    else if (s.subj) pool = pool.filter(q => q.subj === s.subj);
    const hard = pool.filter(q => (q.lv || 1) >= 2); if (hard.length >= 3) pool = hard;
    s._used = s._used || []; let fresh = pool.filter(q => !s._used.includes(q)); if (!fresh.length) { s._used = []; fresh = pool; }
    const q = pick(fresh); s._used.push(q); return q;
  }
  function kuisLine(n, s) {
    const q = pickKuis(s), right = q.o[0], opts = shuffle(q.o.slice());
    return { n: n.name, t: `Soal ${G.drops + 1} dari ${s.n}: ${stripTags(q.q)}`, choices: opts.map(o => ({ label: stripTags(o), fn: () => {
      G.stats.qAll++;
      if (o === right) { G.stats.qOk++; G.drops++; G.poin += 3; Snd.sfx('correct'); if (G.drops >= s.n) return [{ n: n.name, t: s.done }]; return [{ n: n.name, t: pick(PRAISE) + ' Lanjut.' }, kuisLine(n, s)]; }
      Snd.sfx('wrong'); save(true); return [{ n: n.name, t: `Kurang tepat. Jawaban yang benar: ${stripTags(right)}.` }, { n: n.name, t: `Pelajari lagi, lalu temui aku untuk melanjutkan. Kamu sudah benar ${G.drops} dari ${s.n}.` }];
    } })) };
  }
  function talk(n, s) {
    if (!s) return false;
    const who = s.who ? resolveWho(s.who) : null;
    if (s.type === 'kuis' && who === n.id) {
      say([{ n: n.name, t: G.drops ? `Kita lanjutkan, ya. Sudah benar ${G.drops} dari ${s.n}.` : `Ada ${s.n} soal untukmu. Jawab dengan teliti, ya.` }, kuisLine(n, s)], () => { if (step() === s && G.drops >= s.n) { G.drops = 0; advance(); } });
      return true;
    }
    if (s.type === 'setor' && who === n.id) {
      const lack = Object.keys(s.need).filter(k => haveNeed(k) < s.need[k]);
      if (lack.length) { say([{ n: n.name, t: `Aku butuh ${Object.keys(s.need).map(k => `${s.need[k]} ${needName(k)} (kamu punya ${haveNeed(k)})`).join(' dan ')}.` }, { n: n.name, t: s.hint || 'Cari dulu, ya.' }]); return true; }
      Object.keys(s.need).forEach(k => takeNeed(k, s.need[k])); Snd.sfx('pickup'); save(true); updHUD();
      say(s.lines.map(t => ({ n: n.name, t })), () => advance()); return true;
    }
    if (s.type === 'antar' && s.to.includes(n.id)) {
      G.flags.antar = G.flags.antar || []; if (G.flags.antar.includes(n.id)) return false;
      G.flags.antar.push(n.id); const L = [{ n: n.name, t: s.say[n.id] }];
      const gf = s.gift && s.gift[n.id]; if (gf) { giveGift(gf); L.push({ t: `Kamu menerima ${Object.keys(gf).map(k => giftName(k, gf[k])).join(', ')}.` }); }
      const got = s.to.filter(id => G.flags.antar.includes(id)).length; save(true); updHUD();
      if (got >= s.to.length) { L.push({ t: s.done }); say(L, () => { G.flags.antar = []; advance(); }); }
      else { L.push({ t: `(${got}/${s.to.length}) Masih ada: ${s.to.filter(id => !G.flags.antar.includes(id)).map(id => NPC(id).name).join(', ')}.` }); say(L); }
      return true;
    }
    return false;
  }
  function objective(s, pre) {
    if (!s) return null;
    if (s.type === 'kuis' || s.type === 'setor') { const nn = NPC(resolveWho(s.who)); return pre + `${fmt(s.label)}${s.type === 'kuis' ? ` (${G.drops}/${s.n})` : ''} · ${MAPS[nn.map].name}`; }
    if (s.type === 'tanam' || s.type === 'mancing') return pre + `${s.label} (${G.drops}/${s.n})`;
    if (s.type === 'antar') { const got = (G.flags.antar || []).filter(id => s.to.includes(id)).length; return pre + `${s.label} (${got}/${s.to.length})`; }
    return null;
  }
  function goal(s) {
    if (!s) return undefined;
    if (s.type === 'kuis' || s.type === 'setor') {
      if (s.type === 'setor' && Object.keys(s.need).some(k => haveNeed(k) < s.need[k])) return G.map === 'kebun' ? null : { map: 'kebun', x: 11, y: 17 };
      const nn = NPC(resolveWho(s.who)); return { map: nn.map, x: nn.x, y: nn.y };
    }
    if (s.type === 'tanam') return G.map === 'kebun' ? { map: 'kebun', x: 11, y: 17 } : { map: 'kebun', x: 11, y: 17 };
    if (s.type === 'mancing') return G.map === 'kebun' ? { map: 'kebun', x: 26, y: 7 } : { map: 'halaman', x: 16, y: 16 };
    if (s.type === 'antar') {
      const left = s.to.filter(id => !(G.flags.antar || []).includes(id)).map(NPC);
      const here = left.find(nn => nn.map === G.map) || left[0]; return here ? { map: here.map, x: here.x, y: here.y } : null;
    }
    return undefined;
  }
  function mark(id) {
    const s = step(); if (!s) return false;
    if ((s.type === 'kuis' || s.type === 'setor') && resolveWho(s.who) === id) return true;
    if (s.type === 'antar' && s.to.includes(id) && !(G.flags.antar || []).includes(id)) return true;
    return false;
  }

  /* ---------- pilihan tambahan saat bicara dengan tokoh ---------- */
  function seedShop(n) {
    return [{ n: n.name, t: `Poinmu ${G.poin} ⭐. Mau bibit apa?`, choices: Object.keys(CROPS).map(k => ({ label: `🌱 ${CROPS[k].name} (${CROPS[k].seed}⭐) · punya ${G.seed[k] || 0}`, off: G.poin < CROPS[k].seed, fn: () => { G.poin -= CROPS[k].seed; G.seed[k] = (G.seed[k] || 0) + 1; Snd.sfx('buy'); save(true); updHUD(); return seedShop(n); } }))
      .concat([{ label: 'Selesai', fn: () => [{ n: n.name, t: 'Semoga tumbuh subur dan berkah, Nak.' }] }]) }];
  }
  function sellShop(n) {
    const ks = Object.keys(CONS).filter(k => (CROPS[k] || FISH[k] || k === 'ketupat') && G.bag[k] > 0);
    if (!ks.length) return [{ n: n.name, t: 'Belum ada hasil kebun atau ikan untuk dijual. Tanam dan memancinglah dulu, ya.' }];
    return [{ n: n.name, t: 'Umi beli hasil kebun dan ikanmu untuk kantin. Pilih yang mau dijual.', choices: ks.map(k => { const pr = Math.max(2, Math.floor(CONS[k].price * .6)); return { label: `${CONS[k].ico} ${CONS[k].name} ×${G.bag[k]} → ${pr}⭐`, fn: () => { G.bag[k]--; G.poin += pr; Snd.sfx('buy'); save(true); updHUD(); return sellShop(n); } }; })
      .concat([{ label: 'Selesai', fn: () => [{ n: n.name, t: 'Terima kasih. Hasil kerja sendiri itu berkah.' }] }]) }];
  }
  function choices(n) {
    ensure(); const out = [];
    if (n.id === 'mida' && (isOpen() || G.ch >= 16)) out.push({ label: '🌱 Beli bibit', fn: () => seedShop(n) });
    if (n.id === 'mida' && !G.inv.joran && (G.flags.kolam || G.ch >= 17)) out.push({ label: '🎣 Beli joran (40⭐)', off: G.poin < 40, fn: () => { G.poin -= 40; G.inv.joran = true; Snd.sfx('buy'); save(true); updHUD(); return [{ n: n.name, t: 'Ini joran pancingnya. Hadap kolam lalu tekan A. Sabar, ya.' }]; } });
    if (n.id === 'mida' || n.id === 'aminah') { if (Object.keys(CONS).some(k => (CROPS[k] || FISH[k] || k === 'ketupat') && G.bag[k] > 0)) out.push({ label: '💰 Jual hasil kebun & ikan', fn: () => sellShop(n) }); }
    if (n.id === 'lutfi') out.push({ label: '🩺 Periksa kesehatan', fn: () => {
      const now = Date.now(), wait = (G.flags.cek || 0) + 5 * MIN - now;
      if (wait > 0) return [{ n: n.name, t: `Kamu baru saja diperiksa. Istirahat dulu, ya. Kembali lagi sekitar ${Math.ceil(wait / MIN)} menit lagi.` }];
      G.flags.cek = now; G.hp = pMax(); Snd.sfx('heal'); save(true); updHUD();
      return [{ n: n.name, t: 'Tensi normal, suhu badan normal. Alhamdulillah! Semangatmu pulih penuh.' }, { n: n.name, t: pick(['Jangan lupa minum air putih dan tidur cukup.', 'Cuci tangan sebelum makan, ya.', 'Saat puasa, sahur dengan makanan bergizi dan perbanyak air putih saat berbuka.']) }];
    } });
    if (n.id === 'jihan' || n.id === 'rika') out.push({ label: '🤲 Infaq 10 poin', off: G.poin < 10, fn: () => {
      G.poin -= 10; G.flags.infaq = (G.flags.infaq || 0) + 1; Snd.sfx('pickup'); const L = [{ n: n.name, t: `Jazakallahu khairan. Infaqmu dicatat untuk santunan anak yatim. Total infaqmu: ${G.flags.infaq} kali.` }];
      if (G.flags.infaq % 5 === 0 && G.flags.infaq <= 50) { G.def += 1; L.push({ t: 'Hatimu terasa lapang. Adab +1.' }); }
      else L.push({ n: n.name, t: 'Sedekah tidak akan mengurangi harta. Justru Allah melipatgandakannya.' });
      save(true); updHUD(); return L;
    } });
    return out;
  }

  /* ---------- isi tambahan di Menu > Tas ---------- */
  function tas(add) {
    ensure();
    const sd = Object.keys(CROPS).filter(k => G.seed[k] > 0).map(k => `${CROPS[k].name.replace('Pohon ', 'Pohon ')} ×${G.seed[k]}`);
    if (sd.length) add('<h3>Bibit</h3><p>' + sd.map(esc).join(' · ') + '</p>');
    const fr = Object.keys(G.farm).map(id => { const pl = G.farm[id]; tick(pl); const c = CROPS[pl.c]; return `${c.name}: ${ripe(pl) ? 'siap panen ✨' : pl.wet || pl.grown ? `tumbuh, ±${leftMin(pl)} menit lagi` : 'perlu disiram 💧'}`; });
    if (fr.length) add('<h3>Kebun</h3><p>' + fr.map(esc).join('<br>') + '</p>');
    if (isOpen() || G.inv.joran) add('<h3>Buku Ikan</h3><p>' + Object.keys(FISH).map(k => G.fish[k] ? `✔ ${FISH[k].name} (terbesar ${G.fish[k]} cm)` : `○ ${k === 'dewa' ? '??? (ikan langka di kolam kebun)' : FISH[k].name}`).map(esc).join('<br>') + '</p>');
  }

  /* ---------- waktu jawab saat melawan bos (Bab 16 ke atas) ---------- */
  function timerSec() { try { const v = localStorage.getItem(TIMER_KEY); return v === null ? 45 : parseInt(v, 10) || 0; } catch (e) { return 45; } }
  function setTimer(v) { try { localStorage.setItem(TIMER_KEY, String(v)); } catch (e) { } }

  function interact(fx, fy, t) {
    if (t === 'W') { fishStart(); return true; }
    if (t === 'g' && G.map === 'kebun' && isOpen()) { const id = plotAt(fx, fy); if (id) { plot(id); return true; } }
    return false;
  }
  $('fPull').addEventListener('click', () => { if (mode === 'fish') fishA(); });
  $('fStop').addEventListener('click', () => { if (mode === 'fish') { Snd.sfx('select'); stop(); } });
  return { CROPS, FISH, ensure, hijri, hijriBonus, chapterStart, draw, interact, fishA, fishB: stop, talk, objective, goal, mark, choices, tas, timerSec, setTimer, HM };
})();

/* ---------- pemilihan soal berdasarkan tingkat ---------- */
const LV_NAME = { 1: 'Mudah', 2: 'Sedang', 3: 'Menantang' };
function quizLv() {
  const c = G ? G.ch : 0, r = Math.random();
  if (c < 5) return 1;
  if (c < 10) return r < .8 ? 1 : 2;
  if (c < 20) return r < .4 ? 1 : 2;
  if (c < 30) return r < .2 ? 1 : r < .7 ? 2 : 3;
  return r < .1 ? 1 : r < .5 ? 2 : 3;
}
