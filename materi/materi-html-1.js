// Funcode - materi-html/materi-1.js
// Data materi HTML 1 disinkronkan presisi untuk masing-masing rekaman ElevenLabs:
// - Raffa: 93.60 detik (assets/audio/html-1-raffa.mp3)
// - Fania: 97.28 detik (assets/audio/html-1-fania.mp3)
// Dilengkapi amplop lip-sync vokal 20fps agar gerakan mulut 3D akurat di server maupun file://.

(function () {
  function buatAdegan(batas) {
    // batas = [selesaiResto, selesaiPenutup, selesaiHtml, selesaiHead, selesaiBody, selesaiH1, selesaiP, selesaiRangkuman, durasi]
    return [
      {
        id: 'restoran',
        label: 'Kenalan',
        mulai: 0,
        selesai: batas[0],
        mode: 'restoran',
        labelAtas: 'LEVEL 1 · PENGENALAN',
        judulBesar: 'WEBSITE = RESTORAN IMPIAN!',
        warna: '#1F6FE0',
        pose: 'lambaian',
        efekSuara: 'ting-1',
        fokusKode: []
      },
      {
        id: 'tag-penutup',
        label: 'Tag Penutup',
        mulai: batas[0],
        selesai: batas[1],
        mode: 'tag-penutup',
        labelAtas: 'ATURAN WAJIB HTML',
        judulBesar: 'BUKA TAG, WAJIB DITUTUP!',
        warna: '#FF4F87',
        pose: 'tunjuk',
        efekSuara: 'penting',
        fokusKode: []
      },
      {
        id: 'tag-html',
        label: '<html>',
        mulai: batas[1],
        selesai: batas[2],
        mode: 'tag',
        labelAtas: 'BAGIAN 1/5 · SEMUA AREA RESTORAN',
        judulBesar: '<html> ... </html>',
        warna: '#FF8C42',
        pose: 'tunjuk',
        efekSuara: 'ting-2',
        sorotBrowser: 'html',
        fokusKode: ['html-open', 'html-close']
      },
      {
        id: 'tag-head',
        label: '<head>',
        mulai: batas[2],
        selesai: batas[3],
        mode: 'tag',
        labelAtas: 'BAGIAN 2/5 · SURAT TANAH RESTORAN',
        judulBesar: '<head> ... </head>',
        warna: '#1F6FE0',
        pose: 'tunjuk',
        efekSuara: 'ting-3',
        sorotBrowser: 'head',
        tampilTitle: true,
        fokusKode: ['head']
      },
      {
        id: 'tag-body',
        label: '<body>',
        mulai: batas[3],
        selesai: batas[4],
        mode: 'tag',
        labelAtas: 'BAGIAN 3/5 · BANGUNAN RESTORAN',
        judulBesar: '<body> ... </body>',
        warna: '#22B593',
        pose: 'tunjuk',
        efekSuara: 'ting-4',
        sorotBrowser: 'body',
        tampilTitle: true,
        fokusKode: ['body-open', 'body-close']
      },
      {
        id: 'tag-h1',
        label: '<h1>',
        mulai: batas[4],
        selesai: batas[5],
        mode: 'tag',
        labelAtas: 'BAGIAN 4/5 · PAPAN NAMA RESTORAN',
        judulBesar: '<h1> ... </h1>',
        warna: '#E5A900',
        pose: 'tunjuk',
        efekSuara: 'ting-5',
        sorotBrowser: 'h1',
        tampilTitle: true,
        tampilH1: true,
        fokusKode: ['h1']
      },
      {
        id: 'tag-p',
        label: '<p>',
        mulai: batas[5],
        selesai: batas[6],
        mode: 'tag',
        labelAtas: 'BAGIAN 5/5 · DESKRIPSI RESTORAN',
        judulBesar: '<p> ... </p>',
        warna: '#FF6B8B',
        pose: 'tunjuk',
        efekSuara: 'ting-6',
        sorotBrowser: 'p',
        tampilTitle: true,
        tampilH1: true,
        tampilP: true,
        fokusKode: ['p']
      },
      {
        id: 'rangkuman',
        label: 'Rangkuman',
        mulai: batas[6],
        selesai: batas[7],
        mode: 'rangkuman',
        labelAtas: 'RANGKUMAN',
        judulBesar: 'RESTORAN IMPIAN BERDIRI!',
        warna: '#22B593',
        pose: 'semangat',
        efekSuara: 'hore',
        sorotBrowser: 'rangkuman',
        tampilTitle: true,
        tampilH1: true,
        tampilP: true,
        stempel: 'KERANGKA JADI!',
        fokusKode: ['html-open', 'head', 'body-open', 'h1', 'p', 'body-close', 'html-close']
      },
      {
        id: 'selesai',
        label: 'Praktik',
        mulai: batas[7],
        selesai: batas[8],
        mode: 'outro',
        labelAtas: 'SIAP MENCOBA?',
        judulBesar: 'WAKTUNYA PRAKTIK!',
        warna: '#1F6FE0',
        pose: 'lambaian',
        efekSuara: 'penting',
        fokusKode: []
      }
    ];
  }

  function buatSubtitel(waktuList) {
    // 26 segmen kalimat yang sama persis untuk Raffa & Fania, dengan waktu [mulai, selesai] masing-masing
    const naskah = [
      { emosi: 'sapa', teks: 'HALO TEMAN-TEMAN! AKU {NAMA}!', sorot: '{NAMA}', sorotResto: '', ucap: 'Halo teman-teman! Aku {NAMA}!' },
      { emosi: 'sapa', teks: 'YUK, KITA BIKIN WEBSITE PERTAMAMU!', sorot: 'WEBSITE PERTAMAMU', sorotResto: '', ucap: 'Yuk, kita bikin website pertamamu!' },
      { emosi: 'cerita', teks: 'NAH, BAYANGIN DEH! BIKIN WEBSITE ITU PERSIS KAYAK BANGUN RESTORAN IMPIAN!', sorot: 'RESTORAN IMPIAN', sorotResto: 'restoran', ucap: 'Nah, bayangin deh, bikin website itu persis kayak bangun restoran impian!' },
      { emosi: 'cerita', teks: 'HTML ITU DINDING DAN ATAP RESTORANNYA...', sorot: 'DINDING DAN ATAP', sorotResto: 'body', ucap: 'HTML itu dinding dan atap restorannya,' },
      { emosi: 'semangat', teks: '...NAH KALAU CSS, ITU CARA KITA MENGHIASNYA!', sorot: 'CSS', sorotResto: 'restoran', ucap: 'nah kalau CSS, itu cara kita menghiasnya!' },
      { emosi: 'semangat', teks: 'TAPI SEBELUM MULAI, KITA INTIP ATURAN TAG DULU YUK!', sorot: 'ATURAN TAG', sorotResto: 'semua', ucap: 'Tapi sebelum mulai, kita intip aturan tag dulu yuk!' },

      { emosi: 'cerita', teks: 'DI HTML, SEMUA BAGIAN DITULIS PAKAI KODE KECIL BERNAMA TAG...', sorot: 'TAG', sorotTag: '', ucap: 'Di HTML, semua bagian ditulis pakai kode kecil bernama tag,' },
      { emosi: 'semangat', teks: '...CONTOHNYA TAG <H1>!', sorot: '<H1>', sorotTag: 'buka', ucap: 'contohnya H satu.' },
      { emosi: 'tegas', teks: 'INGAT YA! KALAU TAG SUDAH DIBUKA, WAJIB DITUTUP LAGI PAKAI GARIS MIRING </H1>!', sorot: 'GARIS MIRING', sorotTag: 'tutup', ucap: 'Ingat ya! Kalau tag sudah dibuka, wajib ditutup lagi pakai garis miring!' },
      { emosi: 'cerita', teks: 'SUPAYA KOMPUTERNYA NGGAK BINGUNG!', sorot: 'NGGAK BINGUNG', sorotTag: 'lengkap', ucap: 'Supaya komputernya nggak bingung!' },
      { emosi: 'semangat', teks: 'SEKARANG, YUK KENALAN SAMA LIMA TAG DASAR!', sorot: 'LIMA TAG DASAR', sorotTag: 'lengkap', ucap: 'Sekarang, yuk kenalan sama lima tag dasar!' },

      { emosi: 'cerita', teks: 'YANG PERTAMA: TAG <HTML>! INI PEMBUNGKUS SEMUA YANG BERKAITAN SAMA RESTORANMU.', sorot: '<HTML>', fokusKode: ['html-open', 'html-close'], ucap: 'Yang pertama, tag HTML! Ini pembungkus semua yang berkaitan sama restoranmu.' },
      { emosi: 'cerita', teks: 'DIBUKA <HTML> DI BARIS PALING ATAS...', sorot: 'PALING ATAS', fokusKode: ['html-open'], ucap: 'Dibuka di baris paling atas,' },
      { emosi: 'tegas', teks: '...LALU DITUTUP </HTML> DI PALING BAWAH!', sorot: 'PALING BAWAH', fokusKode: ['html-close'], ucap: 'lalu ditutup di paling bawah.' },

      { emosi: 'cerita', teks: 'KEDUA: TAG <HEAD>! ANGGAP AJA INI SURAT TANAH RESTORANMU.', sorot: 'SURAT TANAH', ucap: 'Kedua, tag head! Anggap aja ini surat tanah restoranmu.' },
      { emosi: 'rahasia', teks: 'ISINYA INFO PENTING, KAYAK JUDUL DI TAB DAN VERSI HTML...', sorot: 'VERSI HTML', ucap: 'Isinya info penting, kayak judul di tab dan versi HTML,' },
      { emosi: 'rahasia', teks: '...JADI TAMU NGGAK LIHAT ISINYA.', sorot: 'NGGAK LIHAT', ucap: 'jadi tamu nggak lihat isinya.' },

      { emosi: 'semangat', teks: 'KETIGA: TAG <BODY>! NAH, INI DIA BANGUNAN UTAMA RESTORANMU!', sorot: 'BANGUNAN UTAMA', ucap: 'Ketiga, tag body! Nah, ini dia bangunan utama restoranmu!' },
      { emosi: 'cerita', teks: 'SEMUA YANG PENGEN KAMU TAMPILKAN KE ORANG LAIN, TARUH AJA DI DALAM <BODY>.', sorot: 'DI DALAM <BODY>', ucap: 'Semua yang pengen kamu tampilkan ke orang lain, taruh aja di dalam body.' },

      { emosi: 'semangat', teks: 'KEEMPAT: TAG <H1>! INI PAPAN NAMA BESAR DI DEPAN RESTORAN KAMU.', sorot: 'PAPAN NAMA BESAR', ucap: 'Keempat, tag H satu! Ini papan nama besar di depan restoran kamu.' },
      { emosi: 'tegas', teks: 'ISINYA JUDUL UTAMA WEBSITEMU, DAN JANGAN LUPA TUTUP PAKAI GARIS MIRING </H1> YA!', sorot: 'GARIS MIRING </H1>', ucap: 'Isinya judul utama websitemu, dan jangan lupa tutup pakai garis miring H satu ya!' },

      { emosi: 'cerita', teks: 'TERAKHIR, KELIMA: TAG <P>! ARTINYA PARAGRAF, BUAT NULIS TEKS CERITA.', sorot: 'PARAGRAF', ucap: 'Terakhir, kelima, tag P! Artinya paragraf buat nulis teks cerita.' },
      { emosi: 'tegas', teks: 'JELASKAN ISI ATAU TUJUAN RESTORANMU DI SINI, LALU TUTUP PAKAI GARIS MIRING </P>!', sorot: 'GARIS MIRING </P>', ucap: 'Jelaskan isi atau tujuan restoranmu di sini, lalu tutup pakai garis miring P!' },

      { emosi: 'hore', teks: 'YEAY! KERANGKA RESTORAN IMPIANMU SUDAH JADI!', sorot: 'YEAY!', ucap: 'Yeay! Kerangka restoran impianmu sudah jadi!' },
      { emosi: 'hore', teks: 'SEMUA TAG RAPI DAN LENGKAP!', sorot: 'RAPI DAN LENGKAP', ucap: 'Semua tag rapi dan lengkap!' },

      { emosi: 'sapa', teks: 'SEKARANG GILIRANMU! KLIK AYO PRAKTIK DAN AMBIL BINTANG PERTAMAMU!', sorot: 'AYO PRAKTIK', ucap: 'Sekarang giliranmu! Klik ayo praktik dan ambil bintang pertamamu!' }
    ];

    return naskah.map(function (item, i) {
      return Object.assign({ mulai: waktuList[i][0], selesai: waktuList[i][1] }, item);
    });
  }

  const adeganRaffa = buatAdegan([19.05, 35.65, 45.25, 56.05, 64.5, 73.95, 84.3, 89.7, 93.6]);
  const subtitelRaffa = buatSubtitel([
    [0.0, 2.25], [2.3, 4.35], [4.45, 9.45], [9.55, 12.65], [12.75, 16.15], [16.25, 19.0],
    [19.1, 24.2], [24.3, 26.0], [26.15, 31.45], [31.5, 33.15], [33.25, 35.6],
    [35.75, 41.15], [41.25, 43.15], [43.25, 45.2],
    [45.35, 49.8], [49.9, 53.95], [54.05, 56.0],
    [56.15, 60.55], [60.65, 64.45],
    [64.6, 69.0], [69.1, 73.9],
    [74.05, 79.05], [79.15, 84.25],
    [84.35, 87.35], [87.4, 89.65],
    [89.75, 93.6]
  ]);

  const adeganFania = buatAdegan([19.95, 37.2, 47.25, 58.35, 67.1, 76.95, 87.25, 92.95, 97.28]);
  const subtitelFania = buatSubtitel([
    [0.0, 2.5], [2.55, 4.55], [4.7, 9.95], [10.05, 13.35], [13.45, 16.85], [16.95, 19.9],
    [20.05, 24.85], [25.0, 26.75], [26.85, 31.3], [31.45, 34.5], [34.6, 37.15],
    [37.3, 42.9], [43.0, 45.05], [45.15, 47.2],
    [47.35, 52.0], [52.1, 56.15], [56.25, 58.3],
    [58.45, 62.85], [63.0, 67.05],
    [67.2, 71.65], [71.75, 76.9],
    [77.05, 81.9], [82.0, 87.2],
    [87.35, 90.65], [90.75, 92.9],
    [93.05, 97.28]
  ]);

  window.FUN_MATERI = window.FUN_MATERI || {};
  window.FUN_MATERI['html-1'] = {
    id: 'html-1',
    materi: 'html',
    nomor: 1,
    level: 1,
    judul: 'Membangun Restoran Impian dengan HTML',
    durasi: 93.6,
    audio: {
      raffa: 'assets/audio/html-1-raffa.mp3',
      fania: 'assets/audio/html-1-fania.mp3'
    },
    tabJudul: 'Restoran Impian',
    hasilH1: 'Restoran Impian',
    hasilP: 'Menyajikan makanan lezat untuk semua!',
    kode: [
      { id: 'html-open', teks: '<html>' },
      { id: 'head', teks: '  <head><title>Restoran Impian</title></head>' },
      { id: 'body-open', teks: '  <body>' },
      { id: 'h1', teks: '    <h1>Restoran Impian</h1>' },
      { id: 'p', teks: '    <p>Menyajikan makanan lezat untuk semua!</p>' },
      { id: 'body-close', teks: '  </body>' },
      { id: 'html-close', teks: '</html>' }
    ],
    kartuIntro: [
      { id: 'html', tag: '<html>', peran: 'Area Restoran', warna: '#FF8C42' },
      { id: 'head', tag: '<head>', peran: 'Surat Tanah', warna: '#1F6FE0' },
      { id: 'body', tag: '<body>', peran: 'Bangunan Resto', warna: '#22B593' },
      { id: 'h1', tag: '<h1>', peran: 'Papan Nama', warna: '#FFC93C', teksGelap: true },
      { id: 'p', tag: '<p>', peran: 'Cerita Resto', warna: '#FF6B8B' }
    ],
    adegan: adeganRaffa,
    subtitel: subtitelRaffa,
    varianKarakter: {
      raffa: {
        durasi: 93.6,
        adegan: adeganRaffa,
        subtitel: subtitelRaffa
      },
      fania: {
        durasi: 97.28,
        adegan: adeganFania,
        subtitel: subtitelFania
      }
    }
  };
})();
