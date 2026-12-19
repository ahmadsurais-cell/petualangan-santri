#!/usr/bin/env python3
"""Patch Petualangan Santri v6.0 -> v7.0. Usage: patch70.py in.html out.html"""
import sys, pathlib
src, dst = sys.argv[1], sys.argv[2]
T = pathlib.Path(__file__).parent
H = pathlib.Path(src).read_text(encoding='utf-8')
DATA = (T / 'v7_data.js').read_text(encoding='utf-8')
SOAL = (T / 'v7_soal.js').read_text(encoding='utf-8')
TANI = (T / 'v7_tani.js').read_text(encoding='utf-8')

def R(old, new, cnt=1):
    global H
    n = H.count(old)
    if n != cnt:
        sys.exit(f'GAGAL ({n}x): {old[:90]!r}')
    H = H.replace(old, new)

# 1. data + soal
R('\nconst step = () => G && G.ch < CH.length', '\n' + DATA + '\n' + SOAL + '\nconst step = () => G && G.ch < CH.length')

# 2. soal berdasar tingkat
R("function subjQuiz(subj) { const list = QUIZ.filter(q => (subj ? q.subj === subj : !q.subj) && plainQ(q)); return pick(list.length ? list : QUIZ.filter(plainQ)); }",
  "function subjQuiz(subj, lv) {\n  let list = QUIZ.filter(q => (subj ? q.subj === subj : !q.subj) && plainQ(q)); if (!list.length) list = QUIZ.filter(plainQ);\n  const want = lv || quizLv(); let l2 = list.filter(q => (q.lv || 1) === want); if (l2.length < 3 && want > 1) l2 = list.filter(q => (q.lv || 1) >= 2);\n  return pick(l2.length ? l2 : list);\n}")
R("let quizDeck = [];\nfunction nextQuiz(subj) {\n  if (subj && Math.random() < .5) return subjQuiz(subj);\n  if (!quizDeck.length) quizDeck = shuffle(QUIZ.slice()); return quizDeck.pop();\n}",
  "let quizDeck = {};\nfunction nextQuiz(subj) {\n  if (subj && Math.random() < .5) return subjQuiz(subj);\n  const lv = quizLv(); if (!quizDeck[lv] || !quizDeck[lv].length) quizDeck[lv] = shuffle(QUIZ.filter(q => (q.lv || 1) === lv)); return quizDeck[lv].pop();\n}")

# 3. latihan + tantangan
R("function latihan(n) {", "function latihan(n, hard) {")
R("  const subj = n.subj === 'mix' ? pick(Object.keys(SUBJ_NAME)) : n.subj;\n  const q = subjQuiz(subj), right = q.o[0], opts = shuffle(q.o.slice());\n  return [{ n: nm, t: `Soal ${SUBJ_NAME[subj] || 'umum'}: ${stripTags(q.q)}`",
  "  const subj = n.subj === 'mix' ? pick(Object.keys(SUBJ_NAME)) : pick(n.subj.split('|'));\n  const q = subjQuiz(subj, hard ? 3 : undefined), right = q.o[0], opts = shuffle(q.o.slice());\n  return [{ n: nm, t: `${hard ? '🔥 Tantangan ' : 'Soal '}${SUBJ_NAME[subj] || 'umum'} (${LV_NAME[q.lv || 1]}): ${stripTags(q.q)}`")
R("G.flags.lat[k] = used + 1; const ex = 6 + G.ch * 3;", "G.flags.lat[k] = used + 1; const ex = (6 + G.ch * 3) * (hard ? 2 : 1);")
R("  if (n.subj) ch.push({ label: '📝 Latihan soal', fn: () => latihan(n) });",
  "  if (n.subj) ch.push({ label: '📝 Latihan soal', fn: () => latihan(n) });\n  if (n.subj && G.ch >= 10) ch.push({ label: '🔥 Soal tantangan (EXP ×2)', fn: () => latihan(n, true) });")

# 4. talkNPC
R("function talkNPC(n) {\n  const nm = n.name, s = step(), sid = s && s.type === 'talk' ? resolveWho(s.who) : null;\n",
  "function talkNPC(n) {\n  const nm = n.name, s = step(), sid = s && s.type === 'talk' ? resolveWho(s.who) : null;\n  if (window.Tani && Tani.talk(n, s)) return;\n")
R("parts.push(k === 'poin' ? `${s.gift[k]} poin ⭐` : `${s.gift[k]} ${CONS[k].name}`)", "parts.push(giftName(k, s.gift[k]))")
R("    if (s.fin) { say(L, finishChapter); return; }",
  "    if (s.unlock) L.push({ act: () => { Tani.ensure(); G.flags[s.unlock] = true; save(true); } });\n    if (s.fin) { say(L, finishChapter); return; }")
R("  if (window.Kelas) Kelas.choices(n).forEach(c => ch.push(c));\n",
  "  if (window.Kelas) Kelas.choices(n).forEach(c => ch.push(c));\n  if (window.Tani) Tani.choices(n).forEach(c => ch.push(c));\n")

# 5. giveGift: bibit
R("if (k === 'poin') G.poin += gift[k]; else G.bag[k]", "if (k === 'poin') G.poin += gift[k]; else if (k.startsWith('b_')) { G.seed = G.seed || {}; G.seed[k.slice(2)] = (G.seed[k.slice(2)] || 0) + gift[k]; } else G.bag[k]")

# 6. advance
R("function advance() {\n  G.st++; save(true);", "function advance() {\n  G.st++; G.drops = 0; save(true);")

# 7. objective
R("  const pre = `Bab ${G.ch + 1}: `;\n", "  const pre = `Bab ${G.ch + 1}: `;\n  if (window.Tani) { const o = Tani.objective(s, pre); if (o) return o; }\n")

# 8. questGoal
R("  const km = window.Kelas && Kelas.goal(); if (km) return km;\n  const s = step(); if (!s) return null;\n",
  "  const km = window.Kelas && Kelas.goal(); if (km) return km;\n  const s = step(); if (!s) return null;\n  if (window.Tani) { const tg = Tani.goal(s); if (tg !== undefined) return tg; }\n")

# 9. interact
R("  const t = tileAt(fx, fy), M = curMap();\n  const L = s => say([{ t: s }]);",
  "  const t = tileAt(fx, fy), M = curMap();\n  if (window.Tani && Tani.interact(fx, fy, t)) return;\n  const L = s => say([{ t: s }]);")

# 10. drawWorld
R("  if (window.Net) Net.ents(ents, cx, cy);\n  ents.sort", "  if (window.Tani) Tani.draw(cx, cy, ents);\n  if (window.Net) Net.ents(ents, cx, cy);\n  ents.sort")
R("n.id === tgt || !!(window.Kelas && Kelas.marks(n.id))", "n.id === tgt || !!(window.Kelas && Kelas.marks(n.id)) || !!(window.Tani && Tani.mark(n.id))")

# 11. tombol saat memancing
R("function pressA() {\n  Snd.init();\n", "function pressA() {\n  Snd.init();\n  if (mode === 'fish') { Tani.fishA(); return; }\n")
R("function pressB() {\n", "function pressB() {\n  if (mode === 'fish') { Tani.fishB(); return; }\n")

# 12. barang penguat
R("if (c.buff) { toast('Siwak dipakai saat bertarung'); return; }", "if (c.buff) { toast(c.name + ' dipakai saat bertarung'); return; }")
R("await msg(`${G.name} bersiwak. Mulut segar, pikiran jernih! Ilmu +${c.buff} selama pertarungan ini.`, 1300);",
  "await msg(arg === 'cabai' ? `${G.name} makan cabai hasil kebun. Pedas! Badan hangat, semangat membara! Ilmu +${c.buff} selama pertarungan ini.` : `${G.name} bersiwak. Mulut segar, pikiran jernih! Ilmu +${c.buff} selama pertarungan ini.`, 1300);")

# 13. pesan pulih bos baru
R("await msg(`${e.name} ${e.key === 'sultanMalas' ? 'menyerap kegelapan malam' : 'mengumpulkan seribu alasan'} dan pulih ${h} poin!`, 1500);",
  "await msg(e.healMsg ? `${e.name} ${e.healMsg} dan pulih ${h} poin!` : `${e.name} ${e.key === 'sultanMalas' ? 'menyerap kegelapan malam' : 'mengumpulkan seribu alasan'} dan pulih ${h} poin!`, 1500);")

# 14. askQuiz: label tingkat + pengatur waktu bos
R("    $('qText').innerHTML = q.q; const box = $('qOpts'); box.innerHTML = '';\n    let answered = false;\n",
  "    $('qText').innerHTML = `<span class=\"qLv lv${q.lv || 1}\">${LV_NAME[q.lv || 1]}</span> ` + q.q; const box = $('qOpts'); box.innerHTML = '';\n    let answered = false, tmr = 0;\n"
  "    const lim = (Bt.e && Bt.e.boss && G.ch >= 15 && window.Tani) ? Tani.timerSec() : 0;\n"
  "    const timeout = async () => { if (answered) return; answered = true; [...box.children].forEach((c, j) => { if (opts[j] === right) c.classList.add('ok'); c.disabled = true; }); Snd.sfx('wrong'); await sleep(1300); $('quiz').classList.add('hidden'); $('bLog').classList.remove('hidden'); await msg(`Waktu habis! Jawaban yang benar: ${stripTags(right)}.`, 1800); res(false); };\n")
R("        if (answered) return; answered = true;\n        const ok = o === right;", "        if (answered) return; answered = true; clearTimeout(tmr);\n        const ok = o === right;")
R("      box.appendChild(b);\n    });\n    navKey = ''; applyNav();\n  });\n}",
  "      box.appendChild(b);\n    });\n"
  "    if (lim) { const tb = document.createElement('div'); tb.id = 'qTime'; tb.className = 'qTime'; box.appendChild(tb); let left = lim; const tk = () => { if (answered) return; tb.textContent = `⏳ ${left} detik`; tb.classList.toggle('low', left <= 10); if (left <= 0) { timeout(); return; } left--; tmr = setTimeout(tk, 1000); }; tk(); }\n"
  "    navKey = ''; applyNav();\n  });\n}")

# 15. salah jawab melawan bos Bab 16+: bos pulih 5%
R("      } else Bt.combo = 0;\n    } else if (act === 'pakai') {",
  "      } else { Bt.combo = 0; if (Bt.e.boss && G.ch >= 15 && Bt.e.hp < Bt.e.maxhp) { const hh = Math.min(Bt.e.maxhp - Bt.e.hp, Math.round(Bt.e.maxhp * .05)); Bt.e.hp += hh; addFloat('+' + hh, 'e', '#b7a6ff'); updBattleUI(); await msg(`${Bt.e.name} tertawa melihat jawabanmu salah dan pulih ${hh} poin.`, 1200); } }\n    } else if (act === 'pakai') {")

# 16. tamat bab + bonus Hijriah
R("  save(true); updHUD(); showEnd(idx);\n}", "  const hb = window.Tani ? Tani.hijriBonus(c) : '';\n  save(true); updHUD(); showEnd(idx, hb);\n}")
R("function showEnd(idx) {", "function showEnd(idx, hb) {")
R("kamu telah menamatkan kelima belas bab Petualangan Santri.", "kamu telah menamatkan keempat puluh bab Petualangan Santri.")
R("    : `${unl.length ? 'Pakaian ' + unl.join(', ') + ' terbuka! ' : ''}Berikutnya: Bab ${idx + 2}, ${CH[idx + 1].title}.`;",
  "    : `${unl.length ? 'Pakaian ' + unl.join(', ') + ' terbuka! ' : ''}Berikutnya: Bab ${idx + 2}, ${CH[idx + 1].title}.`;\n  if (hb) $('eMsg').textContent += ' ' + hb;")

# 17. mulai bab baru
R("  if (G.ch < CH.length) { banner(`BAB ${G.ch + 1}`, CH[G.ch].title); if (CH[G.ch].night) setTimeout(() => toast('Malam tiba di pondok...'), 900); }\n});",
  "  if (G.ch < CH.length) { banner(`BAB ${G.ch + 1}`, CH[G.ch].title); if (CH[G.ch].night) setTimeout(() => toast('Malam tiba di pondok...'), 900); if (window.Tani) setTimeout(() => Tani.chapterStart(), 2200); }\n});")

# 18. startGame
R("  if (sv) { G = sv; if (blocked(G.x, G.y)) { const [x, y] = MAPS[G.map].entry; G.x = x; G.y = y; } }\n",
  "  if (sv) { G = sv; if (blocked(G.x, G.y)) { const [x, y] = MAPS[G.map].entry; G.x = x; G.y = y; } }\n  if (window.Tani) Tani.ensure();\n")
R("Ada 15 bab petualangan: dari pondok sampai Sekolah SMP-SMA NURUL HAYAH 4 di sebelah kiri pondok.",
  "Ada 40 bab petualangan: dari pondok, sekolah, kebun, dan kolam, sampai Ramadhan, Idul Fitri, dan Idul Adha.")
R("  else toast(`Ahlan wa sahlan kembali, ${G.name}!`);\n",
  "  else if (G.ch >= 15 && !G.flags.v7) { G.flags.v7 = true; save(true); say([{ t: `Ahlan wa sahlan kembali, ${G.name}! Petualanganmu kini berlanjut sampai Bab 40.` }, { t: 'Ada Kebun Pondok untuk menanam sayur dan pohon, Kolam untuk memancing, serta event Rajab, Sya\\'ban, Ramadhan, Idul Fitri, dan Idul Adha.' }, { t: 'Tokoh baru juga hadir: Bu Jihan dan Bu Rika (Bendahara), Lutfi AB (Kesehatan), Haikal (Keamanan), Akmal dan Rakha (Bahasa), serta Nilam (Kebersihan).' }], () => { if (G.ch < CH.length) banner(`BAB ${G.ch + 1}`, CH[G.ch].title); }); }\n  else toast(`Ahlan wa sahlan kembali, ${G.name}!`);\n")

# 19. Menu > Atur
R("    add(`<p class=\"note\">Cerita ini tersimpan di Slot ${curSlot + 1}. Untuk memainkan cerita lain, kembali ke layar judul lalu pilih slot.</p>`);\n    const l = list();\n",
  "    add(`<p class=\"note\">Cerita ini tersimpan di Slot ${curSlot + 1}. Tekan \"Ganti slot\" untuk memainkan cerita di slot lain. Cerita ini disimpan dulu.</p>`);\n    const l = list();\n"
  "    l.appendChild(mbtn('🔄 Ganti slot (cerita lain)', () => { save(true); $('menu').classList.add('hidden'); showTitle(); }));\n"
  "    { const tv = Tani.timerSec(), seq = [30, 45, 60, 90, 0]; l.appendChild(mbtn('⏳ Waktu jawab soal bos: ' + (tv ? tv + ' detik' : 'Tanpa batas') + '<br><span class=\"note\">Berlaku untuk bos Bab 16 ke atas. Tekan untuk mengganti.</span>', () => { Tani.setTimer(seq[(seq.indexOf(tv) + 1) % seq.length]); renderMenu(); })); }\n")
R("<p>Saat berbicara dengan tokoh, pilih Ngobrol, Tanya misi, Latihan soal (dapat EXP), atau Belanja di kantin dan koperasi.</p>');",
  "<p>Saat berbicara dengan tokoh, pilih Ngobrol, Tanya misi, Latihan soal (dapat EXP), atau Belanja di kantin dan koperasi.</p><p>Menanam (mulai Bab 17): beli bibit di Koperasi Umi Mida, lalu hadapi petak kebun di Kebun Pondok dan tekan A untuk menanam, menyiram, dan memanen. Tanaman hanya tumbuh bila disiram.</p><p>Memancing (mulai Bab 18): hadapi kolam lalu tekan A. Saat ikan menyambar, tekan Tarik ketika jarum berada di zona hijau.</p>');")

# 20. Tas
R("    add('<h3>Perlengkapan</h3>' + Object.keys(EQUIP)", "    if (window.Tani) Tani.tas(add);\n    add('<h3>Perlengkapan</h3>' + Object.keys(EQUIP)")

# 21. pemilih slot baru
a = H.index("function renderSlots() {"); b = H.index("$('tStart').addEventListener")
e = H.index("\n});", b) + 4
SLOTS = r"""function slotFull(i) { return readSlot(i) || (i === 0 && (loadV2() || loadOld())); }
function cont(i) {
  const sv = readSlot(i); Snd.sfx('select');
  if (sv) { setSlot(i); startGame(sv); return; }
  if (i === 0) { const v2 = loadV2(); if (v2) { setSlot(0); startGame(migrateV2(v2), 'v2'); return; } const old = loadOld(); if (old) { setSlot(0); migrateV1(old); startGame(null, true); } }
}
function renderSlots() {
  const box = $('tContinue'); box.innerHTML = '';
  const slots = [0, 1, 2].map(readSlot), v2 = slots[0] ? null : loadV2(), old = slots[0] || v2 ? null : loadOld();
  const legacy = i => i === 0 && !slots[0] && (v2 || old), full = i => !!(slots[i] || legacy(i));
  if (tSlot < 0) { tSlot = full(curSlot) ? curSlot : [0, 1, 2].find(full); if (tSlot === undefined) tSlot = [0, 1, 2].find(i => !full(i)); if (tSlot === undefined) tSlot = 0; }
  const head = document.createElement('div'); head.className = 'slotHead'; head.textContent = 'Pilih slot (3 slot, tiap slot satu cerita). Tekan slot terpilih sekali lagi untuk melanjutkan.'; box.appendChild(head);
  const addDel = (row, i) => {
    const del = document.createElement('button'); del.className = 'btn del'; del.textContent = delAsk === i ? 'Yakin?' : '🗑'; del.title = 'Hapus slot ' + (i + 1); row.appendChild(del);
    del.onclick = () => {
      Snd.sfx('select');
      if (delAsk !== i) { delAsk = i; clearTimeout(delT); delT = setTimeout(() => { delAsk = -1; if (mode === 'title') renderSlots(); }, 3000); renderSlots(); return; }
      clearTimeout(delT); delAsk = -1;
      // Slot 1 juga memuat simpanan versi 1 dan 2: hapus semuanya supaya tidak muncul lagi
      try { (i === 0 ? [SLOT_KEYS[0], V2_KEY, OLD_KEY] : [SLOT_KEYS[i]]).forEach(k => localStorage.removeItem(k)); } catch (e) { }
      toast(`Slot ${i + 1} dihapus`); renderSlots();
    };
  };
  [0, 1, 2].forEach(i => {
    const sv = slots[i], on = tSlot === i;
    const row = document.createElement('div'); row.className = 'slotRow'; box.appendChild(row);
    const b = document.createElement('button'); b.className = 'btn' + (full(i) ? '' : ' empty') + (on ? ' on' : ''); row.appendChild(b);
    const mark = on ? '✔ ' : '';
    if (sv) b.textContent = `${mark}Slot ${i + 1}: ${sv.name} (Lv ${sv.lvl}, Bab ${Math.min(sv.ch + 1, CH.length)})`;
    else if (legacy(i) && v2) b.textContent = `${mark}Slot 1: dari versi 2: ${v2.name} (Lv ${v2.lvl}, Bab ${Math.min(v2.ch + 1, CH.length)})`;
    else if (legacy(i) && old) b.textContent = `${mark}Slot 1: dari versi 1: ${old.name} (Lv ${old.lvl || 1})`;
    else b.textContent = `${on ? '✔' : '＋'} Slot ${i + 1}: kosong, untuk cerita baru`;
    b.onclick = () => { if (on && full(i)) { cont(i); return; } Snd.sfx('select'); tSlot = i; confirmNew = false; delAsk = -1; renderSlots(); };
    if (full(i)) addDel(row, i);
  });
  if (full(tSlot)) {
    const r = document.createElement('div'); r.className = 'slotRow'; box.appendChild(r);
    const c = document.createElement('button'); c.className = 'btn go'; c.id = 'tCont'; c.textContent = `▶ Lanjutkan Slot ${tSlot + 1}`; c.onclick = () => cont(tSlot); r.appendChild(c);
  }
  box.classList.remove('hidden');
  startLabel(); navKey = ''; applyNav();
}
function startTarget() { return tSlot >= 0 ? tSlot : curSlot; }
function startLabel() {
  const t = startTarget(), full = slotFull(t);
  $('tStart').textContent = confirmNew ? `Tekan lagi: cerita di Slot ${t + 1} akan ditimpa` : full ? `✚ Cerita Baru di Slot ${t + 1} (menimpa)` : `✚ Mulai Cerita Baru di Slot ${t + 1}`;
}
$('tStart').addEventListener('click', () => {
  const t = startTarget(), full = slotFull(t);
  if (full && !confirmNew) { confirmNew = true; startLabel(); setTimeout(() => { confirmNew = false; if (mode === 'title') startLabel(); }, 3000); return; }
  confirmNew = false; startLabel(); newSlot = t;
  openCreator();
});"""
H = H[:a] + SLOTS + H[e:]

# 22. wajah kartun: cadar + senyum biasa
R("const ch = CHARS[charKey] || CHARS.pm_baru, t = ch.t,", "const ch = CHARS[charKey] || CHARS.pm_baru, t = ch.t === 'gc' ? 'g' : ch.t,")
R("    x.fillStyle = pal.p; x.globalAlpha = .55; (side ? [fx - 3] : [fx - 11, fx + 11]).forEach(bx => { x.beginPath(); x.ellipse(bx, fy + 5, 3, 2, 0, 0, 7); x.fill(); }); x.globalAlpha = 1;\n    x.strokeStyle = pal.m; x.lineWidth = 1.8; x.beginPath(); x.arc(side ? fx + 3 : fx, fy + 6, 3, .15 * Math.PI, .85 * Math.PI); x.stroke(); x.strokeStyle = OL; x.lineWidth = 2.6;",
  "    if (ch.cadar) { x.lineWidth = 2; sh(pal.J, () => { if (side) { x.moveTo(fx - 9, fy + 3.5); x.lineTo(fx + 11, fy + 3.5); x.quadraticCurveTo(fx + 11, fy + 15, fx + 1, fy + 18); x.quadraticCurveTo(fx - 9, fy + 15, fx - 9, fy + 3.5); } else { x.moveTo(fx - 15, fy + 3.5); x.lineTo(fx + 15, fy + 3.5); x.quadraticCurveTo(fx + 15, fy + 16, fx, fy + 19); x.quadraticCurveTo(fx - 15, fy + 16, fx - 15, fy + 3.5); } x.closePath(); }); x.lineWidth = 2.6; }\n"
  "    else {\n    x.fillStyle = pal.p; x.globalAlpha = .4; (side ? [fx - 3] : [fx - 11, fx + 11]).forEach(bx => { x.beginPath(); x.ellipse(bx, fy + 5, 2.6, 1.7, 0, 0, 7); x.fill(); }); x.globalAlpha = 1;\n"
  "    const mx = side ? fx + 3 : fx, my = fy + 7; x.strokeStyle = pal.m; x.lineWidth = 1.6; x.beginPath(); x.moveTo(mx - 2.2, my); x.quadraticCurveTo(mx, my + 1.4, mx + 2.2, my); x.stroke(); x.strokeStyle = OL; x.lineWidth = 2.6;\n    }")

# 23. CSS
R(".slotRow .btn.empty.on{opacity:1}",
  ".slotRow .btn.empty.on{opacity:1}\n.slotRow .btn.on{outline:3px solid #ffd54a;outline-offset:-3px}\n.slotRow .btn.go{flex:1;text-align:center;background:linear-gradient(#3fbf6a,#23894a);color:#fff}\n"
  ".qLv{display:inline-block;font-size:11px;padding:1px 7px;border-radius:9px;margin-right:4px;vertical-align:2px;color:#1d1206;font-weight:bold}.qLv.lv1{background:#8be08b}.qLv.lv2{background:#ffcc55}.qLv.lv3{background:#ff7a6b}\n"
  ".qTime{grid-column:1/-1;text-align:center;font-weight:bold;color:#ffe9a8;padding:4px}.qTime.low{color:#ff8a7a}\n"
  "#fish{position:fixed;left:0;right:0;bottom:0;z-index:26;display:flex;justify-content:center;padding:10px;pointer-events:none}#fish.hidden{display:none}\n"
  "#fish .fBox{pointer-events:auto;width:min(460px,96vw);padding:10px 12px}#fMsg{min-height:2.6em;margin-bottom:8px;line-height:1.35}\n"
  "#fBar{position:relative;height:22px;border-radius:11px;background:#1b3a5a;border:2px solid #0d1f33;margin-bottom:10px;overflow:hidden}#fZone{position:absolute;top:0;bottom:0;background:#4fd27a}#fNeedle{position:absolute;top:-2px;bottom:-2px;width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 4px #000}\n"
  "body[data-mode=\"fish\"] #touch .dpad{opacity:.35}")

# 24. HTML panel memancing
R('<div id="title" class="overlay">', '<div id="fish" class="hidden"><div class="panel fBox"><div id="fMsg"></div><div id="fBar"><i id="fZone"></i><b id="fNeedle"></b></div><div class="row2"><button class="btn" id="fPull">🎣 Tarik!</button><button class="btn" id="fStop">Selesai</button></div></div></div>\n<div id="title" class="overlay">')

# 25. judul
R("Bab 1 sampai 15 · Misi Guru · Pondok Pesantren & SMP-SMA NURUL HAYAH 4 · v6.0", "Bab 1 sampai 40 · Menanam & Memancing · Misi Guru · SMP-SMA NURUL HAYAH 4 · v7.0")
R("<title>Petualangan Santri - Bab 1 sampai 15</title>", "<title>Petualangan Santri - Bab 1 sampai 40</title>")

# 26. kode Tani
R("/* ---------------- LOOP UTAMA ---------------- */", TANI + "\n/* ---------------- LOOP UTAMA ---------------- */")

# 27. gelar tamat
R("'Masya Allah, Santri Kebanggaan NURUL HAYAH 4. Teruslah", "'Masya Allah, Santri Paripurna NURUL HAYAH 4. Teruslah")

pathlib.Path(dst).write_text(H, encoding='utf-8')
print('OK', len(H.splitlines()), 'baris')
