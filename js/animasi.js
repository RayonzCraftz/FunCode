// Funcode - animasi.js
// Pemutar animasi materi yang menyelaraskan tampilan kode, subtitel, suara MP3/TTS, dan karakter 3D.

(function () {
  const parameter = new URLSearchParams(window.location.search);
  const karakter = Fun.normalkanKarakter(parameter.get('karakter') || Fun.ambil('karakter', 'raffa')) || 'raffa';
  const materi = (parameter.get('materi') || document.body.dataset.materi || Fun.ambil('materi', 'html')).toLowerCase();
  const nomor = Number(parameter.get('nomor') || document.body.dataset.nomor) || 1;

  Fun.simpan('karakter', karakter);
  Fun.simpan('materi', materi);

  const namaPemandu = karakter === 'fania' ? 'Fania' : 'Raffa';
  const kunciMateri = materi + '-' + nomor;
  const dataAwal = window.FUN_MATERI && window.FUN_MATERI[kunciMateri];
  const data = (dataAwal && dataAwal.varianKarakter && dataAwal.varianKarakter[karakter])
    ? Object.assign({}, dataAwal, dataAwal.varianKarakter[karakter])
    : dataAwal;

  const tautanBalik = document.getElementById('tautan-balik');
  const labelMateri = document.getElementById('label-materi');
  const angkaLevel = document.getElementById('angka-level');
  const angkaBintang = document.getElementById('angka-bintang');
  const pitaNama = document.getElementById('pita-nama');
  const isiUcapan = document.getElementById('isi-ucapan');
  const labelAtas = document.getElementById('label-atas');
  const judulBesar = document.getElementById('judul-besar');

  const peragaPembuka = document.getElementById('peraga-pembuka');
  const maketResto = document.getElementById('maket-resto');
  const restoHead = document.getElementById('resto-head');
  const restoBody = document.getElementById('resto-body');
  const papanMenuResto = document.getElementById('papan-menu-resto');
  const papanMenuKosong = document.getElementById('papan-menu-kosong');
  const menuTanpaFoto = document.getElementById('menu-tanpa-foto');
  const folderGambar = document.getElementById('folder-gambar');
  const restoPolosBata = document.getElementById('resto-polos-bata');
  const alatCatCss = document.getElementById('alat-cat-css');
  const peragaPenutup = document.getElementById('peraga-penutup');
  const potonganBuka = document.getElementById('potongan-buka');
  const potonganIsi = document.getElementById('potongan-isi');
  const potonganTutup = document.getElementById('potongan-tutup');
  const peragaTanggaJudul = document.getElementById('peraga-tangga-judul');
  const peragaMateri = document.getElementById('peraga-materi');
  const peragaAkhir = document.getElementById('peraga-akhir');
  const deretKartuTag = document.getElementById('deret-kartu-tag');

  const jendelaPeramban = document.getElementById('jendela-peramban');
  const pitaJudul = document.getElementById('pita-judul');
  const teksJudulTab = document.getElementById('teks-judul-tab');
  const kanvasPeramban = document.getElementById('kanvas-peramban');
  const tampilH1 = document.getElementById('tampil-h1');
  const tampilH2 = document.getElementById('tampil-h2');
  const tampilH3 = document.getElementById('tampil-h3');
  const tampilH4 = document.getElementById('tampil-h4');
  const gambarNasgor = document.getElementById('gambar-nasgor');
  const gambarRusakAlt = document.getElementById('gambar-rusak-alt');
  const ilustrasiRestoHtml1 = document.getElementById('ilustrasi-resto-html1');
  const tampilP = document.getElementById('tampil-p');
  const capBerhasil = document.getElementById('cap-berhasil');
  const papanKode = document.getElementById('papan-kode');

  const tombolPutar = document.getElementById('tombol-putar');
  const tombolUlang = document.getElementById('tombol-ulang');
  const tombolSuara = document.getElementById('tombol-suara');
  const tombolUlangAkhir = document.getElementById('tombol-ulang-akhir');
  const tombolKePraktik = document.getElementById('tombol-ke-praktik');
  const geserWaktu = document.getElementById('geser-waktu');
  const angkaWaktu = document.getElementById('angka-waktu');
  const deretBab = document.getElementById('deret-bab');
  const keteranganSuara = document.getElementById('keterangan-suara');
  const kotak3D = document.getElementById('kotak-3d');

  if (tautanBalik) {
    tautanBalik.href = '../level.html?karakter=' + karakter + '&materi=' + materi;
  }

  function perbaruiSkorAtas() {
    const skor = Fun.hitungRingkasan(materi);
    if (angkaLevel) angkaLevel.textContent = skor.level;
    if (angkaBintang) angkaBintang.textContent = skor.bintang;
  }
  perbaruiSkorAtas();
  window.addEventListener('pageshow', perbaruiSkorAtas);

  if (labelMateri) labelMateri.textContent = materi.toUpperCase() + ' · Level ' + nomor;
  if (pitaNama) {
    pitaNama.textContent = namaPemandu.toUpperCase();
    pitaNama.classList.toggle('fania', karakter === 'fania');
  }

  const tokoh3D = window.Karakter3D
    ? window.Karakter3D.buat(kotak3D, karakter)
    : { setPose: function () {}, setMulut: function () {}, reaksi: function () {} };

  if (kotak3D) {
    kotak3D.addEventListener('funcode:karakter-diklik', function () {
      if (suaraAktif && window.EfekSuara) EfekSuara.ting(4);
      if (!sedangPutar && isiUcapan) {
        isiUcapan.textContent = 'Hai! Klik tombol Putar supaya ' + namaPemandu + ' langsung bercerita!';
      }
    });
  }

  if (!data) {
    if (labelAtas) labelAtas.textContent = 'SEGERA HADIR';
    if (judulBesar) judulBesar.textContent = 'Materi ' + materi.toUpperCase() + ' Level ' + nomor + ' Belum Tersedia';
    if (peragaPembuka) peragaPembuka.classList.add('tersembunyi');
    if (peragaAkhir) peragaAkhir.classList.remove('tersembunyi');
    if (isiUcapan) isiUcapan.textContent = 'Materi ini sedang disiapkan untukmu.';
    tokoh3D.setPose('lambaian');
    return;
  }

  const kalimatAkhir = document.querySelector('.kalimat-akhir');
  if (kalimatAkhir && data.teksAkhir) kalimatAkhir.textContent = data.teksAkhir;
  if (tombolKePraktik && data.tombolAkhir) tombolKePraktik.textContent = data.tombolAkhir;

  // Susun kartu tag pengenalan
  const petaKartuTag = {};
  data.kartuIntro.forEach(function (item) {
    const kartu = document.createElement('div');
    kartu.className = 'kartu-tag' + (item.teksGelap ? ' teks-gelap' : '');
    kartu.style.background = item.warna;

    const namaTag = document.createElement('span');
    namaTag.textContent = item.tag;
    kartu.appendChild(namaTag);

    if (item.peran) {
      const teksPeran = document.createElement('span');
      teksPeran.className = 'peran-tag';
      teksPeran.textContent = item.peran;
      kartu.appendChild(teksPeran);
    }
    deretKartuTag.appendChild(kartu);
    if (item.id) petaKartuTag[item.id] = kartu;
  });

  // Susun baris contoh kode
  const petaBarisKode = {};
  data.kode.forEach(function (baris) {
    const el = document.createElement('div');
    el.className = 'baris-kode';
    el.textContent = baris.teks;
    papanKode.appendChild(el);
    petaBarisKode[baris.id] = el;
  });

  // Susun tombol lompat bagian (bab)
  const petaTombolBab = {};
  data.adegan.forEach(function (adegan) {
    const tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'kapsul-bab';
    tombol.textContent = adegan.label;
    tombol.addEventListener('click', function () {
      lompatWaktu(adegan.mulai);
      if (!sedangPutar) mulaiPutar();
    });
    deretBab.appendChild(tombol);
    petaTombolBab[adegan.id] = tombol;
  });

  geserWaktu.max = String(data.durasi);

  // ===== Pengaturan Suara MP3 atau Suara Bawaan Browser =====
  function lengkapiAlamatAudio(jalurMentah) {
    if (!jalurMentah) return '';
    if (/^(https?:|data:|\/|\.\.)/.test(jalurMentah)) return jalurMentah;
    return '../../../' + jalurMentah;
  }

  const alamatAudio = lengkapiAlamatAudio(data.audio && data.audio[karakter]);
  let pemutarAudio = null;
  let konteksAudio = null;
  let pembacaSuara = null;
  let larikFrekuensi = null;
  let audioGagal = false;

  const adaSuaraBrowser = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  let suaraAktif = true;
  let suaraIndonesia = null;
  let suaraPria = false;

  let sedangBicaraBrowser = false;
  let menungguSuaraBrowser = false;
  let indeksKalimatBrowser = -1;
  let mulaiBicaraPada = 0;
  let timerPengaman = 0;
  let ucapanAktif = null;

  function pakaiFileMP3() {
    return Boolean(pemutarAudio && !audioGagal);
  }

  function pakaiSuaraBrowser() {
    return Boolean(suaraAktif && adaSuaraBrowser && !pakaiFileMP3());
  }

  function cariSuaraIndonesia() {
    if (!adaSuaraBrowser) return null;
    const semua = window.speechSynthesis.getVoices() || [];
    const bahasaID = semua.filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf('id') === 0;
    });
    if (!bahasaID.length) return null;

    const kataCari = karakter === 'fania'
      ? ['gadis', 'female', 'perempuan', 'google bahasa indonesia']
      : ['ardi', 'male', 'laki'];

    for (let i = 0; i < kataCari.length; i++) {
      for (let j = 0; j < bahasaID.length; j++) {
        const nama = bahasaID[j].name.toLowerCase();
        if (nama.indexOf(kataCari[i]) !== -1) {
          suaraPria = nama.indexOf('ardi') !== -1 || nama.indexOf('male') !== -1;
          return bahasaID[j];
        }
      }
    }
    suaraPria = bahasaID[0].name.toLowerCase().indexOf('ardi') !== -1;
    return bahasaID[0];
  }

  if (adaSuaraBrowser) {
    suaraIndonesia = cariSuaraIndonesia();
    window.speechSynthesis.onvoiceschanged = function () {
      suaraIndonesia = cariSuaraIndonesia();
      tampilkanInfoSuara();
    };
  }

  if (alamatAudio) {
    pemutarAudio = new Audio(alamatAudio);
    pemutarAudio.preload = 'auto';
    pemutarAudio.addEventListener('loadedmetadata', tampilkanInfoSuara);
    pemutarAudio.addEventListener('error', function () {
      audioGagal = true;
      tampilkanInfoSuara();
    });
    pemutarAudio.addEventListener('ended', function () {
      if (sedangPutar) {
        perbaruiTampilanWaktu(data.durasi, true);
        hentikanPutar();
      }
    });
  }

  function siapkanPembacaFrekuensi() {
    if (!pemutarAudio || pembacaSuara) return;
    if (window.location.protocol === 'file:') return;
    try {
      const KelasAudio = window.AudioContext || window.webkitAudioContext;
      if (!KelasAudio) return;
      konteksAudio = new KelasAudio();
      const sumber = konteksAudio.createMediaElementSource(pemutarAudio);
      pembacaSuara = konteksAudio.createAnalyser();
      pembacaSuara.fftSize = 256;
      sumber.connect(pembacaSuara);
      pembacaSuara.connect(konteksAudio.destination);
      larikFrekuensi = new Uint8Array(pembacaSuara.frequencyBinCount);
    } catch (e) {
      pembacaSuara = null;
    }
  }

  function matikanSuaraBrowser() {
    clearTimeout(timerPengaman);
    sedangBicaraBrowser = false;
    menungguSuaraBrowser = false;
    indeksKalimatBrowser = -1;
    ucapanAktif = null;
    if (adaSuaraBrowser && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
    }
  }

  function bacakanKalimat(indeks) {
    if (!pakaiSuaraBrowser() || !sedangPutar) return;
    if (indeks < 0 || indeks >= data.subtitel.length) {
      perbaruiTampilanWaktu(data.durasi, true);
      hentikanPutar();
      return;
    }
    if (indeksKalimatBrowser === indeks && (menungguSuaraBrowser || sedangBicaraBrowser)) return;

    clearTimeout(timerPengaman);
    const baris = data.subtitel[indeks];
    const teksMentah = karakter === 'fania'
      ? (baris.ucapFania || baris.ucap || baris.teks)
      : (baris.ucapRaffa || baris.ucap || baris.teks);
    const kalimat = teksMentah.replace(/\{NAMA\}/g, namaPemandu);

    indeksKalimatBrowser = indeks;
    menungguSuaraBrowser = true;
    sedangBicaraBrowser = false;

    if (indeks === 0 && kalimatTerakhir === '') {
      isiUcapan.textContent = '🔊 ' + namaPemandu + ' siap berbicara...';
    }

    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
      const ucapan = new SpeechSynthesisUtterance(kalimat);
      ucapanAktif = ucapan;
      ucapan.lang = 'id-ID';
      if (suaraIndonesia) ucapan.voice = suaraIndonesia;

      if (karakter === 'fania') {
        ucapan.pitch = suaraPria ? 1.55 : 1.32;
        ucapan.rate = 1.05;
      } else {
        ucapan.pitch = suaraPria ? 1.28 : 0.84;
        ucapan.rate = 1.07;
      }

      ucapan.onstart = function () {
        if (ucapanAktif !== ucapan || !sedangPutar) return;
        clearTimeout(timerPengaman);
        menungguSuaraBrowser = false;
        sedangBicaraBrowser = true;
        mulaiBicaraPada = performance.now();
        perbaruiTampilanWaktu(baris.mulai + 0.02, true);
      };

      timerPengaman = setTimeout(function () {
        if (ucapanAktif === ucapan && menungguSuaraBrowser && sedangPutar) {
          menungguSuaraBrowser = false;
          sedangBicaraBrowser = true;
          mulaiBicaraPada = performance.now();
          perbaruiTampilanWaktu(baris.mulai + 0.02, true);
        }
      }, 1200);

      ucapan.onend = function () {
        if (ucapanAktif !== ucapan) return;
        clearTimeout(timerPengaman);
        menungguSuaraBrowser = false;
        sedangBicaraBrowser = false;
        tokoh3D.setMulut(0);
        if (!sedangPutar) return;

        if (indeks + 1 < data.subtitel.length) {
          setTimeout(function () {
            if (sedangPutar && pakaiSuaraBrowser() && indeksKalimatBrowser === indeks) {
              bacakanKalimat(indeks + 1);
            }
          }, 120);
        } else {
          perbaruiTampilanWaktu(data.durasi, true);
          hentikanPutar();
        }
      };

      ucapan.onerror = function () {
        menungguSuaraBrowser = false;
        sedangBicaraBrowser = false;
      };

      window.speechSynthesis.speak(ucapan);
    } catch (e) {
      menungguSuaraBrowser = false;
      sedangBicaraBrowser = false;
    }
  }

  function tampilkanInfoSuara() {
    if (!keteranganSuara) return;
    if (!suaraAktif) {
      keteranganSuara.textContent = 'Suara dimatikan. Klik tombol Suara untuk menyalakan kembali.';
    } else if (pakaiFileMP3()) {
      keteranganSuara.textContent = 'Suara narasi ' + namaPemandu + ' aktif.';
    } else if (adaSuaraBrowser) {
      keteranganSuara.textContent = 'Suara otomatis ' + namaPemandu + ' aktif.';
    } else {
      keteranganSuara.textContent = 'Mode subtitel aktif.';
    }
  }
  tampilkanInfoSuara();

  // ===== Kendali Waktu & Tampilan Adegan =====
  let waktuSekarang = 0;
  let sedangPutar = false;
  let capWaktuTerakhir = performance.now();
  let idAdeganAktif = '';
  let kalimatTerakhir = '';
  const adaGsap = typeof window.gsap !== 'undefined';
  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function formatMenitDetik(detik) {
    const bulat = Math.max(0, Math.floor(detik));
    const menit = Math.floor(bulat / 60);
    const sisa = String(bulat % 60).padStart(2, '0');
    return menit + ':' + sisa;
  }

  function amankanTeksHTML(teks) {
    return teks.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function aturSorotanVisual(baris) {
    const jenisResto = (baris && baris.sorotResto) || '';
    const jenisTag = (baris && baris.sorotTag) || '';
    const jenisTangga = (baris && baris.sorotH) || '';

    if (maketResto) maketResto.classList.toggle('sorot-resto', jenisResto === 'restoran' || jenisResto === 'semua');
    if (restoHead) restoHead.classList.toggle('aktif', jenisResto === 'head' || jenisResto === 'semua');
    if (restoBody) restoBody.classList.toggle('aktif', jenisResto === 'body' || jenisResto === 'semua');
    Object.keys(petaKartuTag).forEach(function (k) {
      petaKartuTag[k].classList.toggle('aktif-resto', jenisResto === 'semua' || jenisResto === k);
    });

    if (potonganBuka) potonganBuka.classList.toggle('aktif', jenisTag === 'buka' || jenisTag === 'lengkap');
    if (potonganIsi) potonganIsi.classList.toggle('aktif', jenisTag === 'lengkap');
    if (potonganTutup) potonganTutup.classList.toggle('aktif', jenisTag === 'tutup' || jenisTag === 'lengkap');

    if (peragaTanggaJudul) {
      peragaTanggaJudul.querySelectorAll('.anak-tangga-judul').forEach(function (el) {
        el.classList.toggle('aktif', Boolean(jenisTangga));
      });
    }
  }

  function tampilkanSubtitel(baris) {
    aturSorotanVisual(baris);
    if (!baris) return;

    const teksPenuh = baris.teks.replace(/\{NAMA\}/g, namaPemandu.toUpperCase());
    if (teksPenuh === kalimatTerakhir) return;
    kalimatTerakhir = teksPenuh;

    const kataSorot = (baris.sorot || '').replace(/\{NAMA\}/g, namaPemandu.toUpperCase());
    const teksAman = amankanTeksHTML(teksPenuh);
    if (kataSorot) {
      const sorotAman = amankanTeksHTML(kataSorot);
      isiUcapan.innerHTML = teksAman.replace(sorotAman, '<span class="sorot-kata">' + sorotAman + '</span>');
    } else {
      isiUcapan.textContent = teksPenuh;
    }

    if (adaGsap && !kurangiGerak) {
      gsap.fromTo(isiUcapan, { y: 5, opacity: 0.55 }, { y: 0, opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
  }

  function bunyikanEfekAdegan(kodeEfek) {
    if (!suaraAktif || !sedangPutar || !window.EfekSuara || !kodeEfek) return;
    if (kodeEfek === 'hore') {
      EfekSuara.benar();
      EfekSuara.confetti();
    } else if (kodeEfek === 'penting') {
      EfekSuara.penting();
    } else if (kodeEfek.indexOf('ting-') === 0) {
      EfekSuara.ting(Number(kodeEfek.split('-')[1]) || 1);
    }
  }

  function cariSubtitelAktif(t) {
    for (let i = 0; i < data.subtitel.length; i++) {
      if (t >= data.subtitel[i].mulai && t < data.subtitel[i].selesai) return data.subtitel[i];
    }
    return null;
  }

  function cariIndeksTerdekat(t) {
    for (let i = 0; i < data.subtitel.length; i++) {
      if (t < data.subtitel[i].selesai) return i;
    }
    return data.subtitel.length - 1;
  }

  function cariAdeganAktif(t) {
    for (let i = 0; i < data.adegan.length; i++) {
      if (t >= data.adegan[i].mulai && t < data.adegan[i].selesai) return data.adegan[i];
    }
    return data.adegan[data.adegan.length - 1];
  }

  function terapkanAdegan(adegan, subSekarang) {
    const gantiBaru = adegan.id !== idAdeganAktif;
    idAdeganAktif = adegan.id;

    labelAtas.textContent = adegan.labelAtas;
    judulBesar.textContent = adegan.judulBesar.replace(/\{NAMA\}/g, namaPemandu.toUpperCase());
    judulBesar.style.color = (adegan.mode === 'tag' || adegan.mode === 'tag-penutup' || adegan.mode === 'perbandingan-h') ? adegan.warna : '';

    Object.keys(petaTombolBab).forEach(function (id) {
      petaTombolBab[id].classList.toggle('aktif', id === adegan.id);
    });

    const modePembuka = adegan.mode === 'restoran' || adegan.mode === 'menu-resto' || adegan.mode === 'menu-kosong' || adegan.mode === 'menu-tanpa-foto' || adegan.mode === 'simpan-gambar' || adegan.mode === 'resto-polos' || adegan.mode === 'alat-css';
    peragaPembuka.classList.toggle('tersembunyi', !modePembuka);
    if (maketResto) maketResto.classList.toggle('tersembunyi', adegan.mode !== 'restoran');
    if (papanMenuResto) papanMenuResto.classList.toggle('tersembunyi', adegan.mode !== 'menu-resto');
    if (papanMenuKosong) papanMenuKosong.classList.toggle('tersembunyi', adegan.mode !== 'menu-kosong');
    if (menuTanpaFoto) menuTanpaFoto.classList.toggle('tersembunyi', adegan.mode !== 'menu-tanpa-foto');
    if (folderGambar) folderGambar.classList.toggle('tersembunyi', adegan.mode !== 'simpan-gambar');
    if (restoPolosBata) restoPolosBata.classList.toggle('tersembunyi', adegan.mode !== 'resto-polos');
    if (alatCatCss) alatCatCss.classList.toggle('tersembunyi', adegan.mode !== 'alat-css');
    if (peragaPenutup) peragaPenutup.classList.toggle('tersembunyi', adegan.mode !== 'tag-penutup');
    if (peragaTanggaJudul) peragaTanggaJudul.classList.toggle('tersembunyi', adegan.mode !== 'perbandingan-h');
    peragaMateri.classList.toggle('tersembunyi', adegan.mode !== 'tag' && adegan.mode !== 'rangkuman');
    peragaAkhir.classList.toggle('tersembunyi', adegan.mode !== 'outro');

    if (adegan.mode === 'tag' || adegan.mode === 'rangkuman') {
      jendelaPeramban.classList.toggle('sorot-html', adegan.sorotBrowser === 'html');
      pitaJudul.classList.toggle('sorot-head', adegan.sorotBrowser === 'head');
      kanvasPeramban.classList.toggle('sorot-body', adegan.sorotBrowser === 'body');
      tampilH1.classList.toggle('sorot-h1', adegan.sorotBrowser === 'h1');
      if (tampilH2) tampilH2.classList.toggle('sorot-h2', adegan.sorotBrowser === 'h2');
      if (tampilH3) tampilH3.classList.toggle('sorot-h3', adegan.sorotBrowser === 'h3');
      if (tampilH4) tampilH4.classList.toggle('sorot-h4', adegan.sorotBrowser === 'h4');
      tampilP.classList.toggle('sorot-p', adegan.sorotBrowser === 'p');
      tampilP.classList.toggle('sorot-b', adegan.sorotBrowser === 'b');
      tampilP.classList.toggle('sorot-i', adegan.sorotBrowser === 'i');

      teksJudulTab.textContent = adegan.tampilTitle ? (data.tabJudul || 'Funcode') : '...';
      if (data.hasilH1) tampilH1.textContent = data.hasilH1;
      if (tampilH2 && data.hasilH2) tampilH2.textContent = data.hasilH2;
      if (tampilH3 && data.hasilH3) tampilH3.textContent = data.hasilH3;
      if (tampilH4 && data.hasilH4) tampilH4.textContent = data.hasilH4;
      if (data.hasilPHTML) tampilP.innerHTML = data.hasilPHTML;
      else if (data.hasilP) tampilP.textContent = data.hasilP;

      function tampilkanDenganGerak(el, tampil) {
        if (!el) return;
        const tadinyaSembunyi = el.classList.contains('tersembunyi');
        el.classList.toggle('tersembunyi', !tampil);
        if (tampil && tadinyaSembunyi && adaGsap && !kurangiGerak) {
          gsap.fromTo(el, { y: 12, scale: 0.88, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.38, ease: 'back.out(1.7)', clearProps: 'transform,opacity' });
        }
      }

      tampilkanDenganGerak(tampilH1, adegan.tampilH1);
      tampilkanDenganGerak(tampilH2, adegan.tampilH2);
      tampilkanDenganGerak(tampilH3, adegan.tampilH3);
      tampilkanDenganGerak(tampilH4, adegan.tampilH4);
      const tungguGambar = adegan.tundaGambarDetik ? (waktuSekarang < adegan.mulai + adegan.tundaGambarDetik) : false;
      tampilkanDenganGerak(gambarNasgor, adegan.tampilGambar && !tungguGambar);
      tampilkanDenganGerak(gambarRusakAlt, adegan.tampilGambarRusak);
      tampilkanDenganGerak(ilustrasiRestoHtml1, adegan.sorotBrowser === 'body' || adegan.tampilH1 || adegan.tampilP);
      tampilkanDenganGerak(tampilP, adegan.tampilP);

      const daftarGaya = adegan.gayaBrowser || [];
      const tungguBiru = daftarGaya.indexOf('polos-awal') !== -1 && (waktuSekarang < adegan.mulai + 5.8);
      tampilH1.classList.toggle('css-warna-biru', !tungguBiru && daftarGaya.indexOf('warna-biru') !== -1);
      tampilH1.classList.toggle('css-ukuran-besar', daftarGaya.indexOf('ukuran-besar') !== -1);
      tampilP.classList.toggle('css-latar-kuning', daftarGaya.indexOf('latar-kuning') !== -1);

      if (adegan.stempel) capBerhasil.textContent = adegan.stempel;
      capBerhasil.classList.toggle('tersembunyi', !adegan.stempel);

      const fokus = (subSekarang && subSekarang.fokusKode) || adegan.fokusKode || [];
      Object.keys(petaBarisKode).forEach(function (id) {
        const el = petaBarisKode[id];
        const aktifBaru = fokus.indexOf(id) !== -1 && adegan.mode === 'tag';
        const tadinyaAktif = el.classList.contains('aktif');
        el.classList.toggle('aktif', aktifBaru);
        el.classList.toggle('semua-terang', adegan.mode === 'rangkuman');
        el.style.setProperty('--warna-sorot', adegan.warna || '#FFC93C');
        if (aktifBaru && !tadinyaAktif && adaGsap && !kurangiGerak) {
          gsap.fromTo(el, { x: 10 }, { x: 0, duration: 0.3, ease: 'back.out(1.6)', clearProps: 'transform' });
        }
      });
    }

    if (gantiBaru) {
      tokoh3D.setPose(adegan.pose || 'idle');
      if (adegan.mode === 'rangkuman') tokoh3D.reaksi();
      bunyikanEfekAdegan(adegan.efekSuara);

      if (adaGsap && !kurangiGerak) {
        gsap.fromTo(judulBesar, { y: 12, opacity: 0.4, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)' });
        if (modePembuka) {
          let kotakUtama = maketResto;
          if (adegan.mode === 'menu-resto') kotakUtama = papanMenuResto;
          else if (adegan.mode === 'menu-kosong') kotakUtama = papanMenuKosong;
          else if (adegan.mode === 'menu-tanpa-foto') kotakUtama = menuTanpaFoto;
          else if (adegan.mode === 'simpan-gambar') kotakUtama = folderGambar;
          else if (adegan.mode === 'resto-polos') kotakUtama = restoPolosBata;
          else if (adegan.mode === 'alat-css') kotakUtama = alatCatCss;
          if (kotakUtama) gsap.fromTo(kotakUtama, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' });
          gsap.fromTo(deretKartuTag.children, { y: -20, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, stagger: 0.1, ease: 'back.out(1.6)' });
        } else if (adegan.mode === 'tag-penutup' && peragaPenutup) {
          gsap.fromTo(peragaPenutup.querySelectorAll('.potongan-tag'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.12, ease: 'back.out(1.5)' });
        } else if (adegan.mode === 'perbandingan-h' && peragaTanggaJudul) {
          gsap.fromTo(peragaTanggaJudul.querySelectorAll('.anak-tangga-judul, .kotak-bersarang'), { x: -18, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42, stagger: 0.1, ease: 'back.out(1.4)', clearProps: 'transform,opacity' });
        } else if (adegan.mode === 'tag') {
          gsap.fromTo([jendelaPeramban, papanKode], { y: 14, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' });
        } else if (adegan.mode === 'rangkuman') {
          gsap.fromTo(capBerhasil, { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)', clearProps: 'transform,opacity' });
        } else if (adegan.mode === 'outro' && peragaAkhir) {
          gsap.fromTo(peragaAkhir, { y: 16, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
        }
      }
    }
  }

  function ukurGerakMulut(adaSubtitel, waktu) {
    if (!sedangPutar) return 0;
    if (pembacaSuara && larikFrekuensi && pakaiFileMP3() && !pemutarAudio.paused && !pemutarAudio.muted) {
      pembacaSuara.getByteFrequencyData(larikFrekuensi);
      let jumlah = 0;
      for (let i = 2; i < 20; i++) jumlah += larikFrekuensi[i];
      const rataRata = jumlah / (18 * 255);
      return Math.min(1, rataRata * 2.4);
    }
    if (pakaiSuaraBrowser() && !sedangBicaraBrowser) return 0;
    if (!adaSubtitel) return 0;
    const ayunan = Math.abs(Math.sin(waktu * 14) * 0.6 + Math.sin(waktu * 22) * 0.4);
    return Math.min(1, 0.2 + ayunan * 0.78);
  }

  function perbaruiTampilanWaktu(detik, tampilSub) {
    waktuSekarang = Math.max(0, Math.min(data.durasi, detik));
    geserWaktu.value = String(waktuSekarang.toFixed(1));
    angkaWaktu.textContent = formatMenitDetik(waktuSekarang) + ' / ' + formatMenitDetik(data.durasi);

    const sub = cariSubtitelAktif(waktuSekarang);
    const adegan = cariAdeganAktif(waktuSekarang);
    terapkanAdegan(adegan, sub);
    if (tampilSub !== false) tampilkanSubtitel(sub);

    tokoh3D.setMulut(ukurGerakMulut(Boolean(sub), waktuSekarang));
  }

  function mulaiPutar() {
    if (waktuSekarang >= data.durasi - 0.1) {
      waktuSekarang = 0;
      idAdeganAktif = '';
      kalimatTerakhir = '';
    }
    sedangPutar = true;
    capWaktuTerakhir = performance.now();
    tombolPutar.textContent = '⏸ Jeda';

    if (pakaiFileMP3()) {
      siapkanPembacaFrekuensi();
      if (konteksAudio && konteksAudio.state === 'suspended') {
        konteksAudio.resume().catch(function () {});
      }
      pemutarAudio.muted = !suaraAktif;
      try { pemutarAudio.currentTime = waktuSekarang; } catch (e) { /* abaikan */ }
      pemutarAudio.play().catch(function () {
        audioGagal = true;
        tampilkanInfoSuara();
      });
    } else if (pakaiSuaraBrowser()) {
      bacakanKalimat(cariIndeksTerdekat(waktuSekarang));
    }
  }

  function hentikanPutar() {
    sedangPutar = false;
    tombolPutar.textContent = '▶ Putar';
    tokoh3D.setMulut(0);
    matikanSuaraBrowser();
    if (pemutarAudio && !pemutarAudio.paused) pemutarAudio.pause();
  }

  function lompatWaktu(detik) {
    const tujuan = Math.max(0, Math.min(data.durasi, detik));
    idAdeganAktif = '';
    kalimatTerakhir = '';
    matikanSuaraBrowser();
    if (pakaiFileMP3()) {
      try { pemutarAudio.currentTime = tujuan; } catch (e) { /* abaikan */ }
    }
    if (sedangPutar && pakaiSuaraBrowser()) {
      waktuSekarang = tujuan;
      geserWaktu.value = String(tujuan.toFixed(1));
      bacakanKalimat(cariIndeksTerdekat(tujuan));
    } else {
      perbaruiTampilanWaktu(tujuan, true);
    }
  }

  function putaranLayar(sekarang) {
    const selisih = Math.min((sekarang - capWaktuTerakhir) / 1000, 0.1);
    capWaktuTerakhir = sekarang;

    if (sedangPutar) {
      if (pakaiFileMP3()) {
        if (!pemutarAudio.paused) {
          if (pemutarAudio.currentTime >= data.durasi) {
            perbaruiTampilanWaktu(data.durasi, true);
            hentikanPutar();
          } else {
            perbaruiTampilanWaktu(pemutarAudio.currentTime, true);
          }
        }
      } else if (pakaiSuaraBrowser()) {
        if (menungguSuaraBrowser) {
          tokoh3D.setMulut(0);
        } else if (sedangBicaraBrowser && indeksKalimatBrowser !== -1) {
          const batas = data.subtitel[indeksKalimatBrowser].selesai - 0.08;
          perbaruiTampilanWaktu(Math.min(batas, waktuSekarang + selisih * 0.85), true);
          if (sekarang - mulaiBicaraPada > 9000) {
            sedangBicaraBrowser = false;
            bacakanKalimat(indeksKalimatBrowser + 1);
          }
        }
      } else {
        const maju = waktuSekarang + selisih;
        if (maju >= data.durasi) {
          perbaruiTampilanWaktu(data.durasi, true);
          hentikanPutar();
        } else {
          perbaruiTampilanWaktu(maju, true);
        }
      }
    }
    requestAnimationFrame(putaranLayar);
  }

  tombolPutar.addEventListener('click', function () {
    if (sedangPutar) hentikanPutar();
    else mulaiPutar();
  });

  function ulangiDariNol() {
    hentikanPutar();
    waktuSekarang = 0;
    idAdeganAktif = '';
    kalimatTerakhir = '';
    mulaiPutar();
  }
  tombolUlang.addEventListener('click', ulangiDariNol);
  if (tombolUlangAkhir) tombolUlangAkhir.addEventListener('click', ulangiDariNol);

  if (tombolSuara) {
    tombolSuara.addEventListener('click', function () {
      suaraAktif = !suaraAktif;
      tombolSuara.textContent = suaraAktif ? '🔊 Suara: Aktif' : '🔇 Suara: Mati';
      tombolSuara.setAttribute('aria-pressed', String(suaraAktif));
      if (pakaiFileMP3()) {
        pemutarAudio.muted = !suaraAktif;
      } else if (!suaraAktif) {
        matikanSuaraBrowser();
      } else if (sedangPutar) {
        bacakanKalimat(cariIndeksTerdekat(waktuSekarang));
      }
      tampilkanInfoSuara();
    });
  }

  geserWaktu.addEventListener('input', function () {
    lompatWaktu(parseFloat(geserWaktu.value));
  });

  if (tombolKePraktik) {
    tombolKePraktik.addEventListener('click', function () {
      matikanSuaraBrowser();
      const halamanPraktik = 'praktik-' + materi + '-' + nomor + '.html';
      window.location.href = halamanPraktik + '?karakter=' + karakter + '&materi=' + materi + '&nomor=' + nomor;
    });
  }

  window.addEventListener('beforeunload', matikanSuaraBrowser);

  idAdeganAktif = 'awal';
  terapkanAdegan(data.adegan[0], null);
  geserWaktu.value = '0';
  angkaWaktu.textContent = '0:00 / ' + formatMenitDetik(data.durasi);
  idAdeganAktif = '';

  if (adaGsap && !kurangiGerak) {
    const masukAnimasi = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
      .fromTo('.baris-atas > *', { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, 0)
      .fromTo('.panggung', { y: 55, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.72, ease: 'back.out(1.4)' }, 0.1)
      .fromTo('.judul-adegan', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.25)
      .fromTo('.layar-peraga', { y: 36, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'back.out(1.4)' }, 0.3)
      .fromTo('.panggung-pemandu, .kendali-putar', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.58, stagger: 0.1 }, 0.42)
      .fromTo('.kapsul-bab', { y: 16, opacity: 0, scale: 0.86 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: 'back.out(1.6)' }, 0.52);
    document.documentElement.classList.remove('tunggu-gerak');
    masukAnimasi.play();
  } else {
    document.documentElement.classList.remove('tunggu-gerak');
  }

  requestAnimationFrame(putaranLayar);
})();
