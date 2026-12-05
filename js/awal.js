// Funcode - awal.js
// Dimuat di <head> supaya layar pertama tidak berkedip sebelum animasi masuk dimulai.

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('tunggu-gerak');
  setTimeout(function () {
    document.documentElement.classList.remove('tunggu-gerak');
  }, 1500);
}
