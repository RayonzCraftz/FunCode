(function () {
  const Fun = window.Fun, id = (n) => document.getElementById(n), param = new URLSearchParams(window.location.search);
  const tokoh = Fun.normalkanKarakter(param.get('karakter') || Fun.ambil('karakter', 'raffa')) || 'raffa';
  const materi = (param.get('materi') || document.body.dataset.materi || Fun.ambil('materi', 'html')).toLowerCase();
  const nomor = Number(param.get('nomor') || document.body.dataset.nomor) || 1;
  const sapa = tokoh === 'fania' ? 'Fania' : 'Raffa';

  Fun.simpan('karakter', tokoh);
  Fun.simpan('materi', materi);

  const soal = window.FUN_MATERI?.[materi + '-' + nomor]?.praktik || {
    lencana: 'MISI LEVEL 1',
    judul: 'Bangun Restoran Impian Webmu!',
    instruksiHTML: 'Di dalam <code>&lt;body&gt;</code>, pasang <code>&lt;h1&gt;...&lt;/h1&gt;</code> dan <code>&lt;p&gt;...&lt;/p&gt;</code>, lalu klik <strong>Cek Jawaban</strong>.',
    petunjuk: 'Ketik <h1>Restoran Impian</h1> dan <p>Menyajikan makanan lezat!</p> di dalam <body>.',
    kodeAwal: '<html>\n  <head>\n    <title>Restoran Impian</title>\n  </head>\n  <body>\n    \n  </body>\n</html>',
    cekList: [{ kunci: 'html', label: '<html>' }, { kunci: 'head', label: '<head> + <title>' }, { kunci: 'body', label: '<body>' }, { kunci: 'h1', label: '<h1> Judul' }, { kunci: 'p', label: '<p> Paragraf' }]
  };

  id('tautan-peta').href = id('tombol-ke-peta').href = `../level.html?karakter=${tokoh}&materi=${materi}`;
  id('tombol-tonton-lagi').href = `animasi-${materi}-${nomor}.html?karakter=${tokoh}&materi=${materi}&nomor=${nomor}`;
  id('label-materi').textContent = `${materi.toUpperCase()} · Praktik ${nomor}`;
  id('pita-misi').textContent = soal.lencana;
  document.querySelector('.isi-misi h1').textContent = soal.judul;
  id('petunjuk-misi').innerHTML = soal.instruksiHTML;
  id('deret-cek').innerHTML = soal.cekList.map((b) => `<span class="butir-cek" data-cek="${b.kunci}">${b.label}</span>`).join('');

  const segarkanSkor = () => {
    const s = Fun.hitungRingkasan(materi);
    id('angka-level').textContent = s.level;
    id('angka-bintang').textContent = s.bintang;
  };
  segarkanSkor();

  const pemandu = window.Karakter3D?.buat(id('kotak-3d'), tokoh) || { setPose() {}, reaksi() {} };
  pemandu.setPose('lambaian');

  const sapaan = [
    'Semangat! Kamu pasti bisa menyusun kode restoran impianmu!',
    'Tips: jangan lupa tutup setiap tag dengan garis miring seperti </h2> ya!',
    'Lihat kotak Hasil Langsung di kanan, setiap ketikanmu langsung muncul lho!'
  ];
  let urut = 0;
  id('kotak-3d')?.addEventListener('funcode:karakter-diklik', () => {
    id('pesan-balikan').classList.add('berhasil');
    id('pesan-balikan').textContent = `${sapa}: ${sapaan[urut++ % sapaan.length]}`;
  });

  function cekIsiKode(teks) {
    const k = teks.toLowerCase(), doc = new DOMParser().parseFromString(teks, 'text/html');
    const adaTag = (tag) => Boolean(doc.querySelector(tag)?.textContent.trim()) && new RegExp(`<\\/${tag}>`).test(k);
    const img = doc.querySelector('img');
    return {
      html: /<html[\s>]/.test(k) && /<\/html>/.test(k),
      head: /<head[\s>]/.test(k) && /<\/head>/.test(k) && Boolean(doc.querySelector('title')?.textContent.trim()),
      body: /<body[\s>]/.test(k) && /<\/body>/.test(k),
      h1: adaTag('h1'), h2: adaTag('h2'), h3: adaTag('h3'), h4: adaTag('h4'), p: adaTag('p'),
      b: adaTag('b') && /<b[\s>]/.test(k), i: adaTag('i') && /<i[\s>]/.test(k),
      img: Boolean(img), src: Boolean(img?.getAttribute('src')?.trim()), alt: Boolean(img?.getAttribute('alt')?.trim()),
      style: /<style[\s>]/.test(k) && /<\/style>/.test(k),
      color: /(^|[{;\s])color\s*:\s*[^;}\n]+/i.test(teks),
      bg: /background-color\s*:\s*[^;}\n]+/i.test(teks),
      size: /font-size\s*:\s*[^;}\n]+/i.test(teks),
      teksTab: doc.querySelector('title')?.textContent.trim() || 'Restoran Impian'
    };
  }

  const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function warnaiKode(teks) {
    const pola = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|<\/?[a-zA-Z0-9-]+(?:\s+[^>]*)?>|([a-zA-Z-]+)(\s*:\s*)([^;\n{}]+)(;?))/g;
    let out = '', pos = 0, m;
    while ((m = pola.exec(teks)) !== null) {
      out += aman(teks.slice(pos, m.index));
      const p = m[0];
      if (p.startsWith('<!--') || p.startsWith('/*')) out += `<span class="kode-komentar">${aman(p)}</span>`;
      else if (p[0] === '<') {
        const b = p.match(/^(<\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?>)$/);
        out += b ? `<span class="kode-tanda">${aman(b[1])}</span><span class="kode-tag">${aman(b[2])}</span>${aman(b[3]).replace(/([a-zA-Z-]+)(\s*=\s*)(&quot;[^&]*&quot;|"[^"]*"|'[^']*')/g, '<span class="kode-atribut">$1</span>$2<span class="kode-nilai">$3</span>')}<span class="kode-tanda">${aman(b[4])}</span>` : aman(p);
      } else {
        out += `<span class="kode-atribut">${aman(m[2])}</span>${aman(m[3])}<span class="kode-nilai">${aman(m[4])}</span>${aman(m[5])}`;
      }
      pos = pola.lastIndex;
    }
    return out + aman(teks.slice(pos)) + (teks.endsWith('\n') ? ' ' : '');
  }

  const svgNasgor = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="110" viewBox="0 0 180 110"><rect x="2" y="2" width="176" height="106" rx="14" fill="#FFF3D6" stroke="#FF8C42" stroke-width="3"/><ellipse cx="90" cy="64" rx="58" ry="26" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="3"/><ellipse cx="90" cy="58" rx="42" ry="18" fill="#E8A33D"/><circle cx="72" cy="52" r="4.5" fill="#B5651D"/><circle cx="104" cy="50" r="4.5" fill="#D9382B"/><circle cx="88" cy="64" r="4" fill="#2FA84F"/><circle cx="108" cy="40" r="14" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="2.5"/><circle cx="108" cy="40" r="6.5" fill="#FFC93C"/></svg>');
  const papan = id('papan-ketik'), sorot = id('sorotan-ketik');
  const hemat = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function segarkanHasil() {
    const isi = papan.value, hasil = cekIsiKode(isi);
    document.querySelectorAll('.butir-cek').forEach((el) => {
      const ok = Boolean(hasil[el.dataset.cek]), dulu = el.classList.contains('lulus');
      el.classList.toggle('lulus', ok);
      if (ok && !dulu && window.gsap && !hemat()) gsap.fromTo(el, { scale: 1.18 }, { scale: 1, duration: 0.35, ease: 'back.out(2)', clearProps: 'transform' });
    });
    if (sorot) { sorot.innerHTML = warnaiKode(isi); sorot.scrollTop = papan.scrollTop; sorot.scrollLeft = papan.scrollLeft; }
    id('judul-tab-hasil').textContent = hasil.teksTab;
    id('layar-hasil').srcdoc = isi.replace(/src\s*=\s*(["'])(?!https?:|data:)[^"']+\1/gi, `src="${svgNasgor}"`);
  }

  papan.value = soal.kodeAwal;
  segarkanHasil();
  papan.addEventListener('input', () => { id('pesan-balikan').textContent = ''; id('pesan-balikan').classList.remove('berhasil'); segarkanHasil(); });
  papan.addEventListener('scroll', () => { if (sorot) { sorot.scrollTop = papan.scrollTop; sorot.scrollLeft = papan.scrollLeft; } });
  id('tombol-bantuan').addEventListener('click', () => { id('pesan-balikan').classList.remove('berhasil'); id('pesan-balikan').textContent = `${sapa}: ${soal.petunjuk}`; pemandu.setPose('tunjuk'); });
  id('tombol-ulang-kode').addEventListener('click', () => { papan.value = soal.kodeAwal; id('pesan-balikan').textContent = ''; id('pesan-balikan').classList.remove('berhasil'); segarkanHasil(); });

  const ATURAN = {
    'css-1': [['style', 'Pastikan tag <style>...</style> ada di dalam <head> ya!'], ['color', 'Tambahkan color (misal color: blue;) untuk mewarnai h1!'], ['bg', 'Tambahkan background-color (misal background-color: yellow;) di p!'], ['size', 'Tambahkan font-size (misal font-size: 36px;) agar h1 lebih besar!']],
    'html-2': [['h1', 'Jangan hapus papan nama utama <h1>...</h1> ya!'], ['h2', 'Tambahkan <h2>Menu Restoran</h2>!'], ['h3', 'Tambahkan <h3>Makanan</h3>!'], ['h4', 'Tambahkan <h4>Menu Nasi</h4>!'], ['p', 'Tambahkan paragraf menu <p>...</p> ya!'], ['b', 'Tebalkan kata penting pakai <b>...</b>!'], ['i', 'Miringkan kata spesial pakai <i>...</i>!']],
    'html-3': [['h1', 'Jangan hapus papan nama utama <h1>...</h1> ya!'], ['img', 'Tambahkan tag gambar <img> di dalam <body> ya!'], ['src', 'Tambahkan atribut src="..." (misal src="nasi-goreng.jpg")!'], ['alt', 'Tambahkan atribut alt="..." untuk keterangan jika gambar rusak!'], ['p', 'Pastikan ada paragraf keterangan <p>...</p> ya!']],
    'html-1': [['h1', 'Tambahkan judul utama pakai tag <h1>...</h1> di dalam <body> ya.'], ['p', 'Tambahkan paragraf pakai tag <p>...</p> di dalam <body> ya.']]
  };

  function cariSalah(cek) {
    if (!cek.html || !cek.head || !cek.body) return 'Pastikan kerangka <html>, <head><title>...</title></head>, dan <body> tetap utuh ya!';
    return (ATURAN[`${materi}-${nomor}`] || ATURAN['html-1']).find(([k]) => !cek[k])?.[1] || '';
  }

  id('tombol-periksa').addEventListener('click', () => {
    const salah = cariSalah(cekIsiKode(papan.value));
    if (salah) {
      id('pesan-balikan').classList.remove('berhasil');
      id('pesan-balikan').textContent = salah;
      pemandu.setPose('tunjuk');
      window.EfekSuara?.salah();
      [id('kotak-ketik'), papan].forEach((el, idx) => {
        const cls = idx ? 'getar-salah' : 'kartu-goyang';
        el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
        setTimeout(() => el.classList.remove(cls), 600);
      });
      if (window.gsap && !hemat()) gsap.fromTo(id('kotak-ketik'), { x: -14, rotation: -1.4 }, { x: 0, rotation: 0, duration: 0.58, ease: 'elastic.out(1, 0.25)', clearProps: 'transform' });
      return;
    }
    const menang = Fun.tandaiSelesai(materi, nomor, 1);
    segarkanSkor(); pemandu.setPose('semangat'); pemandu.reaksi();
    window.EfekSuara?.benar(); window.EfekSuara?.confetti();
    id('pesan-balikan').classList.add('berhasil');
    id('pesan-balikan').textContent = `${sapa}: Keren banget! Misi Level ${nomor} berhasil kamu tuntaskan!`;
    id('kotak-menang').classList.remove('sembunyi');
    id('kalimat-menang').textContent = menang.baruPertama
      ? (menang.levelBerikut ? `🎉 Hebat! Kamu dapat +1 Bintang dan membuka Level ${menang.levelBerikut} ${materi.toUpperCase()}!` : `🎉 Luar biasa! Kamu menuntaskan semua Level ${materi.toUpperCase()} dan dapat +1 Bintang!`)
      : `★ Mantap! Level ${nomor} sudah tuntas (Total: ${menang.bintang} bintang).`;
    if (window.gsap && !hemat()) gsap.fromTo(id('kotak-menang'), { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)', clearProps: 'transform,opacity' });
    window.GulirHalus?.scrollTo(id('kotak-menang'), { offset: -20 });
  });

  if (Fun.sudahSelesai(materi, nomor)) {
    id('kotak-menang').classList.remove('sembunyi');
    id('kalimat-menang').textContent = `★ Kamu sudah menuntaskan Level ${nomor} (${Fun.hitungRingkasan(materi).bintang} bintang terkumpul).`;
  }

  if (window.gsap && !hemat()) {
    const masuk = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
      .fromTo('.baris-atas > *', { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, 0)
      .fromTo('.kartu-misi', { y: 50, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.68, ease: 'back.out(1.4)' }, 0.1)
      .fromTo('.kotak-kerja', { y: 55, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.68, stagger: 0.12, ease: 'back.out(1.4)' }, 0.24);
    document.documentElement.classList.remove('tunggu-gerak');
    masuk.play();
  } else document.documentElement.classList.remove('tunggu-gerak');
})();
