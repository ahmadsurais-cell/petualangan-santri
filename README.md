# Petualangan Santri

Game petualangan RPG santri di Pondok Pesantren dan SMP-SMA NURUL HAYAH 4, Jl. Prabu Siliwangi No. 07, Cigedang, Luragung, Kuningan, Jawa Barat.

- 15 bab cerita, kuis bahasa Arab, adab, fikih, dan hafalan
- **Misi Guru (baru di v6.0):** guru membuat misi dan soal untuk kelas tertentu, siswa mengerjakannya di dalam game, hasilnya bisa diunduh ke Excel
- **Mudir 'Am:** rekap semua misi, per guru, dan rata-rata nilai
- **Tampilan kartun (v6.0)**, bisa dikembalikan ke piksel klasik di Menu > Atur
- Mode **Main Bareng** daring lebih dari 2 pemain (server Firebase, wilayah Singapura)
- 3 slot simpanan, semua bisa dihapus
- Tampilan landscape, tombol layar untuk HP

## Unduh

**[⬇ Unduh Petualangan_Santri_v6.0.apk](https://github.com/ahmadsurais-cell/petualangan-santri/raw/main/unduh/Petualangan_Santri_v6.0.apk)**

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

![Tokoh kartun](docs/Pratinjau_Tokoh_Kartun.png)

## Isi repositori

| Berkas | Isi |
|---|---|
| `index.html` | Game lengkap dalam satu berkas |
| `database.rules.json` | Aturan keamanan Firebase Realtime Database |
| `unduh/` | APK siap pasang |
| `android/` | Pembungkus APK (WebView) dan skrip `build.sh` |
| `tools/v6/` | Kode tambahan v6.0 (Misi Guru, tampilan kartun) |
| `docs/` | Panduan guru dan pratinjau |

Kunci tanda tangan APK sengaja tidak disimpan di sini.

Dikembangkan oleh Ahmad Surais, S.Pd., guru Informatika SMP-SMA NURUL HAYAH 4.
Huruf Arab: Amiri (SIL Open Font License).
