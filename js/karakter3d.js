(function () {
  const TEMA = {
    raffa: { nama: 'Raffa', kulit: 0xF5C293, baju: 0x1F6FE0, kerah: 0x1552B0, rambut: 0x2F1E14, pipi: 0xFF8C8C, pita: null },
    fania: { nama: 'Fania', kulit: 0xF2BA8E, baju: 0xFF4F87, kerah: 0xD9366B, rambut: 0x1B2245, pipi: 0xFF6B93, pita: 0xFFC93C }
  };
  const warna = (hex) => new THREE.Color(hex).convertSRGBToLinear();
  const bahan = (hex, rough = 0.48, extra = {}) => new THREE.MeshStandardMaterial({ color: warna(hex), roughness: rough, metalness: 0.04, ...extra });
  const polos = (hex) => new THREE.MeshBasicMaterial({ color: warna(hex) });
  const campur = (a, b, k) => a + (b - a) * k;

  function tambah(induk, geo, mat, [x = 0, y = 0, z = 0] = [], [rx = 0, ry = 0, rz = 0] = [], [sx = 1, sy = 1, sz = 1] = []) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.scale.set(sx, sy, sz);
    induk.add(m);
    return m;
  }

  function teksturLogo(hex) {
    const c = document.createElement('canvas'), ctx = c.getContext('2d');
    c.width = c.height = 256;
    ctx.fillStyle = '#' + hex.toString(16).padStart(6, '0');
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#FFC93C';
    ctx.font = '800 80px "Baloo 2", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('</>', 128, 134);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function rakitBoneka(tema) {
    const grup = new THREE.Group(), kepala = new THREE.Group(), badan = new THREE.Group();
    const mKulit = bahan(tema.kulit, 0.5), mRambut = bahan(tema.rambut, 0.45), mBaju = bahan(tema.baju, 0.48);
    const mKerah = bahan(tema.kerah, 0.5), mMata = bahan(0x111A33, 0.2), mPutih = polos(0xFFFFFF);
    const mPipi = bahan(tema.pipi, 0.75, { transparent: true, opacity: 0.72 });

    kepala.position.y = 1.04;
    grup.add(kepala);
    tambah(kepala, new THREE.SphereGeometry(0.62, 32, 24), mKulit, [0, 0, 0], [0, 0, 0], [1.06, 0.94, 0.98]);
    [-1, 1].forEach((s) => tambah(kepala, new THREE.SphereGeometry(0.13, 16, 12), mKulit, [s * 0.63, -0.02, 0.02]));
    tambah(kepala, new THREE.SphereGeometry(0.645, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), mRambut, [0, 0.07, 0], [-0.16, 0, 0]);

    if (!tema.pita) {
      tambah(kepala, new THREE.SphereGeometry(0.32, 20, 14), mRambut, [0.1, 0.42, 0.35], [0, 0, -0.18], [1.45, 0.52, 0.85]);
    } else {
      [-1, 1].forEach((s) => {
        tambah(kepala, new THREE.SphereGeometry(0.28, 20, 14), mRambut, [s * 0.18, 0.41, 0.37], [0, 0, s * -0.2], [1.25, 0.5, 0.78]);
        tambah(kepala, new THREE.CapsuleGeometry(0.16, 0.44, 8, 12), mRambut, [s * 0.55, -0.14, -0.05], [0, 0, s * -0.14]);
      });
      tambah(kepala, new THREE.SphereGeometry(0.6, 24, 16), mRambut, [0, -0.08, -0.22], [0, 0, 0], [1.08, 1.18, 0.72]);
      const mPita = bahan(tema.baju, 0.38), grupPita = new THREE.Group();
      tambah(kepala, new THREE.TorusGeometry(0.642, 0.026, 12, 36, Math.PI * 0.94), mPita, [0, 0.06, 0.02], [-0.14, 0, Math.PI * 0.03]);
      grupPita.position.set(0.38, 0.49, 0.25);
      grupPita.rotation.set(-0.18, 0.42, -0.52);
      [-1, 1].forEach((a) => {
        tambah(grupPita, new THREE.ConeGeometry(0.105, 0.16, 18), mPita, [-a * 0.082, 0, 0], [0, 0, a * Math.PI / 2], [1, 1, 0.46]);
        tambah(grupPita, new THREE.SphereGeometry(0.095, 14, 12), mPita, [-a * 0.15, 0, 0], [0, 0, 0], [0.45, 0.98, 0.42]);
        tambah(grupPita, new THREE.ConeGeometry(0.042, 0.12, 12), mPita, [-a * 0.045, -0.095, -0.01], [0, 0, -a * 0.38], [1, 1, 0.35]);
      });
      tambah(grupPita, new THREE.SphereGeometry(0.052, 14, 12), bahan(tema.pita, 0.35), [0, 0, 0.015], [0, 0, 0], [0.95, 1.05, 0.78]);
      kepala.add(grupPita);
    }

    const daftarMata = [], daftarAlis = [];
    [-1, 1].forEach((s) => {
      const mata = new THREE.Group();
      mata.position.set(s * 0.22, 0.03, 0.555);
      tambah(mata, new THREE.SphereGeometry(0.09, 18, 14), mMata, [0, 0, 0], [0, 0, 0], [0.95, 1.15, 0.65]);
      tambah(mata, new THREE.SphereGeometry(0.028, 10, 8), mPutih, [0.025, 0.038, 0.048]);
      tambah(mata, new THREE.SphereGeometry(0.014, 8, 6), mPutih, [-0.022, -0.025, 0.048]);
      kepala.add(mata);
      daftarMata.push(mata);
      daftarAlis.push(tambah(kepala, new THREE.BoxGeometry(0.16, 0.036, 0.03), mRambut, [s * 0.22, 0.18, 0.56], [0, 0, s * -0.08]));
      tambah(kepala, new THREE.SphereGeometry(0.095, 14, 10), mPipi, [s * 0.36, -0.1, 0.485], [0, 0, 0], [1.2, 0.72, 0.4]);
    });

    const grupMulut = new THREE.Group(), mulutTerbuka = new THREE.Group();
    grupMulut.position.set(0, -0.175, 0.582);
    grupMulut.rotation.x = 0.28;
    const garisSenyum = tambah(grupMulut, new THREE.TorusGeometry(0.085, 0.014, 10, 24, Math.PI * 0.68), bahan(0x52252A, 0.4), [0, 0.068, 0.002], [0, 0, Math.PI * 1.16]);
    mulutTerbuka.visible = false;
    tambah(mulutTerbuka, new THREE.CircleGeometry(0.078, 18, Math.PI, Math.PI), polos(0x7A1C38), [0, 0.012, 0]);
    tambah(mulutTerbuka, new THREE.PlaneGeometry(0.092, 0.02), mPutih, [0, 0.003, 0.004]);
    const lidah = tambah(mulutTerbuka, new THREE.CircleGeometry(0.042, 16, 0, Math.PI), polos(0xFF7FA3), [0, -0.062, 0.005], [0, 0, 0], [1.08, 0.6, 1]);
    grupMulut.add(mulutTerbuka);
    kepala.add(grupMulut);

    badan.position.y = 0.18;
    grup.add(badan);
    tambah(badan, new THREE.CylinderGeometry(0.35, 0.42, 0.62, 24), mBaju);
    tambah(badan, new THREE.TorusGeometry(0.33, 0.06, 10, 24), mKerah, [0, 0.28, 0], [Math.PI / 2, 0, 0]);
    tambah(badan, new THREE.PlaneGeometry(0.38, 0.38), new THREE.MeshBasicMaterial({ map: teksturLogo(tema.baju) }), [0, 0.01, 0.39]);

    const buatLengan = (s) => {
      const bahu = new THREE.Group();
      bahu.position.set(s * 0.44, 0.22, 0);
      tambah(bahu, new THREE.CapsuleGeometry(0.11, 0.28, 8, 12), mBaju, [0, -0.16, 0]);
      tambah(bahu, new THREE.SphereGeometry(0.118, 16, 12), mKulit, [0, -0.35, 0]);
      badan.add(bahu);
      return bahu;
    };
    return { grup, kepala, badan, daftarMata, daftarAlis, garisSenyum, mulutTerbuka, lidah, tanganKiri: buatLengan(-1), tanganKanan: buatLengan(1) };
  }

  function cadangan2D(wadah, kunci) {
    const baju = kunci === 'fania' ? '#FF4F87' : '#1F6FE0', kulit = kunci === 'fania' ? '#F2BA8E' : '#F5C293', rambut = kunci === 'fania' ? '#1B2245' : '#2F1E14';
    wadah.innerHTML = `<svg width="130" height="150" viewBox="0 0 96 110" aria-hidden="true"><rect x="22" y="60" width="52" height="46" rx="20" fill="${baju}"/><circle cx="48" cy="38" r="28" fill="${kulit}"/><rect x="20" y="10" width="56" height="22" rx="11" fill="${rambut}"/><circle cx="38" cy="40" r="3" fill="#1B2A4A"/><circle cx="58" cy="40" r="3" fill="#1B2A4A"/><polyline points="40,50 48,55 56,50" stroke="#1B2A4A" stroke-width="3" fill="none"/></svg>`;
  }

  window.Karakter3D = {
    buat(wadah, pilihan) {
      const kosong = { setPose() {}, setMulut() {}, reaksi() {}, hancurkan() {} };
      if (!wadah) return kosong;
      const kunci = (pilihan === 'fania' || pilihan === 'sari') ? 'fania' : 'raffa', tema = TEMA[kunci];
      if (!window.THREE) { cadangan2D(wadah, kunci); return kosong; }
      let pelukis;
      try { pelukis = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
      catch { cadangan2D(wadah, kunci); return kosong; }

      pelukis.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2.5));
      pelukis.outputEncoding = THREE.sRGBEncoding;
      wadah.innerHTML = '';
      wadah.title = `Klik ${tema.nama} untuk menyapa!`;
      wadah.appendChild(pelukis.domElement);

      const ruang = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(35, 1, 0.1, 30);
      kamera.position.set(0, 0.86, 4.05);
      kamera.lookAt(0, 0.82, 0);
      ruang.add(new THREE.HemisphereLight(0xFFFFFF, 0xA8C8FF, 0.85));
      const cahaya = new THREE.DirectionalLight(0xFFFDF8, 0.95), tepi = new THREE.DirectionalLight(0x99C7FF, 0.4), b = rakitBoneka(tema);
      cahaya.position.set(2.2, 4.2, 3.8);
      tepi.position.set(-2.5, 2, -2);
      ruang.add(cahaya, tepi, b.grup);

      let pose = 'idle', targetMulut = 0, mulut = 0, kursorX = 0, kursorY = 0, sisaLompat = 0, idBingkai = 0;
      const jam = new THREE.Clock();
      const ukur = () => {
        const w = wadah.clientWidth || 150, h = wadah.clientHeight || 155;
        pelukis.setSize(w, h, false);
        kamera.aspect = w / h;
        kamera.updateProjectionMatrix();
      };
      ukur();
      window.addEventListener('resize', ukur);
      const pengamat = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(ukur) : null;
      pengamat?.observe(wadah);

      const gerakKursor = (e) => {
        const r = wadah.getBoundingClientRect();
        if (!r.width || !r.height) return;
        kursorX = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 260));
        kursorY = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 220));
      };
      const klik = () => { sisaLompat = 0.85; wadah.dispatchEvent(new CustomEvent('funcode:karakter-diklik', { detail: { karakter: kunci, nama: tema.nama } })); };
      window.addEventListener('pointermove', gerakKursor, { passive: true });
      wadah.addEventListener('click', klik);

      (function putar() {
        idBingkai = requestAnimationFrame(putar);
        const dt = Math.min(jam.getDelta(), 0.05), t = jam.elapsedTime;
        mulut = campur(mulut, targetMulut, 0.36);
        if (sisaLompat > 0) sisaLompat = Math.max(0, sisaLompat - dt);

        const p = sisaLompat / 0.85, lompat = sisaLompat > 0 ? Math.sin(p * Math.PI) * 0.18 : 0, putarLompat = sisaLompat > 0 ? Math.sin(p * Math.PI * 2) * 0.32 : 0;
        b.grup.position.y = Math.sin(t * 2.5) * 0.032 + mulut * 0.025 + lompat + (pose === 'semangat' ? Math.abs(Math.sin(t * 6.5)) * 0.08 : 0);
        b.badan.rotation.y = campur(b.badan.rotation.y, pose === 'tunjuk' ? -0.18 + kursorX * 0.1 : kursorX * 0.16 + putarLompat, 0.12);
        b.badan.rotation.z = campur(b.badan.rotation.z, pose === 'tunjuk' ? 0.06 : (pose === 'lambaian' ? -0.06 + Math.sin(t * 4) * 0.04 : Math.sin(t * 1.9) * 0.03), 0.12);
        b.kepala.rotation.y = campur(b.kepala.rotation.y, (pose === 'tunjuk' ? -0.16 : 0) + kursorX * (pose === 'tunjuk' ? 0.14 : 0.26), 0.12);
        b.kepala.rotation.x = campur(b.kepala.rotation.x, (pose === 'tunjuk' ? -0.12 : Math.sin(t * 2.1) * 0.035 + mulut * 0.06) + kursorY * 0.14, 0.12);
        b.kepala.rotation.z = campur(b.kepala.rotation.z, Math.sin(t * 1.4) * 0.04, 0.1);

        const tinggiMata = (t % 3.2 > 3.04 && t % 3.2 < 3.17) ? 0.12 : 1;
        const tinggiAlis = 0.18 + (pose === 'semangat' || sisaLompat > 0 ? 0.025 : 0) + mulut * 0.018;
        b.daftarMata.forEach((m) => { m.scale.y = campur(m.scale.y, tinggiMata, 0.45); });
        b.daftarAlis.forEach((a) => { a.position.y = campur(a.position.y, tinggiAlis, 0.2); });

        const bicara = mulut >= 0.08;
        b.garisSenyum.visible = !bicara;
        b.mulutTerbuka.visible = bicara;
        if (bicara) {
          b.mulutTerbuka.scale.set(0.88 + mulut * 0.18, 0.34 + mulut * 0.68, 1);
          b.lidah.visible = mulut > 0.28;
        }

        let kz = -0.22 - Math.sin(t * 2.5) * 0.06, nz = 0.22 + Math.sin(t * 2.5) * 0.06, kx = 0, nx = 0;
        if (sisaLompat > 0) { nz = 2.45 + Math.sin(t * 16) * 0.35; kz = -nz; }
        else if (pose === 'lambaian') { nz = 2.2 + Math.sin(t * 8) * 0.34; kz = -0.3 + Math.cos(t * 3) * 0.08; }
        else if (pose === 'tunjuk') { nz = 2.5 + Math.sin(t * 4.5) * 0.12; nx = -0.42; kz = -0.42; kx = 0.18; }
        else if (pose === 'semangat') { nz = 2.45 + Math.sin(t * 7.5) * 0.22; kz = -nz; }
        b.tanganKanan.rotation.z = campur(b.tanganKanan.rotation.z, nz, 0.15);
        b.tanganKanan.rotation.x = campur(b.tanganKanan.rotation.x, nx, 0.15);
        b.tanganKiri.rotation.z = campur(b.tanganKiri.rotation.z, kz, 0.15);
        b.tanganKiri.rotation.x = campur(b.tanganKiri.rotation.x, kx, 0.15);
        pelukis.render(ruang, kamera);
      })();

      return {
        setPose: (g) => { pose = g || 'idle'; },
        setMulut: (n) => { targetMulut = Math.max(0, Math.min(1, Number(n) || 0)); },
        reaksi: () => { sisaLompat = 0.85; },
        hancurkan() {
          cancelAnimationFrame(idBingkai);
          window.removeEventListener('resize', ukur);
          window.removeEventListener('pointermove', gerakKursor);
          wadah.removeEventListener('click', klik);
          pengamat?.disconnect();
          pelukis.dispose();
        }
      };
    }
  };
})();