(function () {
  let ruang = null;

  function nada(frek, tunda, lama, jenis = 'triangle', vol = 0.25, frekAkhir = 0) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!ruang) ruang = new Ctx();
    if (ruang.state === 'suspended') ruang.resume().catch(() => {});

    const mulai = ruang.currentTime + tunda, osc = ruang.createOscillator(), gain = ruang.createGain();
    osc.type = jenis;
    osc.frequency.setValueAtTime(frek, mulai);
    if (frekAkhir) osc.frequency.exponentialRampToValueAtTime(frekAkhir, mulai + lama);
    gain.gain.setValueAtTime(0.0001, mulai);
    gain.gain.linearRampToValueAtTime(vol, mulai + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, mulai + lama);
    osc.connect(gain);
    gain.connect(ruang.destination);
    osc.start(mulai);
    osc.stop(mulai + lama + 0.03);
  }

  function tebarConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const kanvas = document.createElement('canvas');
    kanvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(kanvas);
    const kuas = kanvas.getContext('2d');
    kanvas.width = window.innerWidth;
    kanvas.height = window.innerHeight;

    const warna = ['#FFC93C', '#1F6FE0', '#FF4F87', '#22B593', '#FF8C42', '#9CC6FF'];
    const kepingan = Array.from({ length: 85 }, (_, i) => ({
      x: kanvas.width * (i % 2 ? 0.75 : 0.25), y: kanvas.height * 0.55,
      vx: (Math.random() - 0.5) * 16 + (i % 2 ? -4 : 4), vy: -(Math.random() * 14 + 8),
      uk: Math.random() * 7 + 5, w: warna[i % warna.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.25
    }));

    const awal = performance.now();
    function lukis(kini) {
      const lewat = kini - awal;
      kuas.clearRect(0, 0, kanvas.width, kanvas.height);
      kuas.globalAlpha = Math.min(1, Math.max(0, 1 - lewat / 2800) * 1.5);
      kepingan.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.36; p.vx *= 0.985; p.rot += p.vr;
        kuas.save(); kuas.translate(p.x, p.y); kuas.rotate(p.rot); kuas.fillStyle = p.w;
        kuas.fillRect(-p.uk / 2, -p.uk / 3, p.uk, p.uk * 0.7);
        kuas.restore();
      });
      if (lewat < 2800) requestAnimationFrame(lukis);
      else kanvas.remove();
    }
    requestAnimationFrame(lukis);
  }

  window.EfekSuara = {
    benar: () => [[523, 0, 0.14], [659, 0.09, 0.14], [784, 0.18, 0.16], [1046, 0.28, 0.45]].forEach(([f, t, d]) => nada(f, t, d, 'triangle', 0.28)),
    salah: () => { nada(310, 0, 0.17, 'sawtooth', 0.2, 295); nada(215, 0.18, 0.34, 'sawtooth', 0.22, 170); },
    ting: (n) => nada([523, 587, 659, 784, 880, 1046][Math.max(0, Math.min(5, (Number(n) || 1) - 1))], 0, 0.15, 'sine', 0.16),
    penting: () => { nada(587, 0, 0.12, 'triangle', 0.18); nada(880, 0.11, 0.22, 'triangle', 0.2); },
    confetti: tebarConfetti
  };
})();
