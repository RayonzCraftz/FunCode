(function () {
  const Fun = window.Fun, id = (n) => document.getElementById(n), param = new URLSearchParams(window.location.search);
  const karakter = Fun.normalkanKarakter(param.get('karakter') || Fun.ambil('karakter', 'raffa')) || 'raffa';
  const materi = (param.get('materi') || document.body.dataset.materi || Fun.ambil('materi', 'html')).toLowerCase();
  const nomor = Number(param.get('nomor') || document.body.dataset.nomor) || 1;
  const pemandu = karakter === 'fania' ? 'Fania' : 'Raffa';

  Fun.simpan('karakter', karakter);
  Fun.simpan('materi', materi);

  const dasar = window.FUN_MATERI?.[materi + '-' + nomor];
  const data = dasar?.varianKarakter?.[karakter] ? { ...dasar, ...dasar.varianKarakter[karakter] } : dasar;

  id('tautan-balik').href = `../level.html?karakter=${karakter}&materi=${materi}`;
  id('label-materi').textContent = `${materi.toUpperCase()} · Level ${nomor}`;
  id('pita-nama').textContent = pemandu.toUpperCase();
  id('pita-nama').classList.toggle('fania', karakter === 'fania');

  const segarkanSkor = () => {
    const s = Fun.hitungRingkasan(materi);
    id('angka-level').textContent = s.level;
    id('angka-bintang').textContent = s.bintang;
  };
  segarkanSkor();
  window.addEventListener('pageshow', segarkanSkor);

  const tokoh3D = window.Karakter3D?.buat(id('kotak-3d'), karakter) || { setPose() {}, setMulut() {}, reaksi() {} };
  let suaraAktif = true, putar = false, waktu = 0, capTerakhir = performance.now(), idAdegan = '', teksTerakhir = '';

  id('kotak-3d')?.addEventListener('funcode:karakter-diklik', () => {
    if (suaraAktif) window.EfekSuara?.ting(4);
    if (!putar) id('isi-ucapan').textContent = `Hai! Klik tombol Putar supaya ${pemandu} langsung bercerita!`;
  });

  if (!data) {
    id('label-atas').textContent = 'SEGERA HADIR';
    id('judul-besar').textContent = `Materi ${materi.toUpperCase()} Level ${nomor} Belum Tersedia`;
    id('peraga-pembuka')?.classList.add('tersembunyi');
    id('peraga-akhir')?.classList.remove('tersembunyi');
    tokoh3D.setPose('lambaian');
    document.documentElement.classList.remove('tunggu-gerak');
    return;
  }

  if (data.teksAkhir) document.querySelector('.kalimat-akhir').textContent = data.teksAkhir;
  if (data.tombolAkhir) id('tombol-ke-praktik').textContent = data.tombolAkhir;

  const petaKartu = {}, petaKode = {}, petaBab = {};
  data.kartuIntro.forEach((it) => {
    const k = document.createElement('div');
    k.className = 'kartu-tag' + (it.teksGelap ? ' teks-gelap' : '');
    k.style.background = it.warna;
    k.innerHTML = `<span>${it.tag.replace(/</g, '&lt;')}</span>${it.peran ? `<span class="peran-tag">${it.peran}</span>` : ''}`;
    id('deret-kartu-tag').appendChild(k);
    if (it.id) petaKartu[it.id] = k;
  });

  data.kode.forEach((b) => {
    const el = document.createElement('div');
    el.className = 'baris-kode'; el.textContent = b.teks;
    id('papan-kode').appendChild(el);
    petaKode[b.id] = el;
  });

  data.adegan.forEach((a) => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'kapsul-bab'; btn.textContent = a.label;
    btn.addEventListener('click', () => { lompat(a.mulai); if (!putar) mulaiPutar(); });
    id('deret-bab').appendChild(btn);
    petaBab[a.id] = btn;
  });
  id('geser-waktu').max = String(data.durasi);

  const urlAudio = data.audio?.[karakter] ? '../../../' + data.audio[karakter] : '';
  const audio = urlAudio ? new Audio(urlAudio) : null;
  let audioGagal = !audio, pembaca = null, larik = null, ctxAudio = null;

  const infoSuara = () => {
    id('keterangan-suara').textContent = !suaraAktif ? 'Suara dimatikan. Klik tombol Suara untuk menyalakan kembali.' : (!audioGagal ? `Suara narasi ${pemandu} aktif.` : 'Mode subtitel aktif.');
  };
  if (audio) {
    audio.preload = 'auto';
    audio.addEventListener('loadedmetadata', infoSuara);
    audio.addEventListener('error', () => { audioGagal = true; infoSuara(); });
    audio.addEventListener('ended', () => { if (putar) { perbarui(data.durasi); hentikan(); } });
  }
  infoSuara();

  function siapkanAnalyser() {
    if (!audio || pembaca || window.location.protocol === 'file:') return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ctxAudio = new Ctx();
      const src = ctxAudio.createMediaElementSource(audio);
      pembaca = ctxAudio.createAnalyser(); pembaca.fftSize = 256;
      src.connect(pembaca); pembaca.connect(ctxAudio.destination);
      larik = new Uint8Array(pembaca.frequencyBinCount);
    } catch { pembaca = null; }
  }

  const adaGsap = Boolean(window.gsap), hemat = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const formatWaktu = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s)) % 60).padStart(2, '0')}`;

  function munculGsap(el, tampil) {
    if (!el) return;
    const dulu = el.classList.contains('tersembunyi');
    el.classList.toggle('tersembunyi', !tampil);
    if (tampil && dulu && adaGsap && !hemat) gsap.fromTo(el, { y: 12, scale: 0.88, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.38, ease: 'back.out(1.7)', clearProps: 'transform,opacity' });
  }

  function tampilkanSubtitel(sub) {
    const r = sub?.sorotResto || '', tag = sub?.sorotTag || '', h = sub?.sorotH || '';
    id('maket-resto')?.classList.toggle('sorot-resto', r === 'restoran' || r === 'semua');
    id('resto-head')?.classList.toggle('aktif', r === 'head' || r === 'semua');
    id('resto-body')?.classList.toggle('aktif', r === 'body' || r === 'semua');
    Object.keys(petaKartu).forEach((k) => petaKartu[k].classList.toggle('aktif-resto', r === 'semua' || r === k));
    id('potongan-buka')?.classList.toggle('aktif', tag === 'buka' || tag === 'lengkap');
    id('potongan-isi')?.classList.toggle('aktif', tag === 'lengkap');
    id('potongan-tutup')?.classList.toggle('aktif', tag === 'tutup' || tag === 'lengkap');
    id('peraga-tangga-judul')?.querySelectorAll('.anak-tangga-judul').forEach((el) => el.classList.toggle('aktif', Boolean(h)));

    if (!sub) return;
    const penuh = sub.teks.replace(/\{NAMA\}/g, pemandu.toUpperCase());
    if (penuh === teksTerakhir) return;
    teksTerakhir = penuh;
    const sorot = (sub.sorot || '').replace(/\{NAMA\}/g, pemandu.toUpperCase());
    id('isi-ucapan').innerHTML = sorot ? aman(penuh).replace(aman(sorot), `<span class="sorot-kata">${aman(sorot)}</span>`) : aman(penuh);
    if (adaGsap && !hemat) gsap.fromTo(id('isi-ucapan'), { y: 5, opacity: 0.55 }, { y: 0, opacity: 1, duration: 0.22, clearProps: 'transform,opacity' });
  }

  function terapkanAdegan(a, sub) {
    const baru = a.id !== idAdegan;
    idAdegan = a.id;
    id('label-atas').textContent = a.labelAtas;
    id('judul-besar').textContent = a.judulBesar.replace(/\{NAMA\}/g, pemandu.toUpperCase());
    id('judul-besar').style.color = ['tag', 'tag-penutup', 'perbandingan-h'].includes(a.mode) ? a.warna : '';
    Object.keys(petaBab).forEach((k) => petaBab[k].classList.toggle('aktif', k === a.id));

    const modePembuka = ['restoran', 'menu-resto', 'menu-kosong', 'menu-tanpa-foto', 'simpan-gambar', 'resto-polos', 'alat-css'].includes(a.mode);
    id('peraga-pembuka').classList.toggle('tersembunyi', !modePembuka);
    const petaMode = { 'maket-resto': 'restoran', 'papan-menu-resto': 'menu-resto', 'papan-menu-kosong': 'menu-kosong', 'menu-tanpa-foto': 'menu-tanpa-foto', 'folder-gambar': 'simpan-gambar', 'resto-polos-bata': 'resto-polos', 'alat-cat-css': 'alat-css', 'peraga-penutup': 'tag-penutup', 'peraga-tangga-judul': 'perbandingan-h', 'peraga-akhir': 'outro' };
    Object.entries(petaMode).forEach(([elId, mode]) => id(elId)?.classList.toggle('tersembunyi', a.mode !== mode));
    id('peraga-materi').classList.toggle('tersembunyi', a.mode !== 'tag' && a.mode !== 'rangkuman');

    if (a.mode === 'tag' || a.mode === 'rangkuman') {
      id('jendela-peramban').classList.toggle('sorot-html', a.sorotBrowser === 'html');
      id('pita-judul').classList.toggle('sorot-head', a.sorotBrowser === 'head');
      id('kanvas-peramban').classList.toggle('sorot-body', a.sorotBrowser === 'body');
      ['h1', 'h2', 'h3', 'h4'].forEach((h) => id('tampil-' + h)?.classList.toggle('sorot-' + h, a.sorotBrowser === h));
      ['p', 'b', 'i'].forEach((t) => id('tampil-p').classList.toggle('sorot-' + t, a.sorotBrowser === t));

      id('teks-judul-tab').textContent = a.tampilTitle ? (data.tabJudul || 'Funcode') : '...';
      ['H1', 'H2', 'H3', 'H4'].forEach((h) => { const el = id('tampil-' + h.toLowerCase()); if (el && data['hasil' + h]) el.textContent = data['hasil' + h]; });
      if (data.hasilPHTML) id('tampil-p').innerHTML = data.hasilPHTML;
      else if (data.hasilP) id('tampil-p').textContent = data.hasilP;

      ['h1', 'h2', 'h3', 'h4'].forEach((h) => munculGsap(id('tampil-' + h), a['tampil' + h.toUpperCase()]));
      const tungguImg = a.tundaGambarDetik ? waktu < a.mulai + a.tundaGambarDetik : false;
      munculGsap(id('gambar-nasgor'), a.tampilGambar && !tungguImg);
      munculGsap(id('gambar-rusak-alt'), a.tampilGambarRusak);
      munculGsap(id('ilustrasi-resto-html1'), a.sorotBrowser === 'body' || a.tampilH1 || a.tampilP);
      munculGsap(id('tampil-p'), a.tampilP);

      const gaya = a.gayaBrowser || [];
      id('tampil-h1').classList.toggle('css-warna-biru', !(gaya.includes('polos-awal') && waktu < a.mulai + 5.8) && gaya.includes('warna-biru'));
      id('tampil-h1').classList.toggle('css-ukuran-besar', gaya.includes('ukuran-besar'));
      id('tampil-p').classList.toggle('css-latar-kuning', gaya.includes('latar-kuning'));
      if (a.stempel) id('cap-berhasil').textContent = a.stempel;
      id('cap-berhasil').classList.toggle('tersembunyi', !a.stempel);

      const fokus = sub?.fokusKode || a.fokusKode || [];
      Object.entries(petaKode).forEach(([k, el]) => {
        const aktif = fokus.includes(k) && a.mode === 'tag', dulu = el.classList.contains('aktif');
        el.classList.toggle('aktif', aktif);
        el.classList.toggle('semua-terang', a.mode === 'rangkuman');
        el.style.setProperty('--warna-sorot', a.warna || '#FFC93C');
        if (aktif && !dulu && adaGsap && !hemat) gsap.fromTo(el, { x: 10 }, { x: 0, duration: 0.3, ease: 'back.out(1.6)', clearProps: 'transform' });
      });
    }

    if (baru) {
      tokoh3D.setPose(a.pose || 'idle');
      if (a.mode === 'rangkuman') tokoh3D.reaksi();
      if (suaraAktif && putar && window.EfekSuara && a.efekSuara) {
        if (a.efekSuara === 'hore') { EfekSuara.benar(); EfekSuara.confetti(); }
        else if (a.efekSuara === 'penting') EfekSuara.penting();
        else if (a.efekSuara.startsWith('ting-')) EfekSuara.ting(a.efekSuara.split('-')[1]);
      }
      if (adaGsap && !hemat) {
        gsap.fromTo(id('judul-besar'), { y: 12, opacity: 0.4, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
        if (modePembuka) {
          const kotak = Object.entries(petaMode).find(([, m]) => m === a.mode)?.[0];
          if (kotak) gsap.fromTo(id(kotak), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)', clearProps: 'transform,opacity' });
          gsap.fromTo(id('deret-kartu-tag').children, { y: -20, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.09, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
        } else if (a.mode === 'tag-penutup') gsap.fromTo('#peraga-penutup .potongan-tag', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.12, ease: 'back.out(1.5)', clearProps: 'transform,opacity' });
        else if (a.mode === 'perbandingan-h') gsap.fromTo('#peraga-tangga-judul .anak-tangga-judul, #peraga-tangga-judul .kotak-bersarang', { x: -18, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42, stagger: 0.1, ease: 'back.out(1.4)', clearProps: 'transform,opacity' });
        else if (a.mode === 'tag') gsap.fromTo(['#jendela-peramban', '#papan-kode'], { y: 14, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.08, clearProps: 'transform,opacity' });
        else if (a.mode === 'rangkuman') gsap.fromTo('#cap-berhasil', { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)', clearProps: 'transform,opacity' });
        else if (a.mode === 'outro') gsap.fromTo('#peraga-akhir', { y: 16, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
      }
    }
  }

  function perbarui(detik) {
    waktu = Math.max(0, Math.min(data.durasi, detik));
    id('geser-waktu').value = waktu.toFixed(1);
    id('angka-waktu').textContent = `${formatWaktu(waktu)} / ${formatWaktu(data.durasi)}`;
    const sub = data.subtitel.find((s) => waktu >= s.mulai && waktu < s.selesai) || null;
    const adegan = data.adegan.find((a) => waktu >= a.mulai && waktu < a.selesai) || data.adegan[data.adegan.length - 1];
    terapkanAdegan(adegan, sub);
    tampilkanSubtitel(sub);

    let buka = 0;
    if (putar && sub) {
      if (pembaca && larik && !audioGagal && !audio.paused && !audio.muted) {
        pembaca.getByteFrequencyData(larik);
        buka = Math.min(1, (larik.slice(2, 20).reduce((a, b) => a + b, 0) / (18 * 255)) * 2.4);
      } else buka = Math.min(1, 0.2 + Math.abs(Math.sin(waktu * 14) * 0.6 + Math.sin(waktu * 22) * 0.4) * 0.78);
    }
    tokoh3D.setMulut(buka);
  }

  function mulaiPutar() {
    if (waktu >= data.durasi - 0.1) { waktu = 0; idAdegan = ''; teksTerakhir = ''; }
    putar = true; capTerakhir = performance.now(); id('tombol-putar').textContent = '⏸ Jeda';
    if (audio && !audioGagal) {
      siapkanAnalyser(); ctxAudio?.state === 'suspended' && ctxAudio.resume().catch(() => {});
      audio.muted = !suaraAktif;
      try { audio.currentTime = waktu; } catch {}
      audio.play().catch(() => { audioGagal = true; infoSuara(); });
    }
  }

  function hentikan() {
    putar = false; id('tombol-putar').textContent = '▶ Putar'; tokoh3D.setMulut(0);
    if (audio && !audio.paused) audio.pause();
  }

  function lompat(t) {
    idAdegan = ''; teksTerakhir = '';
    if (audio && !audioGagal) { try { audio.currentTime = Math.max(0, Math.min(data.durasi, t)); } catch {} }
    perbarui(t);
  }

  function loop(skrg) {
    const dt = Math.min((skrg - capTerakhir) / 1000, 0.1);
    capTerakhir = skrg;
    if (putar) {
      const t = (audio && !audioGagal && !audio.paused) ? audio.currentTime : waktu + dt;
      if (t >= data.durasi) { perbarui(data.durasi); hentikan(); } else perbarui(t);
    }
    requestAnimationFrame(loop);
  }

  id('tombol-putar').addEventListener('click', () => putar ? hentikan() : mulaiPutar());
  const ulang = () => { hentikan(); waktu = 0; idAdegan = ''; teksTerakhir = ''; mulaiPutar(); };
  id('tombol-ulang').addEventListener('click', ulang);
  id('tombol-ulang-akhir')?.addEventListener('click', ulang);
  id('tombol-suara').addEventListener('click', () => {
    suaraAktif = !suaraAktif;
    id('tombol-suara').textContent = suaraAktif ? '🔊 Suara: Aktif' : '🔇 Suara: Mati';
    id('tombol-suara').setAttribute('aria-pressed', String(suaraAktif));
    if (audio) audio.muted = !suaraAktif;
    infoSuara();
  });
  id('geser-waktu').addEventListener('input', () => lompat(parseFloat(id('geser-waktu').value)));
  id('tombol-ke-praktik')?.addEventListener('click', () => { window.location.href = `praktik-${materi}-${nomor}.html?karakter=${karakter}&materi=${materi}&nomor=${nomor}`; });

  idAdegan = 'awal';
  terapkanAdegan(data.adegan[0], null);
  id('geser-waktu').value = '0';
  id('angka-waktu').textContent = `0:00 / ${formatWaktu(data.durasi)}`;
  idAdegan = '';

  if (adaGsap && !hemat) {
    const masuk = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
      .fromTo('.baris-atas > *', { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, 0)
      .fromTo('.panggung', { y: 55, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.72, ease: 'back.out(1.4)' }, 0.1)
      .fromTo('.judul-adegan', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.25)
      .fromTo('.layar-peraga', { y: 36, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: 'back.out(1.4)' }, 0.3)
      .fromTo('.panggung-pemandu, .kendali-putar', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.58, stagger: 0.1 }, 0.42)
      .fromTo('.kapsul-bab', { y: 16, opacity: 0, scale: 0.86 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: 'back.out(1.6)' }, 0.52);
    document.documentElement.classList.remove('tunggu-gerak');
    masuk.play();
  } else document.documentElement.classList.remove('tunggu-gerak');
  requestAnimationFrame(loop);
})();
