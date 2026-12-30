(function () {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || typeof window.Lenis === 'undefined') return;

  const penggulir = new Lenis({
    duration: 0.95, lerp: 0.1, wheelMultiplier: 1.05, smoothWheel: true, syncTouch: true,
    prevent: (el) => el && (el.tagName === 'TEXTAREA' || el.hasAttribute('data-lenis-prevent')),
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
  });
  window.GulirHalus = penggulir;

  if (typeof window.gsap !== 'undefined') {
    gsap.ticker.add((t) => penggulir.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const putar = (t) => { penggulir.raf(t); requestAnimationFrame(putar); };
    requestAnimationFrame(putar);
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    const tujuan = (href === '#puncak' || href === '#top') ? 0 : document.querySelector(href);
    if (tujuan === null) return;
    e.preventDefault();
    penggulir.scrollTo(tujuan);
  }));
})();
