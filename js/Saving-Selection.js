const KATALOG_MATERI = {
  html: [
    { nomor: 1, judul: 'Mengenal 5 Tag Dasar', deskripsi: 'Pelajari struktur dasar halaman web dengan tag html, head, body, h1, dan p.', siap: true },
    { nomor: 2, judul: 'Judul & Gaya Teks', deskripsi: 'Atur tingkatan judul h1-h4 serta beri gaya tebal dan miring pakai tag b dan i.', siap: true },
    { nomor: 3, judul: 'Menambahkan Gambar', deskripsi: 'Tampilkan gambar pada halaman web menggunakan tag img, src, dan alt.', siap: true },
    { nomor: 4, judul: 'Membuat Tautan (Link)', deskripsi: 'Hubungkan satu halaman web ke halaman lain menggunakan tag a.', siap: false },
    { nomor: 5, judul: 'Membuat Tombol (Button)', deskripsi: 'Buat tombol interaktif pada halaman web menggunakan tag button.', siap: false }
  ],
  css: [
    { nomor: 1, judul: 'Dasar-Dasar Styling CSS', deskripsi: 'Ubah warna teks, latar belakang, dan ukuran huruf dengan color, background-color, dan font-size.', siap: true },
    { nomor: 2, judul: 'Ukuran & Jenis Huruf', deskripsi: 'Atur jenis tulisan dan ketebalan teks menggunakan font-family dan font-weight.', siap: false },
    { nomor: 3, judul: 'Mengatur Jarak & Kotak', deskripsi: 'Atur ruang dan bingkai elemen menggunakan padding, margin, dan border.', siap: false },
    { nomor: 4, judul: 'Menghias Tombol & Sudut Bulat', deskripsi: 'Buat tampilan tombol lebih rapi dengan border-radius dan efek hover.', siap: false },
    { nomor: 5, judul: 'Mengatur Tata Letak', deskripsi: 'Susun elemen halaman web secara berdampingan menggunakan Flexbox dan Grid.', siap: false }
  ]
};
const Fun = {
  _mem: {},
  simpan(k, v) {
    Fun._mem[k] = v;
    const t = JSON.stringify(v);
    ['localStorage', 'sessionStorage'].forEach((s) => { try { window[s].setItem('funcode_' + k, t); } catch {} });
  },
  ambil(k, cad = null) {
    for (const s of ['localStorage', 'sessionStorage']) {
      try { const i = window[s].getItem('funcode_' + k); if (i !== null) return JSON.parse(i); } catch {}
    }
    return k in Fun._mem ? Fun._mem[k] : cad;
  },
  normalkanKarakter: (v) => (v === 'fania' || v === 'sari') ? 'fania' : ((v === 'raffa' || v === 'raka') ? 'raffa' : null),
  daftarMateri: (j) => KATALOG_MATERI[j === 'css' ? 'css' : 'html'] || [],
  ambilProgres: () => { const d = Fun.ambil('progres', {}); return (d && typeof d === 'object' && !Array.isArray(d)) ? d : {}; },
  sudahSelesai: (j, n) => Boolean(Fun.ambilProgres()[`${j}-${n}`]?.selesai),
  hitungProgresJalur(j) {
    const d = Fun.daftarMateri(j);
    return { selesai: d.filter((m) => Fun.sudahSelesai(j, m.nomor)).length, total: d.length };
  },
  hitungRingkasan(j) {
    const b = Object.values(Fun.ambilProgres()).reduce((a, v) => a + (v?.selesai ? (Number(v.bintang) || 1) : 0), 0);
    const h = Fun.hitungProgresJalur('html'), c = Fun.hitungProgresJalur('css');
    const lH = Math.min(h.total, 1 + h.selesai), lC = Math.min(c.total, 1 + c.selesai);
    const l = j === 'css' ? lC : (j === 'html' ? lH : Math.max(lH, lC));
    Fun.simpan('bintang', b);
    Fun.simpan('level', l);
    return { bintang: b, level: l };
  },
  tandaiSelesai(j, n, b = 1) {
    const p = Fun.ambilProgres(), k = `${j}-${n}`, baru = !p[k]?.selesai;
    p[k] = { selesai: true, bintang: Math.max(Number(p[k]?.bintang) || 0, b), waktu: Date.now() };
    Fun.simpan('progres', p);
    const r = Fun.hitungRingkasan(j), tot = Fun.daftarMateri(j).length;
    return { baruPertama: baru, bintang: r.bintang, level: r.level, levelBerikut: n < tot ? n + 1 : null };
  },
  resetProgres: () => { Fun.simpan('progres', {}); Fun.simpan('bintang', 0); Fun.simpan('level', 1); }
};
window.Fun = Fun;