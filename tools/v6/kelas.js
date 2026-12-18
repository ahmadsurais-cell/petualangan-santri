/* ================= MISI GURU, PERAN GURU & MUDIR 'AM (v5) =================
   Peran diatur admin di Firebase Console, bukan di dalam game:
     /peran/{uid}         = 'guru' | 'mudir'      (uid akun email guru)
   Data lain:
     /guru/{uid}          = { n: nama, mp: mapel }
     /misi/{id}           = { j, oleh, og, tk, jn, tp, k, d, soal, hp, he, a, t }
     /murid/{kunci}       = { n, k, t }           kunci = uid anonim + '_' + slot
     /selesai/{id}/{kunci}= { n, k, b, s, t }     b = benar, s = jumlah soal */
var Kelas = (function () {
  const GKEY = 'petualanganSantri_guru';
  const KELAS = ['7', '8', '9', '10', '11', '12'];
  const JENIS = { soal: 'Temui tokoh lalu jawab soal', bicara: 'Temui tokoh dan baca pesan', pergi: 'Pergi ke suatu tempat' };
  const NOGEN = new Set(['aisyah', 'amira', 'iftitah', 'acep', 'juned']); // tokoh di asrama khusus putra/putri
  const tokohList = () => NPCS.filter(n => !NOGEN.has(n.id));
  const tempatList = () => PLACE_ORDER.filter(id => !MAPS[id].only);
  const clean = (t, n) => String(t || '').replace(/[\u0000-\u0008\u000b-\u001f<>]/g, '').trim().slice(0, n);
  const K = { list: [], at: 0, busy: false, err: '' };
  let sess = null; try { sess = JSON.parse(localStorage.getItem(GKEY) || 'null'); } catch (e) { sess = null; }
  const keepS = () => { try { if (sess) localStorage.setItem(GKEY, JSON.stringify(sess)); else localStorage.removeItem(GKEY); } catch (e) { } };

  /* ---------- alamat & akun guru (email + sandi, lewat REST) ---------- */
  const C = () => Net.cfg();
  function dbUrl(path, tok) {
    const u = new URL(C().databaseURL), ns = u.searchParams.get('ns'), q = [];
    if (ns) q.push('ns=' + encodeURIComponent(ns)); if (tok) q.push('auth=' + encodeURIComponent(tok));
    return u.origin + u.pathname.replace(/\/+$/, '') + '/' + path + '.json' + (q.length ? '?' + q.join('&') : '');
  }
  async function gToken(force) {
    if (!sess) throw new Error('belum masuk');
    if (!force && sess.tok && Date.now() < sess.exp - 120000) return sess.tok;
    const r = await fetch((C().tokenHost || 'https://securetoken.googleapis.com') + '/v1/token?key=' + encodeURIComponent(C().apiKey), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(sess.ref) });
    if (!r.ok) { sess = null; keepS(); throw new Error('sesi habis'); }
    const d = await r.json(); sess.tok = d.id_token; sess.ref = d.refresh_token; sess.exp = Date.now() + (+d.expires_in || 3600) * 1000; keepS(); return sess.tok;
  }
  async function gReq(method, path, body, retry) {
    const tok = await gToken();
    const r = await fetch(dbUrl(path, tok), { method, headers: { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    if (r.status === 401 && !retry) { await gToken(true); return gReq(method, path, body, true); }
    if (!r.ok) throw new Error('izin ' + r.status);
    return r.json();
  }
  async function login(email, pass) {
    const r = await fetch((C().authHost || 'https://identitytoolkit.googleapis.com') + '/v1/accounts:signInWithPassword?key=' + encodeURIComponent(C().apiKey), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password: pass, returnSecureToken: true }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      const m = (d.error && d.error.message) || String(r.status);
      throw new Error(/INVALID_LOGIN|EMAIL_NOT_FOUND|INVALID_PASSWORD|INVALID_EMAIL/.test(m) ? 'Email atau sandi salah.'
        : /OPERATION_NOT_ALLOWED|PASSWORD_LOGIN_DISABLED/.test(m) ? 'Login email belum dinyalakan di Firebase Authentication.'
        : /TOO_MANY/.test(m) ? 'Terlalu banyak percobaan. Tunggu beberapa menit.'
        : /USER_DISABLED/.test(m) ? 'Akun ini dinonaktifkan admin.' : 'Gagal masuk: ' + m);
    }
    sess = { uid: d.localId, email: d.email || email, tok: d.idToken, ref: d.refreshToken, exp: Date.now() + (+d.expiresIn || 3600) * 1000 };
    keepS();
  }

  /* ---------- sisi siswa ---------- */
  const myKey = () => { const u = Net.uid(); return u ? u + '_' + curSlot : null; };
  const kunci = async () => { if (!Net.uid()) await Net.token(); return myKey(); };
  const done = id => !!(G && G.misi && G.misi[id]);
  const mine = m => m && m.a === true && (m.k === 'semua' || m.k === (G && G.kelas));
  const open = () => K.list.filter(m => mine(m) && !done(m.id));
  async function refresh(quiet) {
    if (!Net.ready() || K.busy) return;
    K.busy = true; K.err = '';
    try {
      const r = await Net.api('GET', 'misi');
      if (!r.ok) throw new Error('izin ' + r.status);
      const d = await r.json() || {};
      K.list = Object.keys(d).map(id => Object.assign({ id }, d[id])).filter(m => m && typeof m.j === 'string').sort((a, b) => (b.t || 0) - (a.t || 0));
      K.at = Date.now();
    } catch (e) { K.err = /izin/.test(e.message) ? 'Server menolak. Aturan server belum diperbarui ke versi 5.' : 'Tidak bisa menghubungi server. Periksa internet.'; }
    K.busy = false;
    if (!quiet && mode === 'menu' && mTab === 'misi') renderMenu();
  }
  async function daftar() {
    if (!G.kelas) return;
    try { const k = await kunci(); if (!k) return; await Net.api('PUT', 'murid/' + k, { n: clean(G.name, 14) || 'Santri', k: G.kelas, t: { '.sv': 'timestamp' } }); } catch (e) { }
  }
  async function lapor(m, b, s) {
    G.misi = G.misi || {}; G.misi[m.id] = { b, s }; if (G.misiAktif === m.id) G.misiAktif = null; save(true);
    try {
      const k = await kunci(); if (!k) return;
      const r = await Net.api('PUT', 'selesai/' + m.id + '/' + k, { n: clean(G.name, 14) || 'Santri', k: G.kelas || '-', b, s, t: { '.sv': 'timestamp' } });
      if (r.ok) toast('Hasil misi terkirim ke guru ✔'); else if (r.status !== 401) toast('Misi ini sudah pernah dilaporkan');
    } catch (e) { toast('Hasil tersimpan. Terkirim saat internet tersedia.'); G.misiKirim = G.misiKirim || {}; G.misiKirim[m.id] = 1; save(true); }
  }
  async function kirimUlang() {
    if (!G || !G.misiKirim) return;
    for (const id of Object.keys(G.misiKirim)) {
      const r0 = G.misi && G.misi[id]; if (!r0) continue;
      try { const k = await kunci(); if (!k) return; const r = await Net.api('PUT', 'selesai/' + id + '/' + k, { n: clean(G.name, 14) || 'Santri', k: G.kelas || '-', b: r0.b, s: r0.s, t: { '.sv': 'timestamp' } }); if (r.ok || r.status === 403 || r.status === 401) delete G.misiKirim[id]; } catch (e) { return; }
    }
    save(true);
  }
  function hadiah(m, frac) {
    const p = Math.round((m.hp | 0) * frac), e = Math.round((m.he | 0) * frac);
    G.poin += p; G.exp += e; updHUD();
    const L = [{ t: `Misi "${m.j}" selesai! Kamu mendapat ${p} poin ⭐ dan ${e} EXP.` }].concat(levelUpOutside());
    Snd.sfx('levelup'); return L;
  }
  function jalankan(m, n) {
    const nm = n ? n.name : '';
    const intro = [{ n: nm, t: `Ini misi dari ${m.og || 'gurumu'}: "${m.j}".` }];
    if (m.d) intro.push({ n: nm, t: m.d });
    if (m.jn === 'bicara') return intro.concat([{ act: () => { lapor(m, 1, 1); return hadiah(m, 1); } }]);
    const soal = (m.soal || []).filter(q => q && q.q && q.o && q.o[0]);
    if (!soal.length) return intro.concat([{ act: () => { lapor(m, 1, 1); return hadiah(m, 1); } }]);
    let benar = 0;
    const tanya = i => {
      const q = soal[i], right = q.o[0], opts = shuffle(q.o.filter(Boolean).slice());
      return [{ n: nm, t: `Soal ${i + 1} dari ${soal.length}: ${q.q}`, choices: opts.map(o => ({ label: o, fn: () => {
        G.stats.qAll++;
        const ok = o === right; if (ok) { benar++; G.stats.qOk++; Snd.sfx('correct'); } else Snd.sfx('wrong');
        const L = [{ n: nm, t: ok ? pick(PRAISE) : `Kurang tepat. Jawaban yang benar: ${right}.` }];
        if (i + 1 < soal.length) return L.concat(tanya(i + 1));
        return L.concat([{ n: nm, t: `Kamu menjawab benar ${benar} dari ${soal.length} soal.` }, { act: () => { lapor(m, benar, soal.length); return hadiah(m, benar / soal.length); } }]);
      } })) }];
    };
    return intro.concat([{ n: nm, t: `Ada ${soal.length} soal. Misi ini hanya bisa dikerjakan sekali, jadi jawab dengan teliti. Siap?`, choices: [{ label: '✔ Siap, bismillah', fn: () => tanya(0) }, { label: 'Nanti dulu', fn: () => [{ n: nm, t: 'Baik, datang lagi kalau sudah siap.' }] }] }]);
  }
  function choices(n) {
    if (!G) return [];
    return open().filter(m => m.jn !== 'pergi' && m.tk === n.id).slice(0, 2).map(m => ({ label: '📜 Misi Guru: ' + m.j.slice(0, 30), fn: () => jalankan(m, n) }));
  }
  function arrive(map) {
    if (!G) return;
    const m = open().find(x => x.jn === 'pergi' && x.tp === map); if (!m) return;
    setTimeout(() => { if (mode !== 'world') return; say([{ t: `📜 Misi dari ${m.og || 'gurumu'}: "${m.j}" tercapai, kamu sudah sampai di ${MAPS[map].name}.` }].concat(m.d ? [{ t: m.d }] : []).concat([{ act: () => { lapor(m, 1, 1); return hadiah(m, 1); } }])); }, 450);
  }
  function goal() {
    if (!G || !G.misiAktif) return null;
    const m = open().find(x => x.id === G.misiAktif); if (!m) return null;
    if (m.jn === 'pergi') { const M = MAPS[m.tp]; return M ? { map: m.tp, x: M.entry[0], y: M.entry[1] } : null; }
    const n = NPC(m.tk); return n ? { map: n.map, x: n.x, y: n.y } : null;
  }
  const marks = id => !!(G && open().some(m => m.jn !== 'pergi' && m.tk === id));
  function tab(B, add, list) {
    if (!Net.ready()) { add('<p>Server belum diatur, jadi Misi Guru belum bisa dibuka.</p>'); return; }
    if (!G.kelas) {
      add('<h3>Pilih kelasmu dulu</h3><p class="note">Supaya misi dari gurumu muncul di sini.</p>');
      const r = document.createElement('div'); r.className = 'swatches'; B.appendChild(r);
      KELAS.forEach(k => r.appendChild(mbtn('Kelas ' + k, () => { G.kelas = k; save(true); daftar(); refresh(); renderMenu(); toast('Kelas ' + k); })));
      return;
    }
    add(`<p class="note">Kelas ${esc(G.kelas)} · <a href="#" id="kGanti" style="color:#ffe27a">ganti kelas</a></p>`);
    const ga = $('kGanti'); if (ga) ga.onclick = e => { e.preventDefault(); G.kelas = null; save(true); renderMenu(); };
    if (K.err) add(`<p><b>${esc(K.err)}</b></p>`);
    if (!K.at && !K.err) { add('<p class="note">Memuat misi...</p>'); refresh(); return; }
    const mineAll = K.list.filter(mine), l = list();
    if (!mineAll.length) add('<p class="note">Belum ada misi dari guru untuk kelasmu.</p>');
    mineAll.forEach(m => {
      const d = G.misi && G.misi[m.id], on = G.misiAktif === m.id;
      const where = m.jn === 'pergi' ? `Pergi ke ${MAPS[m.tp] ? MAPS[m.tp].name : '?'}` : `Temui ${NPC(m.tk) ? NPC(m.tk).name : '?'} di ${NPC(m.tk) ? MAPS[NPC(m.tk).map].name : '?'}`;
      const lbl = `${d ? '✔ ' : on ? '📍 ' : '📜 '}${esc(m.j)}<br><span class="note">${esc(m.og || 'Guru')} · ${esc(where)}${m.jn === 'soal' && m.soal ? ` · ${m.soal.length} soal` : ''}${d ? ` · selesai, benar ${d.b}/${d.s}` : ` · hadiah ${m.hp | 0}⭐ ${m.he | 0} EXP`}</span>`;
      l.appendChild(mbtn(lbl, () => { if (d) return; G.misiAktif = on ? null : m.id; save(true); if (!on) { closeMenu(); toast('Ikuti panah kuning ke tujuan misi'); } else renderMenu(); }, on ? 'on' : '', !!d));
    });
    const r = document.createElement('div'); r.className = 'row2'; B.appendChild(r); r.style.marginTop = '8px';
    r.appendChild(mbtn(K.busy ? 'Memuat...' : '🔄 Muat ulang', () => refresh()));
  }

  /* ---------- panel Guru & Mudir 'Am ---------- */
  const P = { view: 'login', peran: null, prof: null, misi: {}, murid: {}, hasil: {}, edit: null, msg: '', sel: null, busy: false };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const stop = e => { e.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Escape') e.blur(); }); return e; };
  const field = (lbl, inp) => { const w = el('label', 'gField'); w.appendChild(el('span', '', lbl)); w.appendChild(stop(inp)); return w; };
  const inp = (v, max, ph) => { const i = el('input'); i.value = v || ''; if (max) i.maxLength = max; if (ph) i.placeholder = ph; i.autocomplete = 'off'; return i; };
  const sel = (opts, v) => { const s = el('select'); opts.forEach(([val, t]) => { const o = el('option'); o.value = val; o.textContent = t; if (val === v) o.selected = true; s.appendChild(o); }); return s; };
  const btn = (t, fn, cls) => { const b = el('button', 'btn' + (cls ? ' ' + cls : ''), t); b.onclick = () => { Snd.sfx('select'); fn(); }; return b; };
  const role = () => P.peran === 'mudir' ? "Mudir 'Am" : 'Guru';
  const peranOk = () => P.peran === 'guru' || P.peran === 'mudir';
  function show() { Snd.init(); $('title').classList.add('hidden'); $('guru').classList.remove('hidden'); setMode('guru'); P.msg = ''; if (sess) muat(); else { P.view = 'login'; render(); } }
  function hide() { $('guru').classList.add('hidden'); showTitle(); }
  async function muat() {
    P.busy = true; P.view = 'home'; render();
    try {
      P.peran = await gReq('GET', 'peran/' + sess.uid);
      if (!peranOk()) { P.view = 'tolak'; P.busy = false; render(); return; }
      P.prof = await gReq('GET', 'guru/' + sess.uid);
      const [mi, mu, ha] = await Promise.all([gReq('GET', 'misi'), gReq('GET', 'murid'), gReq('GET', 'selesai')]);
      P.misi = mi || {}; P.murid = mu || {}; P.hasil = ha || {};
      if (!P.prof || !P.prof.n) P.view = 'profil';
    } catch (e) {
      if (!sess) { P.view = 'login'; P.msg = 'Sesi habis. Silakan masuk lagi.'; }
      else P.msg = /izin/.test(e.message) ? 'Server menolak. Pastikan aturan server versi 5 sudah dipasang.' : 'Tidak bisa menghubungi server. Periksa internet.';
    }
    P.busy = false; render();
  }
  const misiSaya = () => Object.keys(P.misi).map(id => Object.assign({ id }, P.misi[id])).filter(m => m && (P.peran === 'mudir' || m.oleh === sess.uid)).sort((a, b) => (b.t || 0) - (a.t || 0));
  const muridKelas = k => Object.keys(P.murid).map(id => Object.assign({ id }, P.murid[id])).filter(s => s && (k === 'semua' || s.k === k)).sort((a, b) => (a.k + a.n).localeCompare(b.k + b.n, 'id'));
  const hasilMisi = id => P.hasil[id] || {};
  const tgl = t => { if (!t) return '-'; const d = new Date(t); return d.toLocaleDateString('id-ID') + ' ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); };

  function render() {
    const B = $('gBody'); B.innerHTML = ''; $('gHead').textContent = sess && P.peran ? `${role()}: ${P.prof && P.prof.n ? P.prof.n : sess.email}` : 'Masuk Guru / Mudir \u2019Am';
    const add = h => B.appendChild(el('div', '', h));
    if (P.msg) add(`<p class="gMsg">${esc(P.msg)}</p>`);
    if (P.busy) { add('<p class="note">Memuat data dari server...</p>'); return; }
    const row = () => B.appendChild(el('div', 'row2 gRow'));
    if (P.view === 'login') {
      add('<p class="note">Khusus guru dan Mudir \u2019Am. Akun dibuat oleh admin sekolah di Firebase. Siswa tidak perlu masuk di sini.</p>');
      const e = inp(P.email || (sess && sess.email) || '', 80, 'email guru'), s = inp('', 64, 'sandi'); e.type = 'email'; s.type = 'password';
      B.appendChild(field('Email', e)); B.appendChild(field('Sandi', s));
      const r = row(); r.appendChild(btn('↩ Kembali', hide)); r.appendChild(btn('Masuk', async () => {
        P.email = e.value.trim();
        if (!e.value.trim() || !s.value) { P.msg = 'Isi email dan sandi.'; render(); return; }
        P.msg = ''; P.busy = true; render();
        try { await login(e.value.trim(), s.value); P.busy = false; await muat(); } catch (er) { P.busy = false; P.msg = er.message === 'Failed to fetch' ? 'Tidak bisa menghubungi server. Periksa internet.' : er.message; render(); }
      }, 'primary'));
      return;
    }
    if (P.view === 'tolak') {
      add(`<p><b>Akun ini belum terdaftar sebagai guru.</b></p><p class="note">Kirim kode akun di bawah ke admin sekolah supaya didaftarkan sebagai guru atau Mudir \u2019Am:</p><p class="gCode">${esc(sess.uid)}</p>`);
      const r = row(); r.appendChild(btn('📋 Salin kode', () => salin(sess.uid))); r.appendChild(btn('🔄 Coba lagi', muat)); r.appendChild(btn('Keluar', keluar));
      return;
    }
    if (P.view === 'profil') {
      add('<h3>Lengkapi profil</h3><p class="note">Nama ini muncul di misi yang dilihat siswa.</p>');
      const n = inp(P.prof && P.prof.n, 40, 'mis. Pak Ahmad Surais'), mp = inp(P.prof && P.prof.mp, 40, 'mis. Informatika');
      B.appendChild(field('Nama tampilan', n)); B.appendChild(field('Mata pelajaran / jabatan', mp));
      const r = row(); r.appendChild(btn('Simpan', async () => {
        const v = clean(n.value, 40); if (!v) { P.msg = 'Isi nama tampilan.'; render(); return; }
        try { await gReq('PUT', 'guru/' + sess.uid, { n: v, mp: clean(mp.value, 40) }); P.prof = { n: v, mp: clean(mp.value, 40) }; P.msg = ''; P.view = 'home'; } catch (e) { P.msg = 'Gagal menyimpan profil.'; }
        render();
      }, 'primary'));
      return;
    }
    if (P.view === 'home') {
      const r = row(); r.appendChild(btn('＋ Buat misi baru', () => { P.edit = { j: '', k: 'semua', tk: 'umar', jn: 'soal', tp: 'masjid', d: '', soal: [{ q: '', o: ['', '', '', ''] }], hp: 20, he: 20, a: true }; P.sel = null; P.view = 'form'; P.msg = ''; render(); }, 'primary'));
      if (P.peran === 'mudir') r.appendChild(btn('📊 Rekap semua', () => { P.view = 'rekap'; P.msg = ''; render(); }));
      const ms = misiSaya();
      add(`<h3>${P.peran === 'mudir' ? 'Semua misi' : 'Misi saya'} (${ms.length})</h3>`);
      if (!ms.length) add('<p class="note">Belum ada misi. Tekan "Buat misi baru".</p>');
      ms.forEach(m => {
        const h = hasilMisi(m.id), nS = Object.keys(h).length, nM = muridKelas(m.k).length;
        const c = el('div', 'gCard');
        c.appendChild(el('div', '', `<b>${m.a ? '🟢' : '⚪'} ${esc(m.j)}</b><br><span class="note">${m.k === 'semua' ? 'Semua kelas' : 'Kelas ' + esc(m.k)} · ${esc(JENIS[m.jn] || '')}${P.peran === 'mudir' ? ' · ' + esc(m.og || '') : ''} · selesai ${nS}${nM ? '/' + nM : ''} siswa</span>`));
        const r2 = el('div', 'gAct'); c.appendChild(r2);
        r2.appendChild(btn('Hasil', () => { P.sel = m.id; P.view = 'hasil'; P.msg = ''; render(); }, 'small'));
        if (P.peran === 'mudir' || m.oleh === sess.uid) {
          r2.appendChild(btn('Ubah', () => { P.edit = JSON.parse(JSON.stringify(m)); P.sel = m.id; if (!P.edit.soal) P.edit.soal = []; P.view = 'form'; P.msg = ''; render(); }, 'small'));
          r2.appendChild(btn(m.a ? 'Nonaktifkan' : 'Aktifkan', async () => { try { await gReq('PUT', 'misi/' + m.id + '/a', !m.a); P.misi[m.id].a = !m.a; } catch (e) { P.msg = 'Gagal mengubah status.'; } render(); }, 'small'));
          r2.appendChild(btn(P.hapus === m.id ? 'Yakin hapus?' : '🗑', async () => {
            if (P.hapus !== m.id) { P.hapus = m.id; render(); return; }
            P.hapus = null; try { await gReq('DELETE', 'selesai/' + m.id); await gReq('DELETE', 'misi/' + m.id); delete P.misi[m.id]; delete P.hasil[m.id]; } catch (e) { P.msg = 'Gagal menghapus.'; } render();
          }, 'small del'));
        }
        B.appendChild(c);
      });
      const r3 = row(); r3.appendChild(btn('🔄 Muat ulang', muat)); r3.appendChild(btn('👤 Profil', () => { P.view = 'profil'; render(); })); r3.appendChild(btn('Keluar akun', keluar)); r3.appendChild(btn('↩ Layar judul', hide));
      return;
    }
    if (P.view === 'form') return form(B, add, row);
    if (P.view === 'hasil') {
      const m = Object.assign({ id: P.sel }, P.misi[P.sel] || {}), h = hasilMisi(P.sel), ms = muridKelas(m.k);
      add(`<h3>Hasil: ${esc(m.j || '')}</h3><p class="note">${m.k === 'semua' ? 'Semua kelas' : 'Kelas ' + esc(m.k)} · ${Object.keys(h).length} siswa selesai${ms.length ? ' dari ' + ms.length + ' siswa terdaftar' : ''}</p>`);
      const rows = barisHasil(m);
      const t = el('table', 'gTab'); t.innerHTML = '<tr><th>Nama</th><th>Kelas</th><th>Status</th><th>Benar</th><th>Waktu</th></tr>' + rows.map(x => `<tr class="${x.st === 'Selesai' ? '' : 'belum'}"><td>${esc(x.n)}</td><td>${esc(x.k)}</td><td>${x.st}</td><td>${x.s ? x.b + '/' + x.s : '-'}</td><td>${esc(x.w)}</td></tr>`).join('');
      if (!rows.length) add('<p class="note">Belum ada siswa yang terdaftar atau menyelesaikan misi ini.</p>'); else B.appendChild(t);
      const r = row(); r.appendChild(btn('↩ Kembali', () => { P.view = 'home'; render(); }));
      r.appendChild(btn('⬇ Unduh Excel', () => unduh('Hasil_' + (m.j || 'misi'), [['Misi', 'Guru', 'Nama', 'Kelas', 'Status', 'Benar', 'Jumlah Soal', 'Nilai', 'Waktu']].concat(rows.map(x => [m.j, m.og, x.n, x.k, x.st, x.s ? x.b : '', x.s || '', x.s ? Math.round(100 * x.b / x.s) : '', x.w])))));
      r.appendChild(btn('📋 Salin tabel', () => salin(rows.map(x => [x.n, x.k, x.st, x.s ? x.b + '/' + x.s : '', x.w].join('\t')).join('\n'))));
      return;
    }
    if (P.view === 'rekap') {
      const ms = misiSaya();
      add('<h3>Rekap semua misi</h3><p class="note">Jumlah siswa yang sudah menyelesaikan tiap misi, dibanding siswa terdaftar di kelas tujuan.</p>');
      const t = el('table', 'gTab');
      t.innerHTML = '<tr><th>Misi</th><th>Guru</th><th>Kelas</th><th>Selesai</th><th>Belum</th><th>Rata-rata</th></tr>' + ms.map(m => {
        const rows = barisHasil(m), sel = rows.filter(x => x.st === 'Selesai'), ns = sel.filter(x => x.s);
        const avg = ns.length ? Math.round(ns.reduce((a, x) => a + 100 * x.b / x.s, 0) / ns.length) : '-';
        return `<tr><td>${m.a ? '' : '⚪ '}${esc(m.j)}</td><td>${esc(m.og || '')}</td><td>${esc(m.k)}</td><td>${sel.length}</td><td>${rows.length - sel.length}</td><td>${avg}</td></tr>`;
      }).join('');
      B.appendChild(t);
      const per = {}; ms.forEach(m => { const g = m.og || '?'; per[g] = per[g] || { m: 0, s: 0 }; per[g].m++; per[g].s += Object.keys(hasilMisi(m.id)).length; });
      add('<h3>Per guru</h3>' + Object.keys(per).map(g => `<p>${esc(g)}: ${per[g].m} misi, ${per[g].s} kali diselesaikan siswa</p>`).join('') + `<p class="note">Siswa terdaftar: ${Object.keys(P.murid).length}</p>`);
      const r = row(); r.appendChild(btn('↩ Kembali', () => { P.view = 'home'; render(); }));
      r.appendChild(btn('⬇ Unduh rekap Excel', () => {
        const out = [['Misi', 'Guru', 'Kelas Tujuan', 'Status Misi', 'Nama Siswa', 'Kelas', 'Status', 'Benar', 'Jumlah Soal', 'Nilai', 'Waktu']];
        ms.forEach(m => barisHasil(m).forEach(x => out.push([m.j, m.og, m.k, m.a ? 'Aktif' : 'Nonaktif', x.n, x.k, x.st, x.s ? x.b : '', x.s || '', x.s ? Math.round(100 * x.b / x.s) : '', x.w])));
        unduh('Rekap_Misi_Nurul_Hayah_4', out);
      }));
    }
  }
  function barisHasil(m) {
    const h = hasilMisi(m.id), seen = {}, rows = [];
    Object.keys(h).forEach(k => { const x = h[k]; if (!x) return; seen[k] = 1; rows.push({ n: x.n || '?', k: x.k || '-', st: 'Selesai', b: x.b | 0, s: x.s | 0, w: tgl(x.t) }); });
    muridKelas(m.k).forEach(s => { if (!seen[s.id]) rows.push({ n: s.n || '?', k: s.k || '-', st: 'Belum', b: 0, s: 0, w: '-' }); });
    return rows.sort((a, b) => (a.st === b.st ? 0 : a.st === 'Selesai' ? -1 : 1) || (a.k + a.n).localeCompare(b.k + b.n, 'id'));
  }
  function form(B, add, row) {
    const E = P.edit;
    add(`<h3>${P.sel ? 'Ubah misi' : 'Misi baru'}</h3>`);
    const j = inp(E.j, 60, 'mis. Mengenal Algoritma'); B.appendChild(field('Judul misi', j));
    const k = sel([['semua', 'Semua kelas']].concat(KELAS.map(x => [x, 'Kelas ' + x])), E.k); B.appendChild(field('Untuk kelas', k));
    const jn = sel(Object.keys(JENIS).map(x => [x, JENIS[x]]), E.jn); B.appendChild(field('Jenis misi', jn));
    const tk = sel(tokohList().map(n => [n.id, `${n.name} (${MAPS[n.map].name})`]), E.tk); const fTk = field('Tokoh pemberi misi', tk); B.appendChild(fTk);
    const tp = sel(tempatList().map(id => [id, MAPS[id].name]), E.tp); const fTp = field('Tempat tujuan', tp); B.appendChild(fTp);
    const d = el('textarea'); d.value = E.d || ''; d.maxLength = 300; d.placeholder = 'Pesan atau materi singkat yang dibaca siswa (boleh kosong)'; B.appendChild(field('Pesan untuk siswa', d));
    const soalBox = el('div'); B.appendChild(soalBox);
    const hp = inp(String(E.hp | 0), 3), he = inp(String(E.he | 0), 3); hp.type = he.type = 'number';
    const rh = el('div', 'row2'); rh.appendChild(field('Hadiah poin ⭐ (0–100)', hp)); rh.appendChild(field('Hadiah EXP (0–200)', he)); B.appendChild(rh);
    const baca = () => { E.j = j.value; E.k = k.value; E.jn = jn.value; E.tk = tk.value; E.tp = tp.value; E.d = d.value; E.hp = clamp(parseInt(hp.value, 10) || 0, 0, 100); E.he = clamp(parseInt(he.value, 10) || 0, 0, 200);
      E.soal = [...soalBox.querySelectorAll('.gSoal')].map(s => ({ q: s.querySelector('textarea').value, o: [...s.querySelectorAll('input')].map(i => i.value) })); };
    const drawSoal = () => {
      soalBox.innerHTML = ''; fTk.style.display = jn.value === 'pergi' ? 'none' : ''; fTp.style.display = jn.value === 'pergi' ? '' : 'none';
      if (jn.value !== 'soal') return;
      soalBox.appendChild(el('h3', '', `Soal (${E.soal.length}/10) · pilihan pertama adalah jawaban benar`));
      E.soal.forEach((q, i) => {
        const s = el('div', 'gSoal gCard'); const ta = el('textarea'); ta.value = q.q || ''; ta.maxLength = 200; ta.placeholder = 'Pertanyaan ' + (i + 1); s.appendChild(stop(ta));
        ['✔ Jawaban benar', '✘ Pilihan salah 1', '✘ Pilihan salah 2', '✘ Pilihan salah 3'].forEach((ph, oi) => { const o = inp(q.o[oi], 80, ph); if (!oi) o.className = 'ok'; s.appendChild(stop(o)); });
        s.appendChild(btn('Hapus soal ' + (i + 1), () => { baca(); E.soal.splice(i, 1); drawSoal(); }, 'small del'));
        soalBox.appendChild(s);
      });
      if (E.soal.length < 10) soalBox.appendChild(btn('＋ Tambah soal', () => { baca(); E.soal.push({ q: '', o: ['', '', '', ''] }); drawSoal(); }, 'small'));
    };
    jn.onchange = () => { baca(); drawSoal(); }; drawSoal();
    const r = row(); r.appendChild(btn('Batal', () => { P.view = 'home'; P.msg = ''; render(); }));
    r.appendChild(btn('💾 Simpan misi', async () => {
      baca();
      const m = { j: clean(E.j, 60), k: E.k, jn: E.jn, d: clean(E.d, 300), hp: E.hp, he: E.he, a: E.a !== false, og: clean((P.prof && P.prof.n) || sess.email, 40), oleh: E.oleh || sess.uid, t: { '.sv': 'timestamp' } };
      if (!m.j) { P.msg = 'Judul misi wajib diisi.'; render(); return; }
      if (m.jn === 'pergi') m.tp = E.tp; else m.tk = E.tk;
      if (m.jn === 'soal') {
        const soal = E.soal.map(q => ({ q: clean(q.q, 200), o: q.o.map(o => clean(o, 80)) })).filter(q => q.q);
        const bad = soal.findIndex(q => !q.o[0] || q.o.slice(1).filter(Boolean).length < 1);
        if (!soal.length) { P.msg = 'Tulis minimal satu soal.'; render(); return; }
        if (bad >= 0) { P.msg = `Soal ${bad + 1}: isi jawaban benar dan minimal satu pilihan salah.`; render(); return; }
        m.soal = soal.map(q => ({ q: q.q, o: [q.o[0]].concat(q.o.slice(1).filter(Boolean)) }));
      }
      if (P.sel && P.misi[P.sel] && P.misi[P.sel].og) m.og = P.misi[P.sel].og;
      try {
        if (P.sel) await gReq('PUT', 'misi/' + P.sel, m);
        else { const r2 = await gReq('POST', 'misi', m); P.sel = r2.name; }
        P.msg = 'Misi tersimpan ✔'; P.view = 'home'; await muat(); P.msg = 'Misi tersimpan ✔'; render();
      } catch (e) { P.msg = 'Gagal menyimpan misi. Periksa internet atau izin akun.'; render(); }
    }, 'primary'));
  }
  function keluar() { sess = null; keepS(); P.peran = null; P.prof = null; P.view = 'login'; P.msg = ''; render(); }
  function salin(text) {
    const ok = () => toast('Tersalin. Tempel di Excel atau Google Sheets.');
    try { if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(ok, fb); return; } } catch (e) { }
    fb();
    function fb() { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { toast('Gagal menyalin'); } t.remove(); }
  }
  function unduh(nama, rows) {
    const q = v => { const s = String(v === undefined || v === null ? '' : v); return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const csv = 'sep=;\r\n' + rows.map(r => r.map(q).join(';')).join('\r\n');
    const file = nama.replace(/[^\w\- ]+/g, '').replace(/\s+/g, '_').slice(0, 50) + '.csv';
    if (window.AndroidFile && AndroidFile.simpan) { AndroidFile.simpan(file, csv); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })); a.download = file; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('Berkas ' + file + ' diunduh');
  }
  $('tGuru').addEventListener('click', () => { Snd.sfx('select'); show(); });
  (function () { const back = window.__androidBack; window.__androidBack = () => { if (!$('guru').classList.contains('hidden')) { if (P.view === 'form' || P.view === 'hasil' || P.view === 'rekap') { P.view = 'home'; render(); } else hide(); return 'ok'; } return back ? back() : 'keluar'; }; })();

  return {
    tab, choices, arrive, goal, marks, refresh, show,
    started() { if (G && G.kelas) { refresh(true); daftar(); setTimeout(kirimUlang, 3000); } },
    get list() { return K.list; }, get panel() { return P; }
  };
})();
