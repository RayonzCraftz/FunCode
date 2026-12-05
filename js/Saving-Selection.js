// Funcode - Saving-Selection.js
// File JavaScript bersama untuk semua layar.
// Menyimpan pilihan karakter/materi serta progres level & bintang di browser
// (localStorage, cadangan sessionStorage, dan cadangan terakhir di memori).

const KATALOG_MATERI = {
  html: [
    { nomor: 1, judul: 'Mengenal struktur 5 Tag Dasar', deskripsi: 'di materi ini kita bakal kenalan sama tag: html, head, body, h1, dan p.', siap: true },
    { nomor: 2, judul: 'Tingkatan Judul & Dekorasi Teks Sederhana', deskripsi: 'Atur tingkatan judul h1-h4 dan beri gaya tebal/miring pada teks (b & i).', siap: true },
    { nomor: 3, judul: 'Cara Menampilkan Gambar', deskripsi: 'Pajang foto yang ingin kamu tampilkan di website engan tag img.', siap: true },
    { nomor: 4, judul: 'Membuat Tombol Sederhana', deskripsi: 'Coba untuk buat tombol sederhana agar bisa dikembangkan nantinya!.', siap: false },
    { nomor: 5, judul: 'Menampilkan Sebuah Link', deskripsi: 'Tampilkan sebuah link yang menuju halaman lain', siap: false }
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
  _memori: {},

  simpan(kunci, nilai) {
    Fun._memori[kunci] = nilai;
    const teks = JSON.stringify(nilai);
    ['localStorage', 'sessionStorage'].forEach(function (nama) {
      try { window[nama].setItem('funcode_' + kunci, teks); } catch (e) { /* diabaikan */ }
    });
  },

  ambil(kunci, cadangan = null) {
    const tempat = ['localStorage', 'sessionStorage'];
    for (let i = 0; i < tempat.length; i++) {
      try {
        const data = window[tempat[i]].getItem('funcode_' + kunci);
        if (data !== null) return JSON.parse(data);
      } catch (e) { /* lanjut ke cadangan berikutnya */ }
    }
    return kunci in Fun._memori ? Fun._memori[kunci] : cadangan;
  },

  normalkanKarakter(nilai) {
    if (nilai === 'fania' || nilai === 'sari') return 'fania';
    if (nilai === 'raffa' || nilai === 'raka') return 'raffa';
    return null;
  },

  daftarMateri(jalur) {
    return KATALOG_MATERI[jalur === 'css' ? 'css' : 'html'] || [];
  },

  ambilProgres() {
    const data = Fun.ambil('progres', {});
    return (data && typeof data === 'object' && !Array.isArray(data)) ? data : {};
  },

  sudahSelesai(jalur, nomor) {
    const progres = Fun.ambilProgres();
    const item = progres[jalur + '-' + nomor];
    return Boolean(item && item.selesai);
  },

  hitungRingkasan(jalur) {
    const progres = Fun.ambilProgres();
    let bintang = 0;
    Object.keys(progres).forEach(function (k) {
      if (progres[k] && progres[k].selesai) {
        bintang += Number(progres[k].bintang) || 1;
      }
    });

    const htmlProgres = Fun.hitungProgresJalur('html');
    const cssProgres = Fun.hitungProgresJalur('css');
    const levelHtml = Math.min(htmlProgres.total, 1 + htmlProgres.selesai);
    const levelCss = Math.min(cssProgres.total, 1 + cssProgres.selesai);
    const level = jalur === 'css'
      ? levelCss
      : (jalur === 'html' ? levelHtml : Math.max(levelHtml, levelCss));

    Fun.simpan('bintang', bintang);
    Fun.simpan('level', level);
    return { bintang: bintang, level: level };
  },

  hitungProgresJalur(jalur) {
    const daftar = Fun.daftarMateri(jalur);
    let selesai = 0;
    daftar.forEach(function (m) {
      if (Fun.sudahSelesai(jalur, m.nomor)) selesai += 1;
    });
    return { selesai: selesai, total: daftar.length };
  },

  tandaiSelesai(jalur, nomor, bintangBaru = 1) {
    const progres = Fun.ambilProgres();
    const kunci = jalur + '-' + nomor;
    const baruPertama = !(progres[kunci] && progres[kunci].selesai);
    progres[kunci] = {
      selesai: true,
      bintang: Math.max(Number(progres[kunci] && progres[kunci].bintang) || 0, bintangBaru),
      waktu: Date.now()
    };
    Fun.simpan('progres', progres);
    const ringkasan = Fun.hitungRingkasan(jalur);
    const daftar = Fun.daftarMateri(jalur);
    return {
      baruPertama: baruPertama,
      bintang: ringkasan.bintang,
      level: ringkasan.level,
      levelBerikut: nomor < daftar.length ? nomor + 1 : null
    };
  },

  resetProgres() {
    Fun.simpan('progres', {});
    Fun.simpan('bintang', 0);
    Fun.simpan('level', 1);
  }
};

window.Fun = Fun;
