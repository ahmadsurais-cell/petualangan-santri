/* ================= v7.0: TOKOH BARU, BARANG, MUSUH, BAB 16 SAMPAI 40 ================= */
/* ---- tokoh baru ---- */
(function () {
  const cp = t => JSON.parse(JSON.stringify(t));
  // kerudung panjang + cadar (penutup wajah di bawah mata)
  const gc = cp(TPL.g);
  gc.down[6] = R(2, 'JjjjjjjjjJ'); gc.down[7] = R(2, 'JjjjjjjjjJ'); gc.down[8] = R(2, 'JJjjjjjjJJ');
  gc.side[6] = R(2, 'JJJjjjjjjJ'); gc.side[7] = R(2, 'JJJjjjjjjJ'); gc.side[8] = R(2, 'JJJJjjjjJJ');
  TPL.gc = gc;
})();
Object.assign(CHARS, {
  aminah: { t: 'gc', cadar: true, pal: Object.assign({}, NOG, { J: '#1f1f1f', j: '#3a3a3a', R: '#1f1f1f' }) },
  jihan: { t: 'g', pal: Object.assign({}, NOG, { J: '#8e24aa', j: '#6a1b9a', R: '#4a148c' }) },
  rika: { t: 'g', pal: { J: '#00838f', j: '#006064', R: '#263238', g: '#2b2b2b' } },
  lutfi: { t: 'm', pal: { H: '#ffffff', h: '#dddddd', C: '#f4f4f4', w: '#2e7d32', R: '#2e7d32' } },
  haikal: { t: 'm', pal: { H: '#1f1f1f', C: '#37474f', w: '#ffb300', R: '#263238' } },
  akmal: { t: 'm', pal: { H: '#2b2b2b', C: '#2f7fd6', w: '#ffffff', R: '#2a3b5a' } },
  rakha: { t: 'm', pal: { H: '#3a2a1a', C: '#00897b', w: '#b2dfdb', R: '#33333a' } },
  nilam: { t: 'f', pal: { J: '#43a047', j: '#2e7d32', R: '#1b5e20' } }
});
NPCS.push(
  { id: 'jihan', map: 'guru', x: 12, y: 6, dir: 'down', ch: 'jihan', name: 'Bu Jihan', role: 'Bendahara Keuangan', subj: 'mtk', r: 1 },
  { id: 'rika', map: 'guru', x: 14, y: 5, dir: 'left', ch: 'rika', name: 'Bu Rika', role: 'Bendahara Keuangan', subj: 'mtk', r: 1 },
  { id: 'lutfi', map: 'halaman', x: 8, y: 20, dir: 'down', ch: 'lutfi', name: 'Lutfi AB', role: 'OSPEN Kesehatan', subj: 'ipa' },
  { id: 'haikal', map: 'halaman', x: 24, y: 36, dir: 'down', ch: 'haikal', name: 'Haikal', role: 'OSPEN Keamanan', subj: 'pkn' },
  { id: 'akmal', map: 'kelas', x: 14, y: 4, dir: 'left', ch: 'akmal', name: 'Akmal', role: 'OSPEN Bahasa', subj: 'arab', r: 1 },
  { id: 'rakha', map: 'kelas', x: 1, y: 5, dir: 'right', ch: 'rakha', name: 'Rakha', role: 'OSPEN Bahasa', subj: 'ing', r: 1 },
  { id: 'nilam', map: 'halaman', x: 9, y: 29, dir: 'down', ch: 'nilam', name: 'Nilam', role: 'OSPEN Kebersihan', subj: 'ipa' }
);
Object.assign(IDLE, {
  jihan: ['Setiap rupiah uang pondok dicatat dengan rapi. Amanah itu berat, Nak.', 'Belanja sesuai kebutuhan, bukan sesuai keinginan.'],
  rika: ['Laporan keuangan harus jujur dan bisa diperiksa siapa saja.', 'Infaq sedikit tapi rutin lebih baik daripada banyak tapi sekali.'],
  lutfi: ['Sudah minum air putih hari ini? Minimal delapan gelas, ya.', 'Kalau sakit, jangan memaksakan diri. Lapor ke bagian kesehatan.'],
  haikal: ['Keamanan pondok tanggung jawab bersama. Kunci lemarimu, ya.', 'Keluar pondok harus izin pengasuh. Itu aturan demi keselamatan.'],
  akmal: ['Ayo bicara bahasa Arab hari ini: kaifa ḥāluka? Bagaimana kabarmu?', 'Mufrodat hari ini: ṣaumun artinya puasa.'],
  rakha: ['Let\'s speak English! Practice makes perfect.', 'Today\'s vocabulary: diligent means rajin.'],
  nilam: ['Pilah sampah: organik untuk kompos kebun, anorganik ke bank sampah.', 'Kebun yang bersih membuat tanaman tumbuh subur.']
});
// mata pelajaran baru dan guru latihannya (beberapa guru bisa lebih dari satu, dipisah |)
Object.assign(SUBJ_NAME, { arab: 'Bahasa Arab', fiqih: 'Fiqih', sirah: 'Sejarah Islam', tajwid: 'Tajwid', info: 'Informatika' });
NPC('uahmad').subj = 'info'; NPC('farhan').subj = 'info';
NPC('abi').subj = 'aswaja|sirah'; NPC('saeful').subj = 'aswaja|tajwid';
NPC('iftitah').subj = 'fiqih'; NPC('juned').subj = 'fiqih'; NPC('aisyah').subj = 'sirah|fiqih'; NPC('acep').subj = 'sirah|fiqih';
NPC('naysiwa').subj = 'ing|arab';
PLACE_INFO.halaman = 'Pusat pondok, Lutfi, Nilam, Haikal'; PLACE_INFO.kelas = 'Naysiwa, Akmal, Rakha'; PLACE_INFO.guru = 'Pak Umar, Bu Habibah, Bu Jihan, Bu Rika';
PLACE_INFO.kebun = 'Petak sayur, pohon, kolam ikan'; PLACE_INFO.makan = 'Makan bersama, kantin Aminah';

/* ---- barang baru: hasil kebun, ikan, ketupat ---- */
Object.assign(CONS, {
  kangkung: { name: 'Kangkung', heal: 20, price: 8, ico: '🥬' },
  tomat: { name: 'Tomat', heal: 25, price: 10, ico: '🍅' },
  cabai: { name: 'Cabai', buff: 3, price: 12, ico: '🌶️' },
  mangga: { name: 'Mangga', heal: 60, price: 20, ico: '🥭' },
  jambu: { name: 'Jambu', heal: 45, price: 16, ico: '🍐' },
  alpukat: { name: 'Alpukat', heal: 80, price: 26, ico: '🥑' },
  nila: { name: 'Nila Bakar', heal: 30, price: 12, ico: '🐟' },
  mujair: { name: 'Mujair Goreng', heal: 30, price: 12, ico: '🐟' },
  lele: { name: 'Lele Goreng', heal: 40, price: 16, ico: '🐟' },
  mas: { name: 'Ikan Mas Bakar', heal: 50, price: 22, ico: '🐠' },
  gurame: { name: 'Gurame Bakar', heal: 70, price: 30, ico: '🐠' },
  ketupat: { name: 'Ketupat Lebaran', heal: 70, price: 20, ico: '🍙' }
});
Object.assign(QNAME, {
  denah: 'Lembar Denah Pondok', spanduk: 'Kain Spanduk Rajab', penaKhat: 'Pena Khat', tinta: 'Botol Tinta', kertas: 'Kertas Kaligrafi',
  jam: 'Jam Masjid', yasin: 'Buku Yasin', sajadahK: 'Sajadah Masjid', bukuKas: 'Buku Kas', kentongan: 'Kentongan Sahur', mushafJuz: 'Mushaf',
  pelita: "Pelita I'tikaf", berasZakat: 'Karung Beras Zakat', butirTasbih: 'Butir Tasbih', obor: 'Obor Takbiran', kue: 'Toples Kue Lebaran',
  lembarKisah: 'Lembar Kisah Nabi Ibrahim', piala: 'Piala Haflah', joran: 'Joran Pancing'
});
Object.assign(ITEMSPR, {
  denah: spr16(x => { P(x, 2, 3, 12, 11, '#2b1d14'); P(x, 3, 4, 10, 9, '#f5ecd0'); P(x, 4, 6, 3, 2, '#43a047'); P(x, 9, 5, 3, 3, '#1e88e5'); P(x, 5, 10, 6, 1, '#c62828'); P(x, 7, 8, 1, 3, '#c62828'); }),
  spanduk: spr16(x => { P(x, 2, 5, 12, 6, '#2b1d14'); P(x, 3, 6, 10, 4, '#2e7d32'); P(x, 5, 7, 6, 1, '#ffe27a'); P(x, 1, 4, 2, 8, '#8a5a32'); P(x, 13, 4, 2, 8, '#8a5a32'); }),
  penaKhat: spr16(x => { P(x, 3, 11, 2, 2, '#2b1d14'); for (let i = 0; i < 8; i++) P(x, 4 + i, 10 - i, 2, 2, i < 2 ? '#2b2b2b' : '#c9a46a'); }),
  tinta: spr16(x => { P(x, 6, 3, 4, 2, '#2b1d14'); P(x, 4, 5, 8, 9, '#2b1d14'); P(x, 5, 6, 6, 7, '#1a237e'); P(x, 6, 7, 1, 3, '#5c6bc0'); }),
  kertas: spr16(x => { P(x, 3, 2, 10, 12, '#2b1d14'); P(x, 4, 3, 8, 10, '#fff6d6'); P(x, 5, 6, 6, 1, '#2b2b2b'); P(x, 6, 8, 5, 1, '#2b2b2b'); P(x, 9, 5, 1, 2, '#2b2b2b'); }),
  yasin: kitabSprite('#1b5e20'), mushafJuz: kitabSprite('#0d47a1'),
  sajadahK: spr16(x => { P(x, 3, 2, 10, 12, '#2b1d14'); P(x, 4, 3, 8, 10, '#b71c1c'); P(x, 6, 4, 4, 3, '#ffd54a'); P(x, 5, 9, 6, 1, '#ffd54a'); }),
  kentongan: spr16(x => { P(x, 5, 1, 6, 14, '#2b1d14'); P(x, 6, 2, 4, 12, '#a1662f'); P(x, 7, 5, 2, 6, '#3e2a16'); P(x, 11, 12, 4, 2, '#8a5a32'); }),
  pelita: spr16(x => { P(x, 4, 9, 8, 4, '#2b1d14'); P(x, 5, 10, 6, 2, '#c9a227'); P(x, 7, 5, 2, 4, '#ff8f00'); P(x, 7, 3, 2, 2, '#ffe27a'); }),
  berasZakat: spr16(x => { P(x, 3, 3, 10, 11, '#2b1d14'); P(x, 4, 4, 8, 9, '#efe6cf'); P(x, 6, 3, 4, 1, '#8a5a32'); P(x, 5, 8, 6, 2, '#43a047'); }),
  obor: spr16(x => { P(x, 7, 6, 2, 9, '#8a5a32'); P(x, 6, 5, 4, 2, '#2b1d14'); circ(x, 8, 3, 2, '#ff6f00'); P(x, 7, 2, 2, 2, '#ffe27a'); }),
  kue: spr16(x => { P(x, 4, 3, 8, 2, '#c62828'); P(x, 3, 5, 10, 9, '#2b1d14'); P(x, 4, 6, 8, 7, '#e3f2fd'); circ(x, 6, 9, 1, '#d4a24a'); circ(x, 10, 10, 1, '#d4a24a'); circ(x, 8, 8, 1, '#d4a24a'); }),
  piala: spr16(x => { P(x, 4, 2, 8, 6, '#2b1d14'); P(x, 5, 3, 6, 4, '#ffd54a'); P(x, 2, 3, 2, 3, '#ffd54a'); P(x, 12, 3, 2, 3, '#ffd54a'); P(x, 7, 8, 2, 3, '#c9a227'); P(x, 4, 11, 8, 3, '#2b1d14'); P(x, 5, 12, 6, 1, '#8a5a32'); })
});
EQUIP.peci = { name: 'Peci Hitam Haikal', desc: 'Adab +4', def: 4 };
EQUIP.kalam = { name: 'Pena Kalam Emas', desc: 'Ilmu +4', atk: 4 };
ITEMS.push(
  { id: 'e7', map: 'kebun', x: 1, y: 24, kind: 'equip', what: 'peci' },
  { id: 'e8', map: 'sekolah', x: 1, y: 1, kind: 'equip', what: 'kalam' }
);

/* ---- musuh baru ---- */
Object.assign(ENEMY, {
  ulat: mon('Ulat Kebun', 80, 25, 8, 42, 12, 23, ['#7cb342', '#558b2f', '#c5e1a5'], 'normal', 'antenna', ['Daun-daun ini enak, krauk krauk!', 'Tanamanmu jadi santapanku!'], ['Ulat Kebun menggerogoti daun!', 'Ulat Kebun melilit batang!']),
  serakah: mon('Si Serakah', 84, 26, 9, 44, 13, 24, ['#c9a227', '#8a6a10', '#ffe27a'], 'angry', 'crown', ['Semua ikan untukku!', 'Ambil sebanyak-banyaknya, jangan sisakan!'], ['Si Serakah merebut bagianmu!', 'Si Serakah memenuhi kantongnya!']),
  riya: mon('Si Riya', 88, 27, 9, 46, 13, 25, ['#ffb74d', '#f57c00', '#ffe0b2'], 'glow', 'cards', ['Ibadah biar dilihat orang saja!', 'Pamerkan amalmu, biar dipuji!'], ['Si Riya memamerkan diri!', 'Si Riya mencari pujian!']),
  ghibah: mon('Si Ghibah', 92, 28, 10, 48, 14, 26, ['#ba68c8', '#8e24aa', '#e1bee7'], 'dizzy', 'phone', ['Eh, sudah dengar kabar tentang si itu?', 'Ngomongin teman itu seru, lho!'], ['Si Ghibah membisikkan gosip!', 'Si Ghibah menyebar kabar burung!']),
  lengah: mon('Si Lengah', 96, 29, 10, 50, 14, 27, ['#90a4ae', '#607d8b', '#cfd8dc'], 'sleepy', 'clock', ['Shalat nanti saja, masih lama!', 'Adzan? Ah, sebentar lagi...'], ['Si Lengah memutar jam masjid!', 'Si Lengah membuatmu menunda!']),
  dendam: mon('Si Dendam', 100, 30, 11, 52, 15, 28, ['#e53935', '#b71c1c', '#ef9a9a'], 'angry', 'antenna', ['Jangan maafkan dia!', 'Balas saja perbuatannya!'], ['Si Dendam membakar amarah!', 'Si Dendam mengungkit kesalahan lama!']),
  boros: mon('Si Boros', 104, 31, 11, 54, 15, 29, ['#fdd835', '#f9a825', '#fff59d'], 'normal', 'cards', ['Beli saja semuanya, uang kas masih banyak!', 'Hemat itu kuno!'], ['Si Boros menghamburkan uang!', 'Si Boros merobek catatan kas!']),
  lapar: mon('Si Lapar Haus', 108, 32, 12, 56, 16, 30, ['#ff8a65', '#e64a19', '#ffccbc'], 'dizzy', '', ['Haus, ya? Minum sedikit saja, tidak ada yang lihat...', 'Batalkan saja puasamu!'], ['Si Lapar Haus memamerkan es teh!', 'Si Lapar Haus menggoda dengan gorengan!']),
  amarah: mon('Si Amarah', 116, 34, 13, 60, 17, 32, ['#d32f2f', '#8e0000', '#ff8a80'], 'angry', 'wisp', ['Marah saja! Puasa itu bikin kesal!', 'Bentak saja temanmu!'], ['Si Amarah meledak-ledak!', 'Si Amarah memanaskan hatimu!']),
  mubazir: mon('Si Mubazir', 120, 35, 13, 62, 17, 33, ['#8d6e63', '#5d4037', '#d7ccc8'], 'normal', 'trash', ['Makanan sisa? Buang saja!', 'Ambil banyak-banyak, tidak habis juga tidak apa-apa.'], ['Si Mubazir membuang makanan!', 'Si Mubazir menumpahkan air!']),
  kikir: mon('Si Kikir', 128, 37, 14, 66, 18, 35, ['#26a69a', '#00796b', '#b2dfdb'], 'glow', 'crown', ['Berbagi? Nanti hartaku berkurang!', 'Simpan saja semuanya untuk diri sendiri!'], ['Si Kikir menggenggam erat hartanya!', 'Si Kikir menolak berbagi!'])
});
Object.assign(ENEMY, {
  rajaGengsi: boss('Raja Gengsi', 560, 44, 17, 260, 105, ['#ef6c00', '#bf360c', '#ffcc80'], 'angry', 'crown cape', 'jurus Dada Tinggi', ['Membimbing adik kelas? Gengsi, dong! Aku kan senior!'], ['Raja Gengsi membuang muka!', 'Raja Gengsi menolak menyapa!']),
  ulatRaksasa: boss('Ulat Raksasa', 600, 46, 18, 270, 110, ['#689f38', '#33691e', '#dcedc8'], 'angry', 'crownD antenna', 'jurus Gerogot Sapu Jagat', ['Kebun ini milikku! Semua daun akan kumakan!'], ['Ulat Raksasa menggerogoti tanaman!', 'Ulat Raksasa menyemburkan benang sutra!'], { weak: 'kuis' }),
  rajaSerakah: boss('Raja Serakah', 640, 48, 19, 280, 115, ['#c9a227', '#8a6a10', '#ffe27a'], 'glow', 'crown cape', 'jurus Jaring Kuras', ['Semua ikan di kolam ini akan kukuras habis!'], ['Raja Serakah menebar jaring besar!', 'Raja Serakah mengeruk isi kolam!']),
  rajaLalai: boss('Raja Lalai', 700, 50, 20, 300, 120, ['#78909c', '#455a64', '#cfd8dc'], 'sleepy', 'crown clock', 'jurus Nanti Saja', ['Shalat di awal waktu? Nanti saja, nanti saja...'], ['Raja Lalai memperlambat jam!', 'Raja Lalai meniupkan rasa malas!'], { resist: 'dzikir' }),
  rajaDendam: boss('Raja Dendam', 740, 52, 21, 310, 125, ['#c62828', '#7f0000', '#ff8a80'], 'angry', 'crownD wisp', 'jurus Bara Benci', ['Jangan saling memaafkan! Simpan dendam sampai kapan pun!'], ['Raja Dendam membakar hati!', 'Raja Dendam mengungkit kesalahan lama!']),
  rajaBoros: boss('Raja Boros', 780, 54, 22, 320, 130, ['#f9a825', '#c17900', '#fff176'], 'dizzy', 'crown cards', 'jurus Hujan Belanja', ['Uang kas Ramadhan? Habiskan saja untuk jajan!'], ['Raja Boros menghamburkan koin!', 'Raja Boros merobek anggaran!'], { weak: 'kuis' }),
  rajaTerlelap: boss('Raja Terlelap', 820, 56, 23, 330, 140, ['#3949ab', '#1a237e', '#9fa8da'], 'sleepy', 'crown wisp', "jurus Bantal Sepuluh Malam", ["I'tikaf? Tidur saja! Lailatul Qadar biar lewat!"], ['Raja Terlelap menebar kantuk!', 'Raja Terlelap meniup lilin-lilin!']),
  rajaNafsu: boss('Raja Hawa Nafsu', 900, 58, 24, 420, 200, ['#4a148c', '#260058', '#b388ff'], 'glow', 'crown cape wisp', 'jurus Seribu Keinginan', ['Akulah keinginan yang tidak pernah puas! Puasamu akan kubatalkan!'], ['Raja Hawa Nafsu membisikkan seribu keinginan!', 'Raja Hawa Nafsu memanggil rasa lapar dan marah!'], { heal: true, healMsg: 'menuruti seribu keinginan' }),
  rajaMaluS: boss('Raja Malu', 940, 60, 25, 430, 180, ['#f06292', '#c2185b', '#f8bbd0'], 'dizzy', 'crownD', 'jurus Pintu Tertutup', ['Silaturahmi? Malu, ah! Diam di kamar saja!'], ['Raja Malu menutup semua pintu!', 'Raja Malu membuatmu enggan menyapa!']),
  rajaKikir: boss('Raja Kikir', 1100, 64, 27, 600, 300, ['#00695c', '#003d33', '#80cbc4'], 'glow', 'crown cape wisp antenna', 'jurus Genggaman Besi', ['Akulah Raja Kikir, raja dari semua sifat buruk yang tersisa! Tidak ada yang boleh berbagi!'], ['Raja Kikir menggenggam semua harta!', 'Raja Kikir memanggil Si Serakah dan Si Boros!', 'Raja Kikir berseru: "Simpan untuk dirimu sendiri!"'], { heal: true, healMsg: 'menimbun harta dan kekuatannya' })
});
POOLS.push(
  ['contek', 'gengsi', 'gengsi', 'serakah'], ['gengsi', 'ulat', 'ulat', 'serakah'], ['ulat', 'serakah', 'serakah', 'riya'],
  ['serakah', 'riya', 'riya', 'ghibah'], ['riya', 'ghibah', 'ghibah'], ['riya', 'ghibah', 'lengah'], ['ghibah', 'lengah', 'lengah'],
  ['lengah', 'ghibah', 'dendam'], ['ghibah', 'dendam', 'dendam'], ['dendam', 'boros', 'boros'], ['dendam', 'boros', 'boros', 'lapar'],
  ['boros', 'lapar', 'lapar'], ['lapar', 'lapar', 'amarah'], ['lapar', 'amarah', 'boros'], ['lapar', 'amarah', 'amarah'], ['amarah', 'lapar', 'mubazir'],
  ['amarah', 'mubazir', 'lapar'], ['amarah', 'amarah', 'mubazir'], ['mubazir', 'mubazir', 'amarah'], ['mubazir', 'kikir', 'amarah'], ['mubazir', 'kikir', 'kikir'],
  ['kikir', 'mubazir', 'serakah'], ['kikir', 'kikir', 'boros'], ['kikir', 'kikir', 'mubazir', 'serakah'], ['kikir', 'amarah', 'mubazir', 'boros', 'serakah']
);
SKINS.push(
  { id: 'ramadhan', name: 'Busana Ramadhan', req: { bab: 33 }, bonus: 'Ilmu +3, Semangat +20, Istighfar memulihkan 20.', m: { H: '#ffffff', h: '#e0e0e0', C: '#1b5e20', w: '#ffd54a', R: '#f4f4f4' }, f: { J: '#1b5e20', j: '#ffd54a', R: '#f4f4f4' } },
  { id: 'lebaran', name: 'Baju Lebaran', req: { bab: 35 }, bonus: 'Adab +4, Jawab Soal +20%.', m: { H: '#1f1f1f', C: '#f4f4f4', w: '#c9a227', R: '#1f1f1f' }, f: { J: '#f8e1ea', j: '#c9a227', R: '#7b1f4a' } },
  { id: 'paripurna', name: 'Santri Paripurna', req: { bab: 40, lvl: 45 }, bonus: 'Ilmu +6, Adab +6, Semangat +30, Jawab Soal +30%.', m: { H: '#ffffff', h: '#ffd54a', C: '#0d47a1', w: '#ffd54a', R: '#ffffff' }, f: { J: '#0d47a1', j: '#ffd54a', R: '#ffffff' } }
);
SKINS.slice(-3).forEach(s => { CHARS['pm_' + s.id] = { t: 'm', pal: s.m }; CHARS['pf_' + s.id] = { t: 'f', pal: s.f }; });
Object.assign(SKIN_BON, { ramadhan: { atk: 3, hp: 20, istig: 20 }, lebaran: { def: 4, quiz: .2 }, paripurna: { atk: 6, def: 6, hp: 30, quiz: .3 } });

/* ---- barang misi Bab 16-40 ---- q = [bab-1, langkah] ---- */
ITEMS.push(
  { id: 'denah1', map: 'halaman', x: 12, y: 33, kind: 'quest', what: 'denah', q: [15, 2], guard: 'gengsi' },
  { id: 'denah2', map: 'sekolah', x: 44, y: 30, kind: 'quest', what: 'denah', q: [15, 2], guard: 'gengsi' },
  { id: 'denah3', map: 'kebun', x: 6, y: 8, kind: 'quest', what: 'denah', q: [15, 2], guard: 'serakah' },
  { id: 'denah4', map: 'halaman', x: 50, y: 33, kind: 'quest', what: 'denah', q: [15, 2], guard: 'gengsi' },
  { id: 'spanduk1', map: 'halaman', x: 4, y: 14, kind: 'quest', what: 'spanduk', q: [18, 2], guard: 'riya' },
  { id: 'spanduk2', map: 'sekolah', x: 58, y: 34, kind: 'quest', what: 'spanduk', q: [18, 2], guard: 'riya' },
  { id: 'spanduk3', map: 'kebun', x: 30, y: 20, kind: 'quest', what: 'spanduk', q: [18, 2], guard: 'riya' },
  { id: 'penaKhat', map: 'lab', x: 14, y: 7, kind: 'quest', what: 'penaKhat', q: [20, 1], guard: 'ghibah' },
  { id: 'tinta', map: 'kebun', x: 13, y: 21, kind: 'quest', what: 'tinta', q: [20, 1], guard: 'ghibah' },
  { id: 'kertas', map: 'koperasi', x: 9, y: 7, kind: 'quest', what: 'kertas', q: [20, 1], guard: 'ghibah' },
  { id: 'yasin1', map: 'halaman', x: 48, y: 14, kind: 'quest', what: 'yasin', q: [22, 2], guard: 'ghibah' },
  { id: 'yasin2', map: 'kebun', x: 24, y: 9, kind: 'quest', what: 'yasin', q: [22, 2], guard: 'lengah' },
  { id: 'yasin3', map: 'halaman', x: 20, y: 31, kind: 'quest', what: 'yasin', q: [22, 2], guard: 'lengah' },
  { id: 'sajadahK1', map: 'halaman', x: 45, y: 35, kind: 'quest', what: 'sajadahK', q: [24, 2], guard: 'boros' },
  { id: 'sajadahK2', map: 'kebun', x: 3, y: 20, kind: 'quest', what: 'sajadahK', q: [24, 2], guard: 'dendam' },
  { id: 'sajadahK3', map: 'sekolah', x: 15, y: 40, kind: 'quest', what: 'sajadahK', q: [24, 2], guard: 'boros' },
  { id: 'sajadahK4', map: 'masjid', x: 15, y: 9, kind: 'quest', what: 'sajadahK', q: [24, 2] },
  { id: 'kentongan1', map: 'halaman', x: 10, y: 12, kind: 'quest', what: 'kentongan', q: [26, 1], guard: 'lapar' },
  { id: 'kentongan2', map: 'halaman', x: 52, y: 12, kind: 'quest', what: 'kentongan', q: [26, 1], guard: 'lapar' },
  { id: 'kentongan3', map: 'kebun', x: 22, y: 3, kind: 'quest', what: 'kentongan', q: [26, 1], guard: 'lapar' },
  { id: 'kentongan4', map: 'halaman', x: 4, y: 35, kind: 'quest', what: 'kentongan', q: [26, 1], guard: 'lapar' },
  { id: 'mushaf1', map: 'kebun', x: 9, y: 22, kind: 'quest', what: 'mushafJuz', q: [27, 3], guard: 'lapar' },
  { id: 'mushaf2', map: 'halaman', x: 51, y: 31, kind: 'quest', what: 'mushafJuz', q: [27, 3], guard: 'lapar' },
  { id: 'mushaf3', map: 'sekolah', x: 60, y: 8, kind: 'quest', what: 'mushafJuz', q: [27, 3], guard: 'amarah' },
  { id: 'pelita1', map: 'halaman', x: 7, y: 15, kind: 'quest', what: 'pelita', q: [30, 2], guard: 'amarah' },
  { id: 'pelita2', map: 'halaman', x: 47, y: 15, kind: 'quest', what: 'pelita', q: [30, 2], guard: 'amarah' },
  { id: 'pelita3', map: 'kebun', x: 28, y: 22, kind: 'quest', what: 'pelita', q: [30, 2], guard: 'lapar' },
  { id: 'pelita4', map: 'kebun', x: 5, y: 3, kind: 'quest', what: 'pelita', q: [30, 2], guard: 'amarah' },
  { id: 'beras1', map: 'halaman', x: 17, y: 34, kind: 'quest', what: 'berasZakat', q: [31, 3], guard: 'kikir' },
  { id: 'beras2', map: 'sekolah', x: 50, y: 38, kind: 'quest', what: 'berasZakat', q: [31, 3], guard: 'mubazir' },
  { id: 'beras3', map: 'makan', x: 11, y: 1, kind: 'quest', what: 'berasZakat', q: [31, 3] },
  { id: 'beras4', map: 'koperasi', x: 1, y: 3, kind: 'quest', what: 'berasZakat', q: [31, 3] },
  { id: 'obor1', map: 'halaman', x: 43, y: 31, kind: 'quest', what: 'obor', q: [33, 1], guard: 'mubazir' },
  { id: 'obor2', map: 'kebun', x: 32, y: 9, kind: 'quest', what: 'obor', q: [33, 1], guard: 'mubazir' },
  { id: 'obor3', map: 'sekolah', x: 2, y: 36, kind: 'quest', what: 'obor', q: [33, 1], guard: 'amarah' },
  { id: 'obor4', map: 'halaman', x: 5, y: 31, kind: 'quest', what: 'obor', q: [33, 1], guard: 'mubazir' },
  { id: 'kue1', map: 'kelasSmp', x: 14, y: 8, kind: 'quest', what: 'kue', q: [35, 1] },
  { id: 'kue2', map: 'makan', x: 12, y: 6, kind: 'quest', what: 'kue', q: [35, 1] },
  { id: 'kue3', map: 'kelasSma', x: 14, y: 1, kind: 'quest', what: 'kue', q: [35, 1] },
  { id: 'piala1', map: 'halaman', x: 53, y: 35, kind: 'quest', what: 'piala', q: [39, 2], guard: 'kikir' },
  { id: 'piala2', map: 'kebun', x: 33, y: 23, kind: 'quest', what: 'piala', q: [39, 2], guard: 'kikir' },
  { id: 'piala3', map: 'sekolah', x: 61, y: 38, kind: 'quest', what: 'piala', q: [39, 2], guard: 'serakah' },
  { id: 'piala4', map: 'sekolah', x: 58, y: 3, kind: 'quest', what: 'piala', q: [39, 2], guard: 'boros' },
  { id: 'piala5', map: 'kebun', x: 15, y: 3, kind: 'quest', what: 'piala', q: [39, 2], guard: 'mubazir' }
);

/* ---- CERITA: BAB 16 SAMPAI 40 ----
   Jenis langkah baru: kuis (jawab n soal dari tokoh), tanam (panen n kali), mancing (tangkap n ikan),
   setor (serahkan barang dari tas), antar (temui beberapa tokoh). hijri = bulan Hijriah event (bonus). */
CH.push(
  { title: 'Tahun Ajaran Baru', gelar: 'Kakak Teladan', steps: [
    { type: 'talk', who: 'abi', lines: ["Assalamu'alaikum, {name}. Alhamdulillah, tahun ajaran baru telah tiba.", 'Sekarang kamu bukan santri baru lagi. Kamu sudah menjadi kakak kelas.', 'Banyak santri baru yang masih bingung mencari jalan. Sena, Ketua OSPEN, sedang menyiapkan lembar denah pondok. Bantulah dia di halaman depan masjid.'] },
    { type: 'talk', who: 'sena', lines: ['{name}! Pas sekali kamu datang. Empat lembar denah pondok tertiup angin dan tercecer.', 'Satu di halaman kiri bawah, satu di halaman kanan bawah, satu di kebun belakang, dan satu di dekat lapangan sekolah.', 'Hati-hati, Si Gengsi suka menghalangi kakak kelas yang mau membantu adik kelas.'] },
    { type: 'collect', label: 'Kumpulkan 4 Lembar Denah Pondok', done: 'Keempat lembar denah terkumpul. Haikal dari OSPEN Keamanan memanggilmu dari dekat gerbang!' },
    { type: 'talk', who: 'haikal', lines: ["Assalamu'alaikum, {name}. Saya Haikal, OSPEN Keamanan.", 'Ada yang aneh di jalan tengah halaman. Santri baru tidak berani lewat karena ada makhluk berjubah yang membusungkan dada.', 'Itu Raja Gengsi. Dia ingin semua kakak kelas sombong kepada adik kelas. Kalahkan dia!'] },
    { type: 'boss', key: 'rajaGengsi', map: 'halaman', x: 28, y: 33, talk: ['Hmph! Kakak kelas kok mau repot-repot menolong adik kelas? Gengsi, dong!', 'Akulah Raja Gengsi! Senior itu harus disegani, bukan ramah!'], reply: 'Kakak kelas yang baik itu yang membimbing dan memberi contoh. Bismillah!', win: ['Raja Gengsi kehilangan jubahnya dan kabur.', 'Santri baru bisa lewat dengan tenang. Laporkan kepada Abi Fakri di Masjid NURUL HAYAH 4.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Masya Allah, {name}. Kamu sudah menjadi kakak yang membimbing adik-adikmu.', 'Rasulullah ﷺ bersabda: bukan golongan kami orang yang tidak menyayangi yang lebih muda dan tidak menghormati yang lebih tua.', 'Abi beri kamu gelar "Kakak Teladan".'] }
  ] },
  { title: 'Kebun Pondok', gelar: 'Santri Penanam', subj: 'ipa', steps: [
    { type: 'talk', who: 'abi', lines: ['{name}, Abi ingin kebun belakang pondok kembali hijau dan menghasilkan sayur untuk dapur santri.', 'Nilam dari OSPEN Kebersihan sudah menyiapkan petak-petak tanah. Temui dia di halaman bawah dekat Ruang Makan.'] },
    { type: 'talk', who: 'nilam', gift: { b_kangkung: 3, b_tomat: 1, b_mangga: 1 }, unlock: 'kebun', lines: ["Assalamu'alaikum, {name}! Aku Nilam, OSPEN Kebersihan. Kebun yang bersih itu kebun yang subur.", 'Ini bibit kangkung, tomat, dan satu bibit pohon mangga untukmu.', 'Petak sayur ada di kebun belakang, kiri bawah. Petak pohon di kanan bawah. Hadap petaknya lalu tekan A untuk menanam.', 'Siram setiap kali tanahnya kering. Tanaman tumbuh sesuai waktu sungguhan, jadi sambil menunggu kamu boleh berlatih atau menjelajah.', 'Coba panen dua kali, ya. Kangkung paling cepat, sekitar tiga menit.'] },
    { type: 'tanam', n: 2, label: 'Tanam dan panen 2 kali di kebun belakang', done: 'Alhamdulillah, panen pertamamu berhasil! Tapi... daun-daun di kebun mulai berlubang. Kembali kepada Nilam.' },
    { type: 'talk', who: 'nilam', lines: ['Panenmu bagus sekali, {name}!', 'Tapi lihat, banyak daun berlubang. Itu ulah Ulat Raksasa. Dia bersembunyi di jalan kebun dekat petak sayur.', 'Usir dia sebelum semua tanaman habis!'] },
    { type: 'boss', key: 'ulatRaksasa', map: 'kebun', x: 11, y: 15, talk: ['Krauk krauk! Sayur segar! Semuanya milikku!', 'Akulah Ulat Raksasa, penguasa daun-daunan!'], reply: 'Kebun ini untuk dapur santri. Pergilah, ulat! Bismillah!', win: ['Ulat Raksasa menggulung diri lalu kabur ke dalam semak.', 'Kebun kembali aman. Laporkan kepada Abi Fakri.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Masya Allah, kebun kita hidup lagi berkat kamu.', 'Rasulullah ﷺ bersabda bahwa tanaman yang ditanam seorang muslim lalu dimakan manusia, burung, atau hewan menjadi sedekah baginya.', 'Rawat terus kebunnya, ya. Abi beri kamu gelar "Santri Penanam".'] }
  ] },
  { title: 'Kolam Pondok', gelar: 'Santri Sabar', subj: 'ipa', steps: [
    { type: 'talk', who: 'abi', lines: ['{name}, santri butuh lauk bergizi. Kolam ikan pondok sudah lama tidak dipanen.', 'Lutfi AB dari OSPEN Kesehatan ingin menambah ikan ke menu makan santri. Dia ada di halaman, di jalan tengah sebelah kiri.'] },
    { type: 'talk', who: 'lutfi', inv: 'joran', unlock: 'kolam', lines: ["Assalamu'alaikum, {name}. Saya Lutfi AB, OSPEN Kesehatan.", 'Ikan itu sumber protein yang bagus untuk otak dan otot. Santri yang sehat belajarnya semangat!', 'Ini joran pancing untukmu. Hadap kolam lalu tekan A. Tunggu pelampung bergerak, lalu tarik saat jarum ada di daerah hijau.', 'Ikan langka lebih lincah, jadi butuh kesabaran. Coba tangkap tiga ekor.'] },
    { type: 'mancing', n: 3, label: 'Tangkap 3 ekor ikan di kolam pondok', done: 'Tiga ekor ikan tertangkap! Tapi air kolam mendadak keruh. Kembali kepada Lutfi.' },
    { type: 'talk', who: 'lutfi', lines: ['Masya Allah, ikannya segar-segar!', 'Tapi gawat, ada yang mau menguras kolam di halaman. Katanya dia ingin semua ikan untuk dirinya sendiri.', 'Itu Raja Serakah. Dia berdiri di bawah kolam besar dekat masjid!'] },
    { type: 'boss', key: 'rajaSerakah', map: 'halaman', x: 17, y: 16, talk: ['Ikan? Semuanya milikku! Kuras saja kolamnya!', 'Akulah Raja Serakah! Ambil sebanyak-banyaknya, jangan sisakan untuk orang lain!'], reply: 'Ambil secukupnya dan sisakan untuk yang lain. Bismillah!', win: ['Jaring Raja Serakah robek, dan ia tenggelam ke dasar lumpur.', 'Air kolam kembali jernih. Laporkan kepada Abi Fakri.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Alhamdulillah. Memancing mengajarkan kita sabar, dan menjaga kolam mengajarkan kita untuk tidak serakah.', 'Kalau kamu melihat Ikan Dewa di kolam kebun belakang, lepaskan lagi, ya. Warga Kuningan menjaganya turun-temurun.', 'Abi beri kamu gelar "Santri Sabar".'] }
  ] },
  { title: 'Sambut Bulan Rajab', gelar: 'Santri Pemakmur Masjid', subj: 'sirah', hijri: 7, deco: 'rajab', steps: [
    { type: 'talk', who: 'abi', ask: { at: 2, t: 'Ustadz tanya: manakah yang BUKAN termasuk empat bulan haram?', o: [{ l: 'Ramadhan', r: 'Betul. Empat bulan haram adalah Dzulqa\'dah, Dzulhijjah, Muharram, dan Rajab.', ok: true }, { l: 'Rajab', r: 'Rajab termasuk bulan haram, Nak. Yang bukan adalah Ramadhan.' }, { l: 'Muharram', r: 'Muharram termasuk bulan haram, Nak. Yang bukan adalah Ramadhan.' }] },
      lines: ['{name}, bulan Rajab telah tiba. Rajab adalah salah satu dari empat bulan haram, bulan yang dimuliakan Allah.', 'Para ulama mengajarkan doa: Allahumma barik lana fi Rajaba wa Sya\'bana wa ballighna Ramadhana. Ya Allah, berkahilah kami di bulan Rajab dan Sya\'ban, dan sampaikan kami ke bulan Ramadhan.', 'Kita akan memasang spanduk "Marhaban ya Rajab". Akmal dari OSPEN Bahasa sedang menyiapkannya di Gedung Kelas Diniyah.'] },
    { type: 'talk', who: 'akmal', lines: ['Ahlan, {name}! Ana Akmal. Aku yang menulis kaligrafi untuk spanduknya.', 'Tapi tiga gulungan kain spanduk dibawa kabur Si Riya. Dia ingin spanduknya dipakai untuk pamer saja.', 'Satu di rumput liar halaman kiri atas, satu di rumput liar kanan bawah sekolah, dan satu di kebun belakang kanan bawah.'] },
    { type: 'collect', label: 'Rebut kembali 3 Kain Spanduk Rajab', done: 'Ketiga kain spanduk sudah kembali. Bawa kepada Akmal di Gedung Kelas Diniyah.' },
    { type: 'talk', who: 'akmal', lines: ['Syukran, {name}! Spanduknya sudah terpasang di depan masjid. Lihat, indah sekali!', 'Ingat, kita memasang spanduk bukan untuk pamer, tapi untuk mengingatkan semua orang agar memperbanyak ibadah.', 'Laporkan kepada Abi Fakri, ya.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Masya Allah, masjid kita jadi semarak menyambut Rajab.', 'Perbanyak istighfar dan amal shalih di bulan yang mulia ini.', 'Abi beri kamu gelar "Santri Pemakmur Masjid".'] }
  ] },
  { title: "Isra Mi'raj", gelar: 'Santri Ahli Shalat', subj: 'sirah', hijri: 7, deco: 'rajab', steps: [
    { type: 'talk', who: 'saeful', ask: { at: 2, t: "Perintah apa yang diterima langsung oleh Nabi ﷺ saat Mi'raj?", o: [{ l: 'Shalat lima waktu', r: 'Tepat sekali. Shalat adalah oleh-oleh dari langit.', ok: true }, { l: 'Puasa Ramadhan', r: 'Puasa diwajibkan kemudian, di Madinah. Saat Mi\'raj, Nabi ﷺ menerima perintah shalat lima waktu.' }] },
      lines: ["Assalamu'alaikum, {name}. Tanggal 27 Rajab nanti kita memperingati Isra Mi'raj.", "Isra adalah perjalanan malam Nabi Muhammad ﷺ dari Masjidil Haram ke Masjidil Aqsa. Mi'raj adalah naiknya beliau dari Masjidil Aqsa ke Sidratul Muntaha.", 'Sebelum peringatan, Ustadz ingin menguji pemahamanmu.'] },
    { type: 'kuis', who: 'saeful', n: 3, match: "Isra|Mi'raj|Buraq|Sidratul|Aqsa|lima waktu|50 kali|Huzni", subj: 'sirah', label: "Jawab 3 soal Isra Mi'raj dari Ustadz Saeful", done: "Masya Allah, semua jawabanmu benar. Kamu siap menjadi pembaca kisah Isra Mi'raj!" },
    { type: 'talk', who: 'abi', fin: true, lines: ["Peringatan Isra Mi'raj berjalan khidmat. Kamu membacakan kisahnya dengan baik.", 'Ingat, Nak: shalat adalah tiang agama. Jagalah shalat lima waktu, terutama di awal waktu.', 'Abi beri kamu gelar "Santri Ahli Shalat".'] }
  ] },
  { title: 'Lomba Adzan dan Kaligrafi', gelar: 'Santri Muadzin', subj: 'arab', hijri: 7, deco: 'rajab', steps: [
    { type: 'talk', who: 'rakha', lines: ["Assalamu'alaikum, {name}! Aku Rakha, OSPEN Bahasa, partnernya Akmal.", 'Dalam rangka bulan Rajab ada Lomba Adzan dan Lomba Kaligrafi. Tapi alat kaligrafi peserta hilang!', 'Pena khat ada di Laboratorium IPA, botol tinta di kebun belakang, dan kertas kaligrafi di Koperasi. Si Ghibah menyembunyikannya sambil menyebar gosip.'] },
    { type: 'collect', label: 'Temukan pena khat, botol tinta, dan kertas kaligrafi', done: 'Alat kaligrafi lengkap. Bawa kepada Akmal di Gedung Kelas Diniyah.' },
    { type: 'talk', who: 'akmal', ask: { at: 1, t: 'Lafaz tambahan apa yang hanya ada pada adzan Subuh?', o: [{ l: 'Ash-shalatu khairum minan naum', r: 'Betul! Artinya: shalat itu lebih baik daripada tidur.', ok: true }, { l: 'Hayya \'alal falah', r: 'Lafaz itu ada di semua adzan. Yang khusus Subuh adalah ash-shalatu khairum minan naum.' }, { l: 'Qad qamatish shalah', r: 'Itu lafaz iqamah, bukan adzan. Yang khusus Subuh adalah ash-shalatu khairum minan naum.' }] },
      lines: ['Jazakallahu khairan, {name}. Lomba kaligrafi bisa dimulai!', 'Sekarang giliran latihan lomba adzan.', 'Suaramu bagus. Kamu pantas ikut lomba adzan!'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Masya Allah, adzanmu terdengar merdu sampai ke ujung pondok.', 'Muadzin adalah orang yang paling panjang lehernya di hari kiamat, sebagai tanda kemuliaannya.', 'Abi beri kamu gelar "Santri Muadzin".'] }
  ] },
  { title: 'Penjaga Waktu Shalat', gelar: 'Santri Tepat Waktu', subj: 'fiqih', hijri: 7, deco: 'rajab', steps: [
    { type: 'talk', who: 'dpks', lines: ['{name}, akhir-akhir ini banyak santri terlambat shalat berjamaah.', 'Jam-jam masjid juga berhenti. Ternyata Si Lengah mencuri jarum dan baterainya!', 'Kalahkan Si Lengah di rumput liar dan rebut kembali tiga Jam Masjid.'] },
    { type: 'drops', item: 'jam', n: 3, from: 'lengah', label: 'Rebut 3 Jam Masjid dari Si Lengah', done: 'Tiga jam masjid kembali berdetak. Haikal ingin bicara denganmu di dekat gerbang.' },
    { type: 'talk', who: 'haikal', lines: ['Jamnya sudah berdetak lagi, {name}. Tapi aku melihat sesuatu yang aneh di dalam masjid.', 'Ada makhluk mengantuk yang duduk di shaf belakang dan membuat semua jamaah menguap.', 'Itu pasti Raja Lalai. Hati-hati, dia tahan terhadap dzikir. Jawablah soal untuk mengalahkannya!'] },
    { type: 'boss', key: 'rajaLalai', map: 'masjid', x: 8, y: 8, talk: ['Hoaaam... Adzan sudah? Nanti saja shalatnya, masih ada waktu...', 'Akulah Raja Lalai! Menunda-nunda itu nikmat!'], reply: 'Shalat di awal waktu adalah amalan yang paling dicintai Allah. Bismillah!', win: ['Raja Lalai terbangun kaget, lalu menghilang bersama rasa kantuknya.', 'Jamaah kembali rapat dan tepat waktu. Laporkan kepada Abi Fakri.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Alhamdulillah, shaf masjid kembali penuh tepat waktu.', 'Rasulullah ﷺ ditanya amal apa yang paling dicintai Allah. Beliau menjawab: shalat pada waktunya.', 'Abi beri kamu gelar "Santri Tepat Waktu".'] }
  ] },
  { title: "Nisfu Sya'ban", gelar: 'Santri Ahli Muhasabah', subj: 'aswaja', hijri: 8, night: true, steps: [
    { type: 'talk', who: 'abi', ask: { at: 1, t: "Nisfu Sya'ban jatuh pada tanggal berapa?", o: [{ l: "15 Sya'ban", r: 'Betul. Nisfu artinya pertengahan.', ok: true }, { l: "1 Sya'ban", r: "Nisfu artinya pertengahan, jadi tanggal 15 Sya'ban." }] },
      lines: ["{name}, malam ini malam Nisfu Sya'ban, pertengahan bulan Sya'ban.", "Kita akan membaca Surat Yasin bersama dan berdoa, lalu bermuhasabah: mengoreksi diri sebelum Ramadhan tiba.", 'Tapi tiga Buku Yasin hilang dari rak masjid. Tanyakan kepada {pembina} di {asrama}.'] },
    { type: 'talk', who: 'pembina', gift: { kurma: 2 }, lines: ['Benar, {name}. Buku Yasin dipinjam santri lalu tertinggal di luar.', 'Satu di rumput liar halaman kanan atas, satu di kebun belakang, dan satu di rumput liar halaman bawah.', 'Malam ini gelap. Ini dua kurma untuk bekal. Hati-hati, Si Ghibah dan Si Lengah berkeliaran.'] },
    { type: 'collect', label: 'Temukan 3 Buku Yasin', done: "Ketiga Buku Yasin terkumpul. Bawa kepada Abi Fakri di Masjid NURUL HAYAH 4." },
    { type: 'talk', who: 'abi', fin: true, lines: ["Alhamdulillah, pembacaan Yasin malam Nisfu Sya'ban berjalan khusyuk.", 'Muhasabah artinya menghitung diri sendiri: apa yang sudah baik, dan apa yang harus diperbaiki.', 'Abi beri kamu gelar "Santri Ahli Muhasabah".'] }
  ] },
  { title: 'Hati yang Bersih', gelar: 'Santri Pemaaf', hijri: 8, steps: [
    { type: 'talk', who: 'sena', lines: ['{name}, gawat. Akmal dan Rakha bertengkar karena berebut siapa yang memimpin Lomba Bahasa.', 'Padahal mereka biasanya kompak sekali. Aku curiga ada yang menghasut mereka.', 'Coba bicara dengan Akmal dulu di Gedung Kelas Diniyah.'] },
    { type: 'talk', who: 'akmal', lines: ['Rakha itu selalu ingin menang sendiri! Aku tidak mau bicara dengannya lagi.', 'Eh... maaf, {name}. Aku jadi marah-marah. Akhir-akhir ini ada bisikan yang membuatku kesal terus.'] },
    { type: 'talk', who: 'rakha', ask: { at: 1, t: 'Apa yang sebaiknya dilakukan dua teman yang bertengkar?', o: [{ l: 'Saling memaafkan dan berdamai', r: 'Benar. Tidak halal seorang muslim mendiamkan saudaranya lebih dari tiga hari.', ok: true }, { l: 'Saling mendiamkan sampai lupa', r: 'Jangan, {name}. Mendiamkan saudara lebih dari tiga hari tidak dibolehkan. Lebih baik berdamai.' }] },
      lines: ['Aku juga salah, {name}. Aku terlalu keras kepala.', 'Baiklah. Aku dan Akmal akan saling memaafkan. Tapi lihat! Ada makhluk merah di pojok kelas yang tertawa melihat kami bertengkar!'] },
    { type: 'boss', key: 'rajaDendam', map: 'kelas', x: 13, y: 4, talk: ['Jangan berdamai! Simpan dendam kalian selamanya!', 'Akulah Raja Dendam! Persahabatan kalian akan kuhancurkan!'], reply: 'Memaafkan itu lebih mulia daripada membalas. Bismillah!', win: ['Raja Dendam padam seperti bara yang disiram air.', 'Akmal dan Rakha berjabat tangan. Laporkan kepada Abi Fakri.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Masya Allah, kamu telah mendamaikan dua saudaramu.', 'Menjelang Ramadhan, bersihkan hati dari dendam. Allah Maha Pemaaf dan mencintai orang yang memaafkan.', 'Abi beri kamu gelar "Santri Pemaaf".'] }
  ] },
  { title: 'Munggahan', gelar: 'Santri Peduli', hijri: 8, steps: [
    { type: 'talk', who: 'abi', lines: ['{name}, sebentar lagi Ramadhan. Di tanah Sunda ada tradisi munggahan: bersih-bersih, makan bersama, dan saling memaafkan untuk menyambut bulan suci.', 'Pondok kita juga akan munggahan bersama warga Cigedang. Nilam sedang mengatur kerja bakti di halaman bawah.'] },
    { type: 'talk', who: 'nilam', lines: ['{name}! Kita bersihkan masjid sebelum Ramadhan. Empat sajadah besar dijemur lalu terbawa angin.', 'Satu di halaman kanan bawah, satu di kebun belakang, satu di rumput liar bawah lapangan sekolah, dan satu tertinggal di pojok masjid.'] },
    { type: 'collect', label: 'Kumpulkan 4 Sajadah Masjid', done: 'Keempat sajadah sudah kembali bersih. Aminah di Ruang Makan butuh bahan masakan untuk makan bersama.' },
    { type: 'setor', who: 'aminah', need: { kangkung: 2, tomat: 1 }, label: 'Serahkan 2 Kangkung dan 1 Tomat kepada Aminah', lines: ['Masya Allah, sayurnya segar sekali, {name}! Ini dari kebun pondok, ya?', 'Akan kumasak tumis kangkung dan sambal tomat untuk munggahan. Terima kasih!'], hint: 'Kangkung dan tomat bisa kamu tanam di petak sayur kebun belakang. Bibitnya ada di Koperasi Umi Mida.' },
    { type: 'talk', who: 'abi', fin: true, lines: ['Alhamdulillah, munggahan pondok dan warga berjalan hangat dan penuh kebersamaan.', 'Menyambut Ramadhan dengan gembira adalah tanda iman. Mari saling memaafkan.', 'Abi beri kamu gelar "Santri Peduli".'] }
  ] },
  { title: 'Hemat Menjelang Puasa', gelar: 'Santri Hemat', subj: 'mtk', hijri: 8, steps: [
    { type: 'talk', who: 'jihan', ask: { at: 2, t: 'Kas Ramadhan Rp2.000.000. Jika 40% untuk takjil, berapa rupiah untuk takjil?', o: [{ l: 'Rp800.000', r: 'Tepat! 40% dari 2.000.000 adalah 800.000.', ok: true }, { l: 'Rp400.000', r: 'Belum tepat. 40% × 2.000.000 = 800.000.' }, { l: 'Rp1.200.000', r: 'Itu sisanya, Nak. 40% × 2.000.000 = 800.000.' }] },
      lines: ["Assalamu'alaikum, {name}. Saya Bu Jihan, bendahara keuangan pondok bersama Bu Rika.", 'Kami sedang menyusun anggaran Ramadhan: takjil, kebersihan masjid, dan santunan anak yatim.', 'Coba bantu Ibu menghitung, ya.'] },
    { type: 'talk', who: 'rika', lines: ['{name}, Bu Rika minta tolong. Tiga Buku Kas pondok dibawa kabur Si Boros!', 'Dia ingin catatan keuangan hilang supaya uangnya bisa dihambur-hamburkan.', 'Kalahkan Si Boros di rumput liar dan rebut kembali buku-bukunya.'] },
    { type: 'drops', item: 'bukuKas', n: 3, from: 'boros', label: 'Rebut 3 Buku Kas dari Si Boros', done: 'Tiga buku kas kembali. Tapi pemimpin mereka menunggu di jalan dekat Koperasi sekolah!' },
    { type: 'boss', key: 'rajaBoros', map: 'sekolah', x: 52, y: 19, talk: ['Anggaran? Catatan? Hahaha! Habiskan saja uangnya!', 'Akulah Raja Boros! Beli semua yang kamu inginkan!'], reply: 'Orang yang boros adalah saudara setan. Kami belanja sesuai kebutuhan. Bismillah!', win: ['Koin-koin Raja Boros berhamburan lalu lenyap bersama dirinya.', 'Kas Ramadhan aman. Laporkan kepada Bu Jihan di Ruang Guru.'] },
    { type: 'talk', who: 'jihan', fin: true, lines: ['Alhamdulillah, semua catatan kas lengkap dan rapi kembali.', 'Ingat firman Allah: janganlah kamu menghambur-hamburkan hartamu secara boros. Hemat bukan berarti pelit, tapi tepat guna.', 'Ibu beri kamu gelar "Santri Hemat".'] }
  ] },
  { title: 'Sahur Pertama', gelar: 'Santri Shaim', subj: 'fiqih', hijri: 9, night: true, deco: 'ramadhan', steps: [
    { type: 'talk', who: 'pembina', ask: { at: 1, t: 'Kapan niat puasa Ramadhan harus dilakukan?', o: [{ l: 'Malam hari sebelum fajar', r: 'Betul. Niat puasa wajib dilakukan pada malam hari sebelum terbit fajar.', ok: true }, { l: 'Siang hari setelah zuhur', r: 'Untuk puasa wajib, niatnya harus di malam hari sebelum fajar.' }] },
      lines: ['Marhaban ya Ramadhan, {name}! Malam ini sahur pertama.', 'Banyak santri masih tertidur. Kita bangunkan mereka dengan kentongan sahur, tapi empat kentongan hilang.', 'Dua di rumput liar halaman atas kiri dan kanan, satu di halaman bawah kiri, dan satu di kebun belakang. Si Lapar Haus menjaganya.'] },
    { type: 'collect', label: 'Kumpulkan 4 Kentongan Sahur', done: 'Tung tung tung! Santri terbangun semua. Kembali kepada Abi Fakri di masjid.' },
    { type: 'talk', who: 'abi', fin: true, lines: ['Alhamdulillah, semua santri bisa sahur bersama.', 'Rasulullah ﷺ bersabda: bersahurlah kalian, karena dalam sahur itu ada keberkahan.', 'Abi beri kamu gelar "Santri Shaim", orang yang berpuasa.'] }
  ] },
  { title: 'Tarawih dan Tadarus', gelar: "Santri Ahli Qur'an", subj: 'tajwid', hijri: 9, night: true, deco: 'ramadhan', steps: [
    { type: 'talk', who: 'abi', lines: ['{name}, malam-malam Ramadhan kita isi dengan tarawih dan tadarus Al-Qur\'an.', 'Ustadz Saeful akan menguji tajwid santri yang ingin ikut tadarus di masjid.'] },
    { type: 'kuis', who: 'saeful', n: 4, subj: 'tajwid', label: 'Jawab 4 soal tajwid dari Ustadz Saeful', done: 'Masya Allah, bacaanmu sesuai tajwid. Kamu boleh memimpin tadarus!' },
    { type: 'talk', who: 'saeful', lines: ['Tapi ada masalah, {name}. Tiga mushaf untuk tadarus tertinggal di luar.', 'Satu di kebun belakang kiri bawah, satu di rumput liar halaman kanan bawah, dan satu di rumput liar kanan atas sekolah.'] },
    { type: 'collect', label: 'Temukan 3 Mushaf tadarus', done: 'Ketiga mushaf terkumpul. Tadarus bisa dimulai. Laporkan kepada Abi Fakri.' },
    { type: 'talk', who: 'abi', fin: true, lines: ['Suara tadarus terdengar dari setiap sudut masjid. Masya Allah.', 'Sebaik-baik kalian adalah yang belajar Al-Qur\'an dan mengajarkannya.', 'Abi beri kamu gelar "Santri Ahli Qur\'an".'] }
  ] },
  { title: 'Ngabuburit Pondok', gelar: 'Santri Dermawan', subj: 'ipa', hijri: 9, deco: 'ramadhan', steps: [
    { type: 'talk', who: 'aminah', lines: ['{name}, sore ini pondok berbagi takjil untuk santri dan warga sekitar.', 'Aku butuh ikan dan sayur segar. Bisa bantu memancing di kolam dan memanen di kebun?', 'Sambil ngabuburit, menunggu waktu berbuka, kan?'] },
    { type: 'mancing', n: 2, label: 'Tangkap 2 ekor ikan untuk takjil', done: 'Dua ekor ikan tertangkap. Sekarang serahkan ikan dan sayur kepada Aminah di Ruang Makan.' },
    { type: 'setor', who: 'aminah', need: { ikan: 2, kangkung: 2 }, label: 'Serahkan 2 ikan dan 2 Kangkung kepada Aminah', lines: ['Masya Allah, cukup untuk banyak orang!', 'Ikan bakar dan sayur bening siap dibagikan sebelum maghrib. Terima kasih, {name}!'], hint: 'Ikan dari kolam, kangkung dari petak sayur kebun belakang. Bibit kangkung dijual Umi Mida di Koperasi.' },
    { type: 'talk', who: 'abi', fin: true, lines: ['Alhamdulillah, takjil dibagikan kepada santri dan warga Cigedang.', 'Rasulullah ﷺ bersabda: siapa yang memberi makan orang yang berpuasa, ia mendapat pahala seperti orang itu tanpa mengurangi pahalanya sedikit pun.', 'Abi beri kamu gelar "Santri Dermawan".'] }
  ] },
  { title: "Nuzulul Qur'an", gelar: "Santri Pecinta Qur'an", subj: 'sirah', hijri: 9, deco: 'ramadhan', steps: [
    { type: 'talk', who: 'saeful', lines: ["{name}, malam 17 Ramadhan kita memperingati Nuzulul Qur'an, turunnya Al-Qur'an pertama kali.", 'Wahyu pertama turun di Gua Hira, yaitu surat Al-\'Alaq ayat 1 sampai 5: iqra\', bacalah!', 'Ustadz akan memilih santri untuk lomba cerdas cermat. Siap diuji?'] },
    { type: 'kuis', who: 'saeful', n: 4, match: "Qur'an|wahyu|Hira|Alaq|Jibril|23 tahun|17 Ramadhan|Badar|Fathu", subj: 'sirah', label: "Jawab 4 soal Nuzulul Qur'an dari Ustadz Saeful", done: 'Masya Allah, kamu terpilih mewakili pondok di cerdas cermat!' },
    { type: 'talk', who: 'abi', fin: true, lines: ["Alhamdulillah, kamu menjuarai cerdas cermat Nuzulul Qur'an.", "Al-Qur'an adalah petunjuk bagi manusia. Bacalah setiap hari walau sedikit.", 'Abi beri kamu gelar "Santri Pecinta Qur\'an".'] }
  ] },
  { title: 'Malam Lailatul Qadar', gelar: "Santri Ahli I'tikaf", hijri: 9, night: true, deco: 'ramadhan', steps: [
    { type: 'talk', who: 'abi', lines: ['{name}, kita sudah memasuki sepuluh malam terakhir Ramadhan.', 'Di antaranya ada Lailatul Qadar, malam yang lebih baik daripada seribu bulan. Carilah di malam-malam ganjil.', 'Malam ini santri ber-i\'tikaf di masjid. Sena butuh bantuan menyalakan pelita.'] },
    { type: 'talk', who: 'sena', lines: ['{name}, empat pelita i\'tikaf dicuri dan dibawa ke tempat gelap.', 'Dua di rumput liar halaman atas, dua di kebun belakang. Si Amarah dan Si Lapar Haus berjaga di sana.'] },
    { type: 'collect', label: "Temukan 4 Pelita I'tikaf", done: 'Pelita kembali menyala di masjid. Tapi di jalan tengah halaman ada sosok besar yang menguap!' },
    { type: 'boss', key: 'rajaTerlelap', map: 'halaman', x: 28, y: 21, talk: ['Hoaaam... Sepuluh malam terakhir? Tidur saja, besok juga masih ada...', 'Akulah Raja Terlelap! Biar Lailatul Qadar lewat begitu saja!'], reply: 'Malam ini lebih baik daripada seribu bulan. Aku tidak akan melewatkannya! Bismillah!', win: ['Raja Terlelap jatuh tertidur sendiri, lalu lenyap bersama mimpinya.', 'Fajar hampir menyingsing. Laporkan kepada Abi Fakri di masjid.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ["Masya Allah, malam ini kamu menghidupkannya dengan ibadah.", 'Perbanyaklah doa: Allahumma innaka \'afuwwun tuhibbul \'afwa fa\'fu \'anni. Ya Allah, Engkau Maha Pemaaf dan suka memaafkan, maka maafkanlah aku.', 'Abi beri kamu gelar "Santri Ahli I\'tikaf".'] }
  ] },
  { title: 'Zakat Fitrah', gelar: 'Santri Amil', subj: 'mtk', hijri: 9, deco: 'ramadhan', steps: [
    { type: 'talk', who: 'jihan', lines: ['{name}, pondok menjadi panitia zakat fitrah. Panitia zakat disebut amil.', 'Zakat fitrah dibayar sebelum shalat Idul Fitri, sebesar satu sha\', kira-kira 2,5 kilogram beras per jiwa.', 'Bu Rika akan menguji hitunganmu dulu supaya tidak salah mencatat.'] },
    { type: 'kuis', who: 'rika', n: 3, match: 'zakat|fitrah|mustahik|muzakki|amil|nisab|haul|asnaf', label: 'Jawab 3 soal zakat dari Bu Rika', done: 'Hitunganmu teliti. Kamu resmi menjadi amil zakat pondok!' },
    { type: 'talk', who: 'rika', lines: ['Sekarang tolong kumpulkan empat karung beras zakat dari para muzakki.', 'Satu di rumput liar halaman bawah, satu di rumput liar kanan bawah sekolah, satu di Ruang Makan, dan satu di Koperasi.'] },
    { type: 'collect', label: 'Kumpulkan 4 Karung Beras Zakat', done: 'Empat karung beras zakat terkumpul. Serahkan kepada Bu Jihan di Ruang Guru.' },
    { type: 'talk', who: 'jihan', fin: true, lines: ['Alhamdulillah, zakat fitrah sudah dicatat rapi dan dibagikan kepada mustahik sebelum shalat Id.', 'Zakat fitrah menyucikan orang yang berpuasa dari perkataan sia-sia dan menjadi makanan bagi orang miskin.', 'Ibu beri kamu gelar "Santri Amil".'] }
  ] },
  { title: 'Menaklukkan Hawa Nafsu', gelar: 'Santri Mujahid', subj: 'fiqih', hijri: 9, deco: 'ramadhan', steps: [
    { type: 'talk', who: 'abi', lines: ['{name}, para ulama berkata: jihad terbesar adalah melawan hawa nafsu sendiri.', 'Di akhir Ramadhan, Si Amarah merusak puasa santri dengan membuat mereka mudah marah. Ia juga mencuri butir-butir tasbih masjid.', 'Kalahkan Si Amarah dan kumpulkan empat butir tasbih.'] },
    { type: 'drops', item: 'butirTasbih', n: 4, from: 'amarah', label: 'Rebut 4 Butir Tasbih dari Si Amarah', done: 'Empat butir tasbih terkumpul. Ustadz Saeful ingin bicara denganmu di masjid.' },
    { type: 'talk', who: 'saeful', lines: ['Masya Allah, {name}. Kamu sudah sabar menghadapi Si Amarah.', 'Tapi pemimpin mereka, Raja Hawa Nafsu, menunggu di pojok kanan atas kebun belakang.', 'Dia bisa memulihkan diri sekali. Tetaplah tenang dan jangan terburu-buru.'] },
    { type: 'boss', key: 'rajaNafsu', map: 'kebun', x: 31, y: 5, talk: ['Lapar? Makanlah! Marah? Lampiaskan saja!', 'Akulah Raja Hawa Nafsu! Keinginanmu adalah perintahku!'], reply: 'Puasa mengajarkanku menahan diri. Aku yang mengendalikan nafsuku! Bismillahirrahmanirrahim!', win: ['Raja Hawa Nafsu menciut menjadi asap tipis dan hilang.', 'Hatimu terasa ringan. Laporkan kepada Abi Fakri.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Masya Allah, tabarakallah. Kamu telah memenangkan jihad melawan hawa nafsu.', 'Orang yang kuat bukanlah yang menang bergulat, tapi yang mampu menahan diri ketika marah.', 'Abi beri kamu gelar "Santri Mujahid".'] }
  ] },
  { title: 'Malam Takbiran', gelar: 'Santri Penggema Takbir', hijri: 10, night: true, deco: 'fitri', steps: [
    { type: 'talk', who: 'sena', lines: ['Allahu akbar, Allahu akbar, Allahu akbar! {name}, malam ini malam takbiran!', 'Kita akan takbir keliling pondok membawa obor. Tapi empat obor belum ditemukan.', 'Dua di rumput liar halaman bawah kiri dan kanan, satu di kebun belakang, satu di rumput liar kiri bawah sekolah.'] },
    { type: 'collect', label: 'Kumpulkan 4 Obor Takbiran', done: 'Obor menyala terang. Mintalah izin kepada Mang Dede di pos satpam untuk takbir keliling.' },
    { type: 'talk', who: 'dede', ask: { at: 1, t: 'Lanjutkan lafaz takbir: Allahu akbar, Allahu akbar, la ilaha illallahu wallahu akbar, Allahu akbar...', o: [{ l: 'Wa lillahil hamd', r: 'Betul. Artinya: dan bagi Allah segala puji.', ok: true }, { l: 'Subhanallah', r: 'Lafaz takbir ditutup dengan wa lillahil hamd, Dik.' }] },
      lines: ['Takbir keliling? Boleh, Dik, asal tertib dan didampingi pengurus.', 'Mang Dede ikut jaga di belakang rombongan. Ayo, takbirnya yang kompak!'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Gema takbir terdengar sampai ke rumah-rumah warga Cigedang. Masya Allah.', 'Takbir adalah tanda syukur kita telah menyelesaikan puasa Ramadhan.', 'Abi beri kamu gelar "Santri Penggema Takbir".'] }
  ] },
  { title: 'Idul Fitri', gelar: 'Santri Fitri', subj: 'fiqih', hijri: 10, deco: 'fitri', steps: [
    { type: 'talk', who: 'abi', ask: { at: 1, t: 'Apa yang disunnahkan sebelum berangkat shalat Idul Fitri?', o: [{ l: 'Makan dulu, misalnya kurma ganjil', r: 'Betul. Sebelum shalat Idul Fitri disunnahkan makan, sedangkan sebelum shalat Idul Adha disunnahkan tidak makan.', ok: true }, { l: 'Berpuasa sampai selesai shalat', r: 'Hari raya Idul Fitri haram berpuasa, Nak. Justru disunnahkan makan sebelum berangkat.' }] },
      lines: ["Taqabbalallahu minna wa minkum, {name}. Selamat hari raya Idul Fitri!", 'Shalat Id sudah selesai. Sekarang saatnya halal bihalal: saling memaafkan dengan para guru dan pengurus.', 'Temui Pak Umar, Bu Habibah, Umi Mida, dan Mang Dede untuk bermaaf-maafan.'] },
    { type: 'antar', to: ['umar', 'habibah', 'mida', 'dede'], label: 'Halal bihalal dengan 4 guru dan pengurus', say: { umar: 'Minal \'aidin wal faizin, {name}. Bapak juga mohon maaf lahir dan batin.', habibah: 'Sama-sama, Nak. Mari kita jaga persatuan dan saling menghormati.', mida: 'Maafkan Umi juga, ya. Ini ketupat lebaran untukmu.', dede: 'Mang Dede juga mohon maaf kalau suka galak di gerbang, Dik. Hehe.' }, gift: { mida: { ketupat: 3 } }, done: 'Halal bihalal selesai. Hati terasa lapang. Kembali kepada Abi Fakri.' },
    { type: 'talk', who: 'abi', fin: true, lines: ['Masya Allah, wajahmu berseri-seri, {name}.', 'Idul Fitri artinya kembali suci. Semoga kita kembali fitrah dan menjadi orang yang menang.', 'Abi beri kamu gelar "Santri Fitri".'] }
  ] },
  { title: 'Syawal dan Silaturahmi', gelar: 'Santri Penyambung Silaturahmi', subj: 'fiqih', hijri: 10, deco: 'fitri', steps: [
    { type: 'talk', who: 'dpks', ask: { at: 1, t: 'Puasa enam hari di bulan Syawal setelah Ramadhan pahalanya seperti berpuasa...', o: [{ l: 'Satu tahun penuh', r: 'Betul, sesuai hadits riwayat Muslim.', ok: true }, { l: 'Satu bulan saja', r: 'Pahalanya seperti puasa setahun penuh, Nak.' }] },
      lines: ['{name}, bulan Syawal adalah bulan silaturahmi. Jangan lupa puasa enam hari Syawal, ya.', 'Santri ingin mengantar kue lebaran kepada para guru. Tiga toples kue tertinggal di Kelas SMP, Ruang Makan, dan Kelas SMA.'] },
    { type: 'collect', label: 'Kumpulkan 3 Toples Kue Lebaran', done: 'Kue lengkap. Tapi santri-santri malah enggan berkunjung. Ada yang menahan mereka di lapangan sekolah!' },
    { type: 'boss', key: 'rajaMaluS', map: 'sekolah', x: 15, y: 25, talk: ['Silaturahmi? Malu, ah. Nanti ditanya macam-macam!', 'Akulah Raja Malu! Diam di kamar saja, tidak usah ke mana-mana!'], reply: 'Silaturahmi itu memanjangkan umur dan meluaskan rezeki. Bismillah!', win: ['Raja Malu tersipu, lalu menghilang di balik gawang.', 'Santri berbondong-bondong mengantar kue ke rumah para guru. Laporkan kepada Abi Fakri.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Alhamdulillah, rumah para guru ramai dikunjungi santri.', 'Rasulullah ﷺ bersabda: siapa yang ingin dilapangkan rezekinya dan dipanjangkan umurnya, hendaklah ia menyambung silaturahmi.', 'Abi beri kamu gelar "Santri Penyambung Silaturahmi".'] }
  ] },
  { title: 'Menyambut Dzulhijjah', gelar: 'Santri Arafah', subj: 'fiqih', hijri: 12, steps: [
    { type: 'talk', who: 'abi', ask: { at: 2, t: 'Puasa Arafah dilaksanakan pada tanggal...', o: [{ l: '9 Dzulhijjah', r: 'Tepat. Puasa Arafah menghapus dosa setahun yang lalu dan setahun yang akan datang.', ok: true }, { l: '10 Dzulhijjah', r: 'Tanggal 10 Dzulhijjah adalah Idul Adha, haram berpuasa. Puasa Arafah tanggal 9.' }] },
      lines: ['{name}, bulan Dzulhijjah telah tiba. Sepuluh hari pertamanya adalah hari-hari yang sangat dicintai Allah untuk beramal.', 'Saudara kita yang berhaji sedang menuju Makkah, dan kita yang di rumah dianjurkan berpuasa Arafah.'] },
    { type: 'kuis', who: 'dpks', n: 3, match: 'Arafah|Dzulhijjah|Tasyrik|Idul Adha|qurban|kambing|sapi', subj: 'fiqih', label: 'Jawab 3 soal Dzulhijjah dan qurban dari {dpks}', done: 'Masya Allah, pemahamanmu tentang Dzulhijjah sudah mantap.' },
    { type: 'talk', who: 'abi', fin: true, lines: ['Alhamdulillah. Perbanyak takbir, tahlil, dan tahmid di hari-hari ini.', 'Hari Arafah adalah hari yang paling banyak Allah membebaskan hamba dari api neraka.', 'Abi beri kamu gelar "Santri Arafah".'] }
  ] },
  { title: 'Kisah Nabi Ibrahim', gelar: 'Santri Ikhlas', subj: 'sirah', hijri: 12, deco: 'adha', steps: [
    { type: 'talk', who: 'saeful', ask: { at: 2, t: 'Apa julukan Nabi Ibrahim?', o: [{ l: 'Khalilullah, kekasih Allah', r: 'Betul. Kalimullah adalah julukan Nabi Musa.', ok: true }, { l: 'Kalimullah', r: 'Kalimullah adalah julukan Nabi Musa. Nabi Ibrahim dijuluki Khalilullah.' }] },
      lines: ['{name}, Idul Adha mengenang keikhlasan Nabi Ibrahim dan Nabi Ismail.', 'Ketika Allah memerintahkan Nabi Ibrahim menyembelih putranya, keduanya taat dan ikhlas. Lalu Allah menggantinya dengan seekor domba yang besar.', 'Ustadz menyiapkan lembar kisah untuk anak-anak TPQ, tapi Si Kikir merebutnya karena tidak mau ilmu dibagikan.'] },
    { type: 'drops', item: 'lembarKisah', n: 4, from: 'kikir', label: 'Rebut 4 Lembar Kisah Nabi Ibrahim dari Si Kikir', done: 'Empat lembar kisah terkumpul. Bawa kepada Ustadz Saeful di masjid.' },
    { type: 'talk', who: 'saeful', fin: true, lines: ['Masya Allah, anak-anak TPQ senang sekali mendengar kisahnya.', 'Pelajaran dari Nabi Ibrahim: taat kepada Allah dengan ikhlas, walau terasa berat.', 'Ustadz beri kamu gelar "Santri Ikhlas".'] }
  ] },
  { title: 'Qurban di Pondok', gelar: 'Santri Peduli Sesama', subj: 'mtk', hijri: 12, deco: 'adha', steps: [
    { type: 'talk', who: 'abi', lines: ['Allahu akbar! {name}, hari ini Idul Adha. Pondok menyembelih hewan qurban.', 'Bu Jihan dan Bu Rika mencatat hewan qurban dan pembagian dagingnya. Bantulah mereka di Ruang Guru.'] },
    { type: 'talk', who: 'jihan', ask: { at: 1, t: 'Satu ekor sapi boleh untuk qurban patungan paling banyak berapa orang?', o: [{ l: '7 orang', r: 'Betul. Satu kambing untuk 1 orang, satu sapi atau unta untuk 7 orang.', ok: true }, { l: '10 orang', r: 'Belum tepat. Satu sapi untuk paling banyak 7 orang.' }] },
      lines: ['Tahun ini pondok berqurban 2 ekor sapi dan 5 ekor kambing, {name}.', 'Bagus. Sekarang Bu Rika akan mengecek hitungan pembagian daging.'] },
    { type: 'kuis', who: 'rika', n: 3, match: 'qurban|daging|sapi|kambing|patungan', label: 'Jawab 3 soal qurban dari Bu Rika', done: 'Hitunganmu teliti. Daging siap dibagikan.' },
    { type: 'antar', to: ['dede', 'aminah', 'haikal', 'nilam', 'lutfi'], label: 'Antarkan daging qurban kepada 5 orang', say: { dede: 'Masya Allah, terima kasih, Dik. Untuk keluarga Mang Dede di rumah.', aminah: 'Akan kumasak sate dan gulai untuk santri. Terima kasih!', haikal: 'Jazakallahu khairan, {name}. Pembagian berjalan tertib, aman terkendali.', nilam: 'Kantongnya dari daun pisang, ya? Bagus, tidak pakai plastik!', lutfi: 'Ingat, daging merah dimakan secukupnya dan imbangi dengan sayur, ya.' }, done: 'Semua daging qurban sudah diantar. Laporkan kepada Abi Fakri.' },
    { type: 'talk', who: 'abi', fin: true, lines: ['Alhamdulillah, daging qurban sampai kepada santri, warga, dan yang membutuhkan.', 'Firman Allah: daging dan darah hewan qurban tidak akan sampai kepada Allah, tetapi yang sampai adalah ketakwaan kalian.', 'Abi beri kamu gelar "Santri Peduli Sesama".'] }
  ] },
  { title: 'Santri Paripurna', gelar: 'Santri Paripurna NURUL HAYAH 4', steps: [
    { type: 'talk', who: 'abi', lines: ['{name}, tahun kedua di pondok hampir selesai. Akan ada Haflah Akbar di Lapangan NURUL HAYAH 4.', 'Tapi Abi mendapat kabar, Raja Kikir, pemimpin sifat-sifat buruk yang tersisa, ingin menggagalkan haflah.', 'Pak Umar menunggumu di Ruang Guru.'] },
    { type: 'talk', who: 'umar', gift: { madu: 2, susu: 2 }, lines: ['{name}, lima Piala Haflah untuk santri berprestasi dicuri anak buah Raja Kikir.', 'Satu di halaman kanan bawah, dua di kebun belakang, dan dua di sekitar sekolah.', 'Ini madu dan susu untuk bekalmu. Bapak percaya padamu.'] },
    { type: 'collect', label: 'Kumpulkan 5 Piala Haflah', done: 'Kelima piala terkumpul. Tapi langit di atas lapangan sekolah menjadi gelap kehijauan!' },
    { type: 'boss', key: 'rajaKikir', map: 'sekolah', x: 22, y: 20, talk: ['Hahaha! Piala, ilmu, harta, semuanya milikku! Tidak ada yang boleh berbagi!', 'Akulah Raja Kikir! Haflah ini akan kubatalkan!'], reply: 'Harta dan ilmu yang dibagikan tidak akan berkurang, justru bertambah berkah. Bismillahirrahmanirrahim!', win: ['Genggaman Raja Kikir terbuka. Semua yang ia timbun berubah menjadi cahaya dan menghujani lapangan.', 'Langit kembali cerah. Haflah Akbar siap dimulai. Laporkan kepada Abi Fakri di Masjid NURUL HAYAH 4.'] },
    { type: 'talk', who: 'abi', fin: true, lines: ['Masya Allah, tabarakallah, {name}. Haflah Akbar berjalan meriah berkat perjuanganmu.', 'Dua tahun kamu belajar: rajin, bersih, jujur, sabar, pemaaf, hemat, dermawan, dan ikhlas. Kamu juga menanam pohon dan menjaga alam.', 'Abi, Umi Mida, Pak Umar, Bu Jihan, Bu Rika, para asatidz, dan seluruh pengurus OSPEN bangga padamu.', '{jazak} khairan. Abi beri kamu gelar tertinggi: "Santri Paripurna NURUL HAYAH 4". Semoga ilmumu bermanfaat dan menjadi amal jariyah.'] }
  ] }
);
