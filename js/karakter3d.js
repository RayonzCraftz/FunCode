// Funcode - karakter3d.js
// Menggambar dan menggerakkan karakter 3D Raffa dan Fania memakai bentuk dasar Three.js
// (bola, kapsul, tabung, cincin, kerucut, dan lingkaran) agar mudah dipahami dan dijelaskan.

(function () {
  const WARNA_TOKOH = {
    raffa: {
      nama: 'Raffa',
      kulit: 0xF5C293,
      baju: 0x1F6FE0,
      kerah: 0x1552B0,
      rambut: 0x2F1E14,
      pipi: 0xFF8C8C,
      pita: null,
      modelRambut: 'pendek'
    },
    fania: {
      nama: 'Fania',
      kulit: 0xF2BA8E,
      baju: 0xFF4F87,
      kerah: 0xD9366B,
      rambut: 0x1B2245,
      pipi: 0xFF6B93,
      pita: 0xFFC93C,
      modelRambut: 'panjang'
    }
  };

  function warnaTajam(kodeHex) {
    return new THREE.Color(kodeHex).convertSRGBToLinear();
  }

  function buatGambarBaju(kodeHex) {
    const kanvas = document.createElement('canvas');
    kanvas.width = 256;
    kanvas.height = 256;
    const kuas = kanvas.getContext('2d');
    kuas.fillStyle = '#' + kodeHex.toString(16).padStart(6, '0');
    kuas.fillRect(0, 0, 256, 256);

    kuas.fillStyle = '#FFC93C';
    kuas.font = '800 80px "Baloo 2", sans-serif';
    kuas.textAlign = 'center';
    kuas.textBaseline = 'middle';
    kuas.fillText('</>', 128, 134);

    const tekstur = new THREE.CanvasTexture(kanvas);
    tekstur.encoding = THREE.sRGBEncoding;
    tekstur.needsUpdate = true;
    return tekstur;
  }

  function rakitBoneka3D(tema) {
    const grupUtama = new THREE.Group();

    const bahanKulit = new THREE.MeshStandardMaterial({ color: warnaTajam(tema.kulit), roughness: 0.5, metalness: 0.02 });
    const bahanRambut = new THREE.MeshStandardMaterial({ color: warnaTajam(tema.rambut), roughness: 0.45, metalness: 0.08 });
    const bahanBaju = new THREE.MeshStandardMaterial({ color: warnaTajam(tema.baju), roughness: 0.48, metalness: 0.04 });
    const bahanKerah = new THREE.MeshStandardMaterial({ color: warnaTajam(tema.kerah), roughness: 0.5 });
    const bahanMata = new THREE.MeshStandardMaterial({ color: warnaTajam(0x111A33), roughness: 0.18, metalness: 0.1 });
    const bahanPutih = new THREE.MeshBasicMaterial({ color: warnaTajam(0xFFFFFF) });
    const bahanPipi = new THREE.MeshStandardMaterial({ color: warnaTajam(tema.pipi), roughness: 0.75, transparent: true, opacity: 0.72 });

    // Bagian Kepala
    const kepala = new THREE.Group();
    kepala.position.y = 1.04;
    grupUtama.add(kepala);

    const bolaKepala = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), bahanKulit);
    bolaKepala.scale.set(1.06, 0.94, 0.98);
    kepala.add(bolaKepala);

    [-1, 1].forEach(function (arah) {
      const telinga = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), bahanKulit);
      telinga.position.set(arah * 0.63, -0.02, 0.02);
      kepala.add(telinga);
    });

    // Rambut Atas
    const rambutAtas = new THREE.Mesh(
      new THREE.SphereGeometry(0.645, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
      bahanRambut
    );
    rambutAtas.position.y = 0.07;
    rambutAtas.rotation.x = -0.16;
    kepala.add(rambutAtas);

    if (tema.modelRambut === 'pendek') {
      const poniDepan = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 14), bahanRambut);
      poniDepan.scale.set(1.45, 0.52, 0.85);
      poniDepan.position.set(0.1, 0.42, 0.35);
      poniDepan.rotation.z = -0.18;
      kepala.add(poniDepan);
    } else {
      const poniKiri = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 14), bahanRambut);
      poniKiri.scale.set(1.25, 0.5, 0.78);
      poniKiri.position.set(-0.18, 0.41, 0.37);
      poniKiri.rotation.z = 0.2;
      kepala.add(poniKiri);

      const poniKanan = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 14), bahanRambut);
      poniKanan.scale.set(1.25, 0.5, 0.78);
      poniKanan.position.set(0.18, 0.41, 0.37);
      poniKanan.rotation.z = -0.2;
      kepala.add(poniKanan);

      [-1, 1].forEach(function (arah) {
        const rambutSamping = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.44, 8, 12), bahanRambut);
        rambutSamping.position.set(arah * 0.55, -0.14, -0.05);
        rambutSamping.rotation.z = arah * -0.14;
        kepala.add(rambutSamping);
      });

      const rambutBelakang = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 16), bahanRambut);
      rambutBelakang.scale.set(1.08, 1.18, 0.72);
      rambutBelakang.position.set(0, -0.08, -0.22);
      kepala.add(rambutBelakang);

      if (tema.pita) {
        // Bando + Pita Kupu-Kupu Fania dari cincin, kerucut, dan bola sederhana
        const bahanPita = new THREE.MeshStandardMaterial({ color: warnaTajam(tema.baju), roughness: 0.38, metalness: 0.05 });
        const bahanSimpul = new THREE.MeshStandardMaterial({ color: warnaTajam(tema.pita), roughness: 0.35, metalness: 0.08 });

        const bando = new THREE.Mesh(
          new THREE.TorusGeometry(0.642, 0.026, 12, 36, Math.PI * 0.94),
          bahanPita
        );
        bando.rotation.z = Math.PI * 0.03;
        bando.rotation.x = -0.14;
        bando.position.set(0, 0.06, 0.02);
        kepala.add(bando);

        const grupPita = new THREE.Group();
        grupPita.position.set(0.38, 0.49, 0.25);
        grupPita.rotation.set(-0.18, 0.42, -0.52);

        [-1, 1].forEach(function (arah) {
          const sayapPita = new THREE.Mesh(new THREE.ConeGeometry(0.105, 0.16, 18), bahanPita);
          sayapPita.rotation.z = arah * (Math.PI / 2);
          sayapPita.position.x = -arah * 0.082;
          sayapPita.scale.set(1, 1, 0.46);
          grupPita.add(sayapPita);

          const ujungSayap = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), bahanPita);
          ujungSayap.position.x = -arah * 0.15;
          ujungSayap.scale.set(0.45, 0.98, 0.42);
          grupPita.add(ujungSayap);

          const ekorPita = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.12, 12), bahanPita);
          ekorPita.position.set(-arah * 0.045, -0.095, -0.01);
          ekorPita.rotation.z = -arah * 0.38;
          ekorPita.scale.set(1, 1, 0.35);
          grupPita.add(ekorPita);
        });

        const simpulKuning = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), bahanSimpul);
        simpulKuning.scale.set(0.95, 1.05, 0.78);
        simpulKuning.position.z = 0.015;
        grupPita.add(simpulKuning);

        kepala.add(grupPita);
      }
    }

    // Mata, Alis, dan Pipi
    const daftarMata = [];
    const daftarAlis = [];
    [-1, 1].forEach(function (arah) {
      const grupMata = new THREE.Group();
      grupMata.position.set(arah * 0.22, 0.03, 0.555);

      const bolaMata = new THREE.Mesh(new THREE.SphereGeometry(0.09, 18, 14), bahanMata);
      bolaMata.scale.set(0.95, 1.15, 0.65);
      grupMata.add(bolaMata);

      const kilauBesar = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), bahanPutih);
      kilauBesar.position.set(0.025, 0.038, 0.048);
      grupMata.add(kilauBesar);

      const kilauKecil = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), bahanPutih);
      kilauKecil.position.set(-0.022, -0.025, 0.048);
      grupMata.add(kilauKecil);

      kepala.add(grupMata);
      daftarMata.push(grupMata);

      const alis = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.036, 0.03), bahanRambut);
      alis.position.set(arah * 0.22, 0.18, 0.56);
      alis.rotation.z = arah * -0.08;
      kepala.add(alis);
      daftarAlis.push(alis);

      const ronaPipi = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 10), bahanPipi);
      ronaPipi.scale.set(1.2, 0.72, 0.4);
      ronaPipi.position.set(arah * 0.36, -0.1, 0.485);
      kepala.add(ronaPipi);
    });

    // Mulut: busur senyum saat diam, setengah lingkaran terbuka saat bicara
    const grupMulut = new THREE.Group();
    grupMulut.position.set(0, -0.175, 0.582);
    grupMulut.rotation.x = 0.28;

    const bahanSenyum = new THREE.MeshStandardMaterial({ color: warnaTajam(0x52252A), roughness: 0.4 });
    const garisSenyum = new THREE.Mesh(
      new THREE.TorusGeometry(0.085, 0.014, 10, 24, Math.PI * 0.68),
      bahanSenyum
    );
    garisSenyum.rotation.z = Math.PI * 1.16;
    garisSenyum.position.set(0, 0.068, 0.002);
    grupMulut.add(garisSenyum);

    const mulutTerbuka = new THREE.Group();
    mulutTerbuka.visible = false;

    const ronggaMulut = new THREE.Mesh(
      new THREE.CircleGeometry(0.078, 18, Math.PI, Math.PI),
      new THREE.MeshBasicMaterial({ color: warnaTajam(0x7A1C38) })
    );
    ronggaMulut.position.y = 0.012;
    mulutTerbuka.add(ronggaMulut);

    const gigiAtas = new THREE.Mesh(
      new THREE.PlaneGeometry(0.092, 0.02),
      bahanPutih
    );
    gigiAtas.position.set(0, 0.003, 0.004);
    mulutTerbuka.add(gigiAtas);

    const lidahKecil = new THREE.Mesh(
      new THREE.CircleGeometry(0.042, 16, 0, Math.PI),
      new THREE.MeshBasicMaterial({ color: warnaTajam(0xFF7FA3) })
    );
    lidahKecil.scale.set(1.08, 0.6, 1);
    lidahKecil.position.set(0, -0.062, 0.005);
    mulutTerbuka.add(lidahKecil);

    grupMulut.add(mulutTerbuka);
    kepala.add(grupMulut);

    // Bagian Badan & Lambang </>
    const badan = new THREE.Group();
    badan.position.y = 0.18;
    grupUtama.add(badan);

    const bajuBadan = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.62, 24), bahanBaju);
    badan.add(bajuBadan);

    const kerahBaju = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.06, 10, 24), bahanKerah);
    kerahBaju.rotation.x = Math.PI / 2;
    kerahBaju.position.y = 0.28;
    badan.add(kerahBaju);

    const papanLambang = new THREE.Mesh(
      new THREE.PlaneGeometry(0.38, 0.38),
      new THREE.MeshBasicMaterial({ map: buatGambarBaju(tema.baju) })
    );
    papanLambang.position.set(0, 0.01, 0.39);
    badan.add(papanLambang);

    // Lengan Kiri & Kanan
    function buatLengan(arah) {
      const sendiBahu = new THREE.Group();
      sendiBahu.position.set(arah * 0.44, 0.22, 0);

      const batangLengan = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.28, 8, 12), bahanBaju);
      batangLengan.position.y = -0.16;
      sendiBahu.add(batangLengan);

      const telapakTangan = new THREE.Mesh(new THREE.SphereGeometry(0.118, 16, 12), bahanKulit);
      telapakTangan.position.y = -0.35;
      sendiBahu.add(telapakTangan);

      badan.add(sendiBahu);
      return sendiBahu;
    }

    const tanganKiri = buatLengan(-1);
    const tanganKanan = buatLengan(1);

    return {
      grup: grupUtama,
      kepala: kepala,
      badan: badan,
      daftarMata: daftarMata,
      daftarAlis: daftarAlis,
      garisSenyum: garisSenyum,
      mulutTerbuka: mulutTerbuka,
      lidahKecil: lidahKecil,
      tanganKiri: tanganKiri,
      tanganKanan: tanganKanan
    };
  }

  // Cadangan gambar 2D sederhana bila perangkat tidak mendukung WebGL
  function gambarCadangan2D(wadah, kunciTokoh) {
    const warnaBaju = kunciTokoh === 'fania' ? '#FF4F87' : '#1F6FE0';
    const warnaKulit = kunciTokoh === 'fania' ? '#F2BA8E' : '#F5C293';
    const warnaRambut = kunciTokoh === 'fania' ? '#1B2245' : '#2F1E14';
    wadah.innerHTML =
      '<svg width="130" height="150" viewBox="0 0 96 110" aria-hidden="true">' +
      '<rect x="22" y="60" width="52" height="46" rx="20" fill="' + warnaBaju + '"/>' +
      '<circle cx="48" cy="38" r="28" fill="' + warnaKulit + '"/>' +
      '<rect x="20" y="10" width="56" height="22" rx="11" fill="' + warnaRambut + '"/>' +
      '<circle cx="38" cy="40" r="3" fill="#1B2A4A"/>' +
      '<circle cx="58" cy="40" r="3" fill="#1B2A4A"/>' +
      '<polyline points="40,50 48,55 56,50" stroke="#1B2A4A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
      '</svg>';
  }

  function campurHalus(awal, tujuan, kecepatan) {
    return awal + (tujuan - awal) * kecepatan;
  }

  window.Karakter3D = {
    buat: function (wadah, pilihanTokoh) {
      if (!wadah) {
        return {
          setPose: function () {},
          setMulut: function () {},
          reaksi: function () {},
          hancurkan: function () {}
        };
      }

      const kunciTokoh = (pilihanTokoh === 'fania' || pilihanTokoh === 'sari') ? 'fania' : 'raffa';
      const tema = WARNA_TOKOH[kunciTokoh];

      if (typeof window.THREE === 'undefined') {
        gambarCadangan2D(wadah, kunciTokoh);
        return {
          setPose: function () {},
          setMulut: function () {},
          reaksi: function () {},
          hancurkan: function () {}
        };
      }

      let pelukis3D;
      try {
        pelukis3D = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch (galat) {
        gambarCadangan2D(wadah, kunciTokoh);
        return {
          setPose: function () {},
          setMulut: function () {},
          reaksi: function () {},
          hancurkan: function () {}
        };
      }

      pelukis3D.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2.5));
      pelukis3D.outputEncoding = THREE.sRGBEncoding;
      wadah.innerHTML = '';
      wadah.title = 'Klik ' + tema.nama + ' untuk menyapa!';
      wadah.appendChild(pelukis3D.domElement);

      const ruang3D = new THREE.Scene();
      const kamera = new THREE.PerspectiveCamera(35, 1, 0.1, 30);
      kamera.position.set(0, 0.86, 4.05);
      kamera.lookAt(0, 0.82, 0);

      const cahayaLangit = new THREE.HemisphereLight(0xFFFFFF, 0xA8C8FF, 0.85);
      ruang3D.add(cahayaLangit);

      const cahayaUtama = new THREE.DirectionalLight(0xFFFDF8, 0.95);
      cahayaUtama.position.set(2.2, 4.2, 3.8);
      ruang3D.add(cahayaUtama);

      const cahayaTepi = new THREE.DirectionalLight(0x99C7FF, 0.4);
      cahayaTepi.position.set(-2.5, 2, -2);
      ruang3D.add(cahayaTepi);

      const boneka = rakitBoneka3D(tema);
      ruang3D.add(boneka.grup);

      let gayaSaatIni = 'idle';
      let targetMulut = 0;
      let bukaanMulut = 0;
      let arahKursorX = 0;
      let arahKursorY = 0;
      let sisaWaktuLompat = 0;
      let idBingkai = 0;
      const jamAnimasi = new THREE.Clock();

      function sesuaikanUkuran() {
        const lebar = wadah.clientWidth || 150;
        const tinggi = wadah.clientHeight || 155;
        pelukis3D.setSize(lebar, tinggi, false);
        kamera.aspect = lebar / tinggi;
        kamera.updateProjectionMatrix();
      }
      sesuaikanUkuran();
      window.addEventListener('resize', sesuaikanUkuran);

      let pengamatUkuran = null;
      if (typeof ResizeObserver !== 'undefined') {
        pengamatUkuran = new ResizeObserver(sesuaikanUkuran);
        pengamatUkuran.observe(wadah);
      }

      function saatKursorBergerak(peristiwa) {
        const batas = wadah.getBoundingClientRect();
        if (!batas.width || !batas.height) return;
        const tengahX = batas.left + batas.width / 2;
        const tengahY = batas.top + batas.height / 2;
        arahKursorX = Math.max(-1, Math.min(1, (peristiwa.clientX - tengahX) / 260));
        arahKursorY = Math.max(-1, Math.min(1, (peristiwa.clientY - tengahY) / 220));
      }
      window.addEventListener('pointermove', saatKursorBergerak, { passive: true });

      function picuLompat() {
        sisaWaktuLompat = 0.85;
      }

      function saatKotakDiklik() {
        picuLompat();
        wadah.dispatchEvent(new CustomEvent('funcode:karakter-diklik', {
          detail: { karakter: kunciTokoh, nama: tema.nama }
        }));
      }
      wadah.addEventListener('click', saatKotakDiklik);

      function putarGerakan() {
        idBingkai = requestAnimationFrame(putarGerakan);
        const selisihDetik = Math.min(jamAnimasi.getDelta(), 0.05);
        const detikBerjalan = jamAnimasi.elapsedTime;

        bukaanMulut = campurHalus(bukaanMulut, targetMulut, 0.36);
        if (sisaWaktuLompat > 0) {
          sisaWaktuLompat = Math.max(0, sisaWaktuLompat - selisihDetik);
        }

        const porsiLompat = sisaWaktuLompat / 0.85;
        const tinggiLompat = sisaWaktuLompat > 0 ? Math.sin(porsiLompat * Math.PI) * 0.18 : 0;
        const putarLompat = sisaWaktuLompat > 0 ? Math.sin(porsiLompat * Math.PI * 2) * 0.32 : 0;
        const pantulSemangat = gayaSaatIni === 'semangat' ? Math.abs(Math.sin(detikBerjalan * 6.5)) * 0.08 : 0;

        boneka.grup.position.y = Math.sin(detikBerjalan * 2.5) * 0.032 + bukaanMulut * 0.025 + tinggiLompat + pantulSemangat;

        let putarBadanY = arahKursorX * 0.16 + putarLompat;
        let miringBadanZ = Math.sin(detikBerjalan * 1.9) * 0.03;
        if (gayaSaatIni === 'tunjuk') {
          putarBadanY = -0.18 + arahKursorX * 0.1;
          miringBadanZ = 0.06;
        } else if (gayaSaatIni === 'lambaian') {
          miringBadanZ = -0.06 + Math.sin(detikBerjalan * 4) * 0.04;
        }
        boneka.badan.rotation.y = campurHalus(boneka.badan.rotation.y, putarBadanY, 0.12);
        boneka.badan.rotation.z = campurHalus(boneka.badan.rotation.z, miringBadanZ, 0.12);

        let tengokKepalaY = arahKursorX * 0.26;
        let anggukKepalaX = arahKursorY * 0.16 + Math.sin(detikBerjalan * 2.1) * 0.035 + bukaanMulut * 0.06;
        let miringKepalaZ = Math.sin(detikBerjalan * 1.4) * 0.04;
        if (gayaSaatIni === 'tunjuk') {
          tengokKepalaY = -0.16 + arahKursorX * 0.14;
          anggukKepalaX = -0.12 + arahKursorY * 0.08;
        }
        boneka.kepala.rotation.y = campurHalus(boneka.kepala.rotation.y, tengokKepalaY, 0.12);
        boneka.kepala.rotation.x = campurHalus(boneka.kepala.rotation.x, anggukKepalaX, 0.12);
        boneka.kepala.rotation.z = campurHalus(boneka.kepala.rotation.z, miringKepalaZ, 0.1);

        // Kedipan mata tiap ~3.2 detik
        const jedaKedip = detikBerjalan % 3.2;
        const tinggiMata = (jedaKedip > 3.04 && jedaKedip < 3.17) ? 0.12 : 1;
        boneka.daftarMata.forEach(function (mata) {
          mata.scale.y = campurHalus(mata.scale.y, tinggiMata, 0.45);
        });

        const tinggiAlis = 0.18 + (gayaSaatIni === 'semangat' || sisaWaktuLompat > 0 ? 0.025 : 0) + bukaanMulut * 0.018;
        boneka.daftarAlis.forEach(function (alis) {
          alis.position.y = campurHalus(alis.position.y, tinggiAlis, 0.2);
        });

        // Gerak mulut mengikuti suara
        const sedangBicara = bukaanMulut >= 0.08;
        boneka.garisSenyum.visible = !sedangBicara;
        boneka.mulutTerbuka.visible = sedangBicara;
        if (sedangBicara) {
          const lebarMulut = 0.88 + bukaanMulut * 0.18;
          const tinggiMulut = 0.34 + bukaanMulut * 0.68;
          boneka.mulutTerbuka.scale.set(lebarMulut, tinggiMulut, 1);
          boneka.lidahKecil.visible = bukaanMulut > 0.28;
        }

        // Gerak tangan kiri & kanan
        let ayunKiriZ = -0.22 - Math.sin(detikBerjalan * 2.5) * 0.06;
        let ayunKananZ = 0.22 + Math.sin(detikBerjalan * 2.5) * 0.06;
        let ayunKananX = 0;
        let ayunKiriX = 0;

        if (sisaWaktuLompat > 0) {
          ayunKananZ = 2.45 + Math.sin(detikBerjalan * 16) * 0.35;
          ayunKiriZ = -2.45 - Math.sin(detikBerjalan * 16) * 0.35;
        } else if (gayaSaatIni === 'lambaian') {
          ayunKananZ = 2.2 + Math.sin(detikBerjalan * 8) * 0.34;
          ayunKiriZ = -0.3 + Math.cos(detikBerjalan * 3) * 0.08;
        } else if (gayaSaatIni === 'tunjuk') {
          ayunKananZ = 2.5 + Math.sin(detikBerjalan * 4.5) * 0.12;
          ayunKananX = -0.42;
          ayunKiriZ = -0.42;
          ayunKiriX = 0.18;
        } else if (gayaSaatIni === 'semangat') {
          ayunKananZ = 2.45 + Math.sin(detikBerjalan * 7.5) * 0.22;
          ayunKiriZ = -2.45 - Math.sin(detikBerjalan * 7.5) * 0.22;
        }

        boneka.tanganKanan.rotation.z = campurHalus(boneka.tanganKanan.rotation.z, ayunKananZ, 0.15);
        boneka.tanganKanan.rotation.x = campurHalus(boneka.tanganKanan.rotation.x, ayunKananX, 0.15);
        boneka.tanganKiri.rotation.z = campurHalus(boneka.tanganKiri.rotation.z, ayunKiriZ, 0.15);
        boneka.tanganKiri.rotation.x = campurHalus(boneka.tanganKiri.rotation.x, ayunKiriX, 0.15);

        pelukis3D.render(ruang3D, kamera);
      }

      putarGerakan();

      return {
        setPose: function (namaGaya) {
          gayaSaatIni = namaGaya || 'idle';
        },
        setMulut: function (nilaiBuka) {
          targetMulut = Math.max(0, Math.min(1, Number(nilaiBuka) || 0));
        },
        reaksi: picuLompat,
        hancurkan: function () {
          cancelAnimationFrame(idBingkai);
          window.removeEventListener('resize', sesuaikanUkuran);
          window.removeEventListener('pointermove', saatKursorBergerak);
          wadah.removeEventListener('click', saatKotakDiklik);
          if (pengamatUkuran) pengamatUkuran.disconnect();
          pelukis3D.dispose();
        }
      };
    }
  };
})();
