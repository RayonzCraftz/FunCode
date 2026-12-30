(function () {
  const Fun = window.Fun, id = (n) => document.getElementById(n);
  const param = new URLSearchParams(window.location.search);
  const karakter = Fun.normalkanKarakter(param.get('karakter') || Fun.ambil('karakter', 'raffa')) || 'raffa';
  let jalur = (param.get('materi') || Fun.ambil('materi', 'html')).toLowerCase() === 'css' ? 'css' : 'html';
  const nama = karakter === 'fania' ? 'Fania' : 'Raffa';

  Fun.simpan('karakter', karakter);
  Fun.simpan('materi', jalur);
  window.Karakter3D?.buat(id('bingkai-tokoh'), karakter).setPose('lambaian');

  const buat = (tag, kelas, teks) => {
    const el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks !== undefined) el.textContent = teks;
    return el;
  };
  const bolehGerak = () => window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function muatDaftar() {
    const skor = Fun.hitungRingkasan(jalur), hit = Fun.hitungProgresJalur(jalur);
    id('angka-level').textContent = skor.level;
    id('angka-bintang').textContent = skor.bintang;
    id('judul-sapaan').textContent = 'Peta Petualangan ' + jalur.toUpperCase();
    id('kalimat-sapaan').textContent = `${nama} siap menemanimu! Selesaikan tiap level untuk mendapat bintang dan membuka level berikutnya.`;
    id('tab-html').classList.toggle('aktif', jalur === 'html');
    id('tab-css').classList.toggle('aktif', jalur === 'css');
    id('teks-progres-jalur').textContent = `${hit.selesai} dari ${hit.total} level selesai`;
    id('isi-progres').style.width = `${(hit.selesai / hit.total) * 100}%`;

    const wadah = id('tumpukan-level');
    wadah.innerHTML = '';
    Fun.daftarMateri(jalur).forEach((m) => {
      const selesai = Fun.sudahSelesai(jalur, m.nomor);
      const terbuka = m.nomor === 1 || Fun.sudahSelesai(jalur, m.nomor - 1);
      const baris = buat('article', 'baris-level ' + (selesai ? 'tuntas' : (terbuka ? 'terbuka' : 'gembok')));
      const kiri = buat('div', 'bagian-kiri-level'), teks = buat('div', 'teks-level'), kanan = buat('div', 'deret-aksi');
      const status = !m.siap ? `Level ${m.nomor} · Langkah Selanjutnya` : (selesai ? '★ Selesai (+1 bintang)' : (terbuka ? `Level ${m.nomor} · Siap Dipelajari` : '🔒 Belum Terbuka'));
      const desc = !m.siap ? 'Level ini akan dikembangkan pada tahap selanjutnya dan diharapkan dapat berkolaborasi dengan Algonova jika masuk nominasi finalis dan juara.' : m.deskripsi;

      teks.append(buat('span', 'pita-status', status), buat('h2', '', m.judul), buat('p', '', desc));
      kiri.append(buat('div', 'lingkaran-nomor', selesai ? '★' : String(m.nomor)), teks);

      if (!m.siap) kanan.appendChild(buat('span', 'keterangan-gembok', 'Langkah Selanjutnya'));
      else if (!terbuka) kanan.appendChild(buat('span', 'keterangan-gembok', `Selesaikan Level ${m.nomor - 1} dulu`));
      else {
        const q = `?karakter=${karakter}&materi=${jalur}&nomor=${m.nomor}`;
        const tonton = buat('a', 'tombol-level', 'Tonton Animasi');
        tonton.href = `${jalur}-${m.nomor}/animasi-${jalur}-${m.nomor}.html${q}`;
        const latihan = buat('a', 'tombol-level biru', selesai ? 'Ulangi Praktik' : 'Praktik Kode');
        latihan.href = `${jalur}-${m.nomor}/praktik-${jalur}-${m.nomor}.html${q}`;
        kanan.append(tonton, latihan);
      }
      baris.append(kiri, kanan);
      wadah.appendChild(baris);
    });
    if (bolehGerak()) gsap.fromTo('.baris-level', { y: 20, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.42, stagger: 0.06, ease: 'back.out(1.4)', clearProps: 'transform,opacity' });
  }

  muatDaftar();
  if (bolehGerak()) {
    const masuk = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
      .fromTo('.baris-atas > *', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, 0)
      .fromTo('.kartu-sapaan', { y: 50, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.4)' }, 0.1)
      .fromTo('.baris-jalur', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.24)
      .fromTo('.baris-level', { y: 45, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.09, ease: 'back.out(1.4)' }, 0.34);
    document.documentElement.classList.remove('tunggu-gerak');
    masuk.play();
  } else {
    document.documentElement.classList.remove('tunggu-gerak');
  }

  ['tab-html', 'tab-css'].forEach((tid) => id(tid).addEventListener('click', () => {
    jalur = id(tid).dataset.jalur;
    Fun.simpan('materi', jalur);
    muatDaftar();
    if (bolehGerak()) gsap.fromTo([id('judul-sapaan'), id('kalimat-sapaan')], { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.06, clearProps: 'transform,opacity' });
  }));

  id('tombol-ulang-progres')?.addEventListener('click', () => {
    Fun.resetProgres();
    id('info-ulang').textContent = 'Progres dikembalikan ke Level 1 dan 0 bintang.';
    muatDaftar();
  });
  window.addEventListener('pageshow', muatDaftar);
})();
