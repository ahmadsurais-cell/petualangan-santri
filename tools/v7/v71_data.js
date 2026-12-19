/* ================= v7.1: USTADZAH ANITA, NADA, PILIHAN CADAR ================= */
Object.assign(CHARS, {
  anita: { t: 'g', pal: Object.assign({}, NOG, { J: '#1e5a8a', j: '#163f63', R: '#1b2a44' }) },
  nada: { t: 'f', pal: { J: '#e8799e', j: '#c2185b', R: '#4a2a3a' } }
});
NPCS.push(
  { id: 'anita', map: 'koperasi', x: 4, y: 2, dir: 'down', ch: 'anita', name: 'Ustadzah Anita', role: 'Pengelola Koperasi, bersama Umi Mida', subj: 'mtk', r: 0 },
  { id: 'nada', map: 'kelas', x: 10, y: 1, dir: 'down', ch: 'nada', name: 'Nada', role: 'OSPEN Bahasa, partner Naysiwa', subj: 'arab' }
);
Object.assign(IDLE, {
  anita: ['Belanja secukupnya, ya. Hemat itu sebagian dari adab santri.', 'Ustadzah dan Umi Mida mencatat setiap pemasukan koperasi dengan jujur.', 'Jangan lupa ucapkan bismillah sebelum makan jajananmu.'],
  nada: ['Ana uhibbu al-lughah al-\'arabiyyah. Aku suka bahasa Arab!', 'Kalau lupa mufrodat, tulis di buku saku lalu ulangi setiap habis shalat.', 'Aku dan Naysiwa membuat papan mufrodat baru di kelas ini.']
});
const isKop = id => id === 'mida' || id === 'anita';
/* cadar untuk santriwati pemain: varian tokoh dengan penutup wajah di bawah mata */
function cadarOf(key, on) {
  const c = CHARS[key]; if (!on || !c || c.cadar) return key;
  const base = c.base || c.t; if (!['f', 'g', 'fb'].includes(base)) return key;
  const k2 = key + '_cd'; if (CHARS[k2]) return k2;
  const tn = base + 'cd';
  if (!TPL[tn]) {
    const t = JSON.parse(JSON.stringify(TPL[base]));
    t.down[6] = R(2, 'JjjjjjjjjJ'); t.down[7] = R(2, 'JjjjjjjjjJ'); t.down[8] = R(2, 'JJjjjjjjJJ');
    t.side[6] = R(2, 'JJJjjjjjjJ'); t.side[7] = R(2, 'JJJjjjjjjJ'); t.side[8] = R(2, 'JJJJjjjjJJ');
    TPL[tn] = t;
  }
  CHARS[k2] = Object.assign({}, c, { t: tn, base, cadar: true });
  return k2;
}
