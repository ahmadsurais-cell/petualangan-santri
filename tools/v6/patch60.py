import sys
p = sys.argv[1]; h = open(p, encoding='utf-8').read()
kartun = open('/tmp/work/kartun.js', encoding='utf-8').read()
kelas = open('/tmp/work/kelas.js', encoding='utf-8').read()
def g(a, b, n=1):
    global h
    c = h.count(a); assert c == n, (c, a[:90]); h = h.replace(a, b)

# ---------- v6: tampilan kartun ----------
g("/* ---------------- MUSUH ---------------- */\nconst MON", kartun + "\n/* ---------------- MUSUH ---------------- */\nconst MON")
g("""  cv.width = Math.ceil(W / S); cv.height = Math.ceil(H / S);
  cv.style.width = cv.width * S + 'px'; cv.style.height = cv.height * S + 'px';
  ctx.imageSmoothingEnabled = false; dark = mk(cv.width, cv.height);""",
"""  VW = Math.ceil(W / S); VH = Math.ceil(H / S);
  Q = KARTUN ? clamp(Math.round(S * Math.min(2, window.devicePixelRatio || 1)), 2, 4) : 1;
  cv.width = VW * Q; cv.height = VH * Q;
  cv.style.width = VW * S + 'px'; cv.style.height = VH * S + 'px';
  ctx.setTransform(Q, 0, 0, Q, 0, 0); ctx.imageSmoothingEnabled = false; dark = mk(VW, VH);""")
g("const M = (G && mode !== 'title') ? curMap() : MAPS.halaman, w = cv.width, h = cv.height;", "const M = (G && mode !== 'title') ? curMap() : MAPS.halaman, w = VW, h = VH;")
g("const w = cv.width, h = cv.height; const boss", "const w = VW, h = VH; const boss")
g("ctx.drawImage(tileImg(M, x, y, T), x * TS - cx, y * TS - cy);", "ctx.drawImage(hq(tileImg(M, x, y, T)), x * TS - cx, y * TS - cy, TS, TS);")
g("ctx.drawImage(spr, it.x * TS - cx, it.y * TS - cy - 2 + bob);", "ctx.drawImage(hq(spr), it.x * TS - cx, it.y * TS - cy - 2 + bob, TS, TS);")
g("ctx.drawImage(monster(b.key), bx - 6, by - 12 + bb, 28, 28);", "ctx.drawImage(hq(monster(b.key)), bx - 6, by - 12 + bb, 28, 28);")
g("ctx.drawImage(m, ex, ey, ew, ew);", "ctx.drawImage(hq(m), ex, ey, ew, ew);")
g("ctx.drawImage(monster('bosBersama'), bx - 10, by - 18 + bb, 36, 36);", "ctx.drawImage(hq(monster('bosBersama')), bx - 10, by - 18 + bb, 36, 36);")
g("""  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x + 3, y + 14, 10, 2);
  ctx.drawImage(sprite(ch, dir, fr), x, y);""",
"""  if (KARTUN) {
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x + 8, y + 15, 5.5, 1.8, 0, 0, 7); ctx.fill();
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(cartoon(ch, dir, fr), x - 2, y - 4, 20, 20); ctx.imageSmoothingEnabled = false;
  } else { ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x + 3, y + 14, 10, 2); ctx.drawImage(sprite(ch, dir, fr), x, y); }""")
g("ctx.drawImage(sprite(playerChar(), 'up', 0), px, py, pw, pw);",
  "{ if (KARTUN) { ctx.imageSmoothingEnabled = true; ctx.drawImage(cartoon(playerChar(), 'up', 0), px - pw * .125, py - pw * .25, pw * 1.25, pw * 1.25); ctx.imageSmoothingEnabled = false; } else ctx.drawImage(sprite(playerChar(), 'up', 0), px, py, pw, pw); }")
g("x.drawImage(sprite(lookChar(CR.g, CR.baju, CR.col), d, fr), 0, 0, c.width, c.height);",
  "if (KARTUN) { x.imageSmoothingEnabled = true; x.drawImage(cartoon(lookChar(CR.g, CR.baju, CR.col), d, fr), -c.width * .05, -c.height * .12, c.width * 1.1, c.height * 1.1); } else x.drawImage(sprite(lookChar(CR.g, CR.baju, CR.col), d, fr), 0, 0, c.width, c.height);")
g("  d.globalCompositeOperation = 'source-over';\n  ctx.drawImage(dark, 0, 0);", "  d.globalCompositeOperation = 'source-over';\n  ctx.imageSmoothingEnabled = true; ctx.drawImage(dark, 0, 0); ctx.imageSmoothingEnabled = false;")
g("w = Math.round(cv.width * k), hh = Math.round(cv.height * k);", "w = Math.round(VW * k), hh = Math.round(VH * k);")
g("    l.appendChild(mbtn('💾 Simpan permainan', () => save(false)));",
  "    l.appendChild(mbtn('Tampilan: ' + (KARTUN ? 'Kartun' : 'Piksel klasik') + '<br><span class=\"note\">Kartun lebih halus. Piksel klasik lebih ringan untuk HP lama.</span>', () => { setLook(!KARTUN); renderMenu(); toast('Tampilan ' + (KARTUN ? 'kartun' : 'piksel klasik')); }));\n    l.appendChild(mbtn('💾 Simpan permainan', () => save(false)));")

# ---------- v5: Misi Guru ----------
g("  async function token(force) {\n    if (!force && st.idTok", "  let tokP = null;\n  function token(force) { if (!force && st.idTok && Date.now() < st.exp - 120000) return Promise.resolve(st.idTok); if (!tokP) tokP = token0(force).finally(() => { tokP = null; }); return tokP; }\n  async function token0(force) {\n    if (!force && st.idTok")
g("    ents, overlay, tab, raidHit, join, leave, openChat, closeChat, say: say2, parseCfg,",
  "    ents, overlay, tab, raidHit, join, leave, openChat, closeChat, say: say2, parseCfg, api: req, uid, cfg, ready, token,")
g("  const ch = [];\n  if (n.id === 'mida' || n.id === 'aminah')", "  const ch = [];\n  if (window.Kelas) Kelas.choices(n).forEach(c => ch.push(c));\n  if (n.id === 'mida' || n.id === 'aminah')")
g("function questGoal() {\n  const s = step(); if (!s) return null;", "function questGoal() {\n  const km = window.Kelas && Kelas.goal(); if (km) return km;\n  const s = step(); if (!s) return null;")
g("Math.round(ny) - cy, n.id === tgt) };", "Math.round(ny) - cy, n.id === tgt || !!(window.Kelas && Kelas.marks(n.id))) };")
g("  toast((first ? '📍 Tempat baru: ' : '📍 ') + MAPS[to].name);\n}", "  toast((first ? '📍 Tempat baru: ' : '📍 ') + MAPS[to].name);\n  if (window.Kelas) Kelas.arrive(to);\n}")
g("  if (window.Net) Net.gameStarted();\n}", "  if (window.Net) Net.gameStarted();\n  if (window.Kelas) Kelas.started();\n}")
g('   <button class="btn" data-tab="peta">Peta</button>', '   <button class="btn" data-tab="misi">Misi Guru</button>\n   <button class="btn" data-tab="peta">Peta</button>')
g("  } else if (mTab === 'bareng') {", "  } else if (mTab === 'misi') {\n    if (window.Kelas) Kelas.tab(B, add, list);\n  } else if (mTab === 'bareng') {")
g("""   <div class="foot">Tombol arah""", """   <button class="btn small" id="tGuru">👩‍🏫 Masuk Guru / Mudir ’Am</button>
   <div class="foot">Tombol arah""")
g('<div id="endScreen" class="overlay hidden">', """<div id="guru" class="overlay hidden">
 <div class="box panel">
  <div id="gTop"><h2 id="gHead">Guru</h2></div>
  <div id="gBody"></div>
 </div>
</div>

<div id="endScreen" class="overlay hidden">""")
g("/* landscape HP */", """/* panel guru (v5) */
#guru .box{width:min(820px,100%);max-height:100%;overflow:auto;padding:14px 18px}
#gHead{font-size:18px;color:#ffe9a8;margin-bottom:6px}
#gBody h3{font-size:14px;color:#ffe9a8;margin:12px 0 6px}
#gBody p{font-size:13px;line-height:1.5;margin-bottom:6px;color:#e3f3e8}
.gField{display:flex;flex-direction:column;gap:3px;margin:6px 0;font-size:13px;color:#ffe9a8;flex:1}
.gField input,.gField select,.gField textarea,.gSoal textarea,.gSoal input{width:100%;font:inherit;font-size:15px;padding:8px;border-radius:8px;border:2px solid #d9b44a;background:#0b2416;color:#fff;-webkit-user-select:text;user-select:text}
.gField textarea,.gSoal textarea{min-height:58px;resize:vertical}
.gSoal input{margin-top:5px;font-size:14px}.gSoal input.ok{border-color:#8ae697}
.gSoal .btn{margin-top:6px}
.gCard{border:1px solid rgba(217,180,74,.5);border-radius:9px;padding:8px 10px;margin:6px 0;background:rgba(0,0,0,.18)}
.gAct{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.gAct .btn{min-height:34px;padding:4px 10px;font-size:13px}
.btn.del{background:#7a2a22}
.gRow{margin-top:10px;flex-wrap:wrap}.gRow .btn{min-width:120px}
.gMsg{background:rgba(255,226,122,.15);border-left:3px solid #ffe27a;padding:6px 8px}
.gCode{font-family:monospace;font-size:14px!important;background:#0b2416;padding:8px;border-radius:6px;word-break:break-all;-webkit-user-select:text;user-select:text}
.gTab{width:100%;border-collapse:collapse;font-size:13px;margin:6px 0}
.gTab th,.gTab td{border:1px solid rgba(217,180,74,.4);padding:4px 6px;text-align:left}
.gTab th{background:#1d5a37;color:#ffe9a8}.gTab tr.belum td{color:#ffb3a8}
body[data-mode="guru"] #hud,body[data-mode="guru"] #touch{display:none}
#tGuru{font-size:13px;min-height:34px;padding:5px 12px;margin:8px auto 0;background:#2b3f5a;display:block}
/* landscape HP */""")
g('<div class="sub">Bab 1 sampai 15 · Pondok Pesantren & SMP-SMA NURUL HAYAH 4</div>', '<div class="sub">Bab 1 sampai 15 · Misi Guru · Pondok Pesantren & SMP-SMA NURUL HAYAH 4 · v6.0</div>')
# modul Kelas dipasang paling akhir
i = h.rindex('</script>'); h = h[:i] + kelas + '\n' + h[i:]
open(p, 'w', encoding='utf-8').write(h)
print('ok', len(h))
