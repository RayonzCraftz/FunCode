const Fun = window.Fun;
const id = (n) => document.getElementById(n);
const pilihan = { karakter: Fun.normalkanKarakter(Fun.ambil('karakter')), materi: Fun.ambil('materi') };
const modelRaffa = window.Karakter3D?.buat(id('tokoh-raffa-3d'), 'raffa');
const modelFania = window.Karakter3D?.buat(id('tokoh-fania-3d'), 'fania');
let sedangPindah = false;

function perbaruiTampilan() {
  const skor = Fun.hitungRingkasan();
  id('angka-level').textContent = skor.level;
  id('angka-bintang').textContent = skor.bintang;
  const h = Fun.hitungProgresJalur('html'), c = Fun.hitungProgresJalur('css');
  id('progres-html').textContent = `${h.selesai}/${h.total} materi selesai`;
  id('progres-css').textContent = `${c.selesai}/${c.total} materi selesai`;

  document.querySelectorAll('[data-karakter]').forEach((el) => {
    const a = el.dataset.karakter === pilihan.karakter;
    el.setAttribute('aria-pressed', String(a));
    el.classList.toggle('terpilih', a);
  });
  document.querySelectorAll('[data-materi]').forEach((el) => {
    const a = el.dataset.materi === pilihan.materi;
    el.setAttribute('aria-pressed', String(a));
    el.classList.toggle('terpilih', a);
  });
  modelRaffa?.setPose(pilihan.karakter === 'raffa' ? 'semangat' : 'lambaian');
  modelFania?.setPose(pilihan.karakter === 'fania' ? 'semangat' : 'lambaian');
}

document.querySelectorAll('[data-karakter]').forEach((el) => el.addEventListener('click', () => {
  pilihan.karakter = el.dataset.karakter;
  Fun.simpan('karakter', pilihan.karakter);
  id('pesan').textContent = '';
  perbaruiTampilan();
}));

document.querySelectorAll('[data-materi]').forEach((el) => el.addEventListener('click', () => {
  pilihan.materi = el.dataset.materi;
  Fun.simpan('materi', pilihan.materi);
  id('pesan').textContent = '';
  perbaruiTampilan();
}));

id('mulai').addEventListener('click', () => {
  if (sedangPindah) return;
  if (!pilihan.karakter || !pilihan.materi) {
    id('pesan').textContent = !pilihan.karakter && !pilihan.materi ? 'Pilih tokoh dan jalurmu dulu ya.' : (!pilihan.karakter ? 'Pilih tokohmu dulu ya.' : 'Pilih jalurmu dulu ya.');
    window.Gerak?.goyang(id('mulai'));
    return;
  }
  sedangPindah = true;
  const tujuan = `../level/level.html?karakter=${pilihan.karakter}&materi=${pilihan.materi}`;
  window.Gerak ? Gerak.keluar(() => { window.location.href = tujuan; }) : (window.location.href = tujuan);
});

window.addEventListener('pageshow', () => { sedangPindah = false; perbaruiTampilan(); });
perbaruiTampilan();
