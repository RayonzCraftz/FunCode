// - Raffa: 83.68 detik (assets/audio/css-1-raffa.mp3)
// - Fania: 84.80 detik (assets/audio/css-1-fania.mp3)

(function () {
  function buatAdeganCss(batas) {
    // batas = [selesaiPolos, selesaiAlatCss, selesaiColor, selesaiBg, selesaiFontSize, selesaiRangkuman, durasi]
    return [
      {
        id: 'restoran-polos',
        label: 'Resto Polos',
        mulai: 0,
        selesai: batas[0],
        mode: 'resto-polos',
        labelAtas: 'CSS LEVEL 1 · HTML CUMAN BUAT KERANGKA, JADI HIASANNYA BELUM ADA',
        judulBesar: 'KERANGKA RESTORAN SUDAH JADI!',
        warna: '#D97742',
        pose: 'lambaian',
        efekSuara: 'ting-1',
        fokusKode: []
      },
      {
        id: 'alat-ajaib-css',
        label: 'Alat CSS',
        mulai: batas[0],
        selesai: batas[1],
        mode: 'alat-css',
        labelAtas: 'TEMAN BARU · ALAT AJAIB CSS',
        judulBesar: 'HIAS RESTORAN PAKAI EMBER CAT CSS!',
        warna: '#FF4F87',
        pose: 'semangat',
        efekSuara: 'penting',
        fokusKode: []
      },
      {
        id: 'css-color',
        label: 'color',
        mulai: batas[1],
        selesai: batas[2],
        mode: 'tag',
        labelAtas: 'PERINTAH 1/3 · WARNA TULISAN',
        judulBesar: 'color: blue;',
        warna: '#1F6FE0',
        pose: 'tunjuk',
        efekSuara: 'ting-2',
        sorotBrowser: 'h1',
        tampilTitle: true,
        tampilH1: true,
        tampilP: true,
        gayaBrowser: ['polos-awal', 'warna-biru'],
        fokusKode: ['h1-open', 'css-color', 'h1-close']
      },
      {
        id: 'css-bg',
        label: 'background-color',
        mulai: batas[2],
        selesai: batas[3],
        mode: 'tag',
        labelAtas: 'PERINTAH 2/3 · WARNA LATAR MENU',
        judulBesar: 'background-color: yellow;',
        warna: '#E5A900',
        pose: 'tunjuk',
        efekSuara: 'ting-3',
        sorotBrowser: 'p',
        tampilTitle: true,
        tampilH1: true,
        tampilP: true,
        gayaBrowser: ['warna-biru', 'latar-kuning'],
        fokusKode: ['p-open', 'css-bg', 'p-close']
      },
      {
        id: 'css-size',
        label: 'font-size',
        mulai: batas[3],
        selesai: batas[4],
        mode: 'tag',
        labelAtas: 'PERINTAH 3/3 · UKURAN TULISAN',
        judulBesar: 'font-size: 38px;',
        warna: '#22B593',
        pose: 'tunjuk',
        efekSuara: 'ting-4',
        sorotBrowser: 'h1',
        tampilTitle: true,
        tampilH1: true,
        tampilP: true,
        gayaBrowser: ['warna-biru', 'latar-kuning', 'ukuran-besar'],
        fokusKode: ['h1-open', 'css-size', 'h1-close']
      },
      {
        id: 'rangkuman',
        label: 'Rangkuman',
        mulai: batas[4],
        selesai: batas[5],
        mode: 'rangkuman',
        labelAtas: 'RANGKUMAN CSS LEVEL 1',
        judulBesar: 'RESTORAN CANTIK & BERWARNA!',
        warna: '#22B593',
        pose: 'semangat',
        efekSuara: 'hore',
        sorotBrowser: 'rangkuman',
        tampilTitle: true,
        tampilH1: true,
        tampilP: true,
        gayaBrowser: ['warna-biru', 'latar-kuning', 'ukuran-besar'],
        stempel: 'HIASAN JADI!',
        fokusKode: ['style-open', 'h1-open', 'css-color', 'css-size', 'h1-close', 'p-open', 'css-bg', 'p-close', 'style-close']
      },
      {
        id: 'selesai',
        label: 'Praktik',
        mulai: batas[5],
        selesai: batas[6],
        mode: 'outro',
        labelAtas: 'SIAP MENGHIAS RESTORAN?',
        judulBesar: 'WAKTUNYA PRAKTIK CSS!',
        warna: '#1F6FE0',
        pose: 'lambaian',
        efekSuara: 'penting',
        fokusKode: []
      }
    ];
  }

  function buatSubtitelCss(skala) {
    function s(detik) {
      return Number((detik * skala).toFixed(2));
    }
    return [
      {
        mulai: s(0.0), selesai: s(6.6), emosi: 'sapa',
        teks: 'HAI! SELAMAT DATANG DI PETUALANGAN BARU! MASIH INGAT RESTORAN IMPIAN YANG KITA BANGUN DENGAN HTML?',
        sorot: 'RESTORAN IMPIAN',
        sorotResto: 'restoran'
      },
      {
        mulai: s(6.8), selesai: s(11.9), emosi: 'cerita',
        teks: 'BAYANGKAN, SAAT MEMBUAT WEBSITE, KITA SEBENARNYA SEDANG MEMBANGUN RESTORAN IMPIAN.',
        sorot: 'MEMBANGUN RESTORAN IMPIAN',
        sorotResto: 'semua'
      },
      {
        mulai: s(12.1), selesai: s(18.9), emosi: 'cerita',
        teks: 'DENGAN HTML, KITA SUDAH MEMBUAT BANGUNANNYA, SEPERTI DINDING, ATAP, DAN PAPAN MENU.',
        sorot: 'DINDING, ATAP, DAN PAPAN MENU',
        sorotResto: 'body'
      },
      {
        mulai: s(19.0), selesai: s(24.0), emosi: 'tanya',
        teks: 'TAPI, KOK RESTORANNYA MASIH POLOS YA? WARNANYA NGGAK MENARIK, BAHKAN NGGAK ADA HIASAN!',
        sorot: 'MASIH POLOS',
        sorotResto: 'restoran'
      },
      {
        mulai: s(24.2), selesai: s(28.5), emosi: 'semangat',
        teks: 'TENANG! KITA PUNYA TEMAN BARU BERNAMA CSS!',
        sorot: 'CSS',
        sorotResto: 'semua'
      },
      {
        mulai: s(28.5), selesai: s(37.1), emosi: 'cerita',
        teks: 'CSS ITU ALAT AJAIB UNTUK MENGHIAS RESTORAN: MEMBERI WARNA, MENGUBAH UKURAN TULISAN, DAN MEMBUATNYA CANTIK!',
        sorot: 'ALAT AJAIB',
        sorotResto: 'semua'
      },
      {
        mulai: s(37.3), selesai: s(43.4), emosi: 'semangat',
        teks: 'PERTAMA, YUK WARNAI TULISAN NAMA RESTORAN! KITA GUNAKAN PERINTAH COLOR UNTUK MENGUBAH WARNA TULISAN.',
        sorot: 'COLOR'
      },
      {
        mulai: s(43.5), selesai: s(48.9), emosi: 'cerita',
        teks: 'MISALNYA DARI HITAM MENJADI BIRU! WAH, JADI LEBIH MENARIK KAN?',
        sorot: 'MENJADI BIRU'
      },
      {
        mulai: s(49.1), selesai: s(55.7), emosi: 'tanya',
        teks: 'TAPI, PAPAN MENU KITA MASIH POLOS. BAGAIMANA KALAU KITA BERI WARNA KUNING?',
        sorot: 'WARNA KUNING'
      },
      {
        mulai: s(55.9), selesai: s(59.5), emosi: 'tegas',
        teks: 'GUNAKAN BACKGROUND-COLOR! PERINTAH INI MENGUBAH WARNA BAGIAN BELAKANG TULISAN ATAU KOTAK.',
        sorot: 'BACKGROUND-COLOR'
      },
      {
        mulai: s(59.7), selesai: s(65.8), emosi: 'semangat',
        teks: 'SEKARANG, AYO BUAT NAMA RESTORAN KITA LEBIH BESAR! GUNAKAN FONT-SIZE UNTUK MENGATUR UKURAN TULISAN.',
        sorot: 'FONT-SIZE'
      },
      {
        mulai: s(66.0), selesai: s(68.9), emosi: 'cerita',
        teks: 'BESARKAN SEDIKIT SUPAYA NAMA RESTORAN MUDAH DILIHAT!',
        sorot: 'MUDAH DILIHAT'
      },
      {
        mulai: s(69.0), selesai: s(74.5), emosi: 'hore',
        teks: 'YEY! RESTORAN KITA SEKARANG PUNYA WARNA DAN TULISAN YANG LEBIH MENARIK!',
        sorot: 'YEY!'
      },
      {
        mulai: s(74.5), selesai: s(80.6), emosi: 'cerita',
        teks: 'HARI INI KITA SUDAH BELAJAR COLOR, BACKGROUND-COLOR, DAN FONT-SIZE!',
        sorot: 'COLOR, BACKGROUND-COLOR, DAN FONT-SIZE'
      },
      {
        mulai: s(80.8), selesai: s(83.68), emosi: 'sapa',
        teks: 'SEKARANG GILIRANMU MENGHIAS RESTORAN SENDIRI! KLIK AYO PRAKTIK DAN KUMPULKAN BINTANG PERTAMAMU!',
        sorot: 'AYO PRAKTIK'
      }
    ];
  }

  const adeganRaffa = buatAdeganCss([24.10, 37.15, 48.95, 59.55, 68.95, 80.65, 83.68]);
  const adeganFania = buatAdeganCss([24.42, 37.65, 49.60, 60.35, 69.87, 81.73, 84.80]);
  const subtitelRaffa = buatSubtitelCss(1);
  const subtitelFania = buatSubtitelCss(84.80 / 83.68);

  window.FUN_MATERI = window.FUN_MATERI || {};
  window.FUN_MATERI['css-1'] = {
    id: 'css-1',
    materi: 'css',
    nomor: 1,
    level: 1,
    judul: 'Menghias Restoran dengan CSS',
    durasi: 83.68,
    audio: {
      raffa: 'assets/audio/css-1-raffa.mp3',
      fania: 'assets/audio/css-1-fania.mp3'
    },
    tabJudul: 'Restoran Impian (CSS)',
    hasilH1: 'Restoran Impian',
    hasilP: 'Papan Menu: Nasi Goreng Spesial!',
    teksAkhir: 'Keren! Kamu sudah belajar menghias restoran pakai color, background-color, dan font-size!',
    tombolAkhir: 'Ayo Praktik Menghias Restoran!',
    kode: [
      { id: 'style-open', teks: '<style>' },
      { id: 'h1-open', teks: '  h1 {' },
      { id: 'css-color', teks: '    color: blue;' },
      { id: 'css-size', teks: '    font-size: 38px;' },
      { id: 'h1-close', teks: '  }' },
      { id: 'p-open', teks: '  p {' },
      { id: 'css-bg', teks: '    background-color: yellow;' },
      { id: 'p-close', teks: '  }' },
      { id: 'style-close', teks: '</style>' }
    ],
    kartuIntro: [
      { id: 'color', tag: 'color', peran: 'Warna Tulisan', warna: '#1F6FE0' },
      { id: 'bg', tag: 'background-color', peran: 'Warna Latar', warna: '#FFC93C', teksGelap: true },
      { id: 'size', tag: 'font-size', peran: 'Ukuran Tulisan', warna: '#22B593' }
    ],
    adegan: adeganRaffa,
    subtitel: subtitelRaffa,
    varianKarakter: {
      raffa: {
        durasi: 83.68,
        adegan: adeganRaffa,
        subtitel: subtitelRaffa
      },
      fania: {
        durasi: 84.80,
        adegan: adeganFania,
        subtitel: subtitelFania
      }
    },
    praktik: {
      lencana: 'MISI CSS LEVEL 1',
      judul: 'Hias Restoran Impian dengan CSS!',
      instruksiHTML:
        'Di dalam <code>&lt;style&gt;</code>, beri warna tulisan <code>h1</code> pakai <code>color</code> (misal <code>blue</code>), besarkan ukurannya pakai <code>font-size</code> (misal <code>36px</code>), lalu beri warna latar papan menu <code>p</code> pakai <code>background-color</code> (misal <code>yellow</code>)!',
      petunjuk:
        'Ketik color: blue; dan font-size: 36px; di dalam h1 { ... }, lalu background-color: yellow; di dalam p { ... }.',
      kodeAwal:
        '<html>\n' +
        '  <head>\n' +
        '    <title>Restoran Impian</title>\n' +
        '    <style>\n' +
        '      h1 {\n' +
        '        /* Tambahkan color dan font-size di sini */\n' +
        '        \n' +
        '      }\n' +
        '      p {\n' +
        '        /* Tambahkan background-color di sini */\n' +
        '        \n' +
        '      }\n' +
        '    </style>\n' +
        '  </head>\n' +
        '  <body>\n' +
        '    <h1>Restoran Impian</h1>\n' +
        '    <p>Papan Menu: Nasi Goreng Spesial!</p>\n' +
        '  </body>\n' +
        '</html>',
      cekList: [
        { kunci: 'style', label: '<style>' },
        { kunci: 'color', label: 'color' },
        { kunci: 'bg', label: 'background-color' },
        { kunci: 'size', label: 'font-size' }
      ]
    }
  };
})();
