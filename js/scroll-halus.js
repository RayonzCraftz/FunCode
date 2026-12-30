(function () {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || typeof window.Lenis === 'undefined') return;
  const g = new Lenis({
    duration: 0.95, lerp: 0.1, wheelMultiplier: 1.05, smoothWheel: true, syncTouch: true,
    prevent: (el) => el && (el.tagName === 'TEXTAREA' || el.hasAttribute('data-lenis-prevent')),
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
  });
  window.GulirHalus = g;
  if (typeof window.gsap !== 'undefined') {
    gsap.ticker.add((t) => g.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const putar = (t) => { g.raf(t); requestAnimationFrame(putar); };
    requestAnimationFrame(putar);
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const h = a.getAttribute('href'), t = (h === '#puncak' || h === '#top') ? 0 : document.querySelector(h);
    if (t !== null) { e.preventDefault(); g.scrollTo(t); }
  }));
})();