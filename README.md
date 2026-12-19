# SantriQuest (Petualangan Santri)

Game petualangan RPG santri di Pondok Pesantren dan SMP-SMA NURUL HAYAH 4, Jl. Prabu Siliwangi No. 07, Cigedang, Luragung, Kuningan, Jawa Barat.

- **40 bab cerita (v7.0)**, termasuk event Rajab, Isra Mi'raj, Nisfu Sya'ban, Ramadhan, Lailatul Qadar, Zakat Fitrah, Idul Fitri, dan Idul Adha. Bonus 100 poin bila bab event ditamatkan di bulan Hijriah aslinya
- **v8.0 Peta baru:** Halaman Pondok dan Sekolah SMP-SMA jadi satu peta sesuai denah NURUL HAYAH 4 (23 gedung, nomor sama dengan denah)
- **v8.0 Gerak analog:** joystick di layar HP (atau WASD/panah), masuk dan keluar ruangan langsung tanpa layar loading
- **v8.0 Realtime:** semua santri otomatis masuk ruang umum **NUHA4** dan saling melihat bergerak halus (bisa dimatikan di Menu > Bareng)
- **v8.0 Mode Guru:** guru dan Mudir 'Am masuk ke dalam game dengan label emas: pengumuman, panggil santri ke titik kumpul, kuis kilat, beri poin, tertibkan pemain
- **v8.0 Panel Admin:** akun & peran guru, ruang online, pengumuman & setelan lobi, statistik
- **v7.3:** nama game menjadi SantriQuest (di HP dan layar judul); simpanan lama tetap aman
- **v7.2:** logo baru SantriQuest untuk ikon aplikasi dan ikon tab browser
- **v7.1:** Ustadzah Anita di Koperasi, Nada di Gedung Kelas Diniyah, dan pilihan cadar untuk santriwati (pembuat karakter dan Menu > Karakter)
- **Kebun dan kolam (v7.0):** menanam sayur dan pohon (harus disiram), memancing ikan
- **413 soal** dalam 3 tingkat (Mudah, Sedang, Menantang), Soal Tantangan EXP ×2 mulai Bab 11, waktu jawab bos bisa diatur (bawaan 45 detik)
- **Misi Guru (v6.0):** guru membuat misi dan soal untuk kelas tertentu, siswa mengerjakannya di dalam game, hasilnya bisa diunduh ke Excel
- **Mudir 'Am:** rekap semua misi, per guru, dan rata-rata nilai
- **Tampilan kartun (v6.0)**, bisa dikembalikan ke piksel klasik di Menu > Atur
- Mode **Main Bareng** daring lebih dari 2 pemain (server Firebase, wilayah Singapura)
- 3 slot simpanan: pilih slot lalu Lanjutkan, pindah cerita lewat Menu > Atur > Ganti slot
- Tampilan landscape, tombol layar untuk HP

## Unduh

**[⬇ Unduh SantriQuest_v8.0.apk](https://github.com/ahmadsurais-cell/petualangan-santri/raw/main/unduh/SantriQuest_v8.0.apk)**

Buka berkasnya di HP Android (5.0 ke atas). Izinkan "Instal aplikasi tidak dikenal" bila diminta.

Versi baru bisa dipasang langsung di atas versi lama tanpa uninstall, dan progres tetap tersimpan.

Untuk laptop, buka `index.html` di Chrome.

## Cara main bareng

- Sejak v8.0 semua santri otomatis masuk ruang umum **NUHA4** begitu game dimulai.
- Untuk ruang kelas sendiri: tekan 🌐, pilih **Buat ruang baru**, bagikan kodenya; teman mengetik kode itu lalu **Masuk ruang**.

## Mode Guru dan Panel Admin (v8.0)

1. Di layar judul tekan **Masuk Guru / Mudir 'Am**, masuk dengan email dan sandi.
2. **🎮 Masuk ke SantriQuest:** pilih Ustadz/Ustadzah dan kode ruang (bawaan NUHA4). Tombol 🎓 di layar membuka Panel Guru: pengumuman, panggil santri, kuis kilat (+10 poin), beri poin, dan keluarkan pemain.
3. **🛡 Panel Admin** (peran `admin` atau `mudir`): setujui guru yang mendaftar, ubah peran, pantau dan bersihkan ruang online, tulis pengumuman layar judul, lihat statistik.

**Wajib sekali saja:** salin isi `database.rules.json` ke Firebase Console > Realtime Database > Rules > Publish. Tanpa aturan v8, game tetap jalan tetapi fitur guru (label, pengumuman, kuis, poin) dan Panel Admin ditolak server.

Batas paket Spark: 100 sambungan serentak.

![Peta baru v8.0](docs/Pratinjau_Peta_v8.png)

![Main realtime v8.0](docs/Pratinjau_v8.png)

## SantriQuest 3D (persiapan)

Folder [`santriquest-3d/`](santriquest-3d/) berisi prototipe peta 3D yang sudah tersambung ke server yang sama: pemain 3D dan santri 2D saling terlihat di Halaman Pondok. Rancangan lengkap: [`santriquest-3d/RANCANGAN.md`](santriquest-3d/RANCANGAN.md).

## Misi Guru

- **Guru / Mudir 'Am:** di layar judul tekan **Masuk Guru / Mudir 'Am**. Akun dibuat admin sekolah di Firebase.
- **Siswa:** buka Menu > **Misi Guru**, pilih kelas, lalu ikuti panah kuning ke tokoh pemberi misi.
- Panduan lengkap: [`docs/Panduan_Guru_dan_Misi_v6.docx`](docs/Panduan_Guru_dan_Misi_v6.docx)

![Tokoh v7.0](docs/Pratinjau_Tokoh_v7.png)

![Kebun Pondok](docs/Pratinjau_Kebun_v7.png)

![Pilihan cadar, Ustadzah Anita, dan Nada](docs/Pratinjau_Cadar_Anita_Nada_v71.png)

## Isi repositori

| Berkas | Isi |
|---|---|
| `index.html` | Game lengkap dalam satu berkas |
| `database.rules.json` | Aturan keamanan Firebase Realtime Database |
| `unduh/` | APK siap pasang |
| `android/` | Pembungkus APK (WebView) dan skrip `build.sh` |
| `tools/v6/` | Kode tambahan v6.0 (Misi Guru, tampilan kartun) |
| `tools/v8/` | Peta baru (`gen_map.py` dari `layout_NURUL_HAYAH_4.json`), gerak analog, realtime, Mode Guru, Panel Admin, aturan server v8 |
| `santriquest-3d/` | Prototipe SantriQuest 3D dan rancangannya |
| `tools/v7/` | Kode tambahan v7.0 dan v7.1 (Bab 16–40, kebun, kolam, bank soal, slot, cadar, tokoh baru) |
| `docs/` | Panduan guru dan pratinjau |

Kunci tanda tangan APK sengaja tidak disimpan di sini.

Dikembangkan oleh Ahmad Surais, S.Pd., guru Informatika SMP-SMA NURUL HAYAH 4.
Huruf Arab: Amiri (SIL Open Font License).
