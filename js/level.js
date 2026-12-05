// Funcode - level.js
// Menampilkan daftar 5 level HTML dan 5 level CSS beserta progres bintang.

(function () {
  const parameter = new URLSearchParams(window.location.search);
  const karakter = Fun.normalkanKarakter(parameter.get('karakter') || Fun.ambil('karakter', 'raffa')) || 'raffa';
  let jalurAktif = (parameter.get('materi') || Fun.ambil('materi', 'html')).toLowerCase();
  if (jalurAktif !== 'css') jalurAktif = 'html';

  Fun.simpan('karakter', karakter);
  Fun.simpan('materi', jalurAktif);

  const namaPemandu = karakter === 'fania' ? 'Fania' : 'Raffa';

  const angkaLevel = document.getElementById('angka-level');
  const angkaBintang = document.getElementById('angka-bintang');
  const bingkaiTokoh = document.getElementById('bingkai-tokoh');
  const judulSapaan = document.getElementById('judul-sapaan');
  const kalimatSapaan = document.getElementById('kalimat-sapaan');
  const tabHtml = document.getElementById('tab-html');
  const tabCss = document.getElementById('tab-css');
  const teksProgresJalur = document.getElementById('teks-progres-jalur');
  const isiProgres = document.getElementById('isi-progres');
  const tumpukanLevel = document.getElementById('tumpukan-level');
  const tombolUlangProgres = document.getElementById('tombol-ulang-progres');
  const infoUlang = document.getElementById('info-ulang');

  function pasangGambarTokoh() {
    if (!bingkaiTokoh) return;
    if (window.Karakter3D) {
      const tokoh = window.Karakter3D.buat(bingkaiTokoh, karakter);
      tokoh.setPose('lambaian');
      return;
    }
    if (karakter === 'fania') {
      bingkaiTokoh.innerHTML =
        '<svg width="56" height="64" viewBox="0 0 96 110" aria-hidden="true">' +
        '<rect x="18" y="18" width="60" height="54" rx="24" fill="#1B2A4A"/>' +
        '<rect x="22" y="62" width="52" height="44" rx="18" fill="#FF4F87"/>' +
        '<circle cx="48" cy="42" r="25" fill="#F2BA8E"/>' +
        '<rect x="24" y="16" width="48" height="14" rx="7" fill="#1B2A4A"/>' +
        '<circle cx="68" cy="24" r="6" fill="#FFC93C"/>' +
        '<circle cx="39" cy="42" r="3" fill="#1B2A4A"/>' +
        '<circle cx="57" cy="42" r="3" fill="#1B2A4A"/>' +
        '<polyline points="40,51 48,56 56,51" stroke="#1B2A4A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '</svg>';
    } else {
      bingkaiTokoh.innerHTML =
        '<svg width="56" height="64" viewBox="0 0 96 110" aria-hidden="true">' +
        '<rect x="22" y="62" width="52" height="44" rx="18" fill="#1F6FE0"/>' +
        '<circle cx="48" cy="32" r="27" fill="#3B2A20"/>' +
        '<circle cx="48" cy="42" r="25" fill="#F5C9A0"/>' +
        '<rect x="24" y="16" width="48" height="15" rx="7" fill="#3B2A20"/>' +
        '<circle cx="39" cy="42" r="3" fill="#1B2A4A"/>' +
        '<circle cx="57" cy="42" r="3" fill="#1B2A4A"/>' +
        '<polyline points="40,51 48,56 56,51" stroke="#1B2A4A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '</svg>';
    }
  }

  function muatDaftarLevel() {
    const skor = Fun.hitungRingkasan(jalurAktif);
    angkaLevel.textContent = skor.level;
    angkaBintang.textContent = skor.bintang;

    judulSapaan.textContent = 'Peta Petualangan ' + jalurAktif.toUpperCase();
    kalimatSapaan.textContent =
      namaPemandu + ' siap menemanimu! Selesaikan tiap level untuk mendapat bintang dan membuka level berikutnya.';

    tabHtml.classList.toggle('aktif', jalurAktif === 'html');
    tabCss.classList.toggle('aktif', jalurAktif === 'css');

    const hitungan = Fun.hitungProgresJalur(jalurAktif);
    teksProgresJalur.textContent = hitungan.selesai + ' dari ' + hitungan.total + ' level selesai';
    isiProgres.style.width = ((hitungan.selesai / hitungan.total) * 100) + '%';

    const daftar = Fun.daftarMateri(jalurAktif);
    tumpukanLevel.innerHTML = '';

    daftar.forEach(function (materi) {
      const sudahSelesai = Fun.sudahSelesai(jalurAktif, materi.nomor);
      const bolehDibuka = materi.nomor === 1 || Fun.sudahSelesai(jalurAktif, materi.nomor - 1);

      let statusKelas = 'gembok';
      if (sudahSelesai) statusKelas = 'tuntas';
      else if (bolehDibuka) statusKelas = 'terbuka';

      const baris = document.createElement('article');
      baris.className = 'baris-level ' + statusKelas;

      const kiri = document.createElement('div');
      kiri.className = 'bagian-kiri-level';

      const bulatan = document.createElement('div');
      bulatan.className = 'lingkaran-nomor';
      bulatan.textContent = sudahSelesai ? '★' : String(materi.nomor);

      const teks = document.createElement('div');
      teks.className = 'teks-level';

      const pita = document.createElement('span');
      pita.className = 'pita-status';
      if (sudahSelesai) pita.textContent = '★ Selesai (+1 bintang)';
      else if (bolehDibuka) pita.textContent = 'Level ' + materi.nomor + ' · Siap Dipelajari';
      else pita.textContent = '🔒 Belum Terbuka';

      const judul = document.createElement('h2');
      judul.textContent = materi.judul;

      const penjelasan = document.createElement('p');
      penjelasan.textContent = materi.deskripsi;

      teks.appendChild(pita);
      teks.appendChild(judul);
      teks.appendChild(penjelasan);
      kiri.appendChild(bulatan);
      kiri.appendChild(teks);

      const kanan = document.createElement('div');
      kanan.className = 'deret-aksi';

      if (!bolehDibuka) {
        const ket = document.createElement('span');
        ket.className = 'keterangan-gembok';
        ket.textContent = 'Selesaikan Level ' + (materi.nomor - 1) + ' dulu';
        kanan.appendChild(ket);
      } else if (!materi.siap) {
        const ket = document.createElement('span');
        ket.className = 'keterangan-gembok';
        ket.textContent = 'Materi Segera Hadir';
        kanan.appendChild(ket);
      } else {
        const tombolTonton = document.createElement('a');
        tombolTonton.className = 'tombol-level';
        tombolTonton.href = jalurAktif + '-' + materi.nomor + '/animasi-' + jalurAktif + '-' + materi.nomor + '.html?karakter=' + karakter + '&materi=' + jalurAktif + '&nomor=' + materi.nomor;
        tombolTonton.textContent = 'Tonton Animasi';

        const tombolLatihan = document.createElement('a');
        tombolLatihan.className = 'tombol-level biru';
        tombolLatihan.href = jalurAktif + '-' + materi.nomor + '/praktik-' + jalurAktif + '-' + materi.nomor + '.html?karakter=' + karakter + '&materi=' + jalurAktif + '&nomor=' + materi.nomor;
        tombolLatihan.textContent = sudahSelesai ? 'Ulangi Praktik' : 'Praktik Kode';

        kanan.appendChild(tombolTonton);
        kanan.appendChild(tombolLatihan);
      }

      baris.appendChild(kiri);
      baris.appendChild(kanan);
      tumpukanLevel.appendChild(baris);
    });

    if (typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo('.baris-level',
        { y: 20, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.42, stagger: 0.06, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }
      );
    }
  }

  if (typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const masukPeta = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
      .fromTo('.baris-atas > *', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, 0)
      .fromTo('.kartu-sapaan', { y: 50, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.4)' }, 0.1)
      .fromTo('.baris-jalur', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.24)
      .fromTo('.baris-level', { y: 45, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.09, ease: 'back.out(1.4)' }, 0.34);
    document.documentElement.classList.remove('tunggu-gerak');
    masukPeta.play();
  } else {
    document.documentElement.classList.remove('tunggu-gerak');
  }

  [tabHtml, tabCss].forEach(function (tombol) {
    tombol.addEventListener('click', function () {
      jalurAktif = tombol.dataset.jalur;
      Fun.simpan('materi', jalurAktif);
      muatDaftarLevel();
      if (typeof window.gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo([judulSapaan, kalimatSapaan], { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' });
      }
    });
  });

  if (tombolUlangProgres) {
    tombolUlangProgres.addEventListener('click', function () {
      Fun.resetProgres();
      if (infoUlang) infoUlang.textContent = 'Progres dikembalikan ke Level 1 dan 0 bintang.';
      muatDaftarLevel();
    });
  }

  window.addEventListener('pageshow', muatDaftarLevel);

  pasangGambarTokoh();
  muatDaftarLevel();
})();
