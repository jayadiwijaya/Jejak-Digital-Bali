/**
 * ============================================================================
 * JejakLestari Bali — js/data.js
 * Sumber konten terpusat + auto-render ke index.html sebelum script.js aktif
 *
 * Tips: Untuk mengganti ilustrasi dengan foto asli, cukup isi properti
 * `imgUrl` pada objek data di bawah (contoh: imgUrl: 'assets/jatiluwih.jpg').
 * ============================================================================
 */
(() => {
  'use strict';

  /**
   * Generator ilustrasi lanskap Bali berbasis SVG agar tampilan langsung
   * tajam tanpa risiko gambar pecah saat dijalankan secara lokal.
   */
  function makeBaliScene({ top, mid, bottom, sun, accent, mode = 'terrace' }) {
    let detail = '';

    if (mode === 'terrace') {
      detail = `
        <circle cx="960" cy="210" r="95" fill="${sun}" opacity="0.55"/>
        <path d="M0 370 Q320 290 660 365 T1280 330 L1280 720 L0 720Z" fill="${mid}" opacity="0.88"/>
        <path d="M0 440 Q280 365 620 440 T1280 410 L1280 720 L0 720Z" fill="${bottom}" opacity="0.92"/>
        <path d="M0 515 Q340 435 720 520 T1280 490 L1280 720 L0 720Z" fill="${accent}" opacity="0.72"/>
        <path d="M0 595 Q360 525 760 600 T1280 570 L1280 720 L0 720Z" fill="#071526" opacity="0.55"/>
        <path d="M520 410 C490 485 655 520 565 615 C525 655 565 695 605 720 L660 720 C600 665 685 615 595 545 C540 500 575 450 560 410Z" fill="${sun}" opacity="0.18"/>
      `;
    } else if (mode === 'temple') {
      detail = `
        <circle cx="640" cy="220" r="145" fill="${sun}" opacity="0.38"/>
        <path d="M0 450 Q310 385 640 430 T1280 400 L1280 720 L0 720Z" fill="${mid}" opacity="0.86"/>
        <rect x="605" y="255" width="70" height="190" fill="#091523" opacity="0.88"/>
        <polygon points="590,260 640,210 690,260" fill="#091523" opacity="0.9"/>
        <polygon points="598,300 640,260 682,300" fill="#091523" opacity="0.9"/>
        <polygon points="602,340 640,305 678,340" fill="#091523" opacity="0.9"/>
        <polygon points="485,335 515,280 545,335" fill="#091523" opacity="0.72"/>
        <rect x="498" y="335" width="34" height="120" fill="#091523" opacity="0.72"/>
        <path d="M0 510 Q320 485 640 515 T1280 495 L1280 720 L0 720Z" fill="${bottom}" opacity="0.85"/>
        <path d="M0 590 Q340 565 640 595 T1280 580 L1280 720 L0 720Z" fill="${accent}" opacity="0.4"/>
      `;
    } else if (mode === 'coast') {
      detail = `
        <circle cx="910" cy="185" r="110" fill="${sun}" opacity="0.5"/>
        <path d="M0 420 Q420 405 840 425 T1280 415 L1280 720 L0 720Z" fill="${mid}"/>
        <path d="M0 475 Q300 320 480 490 Q535 540 430 620 L0 620Z" fill="${bottom}"/>
        <path d="M980 490 Q1080 330 1280 390 L1280 720 L910 720Z" fill="#081b2f" opacity="0.85"/>
        <path d="M0 545 Q310 515 640 555 T1280 540 L1280 720 L0 720Z" fill="${accent}" opacity="0.55"/>
        <path d="M0 610 Q320 585 640 620 T1280 600 L1280 720 L0 720Z" fill="#051324" opacity="0.62"/>
      `;
    } else {
      detail = `
        <circle cx="320" cy="210" r="120" fill="${sun}" opacity="0.45"/>
        <path d="M0 390 L220 280 L430 370 L680 250 L920 355 L1120 285 L1280 355 L1280 720 L0 720Z" fill="${mid}" opacity="0.72"/>
        <path d="M0 480 Q320 410 680 485 T1280 455 L1280 720 L0 720Z" fill="${bottom}" opacity="0.9"/>
        <path d="M0 570 Q340 515 740 575 T1280 545 L1280 720 L0 720Z" fill="${accent}" opacity="0.6"/>
      `;
    }

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${top}"/>
            <stop offset="65%" stop-color="${mid}"/>
            <stop offset="100%" stop-color="${bottom}"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#sky)"/>
        ${detail}
      </svg>
    `.trim();

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  const getImg = (item) => item.imgUrl || makeBaliScene(item.scene);

  /* ==========================================================================
   * DATA UTAMA WEBSITE
   * ========================================================================== */
  const DATA = {
    heroSlides: [
      {
        eyebrow: 'SUBAK JATILUWIH, TABANAN',
        title: 'JejakLestari<br><em>Bali</em>',
        desc: 'Infografis dan panduan editorial pariwisata berkelanjutan di Bali—menjaga kesakralan budaya, mengurangi plastik sekali pakai, dan merawat lanskap alam pulau.',
        alt: 'Terasering hijau Subak Jatiluwih Tabanan di pagi hari',
        imgUrl: '',
        scene: { top: '#132a3e', mid: '#1f4e4d', bottom: '#17382e', sun: '#dcefd9', accent: '#245845', mode: 'terrace' },
      },
      {
        eyebrow: 'DANAU BERATAN, BEDUGUL',
        title: 'Merawat<br><em>Kesakralan</em>',
        desc: 'Setiap pura, mata air, dan ritual harian di Bali adalah warisan hidup yang perlu dihormati dengan sikap tenang, pakaian sopan, dan kesadaran penuh.',
        alt: 'Pura tepi danau di kawasan dataran tinggi Bedugul Bali',
        imgUrl: '',
        scene: { top: '#0e2442', mid: '#1f4e78', bottom: '#102d47', sun: '#fde68a', accent: '#60a5fa', mode: 'temple' },
      },
      {
        eyebrow: 'KELINGKING, NUSA PENIDA',
        title: 'Pesisir &amp;<br><em>Laut Biru</em>',
        desc: 'Dari tebing kapur hingga terumbu karang, bantu jaga pantai bebas sampah plastik dan gunakan tabir surya ramah karang saat menjelajah.',
        alt: 'Tebing pesisir dan perairan biru Nusa Penida Bali',
        imgUrl: '',
        scene: { top: '#0c355c', mid: '#1b649c', bottom: '#134066', sun: '#bae6fd', accent: '#38bdf8', mode: 'coast' },
      },
      {
        eyebrow: 'PEGUNUNGAN KINTAMANI, BANGLI',
        title: 'Harmoni<br><em>Alam Pulau</em>',
        desc: 'Menghirup sejuknya kabut vulkanik sambil mendukung produk kopi lokal dan usaha keluarga di desa sekitar kawasan geopark.',
        alt: 'Kabut fajar pegunungan vulkanik Kintamani Bangli',
        imgUrl: '',
        scene: { top: '#1d2b44', mid: '#3b4f6e', bottom: '#1c2b3d', sun: '#fcd34d', accent: '#4b6587', mode: 'mountain' },
      },
      {
        eyebrow: 'TEGALLALANG, GIANYAR',
        title: 'Lestari<br><em>Selamanya</em>',
        desc: 'Jejak perjalanan terbaik adalah yang membuat alam tetap hijau, tradisi tetap dihargai, dan warga lokal merasa bangga menerima setiap tamu.',
        alt: 'Lembah sawah berundak Tegallalang Gianyar Bali',
        imgUrl: '',
        scene: { top: '#0f2d38', mid: '#1e5b52', bottom: '#133d34', sun: '#a7f3d0', accent: '#2c7865', mode: 'terrace' },
      },
    ],

    ecoRoles: {
      wisatawan: {
        metric: '0',
        sub: 'plastik sekali pakai per perjalanan',
        tip: 'Bawa botol isi ulang, tas kain, dan kenakan pakaian sopan saat memasuki kawasan pura maupun desa adat.',
      },
      komunitas: {
        metric: '100%',
        sub: 'kolaborasi bersama penggerak lokal',
        tip: 'Hubungkan penginapan, pemandu, dan UMKM lokal untuk memperkuat ekonomi warga serta edukasi lingkungan.',
      },
    },

    introImage: {
      alt: 'Siluet pura dan perbukitan hijau Bali yang tenang',
      imgUrl: '',
      scene: { top: '#102a46', mid: '#1e4d6b', bottom: '#0f293b', sun: '#fef08a', accent: '#3c78a8', mode: 'temple' },
    },

    pillars: [
      {
        icon: '🌿',
        title: 'Palemahan (Alam)',
        desc: 'Merawat ekosistem hutan, terasering subak, sungai, hingga terumbu karang dari limbah sekali pakai.',
      },
      {
        icon: '🛕',
        title: 'Parahyangan (Sakral)',
        desc: 'Menghormati tata krama berpakaian, batas ruang suci, dan ketenangan saat upacara adat berlangsung.',
      },
      {
        icon: '🤝',
        title: 'Pawongan (Warga)',
        desc: 'Mengutamakan kuliner, penginapan, dan karya pengrajin lokal agar manfaat wisata kembali ke desa.',
      },
      {
        icon: '🧭',
        title: 'Edukasi Visual',
        desc: 'Menyajikan panduan praktis berbentuk infografis dan esai ringkas yang mudah dipahami siapa saja.',
      },
    ],

    destinations: [
      {
        title: 'Subak Jatiluwih',
        tag: 'Warisan UNESCO',
        location: 'Kabupaten Tabanan',
        desc: 'Sistem irigasi tradisional Subak yang menjaga kesuburan ratusan hektar sawah berundak di lereng Gunung Batukaru. Ikuti jalur setapak yang tersedia agar tanggul sawah tetap utuh.',
        detail: 'Subak Jatiluwih adalah contoh nyata filosofi Tri Hita Karana dalam pertanian Bali.\n\nTips Lestari:\n• Tetap berjalan di pematang jalur resmi tanpa menginjak tanaman padi.\n• Kunjungi pagi hari untuk suasana sejuk dan cahaya terbaik.\n• Singgah di warung warga lokal untuk menikmati beras merah asli Jatiluwih.',
        imgUrl: '',
        scene: { top: '#12313b', mid: '#1f6150', bottom: '#154236', sun: '#bbf7d0', accent: '#2e7d5d', mode: 'terrace' },
      },
      {
        title: 'Danau Beratan',
        tag: 'Kawasan Sakral',
        location: 'Kabupaten Tabanan',
        desc: 'Danau dataran tinggi yang tenang dengan Pura Ulun Danu sebagai pusat pemujaan Dewi Danu. Jagalah kebersihan tepian air dan volume suara selama berada di kompleks pura.',
        detail: 'Kawasan danau ini menjadi sumber kehidupan pertanian bagi wilayah tengah dan selatan Bali.\n\nTips Lestari:\n• Kenakan kain kamen dan selendang bila memasuki area persembahyangan.\n• Hindari menerbangkan drone tanpa izin pengelola adat setempat.\n• Bawa pulang kembali seluruh sampah pribadi.',
        imgUrl: '',
        scene: { top: '#0c213c', mid: '#1f4e7d', bottom: '#0f2d4b', sun: '#fde68a', accent: '#60a5fa', mode: 'temple' },
      },
      {
        title: 'Pantai Kelingking',
        tag: 'Konservasi Pesisir',
        location: 'Nusa Penida, Klungkung',
        desc: 'Panorama tebing kapur ikonik dengan arus samudra yang kuat. Utamakan keselamatan di batas pagar, tidak membuang botol di jalur turun, dan pakai sunscreen reef-safe.',
        detail: 'Keindahan pesisir Nusa Penida sangat bergantung pada kebersihan pantai dan kesehatan terumbu karang di sekitarnya.\n\nTips Lestari:\n• Patuhi rambu batas aman tebing dan jalur turun.\n• Gunakan botol minum isi ulang sebelum memulai trekking.\n• Pilih tabir surya bebas oxybenzone agar aman bagi karang.',
        imgUrl: '',
        scene: { top: '#083358', mid: '#16689e', bottom: '#0f3f63', sun: '#bae6fd', accent: '#38bdf8', mode: 'coast' },
      },
      {
        title: 'Penglipuran',
        tag: 'Desa Adat',
        location: 'Kabupaten Bangli',
        desc: 'Desa adat bersih dengan tata ruang tradisional Bali Aga dan hutan bambu lestari di bagian utara. Hormati area pekarangan pribadi warga dengan meminta izin sebelum memotret.',
        detail: 'Penglipuran membuktikan bahwa kebersihan, kerapian tata ruang, dan nilai adat mampu berjalan selaras dengan pariwisata.\n\nTips Lestari:\n• Jaga ketenangan saat melintas di depan rumah warga.\n• Buang sampah sesuai kategori organik dan anorganik.\n• Nikmati minuman tradisional loloh cemcem di rumah warga.',
        imgUrl: '',
        scene: { top: '#14332a', mid: '#235e4a', bottom: '#113026', sun: '#d9f99d', accent: '#3d8b6f', mode: 'mountain' },
      },
      {
        title: 'Tirta Empul',
        tag: 'Mata Air Suci',
        location: 'Kabupaten Gianyar',
        desc: 'Pura pemandian suci yang menjadi lokasi melukat umat Hindu Bali. Patuhi urutan pancuran, gunakan kain khusus melukat, serta hindari penggunaan sabun atau sampo di kolam.',
        detail: 'Air suci Tirta Empul mengalir sejak abad ke-10 dan sangat dijaga kemurniannya.\n\nTips Lestari:\n• Ikuti tata cara melukat dengan pendamping atau panduan resmi.\n• Jangan menggunakan bahan kimia tubuh di area mata air.\n• Hormati warga yang sedang khusyuk berdoa.',
        imgUrl: '',
        scene: { top: '#12273f', mid: '#224a70', bottom: '#10273e', sun: '#e0f2fe', accent: '#4a85bf', mode: 'temple' },
      },
      {
        title: 'Gunung Batur',
        tag: 'Geopark Alam',
        location: 'Kintamani, Bangli',
        desc: 'Kaldera vulkanik aktif yang memukau saat matahari terbit. Gunakan jasa pemandu lokal resmi, tetap berada di jalur pendakian aman, dan bawa turun seluruh bungkus makanan.',
        detail: 'Pendakian Batur mendukung ekonomi warga lokal di sekitar kaldera sekaligus menguji disiplin jejak bersih pendaki.\n\nTips Lestari:\n• Gunakan pemandu resmi dari asosiasi desa setempat.\n• Bawa headlamp, jaket, dan kantong sampah pribadi.\n• Jangan memberi makan satwa liar di puncak dengan plastik.',
        imgUrl: '',
        scene: { top: '#1d2b45', mid: '#415578', bottom: '#192638', sun: '#fcd34d', accent: '#6279a3', mode: 'mountain' },
      },
    ],

    ethicsCallout: {
      title: 'Tiga Prinsip Sederhana Sebelum Melangkah',
      desc: 'Tidak perlu perubahan besar untuk mulai berwisata secara bertanggung jawab. Cukup pegang prinsip inti agar setiap tempat yang kamu kunjungi tetap sama indahnya bagi generasi berikutnya.',
      pills: ['Hormati Ruang Sakral', 'Tanpa Plastik Sekali Pakai', 'Dukung Ekonomi Lokal'],
      ctaText: 'Baca Panduan Lengkap',
      modalTag: 'Komitmen Wisata Bijak',
      modalBody:
        '1. Hormati Ruang Sakral\nGunakan kain & selendang di area pura, jangan berdiri lebih tinggi dari pemangku atau sesajen, dan jaga volume suara.\n\n2. Tanpa Plastik Sekali Pakai\nBawa tumbler, tas lipat kain, dan sedotan guna ulang. Manfaatkan stasiun isi ulang air di kafe atau hotel ramah lingkungan.\n\n3. Dukung Ekonomi Lokal\nBelanja hasil bumi, kuliner tradisional, serta karya seni langsung dari keluarga dan koperasi desa setempat.',
    },

    guides: [
      {
        tag: 'Infografis 01',
        title: 'Etika di Area Pura',
        desc: 'Checklist berpakaian, perilaku saat upacara, & batas zona suci.',
        body: 'Saat mengunjungi pura di Bali:\n• Kenakan kamen (kain bawahan) & selendang yang diikat rapi di pinggang.\n• Ikuti jalur pengunjung dan hindari menginjak canang sari di trotoar.\n• Jangan menyalakan flash kamera saat warga bersembahyang.\n• Bagi perempuan yang sedang datang bulan, ikuti aturan adat setempat untuk tidak memasuki area suci.',
        imgUrl: '',
        scene: { top: '#0c1f38', mid: '#1b4775', bottom: '#0a1c30', sun: '#fde68a', accent: '#60a5fa', mode: 'temple' },
      },
      {
        tag: 'Infografis 02',
        title: 'Liburan Minim Plastik',
        desc: 'Rute isi ulang air & barang wajib di dalam tas perjalanan.',
        body: 'Tips harian bebas sampah plastik di Bali:\n• Isi ulang botol minum di penginapan atau titik Refill sebelum berangkat.\n• Sampaikan "tanpa sedotan dan tanpa kantong plastik" saat memesan minuman.\n• Gunakan tas kain lipat saat belanja di pasar seni atau minimarket.\n• Pilah sampah organik & anorganik bila menginap di vila atau homestay.',
        imgUrl: '',
        scene: { top: '#0e3240', mid: '#1e6961', bottom: '#113a36', sun: '#a7f3d0', accent: '#34d399', mode: 'terrace' },
      },
      {
        tag: 'Infografis 03',
        title: 'Menjaga Pesisir & Laut',
        desc: 'Sunscreen aman karang & etika aman saat snorkeling.',
        body: 'Agar terumbu karang Bali tetap hidup:\n• Pilih sunscreen berlabel reef-safe tanpa oxybenzone & octinoxate.\n• Jangan menginjak, mematahkan, atau membawa pulang karang & kerang.\n• Pastikan jarak aman dengan penyu maupun pari manta saat menyelam.\n• Bawa kembali botol air dan kemasan makanan ringan dari pantai.',
        imgUrl: '',
        scene: { top: '#083254', mid: '#166494', bottom: '#0c3857', sun: '#bae6fd', accent: '#38bdf8', mode: 'coast' },
      },
    ],

    facts: [
      {
        chip: 'Warisan Dunia',
        stat: '2012',
        countTo: 2012,
        title: 'Subak Diakui UNESCO',
        summary: 'Lanskap budaya Subak Bali tercatat resmi sebagai Warisan Dunia sejak tahun 2012.',
        detail: 'Sistem irigasi Subak tidak hanya mengatur pembagian air secara adil, melainkan juga mencerminkan filosofi Tri Hita Karana yang menyatukan alam, manusia, dan Sang Pencipta.',
        source: 'Sumber: UNESCO World Heritage Centre',
      },
      {
        chip: 'Bahari',
        stat: '500+',
        countTo: 500,
        suffix: '+',
        title: 'Spesies Karang Tropis',
        summary: 'Perairan Bali berada di jantung Segitiga Terumbu Karang Dunia.',
        detail: 'Menjaga kebersihan laut dari plastik serta memakai tabir surya ramah terumbu karang membantu mempertahankan habitat ratusan ikan karang dan biota laut Bali.',
        source: 'Sumber: Konservasi Perairan Bali',
      },
      {
        chip: 'Minim Sampah',
        stat: '1 Botol',
        title: 'Hemat Puluhan Plastik',
        summary: 'Satu botol isi ulang memangkas belasan botol plastik sekali pakai selama liburan.',
        detail: 'Jika satu wisatawan mengganti 2–3 botol kemasan per hari dengan tumbler pribadi selama 5 hari, sekitar 10–15 botol plastik berhasil dicegah berakhir di tempat pembuangan atau laut.',
        source: 'Tips Harian JejakLestari',
      },
      {
        chip: 'Tradisi Hidup',
        stat: '365',
        countTo: 365,
        title: 'Hari Penuh Upacara',
        summary: 'Hampir setiap hari terdapat ritual adat dan persembahan canang sari di berbagai banjar.',
        detail: 'Karena budaya Bali hidup di ruang publik, sikap sederhana seperti melangkah hati-hati melewati canang sari di jalan merupakan bentuk penghormatan besar kepada warga lokal.',
        source: 'Catatan Budaya JejakLestari',
      },
      {
        chip: 'Ekonomi Desa',
        stat: '100%',
        countTo: 100,
        suffix: '%',
        title: 'Dampak Belanja Lokal',
        summary: 'Membeli langsung di warung dan pasar desa membuat perputaran ekonomi tinggal di Bali.',
        detail: 'Memilih kopi Kintamani, tenun Endek, atau santapan khas dari usaha keluarga membantu melestarikan keahlian turun-temurun masyarakat Bali.',
        source: 'Prinsip Pawongan',
      },
      {
        chip: 'Hutan Bambu',
        stat: '45 Ha',
        title: 'Penyerap Air Alami',
        summary: 'Rimbunnya hutan bambu di desa adat berfungsi menjaga sumber mata air bersih.',
        detail: 'Kawasan hijau seperti hutan bambu Penglipuran menyerap air hujan ke dalam tanah sekaligus menjaga suhu udara tetap sejuk sepanjang tahun.',
        source: 'Catatan Ekologi JejakLestari',
      },
    ],

    journals: [
      {
        category: 'ruang-sakral',
        badge: 'Ruang Sakral',
        meta: '4 menit baca · Panduan Pura',
        title: 'Mengapa Pakaian Sopan Penting di Pura Bali',
        excerpt: 'Memahami makna kain kamen dan selendang sebagai bentuk penghormatan saat memasuki ruang suci.',
        body: 'Kamen dan selendang bukan sekadar aturan busana formal. Di Bali, mengenakan kain yang rapi di pinggang melambangkan kesediaan menata pikiran serta menghormati batas antara dunia profan dan ruang sakral.\n\nSaat mengunjungi pura besar maupun kecil, pastikan bahu tertutup, hindari melangkahi sesajen, dan tetap berbicara pelan.',
        imgUrl: '',
        scene: { top: '#0e233e', mid: '#1d4f80', bottom: '#0f2842', sun: '#fde68a', accent: '#60a5fa', mode: 'temple' },
      },
      {
        category: 'budaya',
        badge: 'Budaya',
        meta: '5 menit baca · Tradisi Harian',
        title: 'Makna Canang Sari di Pagi Hari',
        excerpt: 'Mengenal bunga warna-warni di trotoar Bali yang menyimpan ungkapan syukur masyarakat setiap pagi.',
        body: 'Canang sari disusun dari janur, bunga, dan sedikit beras sebagai persembahan rasa syukur harian.\n\nBila kamu berjalan kaki di trotoar pagi hari, cukup melangkah hati-hati di sampingnya tanpa perlu memotret terlalu dekat saat warga sedang menuangkan air suci.',
        imgUrl: '',
        scene: { top: '#1d2d46', mid: '#325178', bottom: '#182b44', sun: '#fef08a', accent: '#93c5fd', mode: 'temple' },
      },
      {
        category: 'alam',
        badge: 'Alam',
        meta: '4 menit baca · Pertanian',
        title: 'Air yang Menghidupi Terasering Subak',
        excerpt: 'Menelusuri bagaimana saluran irigasi tradisional membagi air secara adil dari pegunungan ke hilir.',
        body: 'Subak bukan cuma kanal air, melainkan organisasi sosial petani yang bermusyawarah sebelum menanam.\n\nDengan menjaga kebersihan sungai dari plastik dan limbah kimia, kita ikut melindungi sawah hijau yang menjadi wajah asli Bali.',
        imgUrl: '',
        scene: { top: '#0d2c36', mid: '#1f6354', bottom: '#134237', sun: '#bbf7d0', accent: '#34d399', mode: 'terrace' },
      },
      {
        category: 'ruang-sakral',
        badge: 'Ruang Sakral',
        meta: '3 menit baca · Etika Nyepi',
        title: 'Belajar Diam dari Hari Suci Nyepi',
        excerpt: 'Satu hari ketika pulau berhenti total, langit kembali berbintang, dan udara Bali menjadi paling bersih.',
        body: 'Selama 24 jam penuh saat Nyepi, warga dan wisatawan tidak bepergian, tidak menyalakan lampu berlebih, serta mengurangi kebisingan.\n\nMomen hening ini menjadi pengingat nyata betapa berharganya istirahat bagi bumi dan diri sendiri.',
        imgUrl: '',
        scene: { top: '#071324', mid: '#102644', bottom: '#09192e', sun: '#bfdbfe', accent: '#3b82f6', mode: 'mountain' },
      },
      {
        category: 'budaya',
        badge: 'Budaya',
        meta: '5 menit baca · Kriya Lokal',
        title: 'Jejak Warna Alam pada Kain Tenun Endek',
        excerpt: 'Mengenal proses tenun ikat tradisional yang kini semakin banyak memakai pewarna nabati ramah sungai.',
        body: 'Sejumlah pengrajin di Klungkung dan Gianyar mulai kembali menggunakan daun tarum, kunyit, dan kulit kayu untuk mewarnai benang.\n\nMemilih produk kriya asli langsung dari perajin membantu mempertahankan kualitas warna alami sekaligus mendukung kesejahteraan desa.',
        imgUrl: '',
        scene: { top: '#132744', mid: '#214d7c', bottom: '#122945', sun: '#93c5fd', accent: '#60a5fa', mode: 'mountain' },
      },
      {
        category: 'alam',
        badge: 'Alam',
        meta: '4 menit baca · Laut & Pantai',
        title: 'Mengapa Karang Bali Butuh Sunscreen Ramah Laut',
        excerpt: 'Bahan kimia kecil dari tabir surya biasa ternyata dapat mempercepat pemutihan terumbu karang.',
        body: 'Oxybenzone dan octinoxate larut di air laut ketika kita berenang dan dapat mengganggu pertumbuhan karang muda.\n\nSolusinya sederhana: gunakan pakaian renang berlengan panjang (rash guard) dan pilih mineral sunscreen berbasis zinc oxide non-nano.',
        imgUrl: '',
        scene: { top: '#083254', mid: '#17679e', bottom: '#0f3c5c', sun: '#bae6fd', accent: '#38bdf8', mode: 'coast' },
      },
    ],

    actions: [
      {
        category: 'plastik',
        badge: 'Minim Plastik',
        meta: 'Langkah Harian · Mudah',
        title: 'Gerakan Satu Tumbler Selama di Bali',
        excerpt: 'Biasakan membawa botol minum sendiri dan isi ulang di kafe, hotel, atau stasiun air ramah lingkungan.',
        body: 'Mulailah dari langkah paling ringan sebelum berangkat: masukkan tumbler ke dalam tas harian.\n\nBanyak kafe, penginapan, dan ruang publik di Bali kini menyediakan fasilitas refill air minum bersih gratis maupun berbiaya rendah.',
        imgUrl: '',
        scene: { top: '#0e333c', mid: '#1f6e68', bottom: '#123e3a', sun: '#a7f3d0', accent: '#34d399', mode: 'terrace' },
      },
      {
        category: 'konservasi',
        badge: 'Konservasi',
        meta: 'Akhir Pekan · Pesisir',
        title: 'Aksi Bersih Pantai Bersama Warga',
        excerpt: 'Meluangkan satu jam pagi di pantai untuk memungut serpihan plastik bersama komunitas lokal.',
        body: 'Waktu terbaik melakukan aksi bersih pantai adalah pukul 07.00–08.30 pagi sebelum cuaca terik.\n\nGunakan sarung tangan guna ulang, pisahkan botol plastik dari residu, dan dokumentasikan hasil untuk mengajak lebih banyak teman peduli.',
        imgUrl: '',
        scene: { top: '#0a3357', mid: '#17659c', bottom: '#0c3b5e', sun: '#bae6fd', accent: '#38bdf8', mode: 'coast' },
      },
      {
        category: 'komunitas',
        badge: 'Komunitas',
        meta: 'Ekonomi · Lokal',
        title: 'Belanja di Pasar Desa & UMKM Lokal',
        excerpt: 'Cicipi kuliner rumahan dan pilih buah tangan langsung dari tangan pertama masyarakat Bali.',
        body: 'Uang yang dibelanjakan di warung keluarga, koperasi petani kopi, atau pasar desa memberi dampak paling langsung bagi kelestarian komunitas Bali.\n\nSelain lebih autentik, produk lokal juga memiliki jejak distribusi yang lebih pendek dan ramah lingkungan.',
        imgUrl: '',
        scene: { top: '#133128', mid: '#215c4a', bottom: '#113026', sun: '#d9f99d', accent: '#4ade80', mode: 'terrace' },
      },
      {
        category: 'plastik',
        badge: 'Minim Plastik',
        meta: 'Perjalanan · Praktis',
        title: 'Kit Belanja Tas Kain & Wadah Lipat',
        excerpt: 'Ganti kantong kresek dan kotak styrofoam makanan dengan tas kain kecil yang muat di saku.',
        body: 'Kantong kain lipat dan wadah makan sederhana sangat membantu ketika membeli jajan pasar maupun makanan bungkus.\n\nKebiasaan kecil ini mengurangi limbah sekali pakai di tempat wisata padat pengunjung.',
        imgUrl: '',
        scene: { top: '#0f2f40', mid: '#1d596e', bottom: '#103542', sun: '#bae6fd', accent: '#38bdf8', mode: 'mountain' },
      },
      {
        category: 'konservasi',
        badge: 'Konservasi',
        meta: 'Edukasi · Ekosistem',
        title: 'Dukung Penanaman Mangrove Pesisir',
        excerpt: 'Ikut mengenal fungsi hutan bakau sebagai benteng alami abrasi dan penyerap karbon pesisir.',
        body: 'Mangrove menjaga garis pantai Bali selatan dan timur dari erosi sekaligus menjadi rumah tumbuh berbagai ikan kecil.\n\nKamu dapat berkunjung ke jalur jembatan kayu kawasan mangrove tanpa merusak bibit atau membuang sampah ke rawa.',
        imgUrl: '',
        scene: { top: '#0c2c27', mid: '#195449', bottom: '#0d312a', sun: '#bbf7d0', accent: '#22c55e', mode: 'terrace' },
      },
      {
        category: 'komunitas',
        badge: 'Komunitas',
        meta: 'Transportasi · Bijak',
        title: 'Jelajah Dekat dengan Jalan Kaki & Sepeda',
        excerpt: 'Mengurangi kepadatan jalan desa sekaligus menemukan sudut budaya yang terlewat dari kendaraan.',
        body: 'Menyusuri jalan desa di Ubud, Sanur, atau Jatiluwih dengan berjalan kaki memberi kesempatan bertemu langsung dengan warga dan menikmati detail arsitektur Bali.\n\nIni juga menurunkan emisi kendaraan di area wisata padat.',
        imgUrl: '',
        scene: { top: '#132a43', mid: '#1f4e78', bottom: '#10273e', sun: '#e0f2fe', accent: '#60a5fa', mode: 'mountain' },
      },
    ],
  };

  /* ==========================================================================
   * RENDER DOM SEBELUM script.js MENGIKAT ANIMASI & INTERAKSI
   * ========================================================================== */
  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderHeroSlides() {
    const container = document.getElementById('hero-slides-container');
    if (!container) return;
    container.innerHTML = DATA.heroSlides
      .map(
        (s, idx) => `
      <article
        class="hero-slide${idx === 0 ? ' is-active' : ''}"
        data-hero-slide
        data-eyebrow="${escapeAttr(s.eyebrow)}"
        data-title="${escapeAttr(s.title)}"
        data-desc="${escapeAttr(s.desc)}"
        aria-hidden="${idx === 0 ? 'false' : 'true'}"
      >
        <img src="${getImg(s)}" alt="${escapeAttr(s.alt)}" />
      </article>`
      )
      .join('');
  }

  function bindHeroRoleToggle() {
    const buttons = document.querySelectorAll('[data-eco-role]');
    const metricEl = document.getElementById('hero-card-metric');
    const subEl = document.getElementById('hero-card-sub');
    const tipEl = document.getElementById('hero-card-tip');
    if (!buttons.length || !metricEl) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.ecoRole;
        const info = DATA.ecoRoles[key];
        if (!info) return;

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        metricEl.style.opacity = '0.2';
        metricEl.style.transform = 'translateY(-4px) scale(0.95)';
        setTimeout(() => {
          metricEl.textContent = info.metric;
          subEl.textContent = info.sub;
          tipEl.textContent = info.tip;
          metricEl.style.opacity = '1';
          metricEl.style.transform = 'translateY(0) scale(1)';
        }, 120);
      });
    });
  }

  function renderIntroAndPillars() {
    const introSlot = document.getElementById('intro-image-slot');
    if (introSlot) {
      introSlot.innerHTML = `<img src="${getImg(DATA.introImage)}" alt="${escapeAttr(DATA.introImage.alt)}" />`;
    }

    const pillarsGrid = document.getElementById('pillars-grid');
    if (pillarsGrid) {
      pillarsGrid.innerHTML = DATA.pillars
        .map(
          (p) => `
        <article class="pillar-card reveal" data-reveal data-tilt>
          <div class="pillar-icon" aria-hidden="true">${p.icon}</div>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </article>`
        )
        .join('');
    }
  }

  function renderSpotlight() {
    const thumbsWrap = document.getElementById('spotlight-thumbs');
    const stageLink = document.querySelector('[data-spotlight-link]');
    if (!thumbsWrap) return;

    thumbsWrap.innerHTML = DATA.destinations
      .map((d, idx) => {
        const imgSrc = getImg(d);
        return `
        <button
          type="button"
          class="spotlight-thumb${idx === 0 ? ' is-active' : ''}"
          data-spotlight-item
          data-img="${escapeAttr(imgSrc)}"
          data-tag="${escapeAttr(d.tag)}"
          data-title="${escapeAttr(d.title)}"
          data-location="${escapeAttr(d.location)}"
          data-desc="${escapeAttr(d.desc)}"
          data-detail="${escapeAttr(d.detail)}"
          data-href="#modal"
          aria-pressed="${idx === 0 ? 'true' : 'false'}"
        >
          <img src="${imgSrc}" alt="${escapeAttr(d.title)}" />
          <div class="spotlight-thumb-meta">
            <strong>${d.title}</strong>
            <span>${d.location}</span>
          </div>
        </button>`;
      })
      .join('');

    // Sinkronkan isi modal saat pengguna klik "Baca Selengkapnya →" pada kartu utama spotlight
    const syncStageModalData = (item) => {
      if (!stageLink || !item) return;
      stageLink.dataset.title = item.dataset.title;
      stageLink.dataset.tag = `${item.dataset.tag} · ${item.dataset.location}`;
      stageLink.dataset.body = item.dataset.detail || item.dataset.desc;
      stageLink.dataset.img = item.dataset.img;
    };

    const thumbs = thumbsWrap.querySelectorAll('[data-spotlight-item]');
    syncStageModalData(thumbs[0]);
    thumbs.forEach((t) => {
      t.addEventListener('click', () => syncStageModalData(t));
    });
  }

  function renderEthicsAndGuides() {
    const callout = document.getElementById('ethics-callout');
    if (callout) {
      const c = DATA.ethicsCallout;
      callout.innerHTML = `
        <div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <div class="callout-points">
            ${c.pills.map((p) => `<span class="callout-pill">${p}</span>`).join('')}
          </div>
        </div>
        <div>
          <button
            type="button"
            class="btn btn-hero-solid"
            data-modal-open
            data-title="${escapeAttr(c.title)}"
            data-tag="${escapeAttr(c.modalTag)}"
            data-body="${escapeAttr(c.modalBody)}"
          >
            ${c.ctaText} →
          </button>
        </div>
      `;
    }

    const guidesGrid = document.getElementById('guides-grid');
    if (guidesGrid) {
      guidesGrid.innerHTML = DATA.guides
        .map((g) => {
          const imgSrc = getImg(g);
          return `
          <button
            type="button"
            class="guide-card reveal"
            data-reveal
            data-tilt
            data-modal-open
            data-title="${escapeAttr(g.title)}"
            data-tag="${escapeAttr(g.tag)}"
            data-body="${escapeAttr(g.body)}"
            data-img="${escapeAttr(imgSrc)}"
          >
            <img src="${imgSrc}" alt="${escapeAttr(g.title)}" />
            <div class="guide-card-overlay">
              <span class="guide-card-tag">${g.tag}</span>
              <h3>${g.title}</h3>
              <p>${g.desc}</p>
            </div>
          </button>`;
        })
        .join('');
    }
  }

  function renderFacts() {
    const track = document.getElementById('facts-track');
    if (!track) return;

    track.innerHTML = DATA.facts
      .map((f) => {
        const countAttr = f.countTo
          ? `data-count-to="${f.countTo}"${f.suffix ? ` data-suffix="${escapeAttr(f.suffix)}"` : ''}`
          : '';
        return `
        <article class="fact-card reveal" data-reveal data-fact-card tabindex="0" role="button">
          <div>
            <div class="fact-top">
              <span class="fact-chip">${f.chip}</span>
              <span class="fact-toggle-icon" aria-hidden="true">+</span>
            </div>
            <div class="fact-stat" ${countAttr}>${f.stat}</div>
            <h3 class="fact-title">${f.title}</h3>
            <p class="fact-summary">${f.summary}</p>
            <div class="fact-detail" data-fact-detail>
              <div class="fact-detail-inner">
                ${f.detail}
                <span class="fact-source">${f.source}</span>
              </div>
            </div>
          </div>
          <div class="fact-hint">Ketuk untuk membuka detail</div>
        </article>`;
      })
      .join('');
  }

  function renderCardList(targetId, items, cardClass, isEco = false) {
    const grid = document.getElementById(targetId);
    if (!grid) return;

    grid.innerHTML = items
      .map((item) => {
        const imgSrc = getImg(item);
        return `
        <article class="${cardClass} reveal" data-reveal data-category="${escapeAttr(item.category)}" data-tilt>
          <div class="card-media">
            <img src="${imgSrc}" alt="${escapeAttr(item.title)}" />
            <span class="card-badge${isEco ? ' card-badge-eco' : ''}">${item.badge}</span>
          </div>
          <div class="card-body">
            <span class="card-meta">${item.meta}</span>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-excerpt">${item.excerpt}</p>
            <button
              type="button"
              class="card-action"
              data-modal-open
              data-title="${escapeAttr(item.title)}"
              data-tag="${escapeAttr(item.badge)}"
              data-body="${escapeAttr(item.body)}"
              data-img="${escapeAttr(imgSrc)}"
            >
              Baca selengkapnya <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>`;
      })
      .join('');
  }

  /* ==========================================================================
   * EKSPOR HOOK UNTUK js/script.js
   * ========================================================================== */
  window.JEJAK_DATA = {
    ...DATA,
    onReady() {
      renderHeroSlides();
      bindHeroRoleToggle();
      renderIntroAndPillars();
      renderSpotlight();
      renderEthicsAndGuides();
      renderFacts();
      renderCardList('jurnal-grid', DATA.journals, 'journal-card', false);
      renderCardList('aksi-grid', DATA.actions, 'aksi-card', true);
    },
  };
})();
