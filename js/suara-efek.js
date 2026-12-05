// Buat sound effect pas anak bener/salah saat praktek  
// sama buat effect konfetti kalo anak bener
(function () {
  let ruangSuara = null;

  function siapkanSuara() {
    if (!ruangSuara) {
      const KelasAudio = window.AudioContext || window.webkitAudioContext;
      if (!KelasAudio) return null;
      ruangSuara = new KelasAudio();
    }
    if (ruangSuara.state === 'suspended') {
      ruangSuara.resume().catch(function () {});
    }
    return ruangSuara;
  }

  function bunyikanNada(frekuensiAwal, tundaDetik, lamaBunyi, jenisGelombang, kerasSuara, frekuensiAkhir) {
    const audio = siapkanSuara();
    if (!audio) return;

    const waktuMulai = audio.currentTime + tundaDetik;
    const pembentukNada = audio.createOscillator();
    const penyaringSuara = audio.createBiquadFilter();
    const pengaturSuara = audio.createGain();

    pembentukNada.type = jenisGelombang || 'triangle';
    pembentukNada.frequency.setValueAtTime(frekuensiAwal, waktuMulai);
    if (frekuensiAkhir) {
      pembentukNada.frequency.exponentialRampToValueAtTime(frekuensiAkhir, waktuMulai + lamaBunyi);
    }

    penyaringSuara.type = 'lowpass';
    penyaringSuara.frequency.setValueAtTime(2600, waktuMulai);

    pengaturSuara.gain.setValueAtTime(0.0001, waktuMulai);
    pengaturSuara.gain.linearRampToValueAtTime(kerasSuara || 0.25, waktuMulai + 0.018);
    pengaturSuara.gain.exponentialRampToValueAtTime(0.0001, waktuMulai + lamaBunyi);

    pembentukNada.connect(penyaringSuara);
    penyaringSuara.connect(pengaturSuara);
    pengaturSuara.connect(audio.destination);

    pembentukNada.start(waktuMulai);
    pembentukNada.stop(waktuMulai + lamaBunyi + 0.03);
  }

  function tebarKertasWarna() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const kanvas = document.createElement('canvas');
    kanvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(kanvas);

    const kuas = kanvas.getContext('2d');
    kanvas.width = window.innerWidth;
    kanvas.height = window.innerHeight;

    const daftarWarna = ['#FFC93C', '#1F6FE0', '#FF4F87', '#22B593', '#FF8C42', '#9CC6FF'];
    const daftarKepingan = [];
    const banyakKepingan = 95;

    for (let i = 0; i < banyakKepingan; i++) {
      const munculKiri = i % 2 === 0;
      daftarKepingan.push({
        x: munculKiri ? kanvas.width * 0.25 : kanvas.width * 0.75,
        y: kanvas.height * 0.55,
        gerakX: (Math.random() - 0.5) * 16 + (munculKiri ? 4 : -4),
        gerakY: -(Math.random() * 14 + 8),
        lebar: Math.random() * 8 + 6,
        tinggi: Math.random() * 6 + 4,
        warna: daftarWarna[i % daftarWarna.length],
        sudut: Math.random() * Math.PI * 2,
        putar: (Math.random() - 0.5) * 0.28,
        bentukBulat: i % 4 === 0
      });
    }

    const detikAwal = performance.now();
    function lukisKepingan(detikKini) {
      const selisih = detikKini - detikAwal;
      kuas.clearRect(0, 0, kanvas.width, kanvas.height);

      const sisaTerang = Math.max(0, 1 - selisih / 3000);
      kuas.globalAlpha = Math.min(1, sisaTerang * 1.6);

      daftarKepingan.forEach(function (keping) {
        keping.x += keping.gerakX;
        keping.y += keping.gerakY;
        keping.gerakY += 0.36;
        keping.gerakX *= 0.985;
        keping.sudut += keping.putar;

        kuas.save();
        kuas.translate(keping.x, keping.y);
        kuas.rotate(keping.sudut);
        kuas.fillStyle = keping.warna;
        if (keping.bentukBulat) {
          kuas.beginPath();
          kuas.arc(0, 0, keping.lebar * 0.5, 0, Math.PI * 2);
          kuas.fill();
        } else {
          kuas.fillRect(-keping.lebar / 2, -keping.tinggi / 2, keping.lebar, keping.tinggi);
        }
        kuas.restore();
      });

      if (selisih < 3000) {
        requestAnimationFrame(lukisKepingan);
      } else if (kanvas.parentNode) {
        kanvas.parentNode.removeChild(kanvas);
      }
    }
    requestAnimationFrame(lukisKepingan);
  }

  window.EfekSuara = {
    // Bunyi "teneneng!" saat berhasil menyelesaikan materi atau praktik
    benar: function () {
      try {
        bunyikanNada(523.25, 0.00, 0.14, 'triangle', 0.28);
        bunyikanNada(659.25, 0.09, 0.14, 'triangle', 0.28);
        bunyikanNada(783.99, 0.18, 0.16, 'triangle', 0.30);
        bunyikanNada(1046.50, 0.28, 0.45, 'triangle', 0.34);
        bunyikanNada(1318.51, 0.36, 0.48, 'sine', 0.24);
      } catch (galat) { /* diabaikan bila audio diblokir browser */ }
    },

    // Bunyi "tet-tott!" saat jawaban praktik belum lengkap
    salah: function () {
      try {
        bunyikanNada(310, 0.00, 0.17, 'sawtooth', 0.22, 295);
        bunyikanNada(155, 0.00, 0.17, 'triangle', 0.24);
        bunyikanNada(215, 0.19, 0.36, 'sawtooth', 0.24, 175);
        bunyikanNada(108, 0.19, 0.36, 'triangle', 0.26, 92);
      } catch (galat) { /* diabaikan */ }
    },

    // Bunyi denting lembut saat berpindah bab animasi
    ting: function (urutanBab) {
      try {
        const tanggaNada = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
        const nomorNada = Math.max(0, Math.min(tanggaNada.length - 1, (Number(urutanBab) || 1) - 1));
        bunyikanNada(tanggaNada[nomorNada], 0.00, 0.16, 'sine', 0.16);
      } catch (galat) { /* diabaikan */ }
    },

    // Bunyi pengingat saat masuk bagian aturan penting (Tag Penutup)
    penting: function () {
      try {
        bunyikanNada(587.33, 0.00, 0.12, 'triangle', 0.18);
        bunyikanNada(880.00, 0.11, 0.22, 'triangle', 0.20);
      } catch (galat) { /* diabaikan */ }
    },

    confetti: tebarKertasWarna
  };
})();
