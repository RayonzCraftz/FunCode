// Funcode - materi/materi-html-2.js
// Data materi HTML Level 2 disinkronkan dengan rekaman ElevenLabs:
// - Raffa: 63.60 detik (assets/audio/html-2-raffa.mp3)
// - Fania: 65.20 detik (assets/audio/html-2-fania.mp3)

(function () {
  function buatAdegan(batas) {
    // batas = [selesaiKosong, selesaiKenalH, selesaiTingkatan, selesaiNasgor, selesaiTagB, selesaiTagI, selesaiRangkuman, durasi]
    return [
      {
        id: 'menu-kosong',
        label: 'Menu Kosong',
        mulai: 0,
        selesai: batas[0],
        mode: 'menu-kosong',
        labelAtas: 'LEVEL 2 · PAPAN MENU KOSONG',
        judulBesar: 'PAPAN MENUNYA MASIH KOSONG!',
        warna: '#FF8C42',
        pose: 'lambaian',
        efekSuara: 'ting-1',
        fokusKode: []
      },
      {
        id: 'menu-resto',
        label: 'h2, h3, h4',
        mulai: batas[0],
        selesai: batas[1],
        mode: 'menu-resto',
        labelAtas: 'TEMAN BARU · H2, H3, DAN H4',
        judulBesar: 'ISI PAPAN MENU RESTORAN!',
        warna: '#1F6FE0',
        pose: 'tunjuk',
        efekSuara: 'ting-2',
        fokusKode: []
      },
      {
        id: 'perbandingan-h',
        label: 'Tingkatan',
        mulai: batas[1],
        selesai: batas[2],
        mode: 'perbandingan-h',
        labelAtas: 'TINGKATAN JUDUL HTML',
        judulBesar: 'KOTAK BESAR & KOTAK KECIL!',
        warna: '#FF8C42',
        pose: 'tunjuk',
        efekSuara: 'penting',
        fokusKode: []
      },
      {
        id: 'lihat-nasgor',
        label: 'Nasi Goreng',
        mulai: batas[2],
        selesai: batas[3],
        mode: 'tag',
        labelAtas: 'MENU MAKANAN · NASI GORENG',
        judulBesar: 'ADA MENU NASI GORENG!',
        warna: '#FF8C42',
        pose: 'semangat',
        efekSuara: 'ting-3',
        sorotBrowser: 'h4',
        tampilTitle: true,
        tampilH1: true,
        tampilH2: true,
        tampilH3: true,
        tampilH4: true,
        tampilGambar: true,
        tampilP: true,
        fokusKode: ['h2', 'h3', 'h4']
      },
      {
        id: 'tag-b',
        label: '<b>',
        mulai: batas[3],
        selesai: batas[4],
        mode: 'tag',
        labelAtas: 'TAG TEBAL · <b> ... </b>',
        judulBesar: '<b>Nasi Goreng</b>',
        warna: '#E5A900',
        pose: 'tunjuk',
        efekSuara: 'ting-4',
        sorotBrowser: 'b',
        tampilTitle: true,
        tampilH1: true,
        tampilH2: true,
        tampilH3: true,
        tampilH4: true,
        tampilGambar: true,
        tampilP: true,
        fokusKode: ['p']
      },
      {
        id: 'tag-i',
        label: '<i>',
        mulai: batas[4],
        selesai: batas[5],
        mode: 'tag',
        labelAtas: 'TAG MIRING · <i> ... </i>',
        judulBesar: '<i>Spesial</i>',
        warna: '#FF4F87',
        pose: 'tunjuk',
        efekSuara: 'ting-5',
        sorotBrowser: 'i',
        tampilTitle: true,
        tampilH1: true,
        tampilH2: true,
        tampilH3: true,
        tampilH4: true,
        tampilGambar: true,
        tampilP: true,
        fokusKode: ['p']
      },
      {
        id: 'rangkuman',
        label: 'Hore!',
        mulai: batas[5],
        selesai: batas[6],
        mode: 'rangkuman',
        labelAtas: 'RANGKUMAN LEVEL 2',
        judulBesar: 'PAPAN MENU RAPI & MENARIK!',
        warna: '#22B593',
        pose: 'semangat',
        efekSuara: 'hore',
        sorotBrowser: 'rangkuman',
        tampilTitle: true,
        tampilH1: true,
        tampilH2: true,
        tampilH3: true,
        tampilH4: true,
        tampilGambar: true,
        tampilP: true,
        stempel: 'MENU JADI!',
        fokusKode: ['html-open', 'head', 'body-open', 'h1', 'h2', 'h3', 'h4', 'p', 'body-close', 'html-close']
      },
      {
        id: 'selesai',
        label: 'Praktik',
        mulai: batas[6],
        selesai: batas[7],
        mode: 'outro',
        labelAtas: 'SIAP MENCOBA LEVEL 2?',
        judulBesar: 'BANTU {NAMA} SUSUN MENU!',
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
        mulai: s(0.0), selesai: s(5.3), emosi: 'sapa',
        teks: 'HAI, KITA BERTEMU LAGI! WAH, RESTORAN IMPIANMU SUDAH PUNYA NAMA!',
        sorot: 'SUDAH PUNYA NAMA'
      },
      {
        mulai: s(5.3), selesai: s(9.4), emosi: 'cerita',
        teks: 'TAPI PAPAN MENUNYA MASIH KOSONG NIH. YUK, KITA BUAT BERSAMA!',
        sorot: 'MASIH KOSONG'
      },
      {
        mulai: s(9.4), selesai: s(14.5), emosi: 'cerita',
        teks: 'KEMARIN KITA SUDAH BELAJAR <H1> UNTUK NAMA RESTORAN. SEKARANG KITA PUNYA TEMAN BARU!',
        sorot: 'TEMAN BARU'
      },
      {
        mulai: s(14.5), selesai: s(22.8), emosi: 'semangat',
        teks: 'ADA <H2> UNTUK MENU RESTORAN, LALU <H3> UNTUK MAKANAN, DAN <H4> UNTUK MENU NASI!',
        sorot: '<H2>, <H3>, DAN <H4>'
      },
      {
        mulai: s(22.8), selesai: s(27.6), emosi: 'cerita',
        teks: 'JADI, JUDULNYA PUNYA TINGKATAN: DARI JUDUL BESAR, LALU JUDUL YANG LEBIH KECIL.',
        sorot: 'TINGKATAN',
        sorotH: 'semua'
      },
      {
        mulai: s(27.6), selesai: s(31.8), emosi: 'tegas',
        teks: 'SEPERTI KOTAK BESAR YANG PUNYA KOTAK-KOTAK KECIL DI DALAMNYA!',
        sorot: 'KOTAK-KOTAK KECIL',
        sorotH: 'tangga'
      },
      {
        mulai: s(31.8), selesai: s(37.5), emosi: 'semangat',
        teks: 'SEKARANG LIHAT MENU MAKANAN KITA! WAH, ADA NASI GORENG! BAGAIMANA SUPAYA NAMANYA LEBIH TEBAL?',
        sorot: 'NASI GORENG'
      },
      {
        mulai: s(37.5), selesai: s(41.5), emosi: 'tegas',
        teks: 'GUNAKAN TAG <B>! <B> MEMBUAT TULISAN JADI TEBAL.',
        sorot: 'TAG <B>'
      },
      {
        mulai: s(41.5), selesai: s(46.2), emosi: 'cerita',
        teks: 'KALAU INGIN TULISAN MIRING, KITA GUNAKAN TAG <I>, MISALNYA KATA SPESIAL.',
        sorot: 'TAG <I>'
      },
      {
        mulai: s(46.2), selesai: s(49.5), emosi: 'tegas',
        teks: 'MUDAH KAN? JANGAN LUPA TUTUP KEMBALI TAG-NYA YA!',
        sorot: 'TUTUP KEMBALI'
      },
      {
        mulai: s(49.5), selesai: s(55.5), emosi: 'hore',
        teks: 'HORE! SEKARANG PAPAN MENU RESTORANMU PUNYA JUDUL YANG RAPI DAN TULISAN YANG MENARIK!',
        sorot: 'HORE!'
      },
      {
        mulai: s(55.5), selesai: s(63.6), emosi: 'sapa',
        teks: 'KLIK AYO PRAKTIK DAN BANTU {NAMA} MENYELESAIKAN PAPAN MENU RESTORAN IMPIAN KITA!',
        sorot: 'AYO PRAKTIK'
      }
    ];
  }

  const adeganRaffa = buatAdegan([9.4, 22.8, 31.8, 37.5, 41.5, 49.5, 55.5, 63.60]);
  const adeganFania = buatAdegan([9.6, 23.4, 32.6, 38.4, 42.5, 50.7, 56.9, 65.20]);
  const subtitelRaffa = buatSubtitel(1);
  const subtitelFania = buatSubtitel(65.20 / 63.60);

  window.FUN_MATERI = window.FUN_MATERI || {};
  window.FUN_MATERI['html-2'] = {
    id: 'html-2',
    materi: 'html',
    nomor: 2,
    level: 2,
    judul: 'Papan Judul & Teks Tebal',
    durasi: 63.60,
    audio: {
      raffa: 'assets/audio/html-2-raffa.mp3',
      fania: 'assets/audio/html-2-fania.mp3'
    },
    tabJudul: 'Menu Restoran Impian',
    hasilH1: 'Restoran Impian',
    hasilH2: 'Menu Restoran',
    hasilH3: 'Makanan',
    hasilH4: 'Menu Nasi',
    hasilPHTML: '<b>Nasi Goreng</b> <i>Spesial</i>!',
    teksAkhir: 'Hore! Kamu sudah belajar tingkatan judul h1-h4 serta teks tebal <b> dan miring <i>!',
    tombolAkhir: 'Ayo Praktik Menyusun Menu!',
    kode: [
      { id: 'html-open', teks: '<html>' },
      { id: 'head', teks: '  <head><title>Menu Restoran Impian</title></head>' },
      { id: 'body-open', teks: '  <body>' },
      { id: 'h1', teks: '    <h1>Restoran Impian</h1>' },
      { id: 'h2', teks: '    <h2>Menu Restoran</h2>' },
      { id: 'h3', teks: '    <h3>Makanan</h3>' },
      { id: 'h4', teks: '    <h4>Menu Nasi</h4>' },
      { id: 'p', teks: '    <p><b>Nasi Goreng</b> <i>Spesial</i>!</p>' },
      { id: 'body-close', teks: '  </body>' },
      { id: 'html-close', teks: '</html>' }
    ],
    kartuIntro: [
      { id: 'h2', tag: '<h2>', peran: 'Menu Restoran', warna: '#1F6FE0' },
      { id: 'h3', tag: '<h3>', peran: 'Makanan', warna: '#22B593' },
      { id: 'h4', tag: '<h4>', peran: 'Menu Nasi', warna: '#FF8C42' },
      { id: 'b', tag: '<b>', peran: 'Huruf Tebal', warna: '#FFC93C', teksGelap: true },
      { id: 'i', tag: '<i>', peran: 'Huruf Miring', warna: '#FF4F87' }
    ],
    adegan: adeganRaffa,
    subtitel: subtitelRaffa,
    varianKarakter: {
      raffa: {
        durasi: 63.60,
        adegan: adeganRaffa,
        subtitel: subtitelRaffa
      },
      fania: {
        durasi: 65.20,
        adegan: adeganFania,
        subtitel: subtitelFania
      }
    },
    praktik: {
      lencana: 'MISI LEVEL 2',
      judul: 'Susun Papan Menu Restoranmu!',
      instruksiHTML:
        'Setelah ada <code>&lt;h1&gt;</code>, tambahkan <code>&lt;h2&gt;Menu Restoran&lt;/h2&gt;</code>, lalu <code>&lt;h3&gt;Makanan&lt;/h3&gt;</code>, dan <code>&lt;h4&gt;Menu Nasi&lt;/h4&gt;</code>. Di bawahnya tulis <code>&lt;p&gt;...&lt;/p&gt;</code> berisi kata tebal <code>&lt;b&gt;...&lt;/b&gt;</code> serta miring <code>&lt;i&gt;...&lt;/i&gt;</code>!',
      petunjuk:
        'Ketik <h2>Menu Restoran</h2>, <h3>Makanan</h3>, <h4>Menu Nasi</h4>, lalu <p><b>Nasi Goreng</b> <i>Spesial</i>!</p> di dalam <body>.',
      kodeAwal:
        '<html>\n' +
        '  <head>\n' +
        '    <title>Menu Restoran Impian</title>\n' +
        '  </head>\n' +
        '  <body>\n' +
        '    <h1>Restoran Impian</h1>\n' +
        '    <!-- Tambahkan <h2>, <h3>, <h4>, lalu <p> berisi <b> dan <i> -->\n' +
        '    \n' +
        '  </body>\n' +
        '</html>',
      cekList: [
        { kunci: 'h1', label: '<h1> Resto' },
        { kunci: 'h2', label: '<h2> Menu' },
        { kunci: 'h3', label: '<h3> Makanan' },
        { kunci: 'h4', label: '<h4> Menu Nasi' },
        { kunci: 'b', label: '<b> Tebal' },
        { kunci: 'i', label: '<i> Miring' }
      ]
    }
  };
})();
