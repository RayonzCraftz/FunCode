const Fun = window.Fun;
const id = (n) => document.getElementById(n);
const pilihan = { karakter: Fun.normalkanKarakter(Fun.ambil('karakter')), materi: Fun.ambil('materi') };
const modelRaffa = window.Karakter3D?.buat(id('tokoh-raffa-3d'), 'raffa');
const modelFania = window.Karakter3D?.buat(id('tokoh-fania-3d'), 'fania');
let sedangPindah = false;

function perbaruiTampilan() {
  const s = Fun.hitungRingkasan(), h = Fun.hitungProgresJalur('html'), c = Fun.hitungProgresJalur('css');
  id('angka-level').textContent = s.level;
  id('angka-bintang').textContent = s.bintang;
  id('progres-html').textContent = `${h.selesai}/${h.total} materi selesai`;
  id('progres-css').textContent = `${c.selesai}/${c.total} materi selesai`;
  ['karakter', 'materi'].forEach((k) => document.querySelectorAll(`[data-${k}]`).forEach((el) => {
    const aktif = el.dataset[k] === pilihan[k];
    el.setAttribute('aria-pressed', String(aktif));
    el.classList.toggle('terpilih', aktif);
  }));
  modelRaffa?.setPose(pilihan.karakter === 'raffa' ? 'semangat' : 'lambaian');
  modelFania?.setPose(pilihan.karakter === 'fania' ? 'semangat' : 'lambaian');
}

['karakter', 'materi'].forEach((k) => document.querySelectorAll(`[data-${k}]`).forEach((el) => {
  el.addEventListener('click', () => {
    pilihan[k] = el.dataset[k];
    Fun.simpan(k, pilihan[k]);
    id('pesan').textContent = '';
    perbaruiTampilan();
  });
}));

id('mulai').addEventListener('click', () => {
  if (sedangPindah) return;
  if (!pilihan.karakter || !pilihan.materi) {
    id('pesan').textContent = !pilihan.karakter && !pilihan.materi ? 'Pilih tokoh dan jalurmu dulu ya.' : (!pilihan.karakter ? 'Pilih tokohmu dulu ya.' : 'Pilih jalurmu dulu ya.');
    return window.Gerak?.goyang(id('mulai'));
  }
  sedangPindah = true;
  const tujuan = `../level/level.html?karakter=${pilihan.karakter}&materi=${pilihan.materi}`;
  window.Gerak ? Gerak.keluar(() => { window.location.href = tujuan; }) : (window.location.href = tujuan);
});

window.addEventListener('pageshow', () => { sedangPindah = false; perbaruiTampilan(); });
perbaruiTampilan();