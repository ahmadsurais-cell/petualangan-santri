# Rancangan SantriQuest 3D

Proyek lanjutan dari **SantriQuest 2D v8.0** untuk SMP-SMA NURUL HAYAH 4, Jl. Prabu Siliwangi No.07 Cigedang, Luragung, Kuningan, Jawa Barat 45581.
Prinsipnya: **satu peta, satu server, satu cerita**. Versi 3D bukan game terpisah, tetapi "jendela lain" ke dunia yang sama dengan versi 2D, sehingga santri yang memakai HP lama tetap bisa main 2D bersama teman yang main 3D.

## 1. Yang sudah ada (prototipe di folder ini)

| Berkas | Isi |
|---|---|
| `index.html` | Peta 3D low-poly (Three.js, satu file, tanpa instalasi) + modul `NET3D` untuk main bareng realtime dengan SantriQuest 2D |
| `layout_NURUL_HAYAH_4.json` | Tata letak gedung, jalan, pagar, kebun pisang, pohon. Sumber yang sama dipakai untuk membuat peta ubin 2D (`tools/v8/gen_map.py`) |

Sudah diuji dengan server tiruan Firebase: santri 2D di Halaman Pondok terlihat berjalan di peta 3D, dan pemain 3D terlihat di layar santri 2D.
Buka `index.html?ruang=NUHA4&nama=Rafi` untuk masuk ruang tertentu dengan nama sendiri.

## 2. Aturan bersama 2D ↔ 3D

**Koordinat.** 1 ubin 2D = 2 meter 3D.
- 2D → 3D: `X = (x + 0.5) × 2 − 96`, `Z = (y + 0.75) × 2 − 86`
- 3D → 2D: `x = (X + 96) / 2 − 0.5`, `y = (Z + 86) / 2 − 0.75`
- Peta 2D berukuran 96 × 86 ubin; utara = −Z = atas layar 2D.

**Peta.** `layout_NURUL_HAYAH_4.json` adalah sumber tunggal. Setiap perubahan gedung dibuat di file ini, lalu:
1. `python3 tools/v8/gen_map.py` membuat ulang peta ubin 2D (pintu, warp, jangkar NPC),
2. peta 3D membaca file yang sama.
Catatan: tombol *Ubah Tata Letak* di peta 3D bisa menggeser gedung. Hasilnya harus disalin kembali ke JSON ini supaya 2D dan 3D tidak berbeda.

**Server (Firebase RTDB `petualangan-santri`, REST + SSE, tanpa SDK).**
- `ruang/{kode}/pemain/{uid}`: `{n, s, m, x, y, d, lv, b, t, r?}`. Peta 3D memakai `m = "halaman"` dan `x, y` desimal (satuan ubin), sama persis dengan 2D v8.0. `r` hanya untuk guru/mudir/admin dan diperiksa aturan server.
- `ruang/{kode}/obrolan`, `umum`, `kuis`, `jawab`, `hadiah`, `blok`: sudah dipakai Mode Guru 2D. Versi 3D cukup membaca node yang sama.
- Kirim posisi paling cepat tiap 160 ms dan hanya bila berubah. Batas Spark = 100 sambungan serentak per database.
- Login santri = Anonim; guru/mudir/admin = Email/Password dengan peran di `/peran/{uid}`. **Jangan nyalakan App Check** (memblokir REST).

**Ruang dalam (interior).** 2D memakai warp tanpa layar loading. 3D mengikuti: pintu gedung = pemicu, interior dimuat di latar belakang saat pemain mendekat (jarak < 12 m), lalu kamera masuk tanpa layar hitam. `m` diisi id peta 2D yang sama (`masjid`, `kelasSmp`, `koperasi`, dst.) supaya pemain 2D dan 3D bertemu di ruangan yang sama.

## 3. Peran di dalam game

| Peran | Masuk lewat | Kemampuan di 3D (target) |
|---|---|---|
| Santri | Anonim | Jalan, bab cerita, misi guru, kebun & kolam, mabar |
| Guru / Ustadz(ah) | Email + peran `guru` | Tokoh berlabel emas, pengumuman, panggil santri ke titik, kuis kilat, beri poin, tertibkan |
| Mudir 'Am | Email + peran `mudir` | Semua kemampuan guru + statistik pondok |
| Admin | Email + peran `admin` | Panel Admin (akun & peran, ruang online, pengumuman, setelan) |

## 4. Tahapan kerja

1. **Fondasi (selesai di prototipe):** peta 3D, gerak joystick/WASD, kamera 3/4, peta mini, mabar posisi dengan 2D.
2. **Tokoh & aset:** ganti tokoh kotak dengan model `.glb` low-poly (santri koko/sarung, santriwati gamis/kerudung/cadar, ustadz, ustadzah), animasi jalan/diam/lambai. Target < 3 MB total agar ringan di HP.
3. **Interior & pintu tanpa loading:** masjid, kelas SMP/SMA, lab, kantor guru, kedai & koperasi, Data Center, asrama (putra/putri dibatasi sesuai jenis kelamin seperti di 2D).
4. **Cerita & misi:** pakai data `CH` (Bab 1–40), `NPCS`, soal, dan misi guru dari 2D tanpa ditulis ulang; posisi diubah dengan rumus koordinat di atas.
5. **Mode Guru 3D:** label emas, pengumuman melayang, penanda titik kumpul, jendela kuis.
6. **Kebun & kolam 3D**, event Hijriah, bos bab.
7. **APK 3D:** pembungkus WebView yang sama (id paket baru, misalnya `id.nurulhayah4.santriquest3d`) dengan kunci tanda tangan yang sama. Kunci tidak pernah diunggah ke GitHub.

## 5. Syarat perangkat

WebGL 1, RAM ≥ 3 GB, Android 8 ke atas. HP yang lebih lemah tetap memakai SantriQuest 2D, dan tetap bisa main bareng.
