// Funcode - motion.js
// Mengatur animasi masuk/keluar memakai GSAP dan gulir halus memakai Lenis.

(function () {
  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const adaGsap = typeof window.gsap !== 'undefined';
  const adaTrigger = typeof window.ScrollTrigger !== 'undefined';
  const adaLenis = typeof window.Lenis !== 'undefined';
  let animasiPembuka = null;

  function tampilkanLayarAwal() {
    document.documentElement.classList.remove('tunggu-gerak');
  }

  window.Gerak = {
    goyang: function (elemen) {
      if (kurangiGerak || !adaGsap) return;
      elemen.style.transition = 'none';
      gsap.fromTo(elemen, { x: -12 }, {
        x: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.3)',
        clearProps: 'transform,transition'
      });
    },
    keluar: function (lanjutPindah) {
      if (kurangiGerak || !adaGsap) {
        lanjutPindah();
        return;
      }
      if (animasiPembuka) animasiPembuka.pause();
      gsap.to('.layar1', {
        opacity: 0,
        y: -60,
        scale: 0.96,
        duration: 0.55,
        ease: 'power2.in',
        onComplete: lanjutPindah
      });
    }
  };

  if (kurangiGerak || !adaGsap) {
    tampilkanLayarAwal();
    return;
  }

  if (adaTrigger) gsap.registerPlugin(ScrollTrigger);

  // 1. Gulir lembut dengan Lenis
  if (adaLenis) {
    const lenis = new Lenis({
      duration: 1.3,
      smoothWheel: true,
      syncTouch: true
    });

    if (adaTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (waktu) { lenis.raf(waktu * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      function putarLenis(waktu) {
        lenis.raf(waktu);
        requestAnimationFrame(putarLenis);
      }
      requestAnimationFrame(putarLenis);
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (tautan) {
      tautan.addEventListener('click', function (e) {
        const targetId = tautan.getAttribute('href');
        const tujuan = targetId === '#puncak' ? 0 : document.querySelector(targetId);
        if (tujuan === null) return;
        e.preventDefault();
        lenis.scrollTo(tujuan);
      });
    });
  }

  // 2. Animasi pembuka layar pertama
  animasiPembuka = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  animasiPembuka
    .fromTo('.baris-atas > *', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }, 0)
    .fromTo('.panggung-sambut h1', { y: 70, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.4)' }, 0.15)
    .fromTo('.panggung-sambut > div:first-child > p:not(.pesan)', { y: 50, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)' }, 0.35)
    .fromTo('#mulai', { y: 50, opacity: 0, scale: 0.7 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2.2)' }, 0.55)
    .fromTo('.etalase-tokoh', { x: 80, y: 40, opacity: 0, scale: 0.9 }, { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.4)' }, 0.3)
    .fromTo('.kartu-tokoh',
      { y: 50, opacity: 0, scale: 0.7, rotation: function (i) { return i % 2 ? 6 : -6; } },
      { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1, stagger: 0.14, ease: 'elastic.out(1, 0.6)' }, 0.7)
    .fromTo('.judul-kecil', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.9)
    .fromTo('.pilihan-jalur .kotak', { y: 60, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.14, ease: 'back.out(1.4)' }, 1.0);

  tampilkanLayarAwal();
  animasiPembuka.play();

  if (adaTrigger) {
    ScrollTrigger.create({
      trigger: '.layar1',
      start: 'top top',
      end: 'bottom top',
      onLeave: function () { animasiPembuka.timeScale(2.2).reverse(); },
      onEnterBack: function () { animasiPembuka.timeScale(1).play(); }
    });
  }

  // 3. Animasi bagian bawah saat di-scroll
  if (adaTrigger) {
    const daftarElemen = gsap.utils.toArray('section h2, .teks, .kalimat-pembuka, .deret-tiga .kotak, .stiker, .kaki-isi');
    daftarElemen.forEach(function (el) {
      let jedaUrutan = 0;
      if (el.matches('.deret-tiga .kotak, .stiker')) {
        const saudara = Array.from(el.parentElement.children);
        jedaUrutan = saudara.indexOf(el) * 0.08;
      }
      const batasMulai = el.classList.contains('kaki-isi') ? 'top 98%' : 'top 90%';

      gsap.fromTo(el,
        { y: 70, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.4)',
          delay: jedaUrutan,
          scrollTrigger: {
            trigger: el,
            start: batasMulai,
            end: 'bottom top',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    });

    gsap.from('.pojok-ortu .tombol-utama', {
      y: 40,
      opacity: 0,
      scale: 0.8,
      duration: 0.6,
      ease: 'back.out(2)',
      clearProps: 'all',
      scrollTrigger: { trigger: '.pojok-ortu .tombol-utama', start: 'top 92%', once: true }
    });

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) gsap.set('.layar1', { clearProps: 'all' });
  });
})();
