/* ================= v8.0: GURU & MUDIR 'AM MASUK KE DALAM GAME, PANEL ADMIN =================
   Mode Guru: guru/Mudir/Admin berjalan di peta sebagai Ustadz/Ustadzah, tampil berlabel emas bagi santri,
   lalu bisa memberi pengumuman, memanggil santri, kuis kilat, memberi poin, dan menertibkan ruang.
   Panel Admin (Mudir 'Am & Admin): peran akun, permintaan akun guru, ruang & pemain online,
   pengumuman umum, setelan ruang otomatis, dan statistik. Data server: lihat database.rules.json v8. */
var Staff = (function () {
  const S = { open: false, tab: 'umum', code: '' };
  const roleName = r => r === 'admin' ? 'Admin' : r === 'mudir' ? "Mudir 'Am" : 'Guru';
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const b = (label, fn, cls) => { const x = el('button', 'btn' + (cls ? ' ' + cls : ''), label); x.onclick = () => { Snd.sfx('select'); fn(); }; return x; };
  const inp = (v, max, ph, code) => { const i = el('input', code ? 'netIn' : 'netIn sIn'); i.value = v || ''; i.maxLength = max; i.placeholder = ph || ''; i.autocomplete = 'off'; i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') i.blur(); }); return i; };
  const panel = $('staffP'), body = $('staffBody');

  /* ---------- masuk ke game ---------- */
  function enter(gender, code) {
    const P = Kelas.panel, s = Kelas.sess; if (!s || !P.peran) { toast('Masuk akun guru dulu'); return; }
    const nm = ((P.prof && P.prof.n) || s.email.split('@')[0]).slice(0, 40);
    newGame(nm.slice(0, 14), gender, { col: '#2e7d32', baju: gender === 'f' ? 'syari' : 'jubah' });
    Object.assign(G, { staff: { r: P.peran, n: nm.slice(0, 14), full: nm, uid: s.uid }, ch: CH.length, st: 0, lvl: 30, maxhp: 200, hp: 200, atk: 60, def: 30, v8: 1, flags: { lat: {}, v7: true, v8: true, kebun: true }, map: 'halaman', x: MAPS.halaman.entry[0], y: MAPS.halaman.entry[1] - 2, dir: 'up' });
    Net.setStaff({ uid: s.uid, tok: f => Kelas.tok(f) });
    S.code = Net.cleanCode(code) || Net.lobi();
    $('guru').classList.add('hidden');
    startGame(G).then(() => { Net.join(S.code); toast(`🎓 Mode ${roleName(P.peran)} · ruang ${S.code}`); });
    $('btnStaff').classList.remove('hidden');
  }
  function exit() {
    close(); Net.leave(true); Net.setStaff(null); G = null; $('btnStaff').classList.add('hidden');
    hideOverlays(); Snd.setTrack(null); Kelas.show();
  }

  /* ---------- panel mode guru ---------- */
  function open() { if (!G || !G.staff) return; S.open = true; panel.classList.remove('hidden'); setMode('staffp'); releaseAll(); Stick.on = false; render(); }
  function close() { S.open = false; panel.classList.add('hidden'); if (G && mode === 'staffp') setMode('world'); }
  const players = () => Net.players().filter(p => p.live);
  function render() {
    if (!S.open) return;
    body.innerHTML = ''; const st = Net.state, ps = players();
    $('staffHead').textContent = `🎓 ${roleName(G.staff.r)} ${G.staff.full} · ruang ${st.code || '-'} · ${ps.length} santri`;
    const tabs = el('div', 'sTabs'); [['umum', '📢 Umumkan'], ['kuis', '📝 Kuis'], ['poin', '⭐ Poin'], ['tertib', '🛡 Tertib'], ['ruang', '🚪 Ruang']].forEach(([k, l]) => tabs.appendChild(b(l, () => { S.tab = k; render(); }, S.tab === k ? 'on' : '')));
    body.appendChild(tabs);
    const add = h => body.appendChild(el('div', '', h)), row = () => body.appendChild(el('div', 'row2'));
    if (st.status !== 'on') add(`<p class="note">⚠ Belum tersambung ke ruang (${esc(st.status)}). ${st.err ? esc(st.err) : 'Tunggu sebentar.'}</p>`);
    if (st.roleOk === false) add('<p class="note">⚠ Label guru belum tampil untuk santri: aturan server v8 belum dipasang di Firebase.</p>');
    if (S.tab === 'umum') {
      add('<p class="note">Pengumuman muncul di layar semua santri di ruang ini. "Panggil ke sini" juga memberi panah kuning menuju tempatmu selama 90 detik.</p>');
      const m = inp('', 140, "mis. Ayo kumpul di Masjid untuk shalat dzuhur"); body.appendChild(m);
      const r = row();
      r.appendChild(b('📢 Kirim', async () => { if (await Net.staffApi.umum(m.value, false)) { m.value = ''; toast('Pengumuman terkirim'); } }));
      r.appendChild(b('📍 Kirim & panggil ke sini', async () => { if (await Net.staffApi.umum(m.value || 'Kumpul di sini, ya!', true)) { m.value = ''; toast('Santri dipanggil ke tempatmu'); } }));
      const quick = el('div', 'sQuick'); body.appendChild(quick);
      ["Assalamu'alaikum, santri semua!", 'Waktunya shalat berjamaah. Ayo ke Masjid!', 'Kumpul di Lapangan Upacara', 'Jangan lupa murojaah hafalan', 'Belajar yang rajin, ya!'].forEach(t => quick.appendChild(b(t, () => Net.staffApi.umum(t, /Kumpul|Masjid/.test(t)), 'small')));
    }
    if (S.tab === 'kuis') {
      add('<p class="note">Kuis kilat langsung muncul di layar santri. Jawaban benar otomatis mendapat +10 poin.</p>');
      const q = inp('', 160, 'Pertanyaan'); body.appendChild(q);
      const os = ['A', 'B', 'C', 'D'].map(h => inp('', 60, 'Pilihan ' + h)); let ans = 0;
      const og = el('div', 'sOpts'); body.appendChild(og);
      const drawO = () => { og.innerHTML = ''; os.forEach((o, i) => { const w = el('div', 'sOpt'); w.appendChild(b(ans === i ? '✔' : String.fromCharCode(65 + i), () => { ans = i; drawO(); }, ans === i ? 'on small' : 'small')); w.appendChild(o); og.appendChild(w); }); };
      drawO();
      const r = row();
      r.appendChild(b('📝 Kirim kuis', async () => { const o = os.map(x => x.value.trim()); if (!q.value.trim() || o.some(x => !x)) { toast('Isi pertanyaan dan 4 pilihan'); return; } if (await Net.staffApi.kuis(q.value, o, ans)) { toast('Kuis terkirim'); render(); } }));
      r.appendChild(b('🎲 Contoh soal', () => { const c = pick(QUIZ.filter(plainQ)); q.value = stripTags(c.q).slice(0, 160); const o = c.o.map(x => stripTags(x).slice(0, 60)); const order = shuffle([0, 1, 2, 3]); order.forEach((k, i) => { os[i].value = o[k]; if (k === 0) ans = i; }); drawO(); }));
      const k = st.tree && st.tree.kuis; if (k && k.id) {
        const J = ((st.tree.jawab || {})[k.id]) || {}, ids = Object.keys(J), ok = ids.filter(u => J[u] && J[u].b === k.a);
        add(`<h3>Hasil kuis terakhir</h3><p><b>${esc(String(k.q || ''))}</b><br>Jawaban: ${esc(String((k.o || [])[k.a] || ''))} · ${ids.length} menjawab, ${ok.length} benar</p>` +
          '<div class="plist">' + ids.map(u => `<p>${J[u].b === k.a ? '✔' : '✖'} ${esc(String(J[u].n || 'Santri'))}</p>`).join('') + '</div>');
        const r2 = row();
        if (ok.length) r2.appendChild(b(`⭐ Bonus +5 untuk ${ok.length} yang benar`, async () => { for (const u of ok) await Net.staffApi.beri(u, 5, 'Bonus kuis'); toast('Bonus terkirim'); }));
        r2.appendChild(b('🔄 Perbarui', render));
      }
    }
    if (S.tab === 'poin') {
      add('<p class="note">Beri poin bintang kepada santri yang rajin, sopan, atau membantu temannya.</p>');
      const msg = inp('Barakallah, terus semangat!', 60, 'Pesan singkat'); body.appendChild(msg);
      const me = { x: Pl.px / TS, y: Pl.py / TS };
      const L = ps.slice().sort((a, b) => (a.m === G.map ? 0 : 1) - (b.m === G.map ? 0 : 1) || Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y));
      if (!L.length) add('<p class="note">Belum ada santri di ruang ini.</p>');
      L.forEach(p => {
        const c = el('div', 'gCard'); c.appendChild(el('div', '', `<b>${p.r ? '🎓 ' : ''}${esc(p.n)}</b> <span class="note">Lv ${p.lv} · ${esc(MAPS[p.m].name)}${p.m === G.map ? ' · ' + Math.round(Math.hypot(p.x - me.x, p.y - me.y) * 2) + ' m' : ''}</span>`));
        const a = el('div', 'gAct'); [5, 10, 25].forEach(n => a.appendChild(b('+' + n + '⭐', async () => { if (await Net.staffApi.beri(p.id, n, msg.value)) toast(`+${n} poin untuk ${p.n}`); }, 'small'))); c.appendChild(a); body.appendChild(c);
      });
    }
    if (S.tab === 'tertib') {
      add('<p class="note">Keluarkan pemain yang mengganggu (tidak bisa masuk lagi ke ruang ini) atau hapus pesan obrolan yang tidak pantas.</p><h3>Pemain</h3>');
      ps.forEach(p => { const c = el('div', 'gCard'); c.appendChild(el('div', '', `<b>${esc(p.n)}</b> <span class="note">Lv ${p.lv} · ${esc(MAPS[p.m].name)}</span>`)); const a = el('div', 'gAct'); a.appendChild(b(S.kick === p.id ? 'Yakin keluarkan?' : '🚫 Keluarkan', async () => { if (S.kick !== p.id) { S.kick = p.id; render(); return; } S.kick = null; await Net.staffApi.kick(p.id); toast(p.n + ' dikeluarkan'); render(); }, 'small del')); c.appendChild(a); body.appendChild(c); });
      add('<h3>Obrolan terakhir</h3>');
      const O = (st.tree && st.tree.obrolan) || {}; const list = Object.keys(O).map(k => Object.assign({ id: k }, O[k])).sort((a, b) => (b.t || 0) - (a.t || 0)).slice(0, 12);
      if (!list.length) add('<p class="note">Belum ada pesan.</p>');
      list.forEach(m => { const c = el('div', 'gCard'); c.appendChild(el('div', '', `<b>${esc(String(m.n || ''))}:</b> ${esc(String(m.m || ''))}`)); const a = el('div', 'gAct'); a.appendChild(b('🗑 Hapus', async () => { await Net.staffApi.hapusPesan(m.id); render(); }, 'small del')); c.appendChild(a); body.appendChild(c); });
    }
    if (S.tab === 'ruang') {
      add(`<p>Ruang sekarang: <b>${esc(st.code || '-')}</b>. Ruang umum semua santri: <b>${esc(Net.lobi())}</b>. Buat kode khusus kelas (mis. NH7A) lalu minta santri memasukkannya di menu 🌐.</p>`);
      const c = inp(st.code || '', 8, 'kode ruang', 1); body.appendChild(c);
      const r = row(); r.appendChild(b('🚪 Pindah ruang', () => { const k = Net.cleanCode(c.value); if (!k) { toast('Kode ruang 4 sampai 8 huruf/angka'); return; } S.code = k; Net.join(k); setTimeout(render, 600); }));
      r.appendChild(b('🌐 Ke ruang umum', () => { S.code = Net.lobi(); Net.join(S.code); setTimeout(render, 600); }));
    }
    const r = row(); r.appendChild(b('✖ Tutup', close)); r.appendChild(b('💬 Obrolan', () => { close(); Net.openChat(); })); r.appendChild(b('🚪 Keluar mode guru', exit, 'del'));
  }
  $('staffX').addEventListener('click', () => { Snd.sfx('select'); close(); });
  $('btnStaff').addEventListener('click', () => { Snd.init(); if (mode === 'world') open(); else if (mode === 'staffp') close(); });
  (function () { const back = window.__androidBack; window.__androidBack = () => { if (S.open) { close(); return 'ok'; } return back ? back() : 'keluar'; }; })();

  /* ---------- pilih tokoh sebelum masuk (di panel guru) ---------- */
  function entryForm(B, add, row) {
    const P = Kelas.panel;
    add(`<h3>🎮 Masuk ke SantriQuest sebagai ${roleName(P.peran)}</h3><p class="note">Kamu akan berjalan di peta pondok bersama santri secara langsung (realtime). Santri melihat namamu berlabel emas. Simpanan santri di HP ini tidak berubah.</p>`);
    let g = S.g || 'm'; const gw = el('div', 'row2'); B.appendChild(gw);
    const drawG = () => { gw.innerHTML = ''; gw.appendChild(b('👳 Ustadz', () => { g = S.g = 'm'; drawG(); }, g === 'm' ? 'on' : '')); gw.appendChild(b('🧕 Ustadzah', () => { g = S.g = 'f'; drawG(); }, g === 'f' ? 'on' : '')); };
    drawG();
    add('<p class="note">Kode ruang (kosongkan untuk ruang umum ' + esc(Net.lobi()) + ')</p>');
    const c = inp(S.code || '', 8, Net.lobi(), 1); B.appendChild(c);
    const r = row(); r.appendChild(b('↩ Kembali', () => { P.view = 'home'; Kelas.render(); })); r.appendChild(b('🎮 Masuk sekarang', () => enter(g, c.value), 'primary'));
  }
  return { enter, exit, open, close, render, entryForm, get on() { return !!(G && G.staff); }, get isOpen() { return S.open; } };
})();

var Admin = (function () {
  const A = { tab: 'akun', busy: false, msg: '', data: {} };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const b = (label, fn, cls) => { const x = el('button', 'btn' + (cls ? ' ' + cls : ''), label); x.onclick = () => { Snd.sfx('select'); fn(); }; return x; };
  const inp = (v, max, ph, code) => { const i = el('input', code ? 'netIn' : 'netIn sIn'); i.value = v || ''; i.maxLength = max; i.placeholder = ph || ''; i.autocomplete = 'off'; i.addEventListener('keydown', e => e.stopPropagation()); return i; };
  const R = (m, p, body) => Kelas.gReq(m, p, body);
  async function shallow(path) { const tok = await Kelas.tok(); const r = await fetch(Kelas.dbUrl(path, tok) + '&shallow=true'); if (!r.ok) throw new Error('izin ' + r.status); return (await r.json()) || {}; }
  const tgl = t => t ? new Date(t).toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '-';
  async function load() {
    A.busy = true; A.msg = ''; Kelas.render();
    try {
      if (A.tab === 'akun') { const [pe, gu, da] = await Promise.all([R('GET', 'peran'), R('GET', 'guru'), R('GET', 'daftar').catch(() => ({}))]); A.data = { pe: pe || {}, gu: gu || {}, da: da || {} }; }
      if (A.tab === 'ruang') { const codes = Object.keys(await shallow('ruang')).slice(0, 25); const rooms = {}; await Promise.all(codes.map(async c => { rooms[c] = { p: (await R('GET', `ruang/${c}/pemain`)) || {}, o: (await R('GET', `ruang/${c}/obrolan`)) || {} }; })); A.data = { rooms }; }
      if (A.tab === 'umum') { const [info, setelan] = await Promise.all([R('GET', 'info'), R('GET', 'setelan')]); A.data = { info: info || {}, setelan: setelan || {} }; }
      if (A.tab === 'statistik') { const [mu, mi, se, ru] = await Promise.all([R('GET', 'murid'), R('GET', 'misi'), shallow('selesai'), shallow('ruang')]); const sel = {}; await Promise.all(Object.keys(se).slice(0, 60).map(async m => { sel[m] = Object.keys(await shallow('selesai/' + m)).length; })); A.data = { mu: mu || {}, mi: mi || {}, sel, ru }; }
    } catch (e) { A.msg = /izin/.test(e.message) ? 'Server menolak. Pasang aturan server v8 (database.rules.json) di Firebase Console > Realtime Database > Rules.' : 'Tidak bisa menghubungi server. Periksa internet.'; }
    A.busy = false; Kelas.render();
  }
  async function act(fn, ok) { try { await fn(); if (ok) toast(ok); await load(); } catch (e) { A.msg = /izin/.test(e.message) ? 'Ditolak server. Akun Mudir/Admin tidak boleh mengubah perannya sendiri, dan aturan v8 harus terpasang.' : 'Gagal: ' + e.message; Kelas.render(); } }
  function render(B, add, row) {
    const P = Kelas.panel, me = Kelas.sess.uid;
    add('<h3>🛡 Panel Admin SantriQuest</h3>');
    const t = el('div', 'sTabs'); [['akun', '👥 Akun & Peran'], ['ruang', '🌐 Ruang Online'], ['umum', '📢 Pengumuman & Setelan'], ['statistik', '📊 Statistik']].forEach(([k, l]) => t.appendChild(b(l, () => { A.tab = k; A.data = {}; load(); }, A.tab === k ? 'on' : ''))); B.appendChild(t);
    if (A.msg) add(`<p class="gMsg">${esc(A.msg)}</p>`);
    if (A.busy) { add('<p class="note">Memuat...</p>'); return; }
    if (!Object.keys(A.data).length) { load(); return; }
    const D = A.data;
    if (A.tab === 'akun') {
      const roleBtns = (uid, cur) => { const a = el('div', 'gAct'); [['guru', 'Guru'], ['mudir', "Mudir 'Am"], ['admin', 'Admin']].forEach(([r, l]) => a.appendChild(b((cur === r ? '✔ ' : '') + l, () => act(() => R('PUT', 'peran/' + uid, r).then(() => R('DELETE', 'daftar/' + uid)), 'Peran disimpan'), 'small' + (cur === r ? ' on' : '')))); if (cur) a.appendChild(b('Cabut', () => act(() => R('DELETE', 'peran/' + uid), 'Peran dicabut'), 'small del')); return a; };
      const da = Object.keys(D.da).filter(u => !D.pe[u]);
      add(`<h3>Permintaan akun baru (${da.length})</h3><p class="note">Guru membuat akun email sendiri di Firebase Authentication (atau admin membuatkannya), lalu masuk sekali di game. Akunnya muncul di sini untuk disetujui.</p>`);
      da.forEach(u => { const c = el('div', 'gCard'); c.appendChild(el('div', '', `<b>${esc(String(D.da[u].e || u))}</b><br><span class="note">${tgl(D.da[u].t)} · ${esc(u.slice(0, 10))}…</span>`)); c.appendChild(roleBtns(u, null)); const a = c.lastChild; a.appendChild(b('Tolak', () => act(() => R('DELETE', 'daftar/' + u), 'Permintaan dihapus'), 'small del')); B.appendChild(c); });
      const ids = Object.keys(D.pe);
      add(`<h3>Akun berperan (${ids.length})</h3>`);
      ids.sort((a, b2) => String(D.pe[a]).localeCompare(String(D.pe[b2]))).forEach(u => { const g = D.gu[u] || {}; const c = el('div', 'gCard'); c.appendChild(el('div', '', `<b>${esc(String(g.n || (D.da[u] && D.da[u].e) || 'Belum isi profil'))}</b>${u === me ? ' (kamu)' : ''}<br><span class="note">${esc(String(g.mp || ''))} · ${esc(u.slice(0, 10))}…</span>`)); if (u !== me) c.appendChild(roleBtns(u, D.pe[u])); else c.appendChild(el('div', 'note', 'Peranmu: ' + esc(String(D.pe[u])))); B.appendChild(c); });
      add('<h3>Tambah peran dengan kode akun</h3><p class="note">Kode akun (UID) terlihat di layar guru yang belum terdaftar, atau di Firebase Authentication.</p>');
      const ui = inp('', 128, 'kode akun / UID'); B.appendChild(ui);
      const r = row(); [['guru', 'Jadikan Guru'], ['mudir', "Jadikan Mudir 'Am"], ['admin', 'Jadikan Admin']].forEach(([ro, l]) => r.appendChild(b(l, () => { const u = ui.value.trim(); if (!/^[A-Za-z0-9]{10,128}$/.test(u)) { toast('Kode akun tidak valid'); return; } act(() => R('PUT', 'peran/' + u, ro), 'Peran disimpan'); })));
    }
    if (A.tab === 'ruang') {
      const codes = Object.keys(D.rooms || {}); const now = Date.now();
      add(`<p class="note">${codes.length} ruang tersimpan. Pemain dianggap online bila terakhir terlihat kurang dari 20 detik lalu.</p>`);
      if (!codes.length) add('<p class="note">Belum ada ruang.</p>');
      codes.forEach(c => {
        const p = D.rooms[c].p, o = D.rooms[c].o, ids = Object.keys(p), on = ids.filter(u => p[u] && now - (p[u].t || 0) < 20000);
        const card = el('div', 'gCard'); card.appendChild(el('div', '', `<b>Ruang ${esc(c)}</b> <span class="note">${on.length} online · ${ids.length} tercatat · ${Object.keys(o).length} pesan</span>`));
        const list = el('div', 'plist'); ids.forEach(u => { const x = p[u] || {}; const line = el('p', '', `${now - (x.t || 0) < 20000 ? '🟢' : '⚪'} ${x.r ? '🎓 ' : ''}${esc(String(x.n || '?'))} · Lv ${x.lv | 0} · ${esc((MAPS[x.m] || { name: x.m }).name)} `); line.appendChild(b('Keluarkan', () => act(() => R('PUT', `ruang/${c}/blok/${u}`, true).then(() => R('DELETE', `ruang/${c}/pemain/${u}`)), 'Pemain dikeluarkan'), 'small del')); list.appendChild(line); });
        card.appendChild(list);
        Object.keys(o).sort((a, b2) => (o[b2].t || 0) - (o[a].t || 0)).slice(0, 5).forEach(k => { const line = el('p', 'note', `💬 ${esc(String(o[k].n || ''))}: ${esc(String(o[k].m || ''))} `); line.appendChild(b('🗑', () => act(() => R('DELETE', `ruang/${c}/obrolan/${k}`), 'Pesan dihapus'), 'small del')); card.appendChild(line); });
        const a = el('div', 'gAct'); a.appendChild(b(A.del === c ? 'Yakin hapus ruang?' : '🗑 Hapus ruang', () => { if (A.del !== c) { A.del = c; Kelas.render(); return; } A.del = null; act(() => R('DELETE', 'ruang/' + c), 'Ruang dihapus'); }, 'small del')); card.appendChild(a);
        B.appendChild(card);
      });
      const r = row(); r.appendChild(b('🔄 Muat ulang', load));
    }
    if (A.tab === 'umum') {
      const I = D.info || {}, St = D.setelan || {};
      add('<h3>Pengumuman untuk semua santri</h3><p class="note">Muncul sekali saat santri membuka game (bila aktif).</p>');
      const m = el('textarea'); m.maxLength = 200; m.value = I.m || ''; m.addEventListener('keydown', e => e.stopPropagation()); B.appendChild(m);
      const r = row();
      r.appendChild(b('📢 Simpan & aktifkan', () => { const v = m.value.trim().slice(0, 200); if (!v) { toast('Isi pengumuman'); return; } act(() => R('PUT', 'info', { m: v, oleh: ((Kelas.panel.prof && Kelas.panel.prof.n) || 'Admin').slice(0, 40), a: true, t: { '.sv': 'timestamp' } }), 'Pengumuman aktif'); }));
      if (I.m) r.appendChild(b(I.a ? '⏸ Nonaktifkan' : '▶ Aktifkan lagi', () => act(() => R('PUT', 'info/a', !I.a), 'Disimpan')));
      add('<h3>Ruang otomatis</h3><p class="note">Santri otomatis masuk ruang ini saat bermain, tanpa layar memuat, supaya bisa bertemu teman dan guru secara langsung.</p>');
      const lb = inp(St.lobi || Net.lobi(), 8, 'NUHA4', 1); B.appendChild(lb);
      let on = St.bareng !== false; const r2 = row();
      const tg = b('Masuk otomatis: ' + (on ? 'Ya' : 'Tidak'), () => { on = !on; tg.textContent = 'Masuk otomatis: ' + (on ? 'Ya' : 'Tidak'); }); r2.appendChild(tg);
      r2.appendChild(b('💾 Simpan setelan', () => { const k = Net.cleanCode(lb.value); if (!k) { toast('Kode ruang 4 sampai 8 huruf/angka'); return; } act(() => R('PUT', 'setelan', { lobi: k, bareng: on }), 'Setelan disimpan'); }));
      add('<p class="note">Catatan: paket gratis Firebase (Spark) membatasi 100 sambungan bersamaan. Bila lebih dari 100 santri bermain bersamaan, pakai beberapa kode ruang atau naikkan ke paket Blaze.</p>');
    }
    if (A.tab === 'statistik') {
      const mu = D.mu || {}, per = {}; Object.values(mu).forEach(s => { if (s && s.k) per[s.k] = (per[s.k] || 0) + 1; });
      const mi = Object.values(D.mi || {}), aktif = mi.filter(m => m && m.a).length, sel = Object.values(D.sel || {}).reduce((a, n) => a + n, 0);
      add(`<div class="kv"><span>Siswa terdaftar</span><span>${Object.keys(mu).length}</span><span>Misi (aktif)</span><span>${mi.length} (${aktif})</span><span>Misi diselesaikan</span><span>${sel} kali</span><span>Ruang tersimpan</span><span>${Object.keys(D.ru || {}).length}</span></div>`);
      add('<h3>Siswa per kelas</h3>' + ['7', '8', '9', '10', '11', '12'].map(k => `<p>Kelas ${k}: ${per[k] || 0} siswa</p>`).join(''));
      const r = row(); r.appendChild(b('🔄 Muat ulang', load));
    }
    const r = row(); r.appendChild(b('↩ Kembali', () => { P.view = 'home'; A.data = {}; Kelas.render(); }));
  }
  return { render, load };
})();
