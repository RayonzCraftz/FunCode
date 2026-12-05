// Funcode - scroll-halus.js
// Mengaktifkan guliran halaman yang lembut memakai pustaka Lenis yang disinkronkan
// dengan detak GSAP ticker agar seluruh transisi scroll & animasi berjalan mulus.

(function () {
  const hematGerak = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hematGerak || typeof window.Lenis === 'undefined') return;

  const penggulir = new Lenis({
    duration: 0.95,
    lerp: 0.1,
    wheelMultiplier: 1.05,
    smoothWheel: true,
    syncTouch: true,
    prevent: function (elemen) {
      return elemen && (elemen.tagName === 'TEXTAREA' || elemen.hasAttribute('data-lenis-prevent'));
    },
    easing: function (waktu) {
      return Math.min(1, 1.001 - Math.pow(2, -10 * waktu));
    }
  });

  window.GulirHalus = penggulir;

  if (typeof window.gsap !== 'undefined') {
    gsap.ticker.add(function (waktu) {
      penggulir.raf(waktu * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function putarGulir(detik) {
      penggulir.raf(detik);
      requestAnimationFrame(putarGulir);
    }
    requestAnimationFrame(putarGulir);
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (tautan) {
    tautan.addEventListener('click', function (peristiwa) {
      const sasaranId = tautan.getAttribute('href');
      const tujuan = (sasaranId === '#puncak' || sasaranId === '#top') ? 0 : document.querySelector(sasaranId);
      if (tujuan === null) return;
      peristiwa.preventDefault();
      penggulir.scrollTo(tujuan);
    });
  });
})();
