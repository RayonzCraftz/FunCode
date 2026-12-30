(function () {
  let ruang = null;
  function nada(f, t, d, jenis = 'triangle', vol = 0.25, fAkhir = 0) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!ruang) ruang = new Ctx();
    if (ruang.state === 'suspended') ruang.resume().catch(() => {});
    const m = ruang.currentTime + t, osc = ruang.createOscillator(), g = ruang.createGain();
    osc.type = jenis;
    osc.frequency.setValueAtTime(f, m);
    if (fAkhir) osc.frequency.exponentialRampToValueAtTime(fAkhir, m + d);
    g.gain.setValueAtTime(0.0001, m);
    g.gain.linearRampToValueAtTime(vol, m + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, m + d);
    osc.connect(g);
    g.connect(ruang.destination);
    osc.start(m);
    osc.stop(m + d + 0.03);
  }
  function tebarConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const k = document.createElement('canvas'), kuas = k.getContext('2d');
    k.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(k);
    k.width = window.innerWidth;
    k.height = window.innerHeight;
    const warna = ['#FFC93C', '#1F6FE0', '#FF4F87', '#22B593', '#FF8C42', '#9CC6FF'];
    const kp = Array.from({ length: 85 }, (_, i) => ({
      x: k.width * (i % 2 ? 0.75 : 0.25), y: k.height * 0.55,
      vx: (Math.random() - 0.5) * 16 + (i % 2 ? -4 : 4), vy: -(Math.random() * 14 + 8),
      uk: Math.random() * 7 + 5, w: warna[i % warna.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.25
    }));
    const awal = performance.now();
    (function lukis(kini) {
      const lewat = kini - awal;
      kuas.clearRect(0, 0, k.width, k.height);
      kuas.globalAlpha = Math.min(1, Math.max(0, 1 - lewat / 2800) * 1.5);
      kp.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.36; p.vx *= 0.985; p.rot += p.vr;
        kuas.save(); kuas.translate(p.x, p.y); kuas.rotate(p.rot); kuas.fillStyle = p.w;
        kuas.fillRect(-p.uk / 2, -p.uk / 3, p.uk, p.uk * 0.7);
        kuas.restore();
      });
      if (lewat < 2800) requestAnimationFrame(lukis);
      else k.remove();
    })(awal);
  }
  window.EfekSuara = {
    benar: () => [[523, 0, 0.14], [659, 0.09, 0.14], [784, 0.18, 0.16], [1046, 0.28, 0.45]].forEach(([f, t, d]) => nada(f, t, d, 'triangle', 0.28)),
    salah: () => { nada(310, 0, 0.17, 'sawtooth', 0.2, 295); nada(215, 0.18, 0.34, 'sawtooth', 0.22, 170); },
    ting: (n) => nada([523, 587, 659, 784, 880, 1046][Math.max(0, Math.min(5, (Number(n) || 1) - 1))], 0, 0.15, 'sine', 0.16),
    penting: () => { nada(587, 0, 0.12, 'triangle', 0.18); nada(880, 0.11, 0.22, 'triangle', 0.2); },
    confetti: tebarConfetti
  };
})();