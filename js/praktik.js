// Funcode - praktik.js
// Mengatur halaman praktik per level: papan ketik kode, pratinjau langsung,
// pemeriksaan tag HTML, suara berhasil/salah, dan penyimpanan bintang.

(function () {
  const parameterUrl = new URLSearchParams(window.location.search);
  const namaTokoh = Fun.normalkanKarakter(parameterUrl.get('karakter') || Fun.ambil('karakter', 'raffa')) || 'raffa';
  const jalurMateri = (parameterUrl.get('materi') || document.body.dataset.materi || Fun.ambil('materi', 'html')).toLowerCase();
  const nomorLevel = Number(parameterUrl.get('nomor') || document.body.dataset.nomor) || 1;
  const sapaanTokoh = namaTokoh === 'fania' ? 'Fania' : 'Raffa';

  Fun.simpan('karakter', namaTokoh);
  Fun.simpan('materi', jalurMateri);

  const berkasMateri = window.FUN_MATERI && window.FUN_MATERI[jalurMateri + '-' + nomorLevel];
  const soalPraktik = (berkasMateri && berkasMateri.praktik) || {
    lencana: 'MISI LEVEL 1',
    judul: 'Bangun Restoran Impian Webmu!',
    instruksiHTML:
      'Di dalam <code>&lt;body&gt;</code>, pasang papan nama restoran <code>&lt;h1&gt;...&lt;/h1&gt;</code> dan cerita restoran <code>&lt;p&gt;...&lt;/p&gt;</code> (jangan lupa tag penutup <code>/</code>!), lalu klik <strong>Cek Jawaban</strong>.',
    petunjuk:
      'Coba ketik <h1>Restoran Impian</h1> dan <p>Menyajikan makanan lezat!</p> di antara <body> dan </body>.',
    kodeAwal:
      '<html>\n' +
      '  <head>\n' +
      '    <title>Restoran Impian</title>\n' +
      '  </head>\n' +
      '  <body>\n' +
      '    <!-- Pasang papan nama <h1> dan cerita <p> di bawah ini (jangan lupa tag penutup!) -->\n' +
      '    \n' +
      '  </body>\n' +
      '</html>',
    cekList: [
      { kunci: 'html', label: '<html>' },
      { kunci: 'head', label: '<head> + <title>' },
      { kunci: 'body', label: '<body>' },
      { kunci: 'h1', label: '<h1> Judul' },
      { kunci: 'p', label: '<p> Paragraf' }
    ]
  };

  const labelMateri = document.getElementById('label-materi');
  const angkaLevel = document.getElementById('angka-level');
  const angkaBintang = document.getElementById('angka-bintang');
  const tautanPeta = document.getElementById('tautan-peta');
  const tombolKePeta = document.getElementById('tombol-ke-peta');
  const tombolTontonLagi = document.getElementById('tombol-tonton-lagi');
  const pitaMisi = document.getElementById('pita-misi');
  const judulMisi = document.querySelector('.isi-misi h1');
  const petunjukMisi = document.getElementById('petunjuk-misi');
  const deretCek = document.getElementById('deret-cek');

  const kotak3D = document.getElementById('kotak-3d');
  const kotakKetik = document.getElementById('kotak-ketik');
  const papanKetik = document.getElementById('papan-ketik');
  const sorotanKetik = document.getElementById('sorotan-ketik');
  const layarHasil = document.getElementById('layar-hasil');
  const judulTabHasil = document.getElementById('judul-tab-hasil');
  const tombolPeriksa = document.getElementById('tombol-periksa');
  const tombolBantuan = document.getElementById('tombol-bantuan');
  const tombolUlangKode = document.getElementById('tombol-ulang-kode');
  const pesanBalikan = document.getElementById('pesan-balikan');
  const kotakMenang = document.getElementById('kotak-menang');
  const kalimatMenang = document.getElementById('kalimat-menang');

  const alamatPeta = '../level.html?karakter=' + namaTokoh + '&materi=' + jalurMateri;
  const alamatAnimasi = 'animasi-' + jalurMateri + '-' + nomorLevel + '.html' +
    '?karakter=' + namaTokoh + '&materi=' + jalurMateri + '&nomor=' + nomorLevel;

  if (tautanPeta) tautanPeta.href = alamatPeta;
  if (tombolKePeta) tombolKePeta.href = alamatPeta;
  if (tombolTontonLagi) tombolTontonLagi.href = alamatAnimasi;
  if (labelMateri) labelMateri.textContent = jalurMateri.toUpperCase() + ' · Praktik ' + nomorLevel;

  if (pitaMisi) pitaMisi.textContent = soalPraktik.lencana;
  if (judulMisi) judulMisi.textContent = soalPraktik.judul;
  if (petunjukMisi) petunjukMisi.innerHTML = soalPraktik.instruksiHTML;

  if (deretCek && soalPraktik.cekList) {
    deretCek.innerHTML = '';
    soalPraktik.cekList.forEach(function (butir) {
      const labelCek = document.createElement('span');
      labelCek.className = 'butir-cek';
      labelCek.dataset.cek = butir.kunci;
      labelCek.textContent = butir.label;
      deretCek.appendChild(labelCek);
    });
  }

  function segarkanSkor() {
    const skor = Fun.hitungRingkasan(jalurMateri);
    if (angkaLevel) angkaLevel.textContent = skor.level;
    if (angkaBintang) angkaBintang.textContent = skor.bintang;
  }
  segarkanSkor();

  const pemandu3D = window.Karakter3D
    ? window.Karakter3D.buat(kotak3D, namaTokoh)
    : { setPose: function () {}, setMulut: function () {}, reaksi: function () {} };
  pemandu3D.setPose('lambaian');

  if (kotak3D) {
    const daftarSemangat = [
      'Semangat! Kamu pasti bisa menyusun kode restoran impianmu!',
      'Tips: jangan lupa tutup setiap tag dengan garis miring seperti </h2> ya!',
      'Lihat kotak Hasil Langsung di kanan, setiap ketikanmu langsung muncul lho!'
    ];
    let urutanSapa = 0;
    kotak3D.addEventListener('funcode:karakter-diklik', function () {
      pesanBalikan.classList.add('berhasil');
      pesanBalikan.textContent = sapaanTokoh + ': ' + daftarSemangat[urutanSapa % daftarSemangat.length];
      urutanSapa += 1;
    });
  }

  function cekIsiKode(teksKode) {
    const hurufKecil = teksKode.toLowerCase();
    const dokumenUji = new DOMParser().parseFromString(teksKode, 'text/html');
    const tagJudulTab = dokumenUji.querySelector('title');
    const tagH1 = dokumenUji.querySelector('h1');
    const tagH2 = dokumenUji.querySelector('h2');
    const tagH3 = dokumenUji.querySelector('h3');
    const tagH4 = dokumenUji.querySelector('h4');
    const tagP = dokumenUji.querySelector('p');
    const tagB = dokumenUji.querySelector('b');
    const tagI = dokumenUji.querySelector('i');
    const tagImg = dokumenUji.querySelector('img');

    return {
      html: /<html[\s>]/.test(hurufKecil) && /<\/html>/.test(hurufKecil),
      head: /<head[\s>]/.test(hurufKecil) && /<\/head>/.test(hurufKecil) && Boolean(tagJudulTab && tagJudulTab.textContent.trim()),
      body: /<body[\s>]/.test(hurufKecil) && /<\/body>/.test(hurufKecil),
      h1: Boolean(tagH1 && tagH1.textContent.trim().length > 0 && /<\/h1>/.test(hurufKecil)),
      h2: Boolean(tagH2 && tagH2.textContent.trim().length > 0 && /<\/h2>/.test(hurufKecil)),
      h3: Boolean(tagH3 && tagH3.textContent.trim().length > 0 && /<\/h3>/.test(hurufKecil)),
      h4: Boolean(tagH4 && tagH4.textContent.trim().length > 0 && /<\/h4>/.test(hurufKecil)),
      p: Boolean(tagP && tagP.textContent.trim().length > 0 && /<\/p>/.test(hurufKecil)),
      b: Boolean(tagB && tagB.textContent.trim().length > 0 && /<b[\s>]/.test(hurufKecil) && /<\/b>/.test(hurufKecil)),
      i: Boolean(tagI && tagI.textContent.trim().length > 0 && /<i[\s>]/.test(hurufKecil) && /<\/i>/.test(hurufKecil)),
      img: Boolean(tagImg),
      src: Boolean(tagImg && tagImg.getAttribute('src') && tagImg.getAttribute('src').trim().length > 0),
      alt: Boolean(tagImg && tagImg.getAttribute('alt') && tagImg.getAttribute('alt').trim().length > 0),
      style: /<style[\s>]/.test(hurufKecil) && /<\/style>/.test(hurufKecil),
      color: /(^|[{;\s])color\s*:\s*[^;}\n]+/i.test(teksKode),
      bg: /background-color\s*:\s*[^;}\n]+/i.test(teksKode),
      size: /font-size\s*:\s*[^;}\n]+/i.test(teksKode),
      teksTab: tagJudulTab && tagJudulTab.textContent.trim() ? tagJudulTab.textContent.trim() : 'Restoran Impian'
    };
  }

  function amankanTeks(teks) {
    return teks.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function warnaiIsiTag(bagianDalam) {
    return amankanTeks(bagianDalam).replace(
      /([a-zA-Z-]+)(\s*=\s*)(&quot;[^&]*&quot;|"[^"]*"|'[^']*')/g,
      '<span class="kode-atribut">$1</span>$2<span class="kode-nilai">$3</span>'
    );
  }

  function warnaiKode(teks) {
    const pola = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|<\/?[a-zA-Z0-9-]+(?:\s+[^>]*)?>|([a-zA-Z-]+)(\s*:\s*)([^;\n{}]+)(;?))/g;
    let hasil = '';
    let posisi = 0;
    let cocok;

    while ((cocok = pola.exec(teks)) !== null) {
      if (cocok.index > posisi) {
        hasil += amankanTeks(teks.slice(posisi, cocok.index));
      }
      const potongan = cocok[0];
      if (potongan.indexOf('<!--') === 0 || potongan.indexOf('/*') === 0) {
        hasil += '<span class="kode-komentar">' + amankanTeks(potongan) + '</span>';
      } else if (potongan.charAt(0) === '<') {
        const bagianTag = potongan.match(/^(<\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?>)$/);
        if (bagianTag) {
          hasil += '<span class="kode-tanda">' + amankanTeks(bagianTag[1]) + '</span>' +
            '<span class="kode-tag">' + amankanTeks(bagianTag[2]) + '</span>' +
            warnaiIsiTag(bagianTag[3]) +
            '<span class="kode-tanda">' + amankanTeks(bagianTag[4]) + '</span>';
        } else {
          hasil += amankanTeks(potongan);
        }
      } else {
        hasil += '<span class="kode-atribut">' + amankanTeks(cocok[2]) + '</span>' +
          amankanTeks(cocok[3]) +
          '<span class="kode-nilai">' + amankanTeks(cocok[4]) + '</span>' +
          amankanTeks(cocok[5]);
      }
      posisi = pola.lastIndex;
    }

    if (posisi < teks.length) {
      hasil += amankanTeks(teks.slice(posisi));
    }
    if (teks.slice(-1) === '\n') hasil += ' ';
    return hasil;
  }

  function perbaruiHasilLangsung() {
    const isiKetikan = papanKetik.value;
    const hasilCek = cekIsiKode(isiKetikan);

    document.querySelectorAll('.butir-cek').forEach(function (butir) {
      const namaKunci = butir.dataset.cek;
      const baruLulus = Boolean(hasilCek[namaKunci]);
      const sebelumnyaLulus = butir.classList.contains('lulus');
      butir.classList.toggle('lulus', baruLulus);
      if (baruLulus && !sebelumnyaLulus && typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(butir, { scale: 1.18 }, { scale: 1, duration: 0.35, ease: 'back.out(2)', clearProps: 'transform' });
      }
    });

    if (sorotanKetik) {
      sorotanKetik.innerHTML = warnaiKode(isiKetikan);
      sorotanKetik.scrollTop = papanKetik.scrollTop;
      sorotanKetik.scrollLeft = papanKetik.scrollLeft;
    }
    if (judulTabHasil) judulTabHasil.textContent = hasilCek.teksTab;
    if (layarHasil) {
      const svgNasgor = 'data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="110" viewBox="0 0 180 110">' +
        '<rect x="2" y="2" width="176" height="106" rx="14" fill="#FFF3D6" stroke="#FF8C42" stroke-width="3"/>' +
        '<ellipse cx="90" cy="64" rx="58" ry="26" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="3"/>' +
        '<ellipse cx="90" cy="58" rx="42" ry="18" fill="#E8A33D"/>' +
        '<circle cx="72" cy="52" r="4.5" fill="#B5651D"/>' +
        '<circle cx="104" cy="50" r="4.5" fill="#D9382B"/>' +
        '<circle cx="88" cy="64" r="4" fill="#2FA84F"/>' +
        '<circle cx="108" cy="40" r="14" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2.5"/>' +
        '<circle cx="108" cy="40" r="6.5" fill="#FFC93C"/>' +
        '</svg>'
      );
      layarHasil.srcdoc = isiKetikan.replace(/src\s*=\s*(["'])(?!https?:|data:)[^"']+\1/gi, 'src="' + svgNasgor + '"');
    }
  }

  papanKetik.value = soalPraktik.kodeAwal;
  perbaruiHasilLangsung();

  papanKetik.addEventListener('input', function () {
    pesanBalikan.textContent = '';
    pesanBalikan.classList.remove('berhasil');
    perbaruiHasilLangsung();
  });

  if (sorotanKetik) {
    papanKetik.addEventListener('scroll', function () {
      sorotanKetik.scrollTop = papanKetik.scrollTop;
      sorotanKetik.scrollLeft = papanKetik.scrollLeft;
    });
  }

  if (tombolBantuan) {
    tombolBantuan.addEventListener('click', function () {
      pesanBalikan.classList.remove('berhasil');
      pesanBalikan.textContent = sapaanTokoh + ': ' + soalPraktik.petunjuk;
      pemandu3D.setPose('tunjuk');
    });
  }

  if (tombolUlangKode) {
    tombolUlangKode.addEventListener('click', function () {
      papanKetik.value = soalPraktik.kodeAwal;
      pesanBalikan.textContent = '';
      pesanBalikan.classList.remove('berhasil');
      perbaruiHasilLangsung();
    });
  }

  function beriTandaBelumTepat(pesan) {
    pesanBalikan.classList.remove('berhasil');
    pesanBalikan.textContent = pesan;
    pemandu3D.setPose('tunjuk');
    if (window.EfekSuara) EfekSuara.salah();

    const sasaranGoyang = kotakKetik || papanKetik;
    if (sasaranGoyang) {
      sasaranGoyang.classList.remove('kartu-goyang');
      void sasaranGoyang.offsetWidth;
      sasaranGoyang.classList.add('kartu-goyang');
      setTimeout(function () { sasaranGoyang.classList.remove('kartu-goyang'); }, 600);

      if (typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(
          sasaranGoyang,
          { x: -14, rotation: -1.4 },
          { x: 0, rotation: 0, duration: 0.58, ease: 'elastic.out(1, 0.25)', clearProps: 'transform' }
        );
      }
    }
    if (papanKetik) {
      papanKetik.classList.remove('getar-salah');
      void papanKetik.offsetWidth;
      papanKetik.classList.add('getar-salah');
      setTimeout(function () { papanKetik.classList.remove('getar-salah'); }, 600);
    }
  }

  function cariKekuranganKode(cek) {
    if (!cek.html || !cek.head || !cek.body) {
      return 'Pastikan kerangka <html>, <head><title>...</title></head>, dan <body> tetap utuh ya!';
    }
    if (jalurMateri === 'css' && nomorLevel === 1) {
      if (!cek.style) return 'Pastikan tag <style>...</style> ada di dalam <head> ya!';
      if (!cek.color) return 'Tambahkan perintah color (misal color: blue;) untuk mewarnai judul h1!';
      if (!cek.bg) return 'Tambahkan perintah background-color (misal background-color: yellow;) di papan menu p!';
      if (!cek.size) return 'Satu lagi! Tambahkan font-size (misal font-size: 36px;) agar tulisan h1 lebih besar!';
      return '';
    }
    if (jalurMateri === 'html' && nomorLevel === 3) {
      if (!cek.h1) return 'Jangan hapus papan nama utama <h1>...</h1> ya!';
      if (!cek.img) return 'Tambahkan tag gambar <img> di dalam <body> ya!';
      if (!cek.src) return 'Tambahkan atribut src="..." berisi nama file gambar (misal src="nasi-goreng.jpg")!';
      if (!cek.alt) return 'Satu lagi! Tambahkan atribut alt="..." untuk keterangan jika gambar rusak!';
      if (!cek.p) return 'Pastikan ada paragraf keterangan <p>...</p> di dalam <body> ya!';
      return '';
    }
    if (jalurMateri === 'html' && nomorLevel === 2) {
      if (!cek.h1) return 'Jangan hapus papan nama utama <h1>...</h1> ya!';
      if (!cek.h2) return 'Tambahkan sub-judul Menu Restoran pakai <h2>...</h2> (jangan lupa penutup </h2>)!';
      if (!cek.h3) return 'Tambahkan judul Makanan pakai <h3>...</h3> (jangan lupa penutup </h3>)!';
      if (!cek.h4) return 'Tambahkan judul Menu Nasi pakai <h4>...</h4> (jangan lupa penutup </h4>)!';
      if (!cek.p) return 'Tambahkan paragraf menu pakai <p>...</p> di dalam <body> ya!';
      if (!cek.b) return 'Tebalkan salah satu kata penting pakai tag <b>...</b> (jangan lupa penutup </b>)!';
      if (!cek.i) return 'Satu lagi! Miringkan kata spesial pakai tag <i>...</i> (jangan lupa penutup </i>)!';
      return '';
    }
    if (!cek.h1) return 'Tambahkan judul utama pakai tag <h1>...</h1> yang ada isinya di dalam <body> ya.';
    if (!cek.p) return 'Satu lagi! Tambahkan paragraf pakai tag <p>...</p> yang ada teksnya di dalam <body>.';
    return '';
  }

  if (tombolPeriksa) {
    tombolPeriksa.addEventListener('click', function () {
      const cek = cekIsiKode(papanKetik.value);
      const kekurangan = cariKekuranganKode(cek);
      if (kekurangan) {
        beriTandaBelumTepat(kekurangan);
        return;
      }

      const catatanMenang = Fun.tandaiSelesai(jalurMateri, nomorLevel, 1);
      segarkanSkor();
      pemandu3D.setPose('semangat');
      pemandu3D.reaksi();
      if (window.EfekSuara) {
        EfekSuara.benar();
        EfekSuara.confetti();
      }

      pesanBalikan.classList.add('berhasil');
      pesanBalikan.textContent = sapaanTokoh + ': Keren banget! Misi Level ' + nomorLevel + ' berhasil kamu tuntaskan!';
      kotakMenang.classList.remove('sembunyi');
      if (catatanMenang.baruPertama) {
        kalimatMenang.textContent = catatanMenang.levelBerikut
          ? '🎉 Hebat! Kamu dapat +1 Bintang dan membuka Level ' + catatanMenang.levelBerikut + ' ' + jalurMateri.toUpperCase() + '!'
          : '🎉 Luar biasa! Kamu menuntaskan semua Level ' + jalurMateri.toUpperCase() + ' dan dapat +1 Bintang!';
      } else {
        kalimatMenang.textContent = '★ Mantap! Level ' + nomorLevel + ' sudah tuntas (Total: ' + catatanMenang.bintang + ' bintang).';
      }

      if (typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(kotakMenang, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)', clearProps: 'transform,opacity' });
      }
      if (window.GulirHalus) {
        window.GulirHalus.scrollTo(kotakMenang, { offset: -20 });
      }
    });
  }

  if (Fun.sudahSelesai(jalurMateri, nomorLevel)) {
    kotakMenang.classList.remove('sembunyi');
    const skor = Fun.hitungRingkasan(jalurMateri);
    kalimatMenang.textContent = '★ Kamu sudah menuntaskan Level ' + nomorLevel + ' (' + skor.bintang + ' bintang terkumpul).';
  }

  if (typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const masukPraktik = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
      .fromTo('.baris-atas > *', { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, 0)
      .fromTo('.kartu-misi', { y: 50, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.68, ease: 'back.out(1.4)' }, 0.1)
      .fromTo('.kotak-kerja', { y: 55, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.68, stagger: 0.12, ease: 'back.out(1.4)' }, 0.24);
    document.documentElement.classList.remove('tunggu-gerak');
    masukPraktik.play();
  } else {
    document.documentElement.classList.remove('tunggu-gerak');
  }
})();
