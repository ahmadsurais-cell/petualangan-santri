# Membuat santriquest-3d/index.html dari peta 3D + net3d.js
import sys
src, net, out = sys.argv[1:4]
s = open(src).read(); n = open(net).read()
def rep(a, b):
    global s
    assert s.count(a) >= 1, a
    s = s.replace(a, b, 1)
rep("// ---------- mulai ----------", n + "\n// ---------- mulai ----------")
rep("  renderer.render(scene, camera);\n  updateLabels();", "  NET3D.step(dt);\n  renderer.render(scene, camera);\n  updateLabels();")
rep("desiredCam(camPos, camLook);\nrequestAnimationFrame(tick);", "desiredCam(camPos, camLook);\nrequestAnimationFrame(tick);\nNET3D.start();")
rep("<title>SantriQuest · Peta NURUL HAYAH 4</title>", "<title>SantriQuest 3D (Prototipe) · NURUL HAYAH 4</title>")
rep("untuk menggeser dan memutar gedung.</li>", "untuk menggeser dan memutar gedung.</li>\n      <li><b>Main bareng:</b> santri dan ustadz yang sedang main SantriQuest 2D di Halaman Pondok (ruang NUHA4) muncul di sini secara langsung, dan Anda terlihat di layar mereka. Ganti ruang dengan <b>?ruang=KODE</b>, nama dengan <b>?nama=NamaAnda</b>.</li>")
open(out, 'w').write(s)
print('ok', len(s))
