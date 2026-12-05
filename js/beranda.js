// Funcode - beranda.js
// Mengatur pemilihan tokoh & jalur belajar di Beranda, lalu mengarahkan ke Peta Level.

const pilihan = {
  karakter: Fun.normalkanKarakter(Fun.ambil('karakter')),
  materi: Fun.ambil('materi')
};

const daftarKartuTokoh = document.querySelectorAll('[data-karakter]');
const daftarKartuJalur = document.querySelectorAll('[data-materi]');
const tombolMulai = document.getElementById('mulai');
const teksPesan = document.getElementById('pesan');
const angkaLevel = document.getElementById('angka-level');
const angkaBintang = document.getElementById('angka-bintang');
const progresHtml = document.getElementById('progres-html');
const progresCss = document.getElementById('progres-css');
const wadahRaffa = document.getElementById('tokoh-raffa-3d');
const wadahFania = document.getElementById('tokoh-fania-3d');
let sedangPindah = false;

const modelRaffa = window.Karakter3D ? window.Karakter3D.buat(wadahRaffa, 'raffa') : null;
const modelFania = window.Karakter3D ? window.Karakter3D.buat(wadahFania, 'fania') : null;

function perbaruiPapanSkor() {
  const skor = Fun.hitungRingkasan();
  if (angkaLevel) angkaLevel.textContent = skor.level;
  if (angkaBintang) angkaBintang.textContent = skor.bintang;

  const html = Fun.hitungProgresJalur('html');
  const css = Fun.hitungProgresJalur('css');
  if (progresHtml) progresHtml.textContent = html.selesai + '/' + html.total + ' materi selesai';
  if (progresCss) progresCss.textContent = css.selesai + '/' + css.total + ' materi selesai';
}

function aturStatusKartu(elemenKartu, sedangAktif) {
  elemenKartu.setAttribute('aria-pressed', String(sedangAktif));
  elemenKartu.classList.toggle('terpilih', sedangAktif);
}

function segarkanPilihan() {
  daftarKartuTokoh.forEach(function (kartu) {
    aturStatusKartu(kartu, kartu.dataset.karakter === pilihan.karakter);
  });
  daftarKartuJalur.forEach(function (kartu) {
    aturStatusKartu(kartu, kartu.dataset.materi === pilihan.materi);
  });
  if (modelRaffa) modelRaffa.setPose(pilihan.karakter === 'raffa' ? 'semangat' : 'lambaian');
  if (modelFania) modelFania.setPose(pilihan.karakter === 'fania' ? 'semangat' : 'lambaian');
}

daftarKartuTokoh.forEach(function (kartu) {
  kartu.addEventListener('click', function () {
    pilihan.karakter = kartu.dataset.karakter;
    Fun.simpan('karakter', pilihan.karakter);
    if (teksPesan) teksPesan.textContent = '';
    segarkanPilihan();
  });
});

daftarKartuJalur.forEach(function (kartu) {
  kartu.addEventListener('click', function () {
    pilihan.materi = kartu.dataset.materi;
    Fun.simpan('materi', pilihan.materi);
    if (teksPesan) teksPesan.textContent = '';
    segarkanPilihan();
  });
});

function tampilkanPeringatan(kalimat) {
  if (teksPesan) teksPesan.textContent = kalimat;
  if (window.Gerak && tombolMulai) Gerak.goyang(tombolMulai);
}

if (tombolMulai) {
  tombolMulai.addEventListener('click', function () {
    if (sedangPindah) return;
    if (!pilihan.karakter && !pilihan.materi) {
      tampilkanPeringatan('Pilih tokoh dan jalurmu dulu ya.');
      return;
    }
    if (!pilihan.karakter) {
      tampilkanPeringatan('Pilih tokohmu dulu ya.');
      return;
    }
    if (!pilihan.materi) {
      tampilkanPeringatan('Pilih jalurmu dulu ya.');
      return;
    }

    sedangPindah = true;
    const alamatTujuan =
      '../level/level.html?karakter=' + pilihan.karakter +
      '&materi=' + pilihan.materi;

    if (window.Gerak) {
      Gerak.keluar(function () { window.location.href = alamatTujuan; });
    } else {
      window.location.href = alamatTujuan;
    }
  });
}

window.addEventListener('pageshow', function () {
  sedangPindah = false;
  perbaruiPapanSkor();
});

perbaruiPapanSkor();
segarkanPilihan();
