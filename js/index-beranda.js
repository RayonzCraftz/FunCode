// Funcode - fun.js
// File JavaScript bersama untuk semua layar.
// Untuk sekarang hanya berisi alat bantu menyimpan pilihan di browser.
// Fungsi pilih tokoh dan pilih jalur akan kita tambahkan di tahap berikutnya.

const Fun = {
  // Simpan data, contoh: Fun.simpan('karakter', 'raka')
  simpan(kunci, nilai) {
    try {
      localStorage.setItem('funcode_' + kunci, JSON.stringify(nilai));
    } catch (e) {
      console.warn('Tidak bisa menyimpan:', e);
    }
  },

  // Ambil data, contoh: Fun.ambil('karakter')
  ambil(kunci, cadangan = null) {
    try {
      const data = localStorage.getItem('funcode_' + kunci);
      return data ? JSON.parse(data) : cadangan;
    } catch (e) {
      return cadangan;
    }
  }
};
