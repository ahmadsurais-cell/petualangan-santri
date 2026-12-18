# Menyesuaikan HTML asli untuk APK: huruf Arab tertanam, tombol Kembali, perbaikan keyboard HP
import base64,sys
h=open('tools/asli.html',encoding='utf-8').read()
def ganti(a,b,n=1):
    global h
    assert h.count(a)>=1,a
    h=h.replace(a,b) if n==0 else h.replace(a,b,n)
f=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
ganti('<style>\n','<style>\n@font-face{font-family:"AmiriApp";font-weight:400 700;src:url(data:font/woff2;base64,'+f+') format("woff2")}\n')
ganti('.arab{font-family:"Amiri"','.arab{font-family:"AmiriApp","Amiri"')
ganti('inset:0','top:0;right:0;bottom:0;left:0',0)
# frame pertama bisa bernilai waktu negatif -> game macet
ganti('const dt = Math.min(50, now - last)','const dt = clamp(now - last, 0, 50)')
# mengetik nama / tombol volume tidak boleh menyembunyikan tombol layar
ganti("  document.body.classList.remove('touch');\n  const inInput","  const inInput")
ganti("  const d = KEYDIR[e.key];\n  if (d) { e.preventDefault(); if (usesNav())","  const d = KEYDIR[e.key];\n  if (d || KEYA.has(e.key) || KEYB.has(e.key)) document.body.classList.remove('touch');\n  if (d) { e.preventDefault(); if (usesNav())")
ganti("showTitle(); syncSoundUI();","""// tombol Kembali & jeda dari Android
window.__androidBack = () => { if (mode === 'title') return 'keluar'; if (mode === 'end') $('eCont').click(); else pressB(); return 'ok'; };
window.__androidPause = () => { if (G && mode !== 'battle' && mode !== 'battlestart') save(true); };
showTitle(); syncSoundUI();""")
# ---- v1.1: ucapan sesuai tokoh & tata letak landscape ----
ganti("t: 'Jazakallahu khairan, {name}. Abi","t: (G.gender === 'f' ? 'Jazakillahu' : 'Jazakallahu') + ' khairan, {name}. Abi")
ganti("Laptop: panah/WASD berjalan, Z/Enter bicara, X/Esc menu.<br>HP: tombol arah dan A/B di layar.","Tombol arah: berjalan · A: bicara · B: menu")
ganti("const cols = parseInt(c.dataset.cols || '1', 10);","const gs = getComputedStyle(c); const cols = gs.display === 'grid' ? gs.gridTemplateColumns.split(' ').length : 1;")
ganti("</style>","""/* landscape HP */
@media (orientation:landscape) and (max-height:520px){
#title .box{width:min(760px,100%);display:grid;grid-template-columns:1fr 1.15fr;column-gap:24px;grid-template-rows:auto auto auto auto auto auto auto;align-items:center;padding:14px 20px}
#title h1{grid-column:1;grid-row:1/5;align-self:end;font-size:clamp(28px,5.4vw,44px)}
#title .sub{grid-column:1;grid-row:5;margin:10px 0 0;align-self:start}
#title .foot{grid-column:1;grid-row:6/8;margin-top:8px}
#title label,#title input,#tGender,#title .col{grid-column:2}
#title label:first-of-type{grid-row:1;margin-top:0}#tName{grid-row:2}#title label:last-of-type{grid-row:3}#tGender{grid-row:4}
#title .box>.col:not(#tContinue){grid-row:5;margin-top:10px}#tContinue{grid-row:6;margin-top:8px!important}
#title .btn{padding:8px 10px}
#menu .box{width:min(720px,100%);display:grid;grid-template-columns:1fr 1.2fr;column-gap:20px;grid-template-rows:auto auto 1fr;padding:14px 18px}
#menu h2{grid-column:1;margin-bottom:2px}#mStats,#mItems{grid-column:1;align-content:start}
#mBtns{grid-column:2;grid-row:1/4;margin-top:0;display:grid;grid-template-columns:1fr 1fr;align-content:start}
#mBtns .btn{font-size:14px;padding:8px}
#mHelp{grid-column:1/3}
#endScreen .box{width:min(620px,100%);padding:12px 18px}#endScreen p{margin:5px 0}
#bPanel{max-width:none;padding:8px 14px}
#bLog{min-height:40px;margin:6px 2px}
#bMenu{grid-template-columns:repeat(5,1fr)}#bMenu .btn{padding:8px 4px;font-size:14px}#bMenu .btn:last-child{grid-column:auto}
#qText{margin:4px 2px 7px}
#qOpts{grid-template-columns:1fr 1fr}#qOpts .btn{padding:6px 12px}
#bTop{left:auto;right:12px;transform:none;width:min(260px,40vw)}
#stat{width:160px}
#dpad{left:22px;bottom:16px}#abtns{right:22px;bottom:20px}
body.touch #dialog{left:184px;right:184px;min-height:92px;font-size:15.5px;line-height:1.45}
}
</style>""")
ganti('Math.round(w * .62 - ew / 2)','Math.round(w * (w > h ? .52 : .62) - ew / 2)')
open('assets/index.html','w',encoding='utf-8').write(h)
