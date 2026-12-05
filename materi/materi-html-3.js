// Funcode - materi/materi-html-3.js
// Data materi HTML Level 3 disinkronkan dengan rekaman ElevenLabs:
// - Raffa: 76.96 detik (assets/audio/html-3-raffa.mp3)
// - Fania: 79.12 detik (assets/audio/html-3-fania.mp3)

(function () {
  function buatAdegan(batas) {
    // batas = [selesaiTanpaFoto, selesaiSimpan, selesaiImg, selesaiSrc, selesaiAlt, selesaiRangkuman, durasi]
    return [
      {
        id: 'menu-tanpa-foto',
        label: 'Belum Ada Foto',
        mulai: 0,
        selesai: batas[0],
        mode: 'menu-tanpa-foto',
        labelAtas: 'LEVEL 3 · MENAMBAH GAMBAR MAKANAN',
        judulBesar: 'MENU BELUM ADA FOTONYA!',
        warna: '#FF8C42',
        pose: 'lambaian',
        efekSuara: 'ting-1',
        fokusKode: []
      },
      {
        id: 'simpan-gambar',
        label: 'Simpan File',
        mulai: batas[0],
        selesai: batas[1],
        mode: 'simpan-gambar',
        labelAtas: 'LANGKAH PERTAMA · SIMPAN GAMBAR',
        judulBesar: 'TARUH DI DEKAT FILE HTML!',
        warna: '#1F6FE0',
        pose: 'tunjuk',
        efekSuara: 'penting',
        fokusKode: []
      },
      {
        id: 'tag-img',
        label: '<img>',
        mulai: batas[1],
        selesai: batas[2],
        mode: 'tag',
        labelAtas: 'TAG GAMBAR · <img>',
        judulBesar: '<img src="..." alt="...">',
        warna: '#FF8C42',
        pose: 'tunjuk',
        efekSuara: 'ting-2',
        sorotBrowser: 'img',
        tampilTitle: true,
        tampilH1: true,
        tampilH2: true,
        tampilP: true,
        fokusKode: ['img']
      },
      {
        id: 'atribut-src',
        label: 'src',
        mulai: batas[2],
        selesai: batas[3],
        mode: 'tag',
        labelAtas: 'ATRIBUT SRC · ALAMAT GAMBAR',
        judulBesar: 'src="nasi-goreng.jpg"',
        warna: '#1F6FE0',
        pose: 'semangat',
        efekSuara: 'ting-3',
        sorotBrowser: 'img',
        tampilTitle: true,
        tampilH1: true,
        tampilH2: true,
        tampilGambar: true,
        tampilP: true,
        tundaGambarDetik: 8.5,
        fokusKode: ['img']
      },
      {
        id: 'atribut-alt',
        label: 'alt',
        mulai: batas[3],
        selesai: batas[4],
        mode: 'tag',
        labelAtas: 'ATRIBUT ALT · JIKA GAMBAR RUSAK',
        judulBesar: 'alt="Ini gambar nasi goreng"',
        warna: '#22B593',
        pose: 'tunjuk',
        efekSuara: 'ting-4',
        sorotBrowser: 'img',
        tampilTitle: true,
        tampilH1: true,
        tampilH2: true,
        tampilGambarRusak: true,
        tampilP: true,
        fokusKode: ['img']
      },
      {
        id: 'rangkuman',
        label: 'Yey!',
        mulai: batas[4],
        selesai: batas[5],
        mode: 'rangkuman',
        labelAtas: 'RANGKUMAN LEVEL 3',
        judulBesar: 'RESTORAN PUNYA FOTO MAKANAN!',
        warna: '#22B593',
        pose: 'semangat',
        efekSuara: 'hore',
        sorotBrowser: 'rangkuman',
        tampilTitle: true,
        tampilH1: true,
        tampilH2: true,
        tampilGambar: true,
        tampilP: true,
        stempel: 'FOTO JADI!',
        fokusKode: ['html-open', 'head', 'body-open', 'h1', 'h2', 'img', 'p', 'body-close', 'html-close']
      },
      {
        id: 'selesai',
        label: 'Praktik',
        mulai: batas[5],
        selesai: batas[6],
        mode: 'outro',
        labelAtas: 'SIAP MENCOBA LEVEL 3?',
        judulBesar: 'TAMBAHKAN GAMBAR MAKANANMU!',
        warna: '#1F6FE0',
        pose: 'lambaian',
        efekSuara: 'penting',
        fokusKode: []
      }
    ];
  }

  function buatSubtitel(skala) {
    function s(detik) {
      return Number((detik * skala).toFixed(2));
    }
    return [
      {
        mulai: s(0.0), selesai: s(6.7), emosi: 'sapa',
        teks: 'HAI, KITA BERTEMU LAGI! RESTORAN IMPIAN KITA SUDAH PUNYA NAMA DAN PAPAN MENU YANG CANTIK.',
        sorot: 'PAPAN MENU'
      },
      {
        mulai: s(6.7), selesai: s(11.6), emosi: 'cerita',
        teks: 'TAPI PENGUNJUNG CUMA BISA MEMBACA NAMA MAKANANNYA. MEREKA BELUM BISA MELIHAT BENTUK MAKANANNYA.',
        sorot: 'BELUM BISA MELIHAT'
      },
      {
        mulai: s(11.6), selesai: s(16.5), emosi: 'tanya',
        teks: 'BAGAIMANA KALAU KITA TAMBAHKAN GAMBAR MAKANAN?',
        sorot: 'GAMBAR MAKANAN'
      },
      {
        mulai: s(16.5), selesai: s(23.2), emosi: 'tegas',
        teks: 'EITS, SEBELUM MUNCULIN GAMBAR, SIMPAN FILE GAMBARNYA DULU DI DEKAT FILE HTML YA!',
        sorot: 'DEKAT FILE HTML'
      },
      {
        mulai: s(23.2), selesai: s(26.5), emosi: 'cerita',
        teks: 'JANGAN LUPA, BERI GAMBARNYA NAMA YANG MUDAH DIINGAT!',
        sorot: 'MUDAH DIINGAT'
      },
      {
        mulai: s(26.5), selesai: s(35.0), emosi: 'semangat',
        teks: 'DI HTML, KITA PUNYA TAG <IMG> UNTUK MENAMPILKAN GAMBAR, MISALNYA NASI GORENG YANG LEZAT!',
        sorot: 'TAG <IMG>'
      },
      {
        mulai: s(35.0), selesai: s(43.5), emosi: 'cerita',
        teks: 'KENALAN DENGAN SRC! SRC MEMBERITAHU HTML NAMA GAMBAR TADI, MISALNYA NASI-GORENG.JPG.',
        sorot: 'SRC'
      },
      {
        mulai: s(43.5), selesai: s(50.0), emosi: 'hore',
        teks: 'KALAU NAMA DAN LOKASINYA BENAR... TADA! GAMBAR NASI GORENG MUNCUL DI WEBSITE KITA!',
        sorot: 'TADA!'
      },
      {
        mulai: s(50.0), selesai: s(56.0), emosi: 'tanya',
        teks: 'TAPI, GIMANA KALAU GAMBARNYA TIBA-TIBA NGGAK BISA DIBUKA?',
        sorot: 'NGGAK BISA DIBUKA'
      },
      {
        mulai: s(56.0), selesai: s(62.3), emosi: 'tegas',
        teks: 'TENANG, PAKAI ALT! ALT MEMBERI KETERANGAN JIKA GAMBAR RUSAK: INI GAMBAR NASI GORENG.',
        sorot: 'ALT'
      },
      {
        mulai: s(62.3), selesai: s(67.5), emosi: 'cerita',
        teks: 'JADI, ORANG-ORANG TETAP TAHU GAMBAR APA YANG DITAMPILKAN WALAU GAMBARNYA RUSAK!',
        sorot: 'TETAP TAHU'
      },
      {
        mulai: s(67.5), selesai: s(72.0), emosi: 'hore',
        teks: 'YEY! SEKARANG RESTORAN KITA PUNYA GAMBAR MAKANAN!',
        sorot: 'YEY!'
      },
      {
        mulai: s(72.0), selesai: s(76.96), emosi: 'sapa',
        teks: 'KLIK AYO PRAKTIK UNTUK MENAMBAHKAN GAMBAR MAKANANMU DAN KUMPULKAN BINTANG KETIGAMU!',
        sorot: 'AYO PRAKTIK'
      }
    ];
  }

  const adeganRaffa = buatAdegan([16.5, 26.5, 35.0, 50.0, 67.5, 72.0, 76.96]);
  const adeganFania = buatAdegan([16.96, 27.24, 35.98, 51.40, 69.39, 74.02, 79.12]);
  const subtitelRaffa = buatSubtitel(1);
  const subtitelFania = buatSubtitel(79.12 / 76.96);

  window.FUN_MATERI = window.FUN_MATERI || {};
  window.FUN_MATERI['html-3'] = {
    id: 'html-3',
    materi: 'html',
    nomor: 3,
    level: 3,
    judul: 'Menambah Gambar Makanan',
    durasi: 76.96,
    audio: {
      raffa: 'assets/audio/html-3-raffa.mp3',
      fania: 'assets/audio/html-3-fania.mp3'
    },
    tabJudul: 'Menu Restoran Impian',
    hasilH1: 'Restoran Impian',
    hasilH2: 'Menu Spesial: Nasi Goreng',
    hasilP: 'Nasi goreng lezat buatan koki restoran impian!',
    teksAkhir: 'Yey! Kamu sudah bisa menampilkan gambar makanan pakai <img>, src, dan alt!',
    tombolAkhir: 'Ayo Praktik Pasang Gambar!',
    kode: [
      { id: 'html-open', teks: '<html>' },
      { id: 'head', teks: '  <head><title>Menu Restoran Impian</title></head>' },
      { id: 'body-open', teks: '  <body>' },
      { id: 'h1', teks: '    <h1>Restoran Impian</h1>' },
      { id: 'h2', teks: '    <h2>Menu Spesial: Nasi Goreng</h2>' },
      { id: 'img', teks: '    <img src="nasi-goreng.jpg" alt="Ini gambar nasi goreng">' },
      { id: 'p', teks: '    <p>Nasi goreng lezat buatan koki restoran impian!</p>' },
      { id: 'body-close', teks: '  </body>' },
      { id: 'html-close', teks: '</html>' }
    ],
    kartuIntro: [
      { id: 'img', tag: '<img>', peran: 'Tag Gambar', warna: '#FF8C42' },
      { id: 'src', tag: 'src', peran: 'Nama File Gambar', warna: '#1F6FE0' },
      { id: 'alt', tag: 'alt', peran: 'Keterangan Jika Rusak', warna: '#22B593' }
    ],
    adegan: adeganRaffa,
    subtitel: subtitelRaffa,
    varianKarakter: {
      raffa: {
        durasi: 76.96,
        adegan: adeganRaffa,
        subtitel: subtitelRaffa
      },
      fania: {
        durasi: 79.12,
        adegan: adeganFania,
        subtitel: subtitelFania
      }
    },
    praktik: {
      lencana: 'MISI LEVEL 3',
      judul: 'Pajang Gambar Nasi Goreng di Menu!',
      instruksiHTML:
        'Di dalam <code>&lt;body&gt;</code>, pasang tag gambar <code>&lt;img src="nasi-goreng.jpg" alt="Ini gambar nasi goreng"&gt;</code>, lalu lengkapi dengan judul <code>&lt;h1&gt;</code> dan keterangan <code>&lt;p&gt;</code>!',
      petunjuk:
        'Ketik <img src="nasi-goreng.jpg" alt="Ini gambar nasi goreng"> di bawah <h1>Restoran Impian</h1>. Ingat, tag <img> tidak perlu penutup.',
      kodeAwal:
        '<html>\n' +
        '  <head>\n' +
        '    <title>Menu Restoran Impian</title>\n' +
        '  </head>\n' +
        '  <body>\n' +
        '    <h1>Restoran Impian</h1>\n' +
        '    <!-- Tambahkan <img src="..." alt="..."> di bawah ini -->\n' +
        '    \n' +
        '    <p>Nasi goreng lezat buatan koki!</p>\n' +
        '  </body>\n' +
        '</html>',
      cekList: [
        { kunci: 'h1', label: '<h1> Resto' },
        { kunci: 'img', label: '<img> Gambar' },
        { kunci: 'src', label: 'src Nama File' },
        { kunci: 'alt', label: 'alt Keterangan' },
        { kunci: 'p', label: '<p> Cerita' }
      ]
    }
  };
})();
