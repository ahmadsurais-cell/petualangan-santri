# SantriQuest (Petualangan Santri)

Game petualangan RPG santri di Pondok Pesantren dan SMP-SMA NURUL HAYAH 4, Jl. Prabu Siliwangi No. 07, Cigedang, Luragung, Kuningan, Jawa Barat.

- **40 bab cerita (v7.0)**, termasuk event Rajab, Isra Mi'raj, Nisfu Sya'ban, Ramadhan, Lailatul Qadar, Zakat Fitrah, Idul Fitri, dan Idul Adha. Bonus 100 poin bila bab event ditamatkan di bulan Hijriah aslinya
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

**[⬇ Unduh SantriQuest_v7.3.apk](https://github.com/ahmadsurais-cell/petualangan-santri/raw/main/unduh/SantriQuest_v7.3.apk)**

Buka berkasnya di HP Android (5.0 ke atas). Izinkan "Instal aplikasi tidak dikenal" bila diminta.

Versi baru bisa dipasang langsung di atas versi lama tanpa uninstall, dan progres tetap tersimpan.

Untuk laptop, buka `index.html` di Chrome.

## Cara main bareng

1. Satu pemain tekan 🌐, pilih **Buat ruang baru**, lalu bagikan kodenya.
2. Teman tekan 🌐, ketik kode itu, lalu **Masuk ruang**.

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
| `tools/v7/` | Kode tambahan v7.0 dan v7.1 (Bab 16–40, kebun, kolam, bank soal, slot, cadar, tokoh baru) |
| `docs/` | Panduan guru dan pratinjau |

Kunci tanda tangan APK sengaja tidak disimpan di sini.

Dikembangkan oleh Ahmad Surais, S.Pd., guru Informatika SMP-SMA NURUL HAYAH 4.
Huruf Arab: Amiri (SIL Open Font License).
