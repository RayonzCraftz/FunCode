const KATALOG_MATERI = {
  html: [
    { nomor: 1, judul: 'Membangun Restoran Impian (5 Tag Dasar)', deskripsi: 'Bangun dinding & atap restoran web: html, head, body, h1, dan p.', siap: true },
    { nomor: 2, judul: 'Papan Judul & Teks Tebal', deskripsi: 'Atur tingkatan judul h1-h4 dan beri gaya tebal/miring pada menu (b & i).', siap: true },
    { nomor: 3, judul: 'Menambah Gambar Makanan', deskripsi: 'Pajang foto menu lezat di restoran web dengan tag img.', siap: true },
    { nomor: 4, judul: 'Membuat Link Pintu Masuk', deskripsi: 'Hubungkan satu halaman restoran ke halaman lain pakai tag a.', siap: false },
    { nomor: 5, judul: 'Daftar Menu & Proyek Mini', deskripsi: 'Susun daftar menu rapi dan selesaikan kerangka restoranmu.', siap: false }
  ],
  css: [
    { nomor: 1, judul: 'Menghias Restoran dengan CSS', deskripsi: 'Hias restoran HTML-mu pakai color, background-color, dan font-size.', siap: true },
    { nomor: 2, judul: 'Ukuran & Jenis Huruf Papan Nama', deskripsi: 'Percantik papan nama restoran dengan ukuran dan gaya tulisan.', siap: false },
    { nomor: 3, judul: 'Kotak & Jarak Ruangan (Box)', deskripsi: 'Atur jarak meja dan kartu dengan padding, margin, dan border.', siap: false },
    { nomor: 4, judul: 'Tombol Pesan & Sudut Bulat', deskripsi: 'Hias tombol melengkung yang nyaman diklik pengunjung.', siap: false },
    { nomor: 5, judul: 'Tata Letak & Dekorasi Final', deskripsi: 'Susun kartu menu berdampingan dan hias restoran impianmu.', siap: false }
  ]
};

const Fun = {
  _mem: {},
  simpan(kunci, nilai) {
    Fun._mem[kunci] = nilai;
    const teks = JSON.stringify(nilai);
    ['localStorage', 'sessionStorage'].forEach((s) => { try { window[s].setItem('funcode_' + kunci, teks); } catch {} });
  },
  ambil(kunci, cadangan = null) {
    for (const s of ['localStorage', 'sessionStorage']) {
      try { const isi = window[s].getItem('funcode_' + kunci); if (isi !== null) return JSON.parse(isi); } catch {}
    }
    return kunci in Fun._mem ? Fun._mem[kunci] : cadangan;
  },
  normalkanKarakter: (v) => (v === 'fania' || v === 'sari') ? 'fania' : ((v === 'raffa' || v === 'raka') ? 'raffa' : null),
  daftarMateri: (jalur) => KATALOG_MATERI[jalur === 'css' ? 'css' : 'html'] || [],
  ambilProgres() {
    const d = Fun.ambil('progres', {});
    return (d && typeof d === 'object' && !Array.isArray(d)) ? d : {};
  },
  sudahSelesai: (jalur, nomor) => Boolean(Fun.ambilProgres()[jalur + '-' + nomor]?.selesai),
  hitungProgresJalur(jalur) {
    const daftar = Fun.daftarMateri(jalur);
    return { selesai: daftar.filter((m) => Fun.sudahSelesai(jalur, m.nomor)).length, total: daftar.length };
  },
  hitungRingkasan(jalur) {
    const p = Fun.ambilProgres();
    const bintang = Object.values(p).reduce((acc, v) => acc + (v?.selesai ? (Number(v.bintang) || 1) : 0), 0);
    const h = Fun.hitungProgresJalur('html'), c = Fun.hitungProgresJalur('css');
    const lvlH = Math.min(h.total, 1 + h.selesai), lvlC = Math.min(c.total, 1 + c.selesai);
    const level = jalur === 'css' ? lvlC : (jalur === 'html' ? lvlH : Math.max(lvlH, lvlC));
    Fun.simpan('bintang', bintang);
    Fun.simpan('level', level);
    return { bintang, level };
  },
  tandaiSelesai(jalur, nomor, bintangBaru = 1) {
    const p = Fun.ambilProgres(), k = jalur + '-' + nomor, baruPertama = !p[k]?.selesai;
    p[k] = { selesai: true, bintang: Math.max(Number(p[k]?.bintang) || 0, bintangBaru), waktu: Date.now() };
    Fun.simpan('progres', p);
    const r = Fun.hitungRingkasan(jalur), total = Fun.daftarMateri(jalur).length;
    return { baruPertama, bintang: r.bintang, level: r.level, levelBerikut: nomor < total ? nomor + 1 : null };
  },
  resetProgres() { Fun.simpan('progres', {}); Fun.simpan('bintang', 0); Fun.simpan('level', 1); }
};

window.Fun = Fun;
