(function () {
  const hemat = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tampilAwal = () => document.documentElement.classList.remove('tunggu-gerak');
  let pembuka = null;

  window.Gerak = {
    goyang(el) {
      if (!hemat && window.gsap) gsap.fromTo(el, { x: -12 }, { x: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)', clearProps: 'transform' });
    },
    keluar(lanjut) {
      if (hemat || !window.gsap) return lanjut();
      pembuka?.pause();
      gsap.to('.layar1', { opacity: 0, y: -60, scale: 0.96, duration: 0.55, ease: 'power2.in', onComplete: lanjut });
    }
  };

  if (hemat || !window.gsap) return tampilAwal();
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, syncTouch: true });
    if (window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const href = a.getAttribute('href'), target = href === '#puncak' ? 0 : document.querySelector(href);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target);
    }));
  }

  pembuka = gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo('.baris-atas > *', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }, 0)
    .fromTo('.panggung-sambut h1', { y: 70, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.4)' }, 0.15)
    .fromTo('.panggung-sambut > div:first-child > p:not(.pesan)', { y: 50, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)' }, 0.35)
    .fromTo('#mulai', { y: 50, opacity: 0, scale: 0.7 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2.2)' }, 0.55)
    .fromTo('.etalase-tokoh', { x: 80, y: 40, opacity: 0, scale: 0.9 }, { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.4)' }, 0.3)
    .fromTo('.kartu-tokoh', { y: 50, opacity: 0, scale: 0.7 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.14, ease: 'elastic.out(1, 0.6)' }, 0.7)
    .fromTo('.judul-kecil', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.9)
    .fromTo('.pilihan-jalur .kotak', { y: 60, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.14, ease: 'back.out(1.4)' }, 1.0);
  tampilAwal();

  if (window.ScrollTrigger) {
    ScrollTrigger.create({ trigger: '.layar1', start: 'top top', end: 'bottom top', onLeave: () => pembuka.timeScale(2).reverse(), onEnterBack: () => pembuka.timeScale(1).play() });
    gsap.utils.toArray('section h2, .teks, .kalimat-pembuka, .deret-tiga .kotak, .stiker, .kaki-isi').forEach((el) => {
      const jeda = el.matches('.deret-tiga .kotak, .stiker') ? Array.from(el.parentElement.children).indexOf(el) * 0.08 : 0;
      gsap.fromTo(el, { y: 65, opacity: 0, scale: 0.92 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.75, ease: 'back.out(1.4)', delay: jeda,
        scrollTrigger: { trigger: el, start: el.classList.contains('kaki-isi') ? 'top 98%' : 'top 90%', end: 'bottom top', toggleActions: 'play reverse play reverse' }
      });
    });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
