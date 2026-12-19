#!/usr/bin/env python3
"""Patch Petualangan Santri v7.0 -> v7.1. Usage: patch71.py in.html out.html"""
import sys, pathlib
src, dst = sys.argv[1], sys.argv[2]
T = pathlib.Path(__file__).parent
H = pathlib.Path(src).read_text(encoding='utf-8')
D = (T / 'v71_data.js').read_text(encoding='utf-8')
def R(old, new, cnt=1):
    global H
    n = H.count(old)
    if n != cnt: sys.exit(f'GAGAL ({n}x): {old[:90]!r}')
    H = H.replace(old, new)

R('\nconst step = () => G && G.ch < CH.length', '\n' + D + '\nconst step = () => G && G.ch < CH.length')
# cartoon: template dasar untuk varian cadar
R("const ch = CHARS[charKey] || CHARS.pm_baru, t = ch.t === 'gc' ? 'g' : ch.t,", "const ch = CHARS[charKey] || CHARS.pm_baru, t = ch.base || (ch.t === 'gc' ? 'g' : ch.t),")
# janggut tidak lagi berbentuk senyum lebar
R("    if (beard) sh(t === 'abi' ? '#e8e8e8' : pal.b, () => { x.moveTo(fx - (side ? 6 : 10), fy + 6); x.quadraticCurveTo(fx, fy + 17, fx + (side ? 9 : 10), fy + 6); x.quadraticCurveTo(fx, fy + 11, fx - (side ? 6 : 10), fy + 6); x.closePath(); });",
  "    if (beard) { const bl = side ? 6 : 11, br = side ? 9 : 11; sh(t === 'abi' ? '#e8e8e8' : pal.b, () => { x.moveTo(fx - bl, fy + 4); x.quadraticCurveTo(fx - bl + 1, fy + 16, fx + (side ? 2 : 0), fy + 17); x.quadraticCurveTo(fx + br - 1, fy + 16, fx + br, fy + 4); x.lineTo(fx + br - 2, fy + 5); x.quadraticCurveTo(fx + br - 3, fy + 10, fx + (side ? 2 : 0), fy + 10.5); x.quadraticCurveTo(fx - bl + 3, fy + 10, fx - bl + 2, fy + 5); x.closePath(); }, true); }")
# Abi Fakri tidak berjanggut
R("const beard = (t === 'u' && pal.b && pal.b !== pal.s) || t === 'abi';", "const beard = t === 'u' && pal.b && pal.b !== pal.s;")
# pemain bercadar
R("const playerChar = () => ", "const playerChar = () => cadarOf(playerChar0(), G.gender === 'f' && !!(G.look && G.look.cadar));\nconst playerChar0 = () => ")
# koperasi: Ustadzah Anita ikut melayani
H = H.replace("n.id === 'mida'", "isKop(n.id)")
R("Ada yang bisa Umi bantu?", "Ada yang bisa ${n.id === 'anita' ? 'Ustadzah' : 'Umi'} bantu?")
# pembuat karakter: pilihan cadar
R('   <div id="cBaju"></div>\n', '   <div id="cBaju"></div>\n   <label id="cCadarL">Cadar</label>\n   <div class="row2" id="cCadar"></div>\n')
R("  $('cInfo').textContent = `${CR.g === 'f' ? 'Santriwati' : 'Santri'} · ${bn} · ${nm}`;",
  "  const cd = $('cCadar'); cd.innerHTML = ''; $('cCadarL').classList.toggle('hidden', CR.g !== 'f'); cd.classList.toggle('hidden', CR.g !== 'f');\n"
  "  [[false, 'Tanpa cadar'], [true, '🧕 Bercadar']].forEach(([v, n]) => { const b = document.createElement('button'); b.className = 'btn' + (!!CR.cadar === v ? ' on' : ''); b.textContent = n; b.onclick = () => { Snd.sfx('select'); CR.cadar = v; renderCreator(); }; cd.appendChild(b); });\n"
  "  $('cInfo').textContent = `${CR.g === 'f' ? 'Santriwati' : 'Santri'} · ${bn}${CR.g === 'f' && CR.cadar ? ' · bercadar' : ''} · ${nm}`;")
R("x.drawImage(cartoon(lookChar(CR.g, CR.baju, CR.col), d, fr)", "x.drawImage(cartoon(cadarOf(lookChar(CR.g, CR.baju, CR.col), CR.g === 'f' && CR.cadar), d, fr)")
R("x.drawImage(sprite(lookChar(CR.g, CR.baju, CR.col), d, fr)", "x.drawImage(sprite(cadarOf(lookChar(CR.g, CR.baju, CR.col), CR.g === 'f' && CR.cadar), d, fr)")
R("newGame(name, CR.g, { col: CR.col, baju: CR.baju });", "newGame(name, CR.g, { col: CR.col, baju: CR.baju, cadar: CR.g === 'f' && !!CR.cadar });")
# Menu > Karakter: tombol cadar
R("    LOOK_BAJU[G.gender].forEach(([id, nmb]) => bw.appendChild(",
  "    if (G.gender === 'f') add('').appendChild(mbtn('🧕 Cadar: ' + (lk.cadar ? 'Ya' : 'Tidak') + '<br><span class=\"note\">Berlaku untuk semua pakaian santriwati. Tekan untuk mengganti.</span>', () => { lk.cadar = !lk.cadar; save(true); renderMenu(); toast(lk.cadar ? 'Memakai cadar' : 'Tanpa cadar'); }));\n"
  "    LOOK_BAJU[G.gender].forEach(([id, nmb]) => bw.appendChild(")
# versi
R("Misi Guru · SMP-SMA NURUL HAYAH 4 · v7.0", "Misi Guru · SMP-SMA NURUL HAYAH 4 · v7.1")
pathlib.Path(dst).write_text(H, encoding='utf-8')
print('OK', H.count("isKop(n.id)"), 'isKop')
