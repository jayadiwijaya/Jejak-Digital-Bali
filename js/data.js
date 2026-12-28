/* =========================================================
   JEJAKLESTARI BALI — DATA TERSTRUKTUR (SINGLE SOURCE OF TRUTH)
   Tip: Jika foto asli sudah ada di folder assets/images/,
   isi properti "image" misalnya: "assets/images/penglipuran.jpg"
========================================================= */

// Generator ilustrasi SVG lokal (agar website langsung estetik tanpa error 404)
function createArtURI(variant) {
  const scenes = {
    hero: `
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000' preserveAspectRatio='xMidYMid slice'>
        <defs>
          <linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stop-color='#d8e3d6'/>
            <stop offset='48%' stop-color='#f2ede0'/>
            <stop offset='100%' stop-color='#b5c4b1'/>
          </linearGradient>
        </defs>
        <rect width='800' height='1000' fill='url(#sky)'/>
        <circle cx='400' cy='290' r='115' fill='#fff8e8' opacity='0.88'/>
        <path d='M0 440 Q210 340 430 410 T800 370 L800 1000 L0 1000Z' fill='#8ea08b'/>
        <path d='M0 530 Q180 430 410 500 T800 470 L800 1000 L0 1000Z' fill='#6d816d'/>
        <path d='M0 620 Q230 530 450 610 T800 580 L800 1000 L0 1000Z' fill='#526653'/>
        <path d='M0 715 Q260 635 500 715 T800 680 L800 1000 L0 1000Z' fill='#3e5140'/>
        <path d='M0 820 Q220 755 460 830 T800 790 L800 1000 L0 1000Z' fill='#2d3d30'/>
        <g fill='none' stroke='#e7d9be' stroke-width='2' opacity='0.52'>
          <path d='M60 560 Q220 495 410 545 T760 515'/>
          <path d='M40 660 Q240 595 460 660 T770 625'/>
          <path d='M30 760 Q260 700 490 765 T780 735'/>
        </g>
        <g fill='#2d3d30' opacity='0.65'>
          <path d='M388 418 h24 l-3 -22 h-18 z'/>
          <path d='M393 396 h14 l-2 -14 h-10 z'/>
          <path d='M397 382 h6 l-1 -12 h-4 z'/>
        </g>
      </svg>`,
    pura: `
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' preserveAspectRatio='xMidYMid slice'>
        <rect width='800' height='500' fill='#e8ede5'/>
        <circle cx='400' cy='210' r='135' fill='#f8f3e7'/>
        <path d='M0 370 Q240 325 400 355 T800 345 L800 500 L0 500Z' fill='#6d806e'/>
        <g fill='#344637'>
          <path d='M300 360 L376 360 L376 195 L350 185 L368 155 L344 150 L358 118 L334 118 L322 150 L300 220 Z'/>
          <path d='M500 360 L424 360 L424 195 L450 185 L432 155 L456 150 L442 118 L466 118 L478 150 L500 220 Z'/>
        </g>
        <g fill='#b89f72' opacity='0.8'>
          <circle cx='215' cy='140' r='6'/><circle cx='585' cy='160' r='5'/><circle cx='400' cy='90' r='4'/>
        </g>
        <path d='M345 430 L455 430 L480 500 L320 500Z' fill='#d6cbb7' opacity='0.5'/>
      </svg>`,
    zerowaste: `
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' preserveAspectRatio='xMidYMid slice'>
        <rect width='800' height='500' fill='#f2eee5'/>
        <circle cx='400' cy='250' r='175' fill='#e1e8de'/>
        <rect x='295' y='155' width='78' height='195' rx='22' fill='#5f7161'/>
        <rect x='308' y='125' width='52' height='32' rx='8' fill='#b89f72'/>
        <rect x='408' y='210' width='125' height='140' rx='18' fill='#d8ceb8' stroke='#7f8c7d' stroke-width='4'/>
        <path d='M436 210 C436 155 505 155 505 210' fill='none' stroke='#7f8c7d' stroke-width='6'/>
        <path d='M250 350 Q210 280 265 235 Q292 290 250 350Z' fill='#7b9079'/>
        <path d='M560 340 Q610 275 560 225 Q530 285 560 340Z' fill='#8ca189'/>
      </svg>`,
    sampah: `
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' preserveAspectRatio='xMidYMid slice'>
        <rect width='800' height='500' fill='#e5ece4'/>
        <rect x='185' y='150' width='118' height='215' rx='18' fill='#5f7161'/>
        <rect x='341' y='150' width='118' height='215' rx='18' fill='#b89f72'/>
        <rect x='497' y='150' width='118' height='215' rx='18' fill='#7a827b'/>
        <rect x='172' y='132' width='144' height='26' rx='10' fill='#465648'/>
        <rect x='328' y='132' width='144' height='26' rx='10' fill='#9b8359'/>
        <rect x='484' y='132' width='144' height='26' rx='10' fill='#5f6660'/>
        <circle cx='244' cy='258' r='28' fill='#ffffff' opacity='0.24'/>
        <circle cx='400' cy='258' r='28' fill='#ffffff' opacity='0.24'/>
        <circle cx='556' cy='258' r='28' fill='#ffffff' opacity='0.24'/>
        <text x='244' y='406' text-anchor='middle' font-family='sans-serif' font-size='20' font-weight='600' fill='#3e4e40'>ORGANIK</text>
        <text x='400' y='406' text-anchor='middle' font-family='sans-serif' font-size='20' font-weight='600' fill='#7d6844'>DAUR ULANG</text>
        <text x='556' y='406' text-anchor='middle' font-family='sans-serif' font-size='20' font-weight='600' fill='#4f5650'>RESIDU</text>
      </svg>`,
    tegalalang: `
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' preserveAspectRatio='xMidYMid slice'>
        <rect width='800' height='500' fill='#dfe8dc'/>
        <circle cx='620' cy='115' r='68' fill='#f8eed8'/>
        <path d='M0 240 Q220 155 460 225 T800 190 L800 500 L0 500Z' fill='#8ca188'/>
        <path d='M0 300 Q200 225 430 295 T800 255 L800 500 L0 500Z' fill='#6d846b'/>
        <path d='M0 360 Q240 295 480 365 T800 325 L800 500 L0 500Z' fill='#526b53'/>
        <path d='M0 420 Q230 370 480 430 T800 395 L800 500 L0 500Z' fill='#3c523e'/>
        <g fill='none' stroke='#f3ead6' stroke-width='2.5' opacity='0.5'>
          <path d='M20 315 Q210 255 430 315 T790 280'/>
          <path d='M20 378 Q240 322 480 382 T790 348'/>
        </g>
      </svg>`,
    regulasi: `
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' preserveAspectRatio='xMidYMid slice'>
        <rect width='800' height='500' fill='#f4f0e7'/>
        <rect x='255' y='88' width='290' height='324' rx='18' fill='#ffffff' stroke='#d8d2c5' stroke-width='3'/>
        <line x1='300' y1='165' x2='500' y2='165' stroke='#5f7161' stroke-width='8' stroke-linecap='round'/>
        <line x1='300' y1='210' x2='500' y2='210' stroke='#c8d2c6' stroke-width='6' stroke-linecap='round'/>
        <line x1='300' y1='246' x2='465' y2='246' stroke='#c8d2c6' stroke-width='6' stroke-linecap='round'/>
        <line x1='300' y1='282' x2='485' y2='282' stroke='#c8d2c6' stroke-width='6' stroke-linecap='round'/>
        <circle cx='495' cy='342' r='34' fill='#b89f72' opacity='0.9'/>
        <path d='M482 342 l9 9 18 -19' fill='none' stroke='#ffffff' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/>
      </svg>`,
    penglipuran: `
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' preserveAspectRatio='xMidYMid slice'>
        <rect width='800' height='500' fill='#e4ebe1'/>
        <path d='M365 180 L435 180 L590 500 L210 500Z' fill='#d5cbb8'/>
        <g fill='#4c604e'>
          <path d='M0 500 L0 190 L280 280 L210 500Z'/>
          <path d='M800 500 L800 190 L520 280 L590 500Z'/>
        </g>
        <g fill='#799177'>
          <rect x='110' y='110' width='90' height='155' rx='45'/>
          <rect x='600' y='110' width='90' height='155' rx='45'/>
          <rect x='235' y='140' width='65' height='135' rx='32'/>
          <rect x='500' y='140' width='65' height='135' rx='32'/>
        </g>
        <line x1='400' y1='200' x2='400' y2='500' stroke='#f7f3eb' stroke-width='3' opacity='0.5' stroke-dasharray='10 12'/>
      </svg>`,
    pantai: `
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' preserveAspectRatio='xMidYMid slice'>
        <rect width='800' height='500' fill='#dce7e2'/>
        <circle cx='400' cy='190' r='74' fill='#fbf2dc'/>
        <path d='M0 280 Q200 250 400 280 T800 270 L800 500 L0 500Z' fill='#6d9088'/>
        <path d='M0 335 Q200 305 400 338 T800 326 L800 500 L0 500Z' fill='#4e736b'/>
        <path d='M0 400 Q220 375 440 405 T800 390 L800 500 L0 500Z' fill='#e3d8c4'/>
        <path d='M40 315 Q200 295 360 318' fill='none' stroke='#f5f2ea' stroke-width='3' opacity='0.65'/>
        <path d='M430 355 Q590 338 750 358' fill='none' stroke='#f5f2ea' stroke-width='3' opacity='0.55'/>
      </svg>`
  };

  const svg = scenes[variant] || scenes.hero;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg.trim());
}

const SITE_CONFIG = {
  // Isi path foto asli di assets/images/ jika sudah tersedia, contoh: "assets/images/hero-bali.jpg"
  heroImage: "",
  heroFallback: createArtURI("hero"),
  coverImage: "",
  coverFallback: createArtURI("hero")
};

const PILLARS_DATA = [
  {
    id: "budaya",
    category: "Ruang Sakral & Budaya",
    title: "Ruang Sakral & Budaya",
    description: "Pahami etika berpakaian, batas area suci pura, serta sikap sopan saat upacara adat berlangsung.",
    icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 9h16L12 3Z"/><path d="M6 9v10"/><path d="M18 9v10"/><path d="M10 19v-5h4v5"/><path d="M3 19h18"/></svg>`
  },
  {
    id: "zerowaste",
    category: "Wisata Minim Plastik",
    title: "Wisata Minim Plastik",
    description: "Tips membawa tumbler, tas kain, dan perlengkapan isi ulang sesuai aturan pengurangan plastik di Bali.",
    icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.79 1.79 0 0 0 0-1.79l-1.5-2.6"/><path d="m14 9.5-2-3.5-2 3.5"/><path d="M12 6v6"/></svg>`
  },
  {
    id: "ekonomi",
    category: "Sampah & Alam",
    title: "Alam & Aksi 3R",
    description: "Kenali pemilahan sampah berbasis sumber dan dukung kegiatan konservasi berbasis komunitas desa.",
    icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
  }
];

const TIMELINE_DATA = [
  {
    step: "01",
    phase: "Sebelum Berangkat",
    title: "Siapkan Perlengkapan Ramah Lingkungan",
    description: "Masukkan tumbler isi ulang, tas kain lipat, pakaian sopan penutup bahu & lutut, serta catat aturan dasar destinasi yang akan dikunjungi."
  },
  {
    step: "02",
    phase: "Saat Tiba di Bali",
    title: "Gunakan Transportasi & Transaksi Tertib",
    description: "Utamakan pembayaran dengan Rupiah atau QRIS, gunakan jasa pemandu berlisensi saat menjelajah kawasan adat, dan patuhi aturan lalu lintas lokal."
  },
  {
    step: "03",
    phase: "Di Destinasi Wisata",
    title: "Jaga Kebersihan & Kesakralan Ruang",
    description: "Ikuti jalur pejalan kaki yang tersedia, hindari menginjak canang sari, pilah sampah ke tempat yang sesuai, dan minta izin sebelum memotret warga."
  },
  {
    step: "04",
    phase: "Sebelum Pulang",
    title: "Tinggalkan Dampak Ekonomi Positif",
    description: "Belanjakan oleh-oleh langsung dari pengrajin atau UMKM lokal, tulis ulasan jujur, dan bagikan kebiasaan baik perjalanan Anda."
  }
];

const DESTINATIONS_DATA = [
  {
    id: "penglipuran",
    name: "Desa Wisata Penglipuran",
    area: "Kabupaten Bangli",
    badge: "Desa Budaya",
    description: "Desa adat dengan tata ruang Tri Hita Karana yang terkenal bersih, tertata simetris, serta memiliki hutan bambu lestari.",
    dressCode: "Pakaian sopan; kamen & selendang untuk area pura",
    bestTime: "Pukul 07.30–10.00 WITA",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Desa+Wisata+Penglipuran+Bangli+Bali",
    image: "",
    fallbackArt: createArtURI("penglipuran")
  },
  {
    id: "tegalalang",
    name: "Banjar Tengah, Tegalalang",
    area: "Kabupaten Gianyar",
    badge: "Aksi 3R & Sawah",
    description: "Kawasan perdesaan bernuansa terasering hijau yang menjadi lokasi kegiatan edukasi pengelolaan sampah, tempat sampah daur ulang, dan upcycle plastik.",
    dressCode: "Kasual sopan & alas kaki anti selip",
    bestTime: "Pukul 07.00–09.30 WITA",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tegalalang+Gianyar+Bali",
    image: "",
    fallbackArt: createArtURI("tegalalang")
  },
  {
    id: "jatiluwih",
    name: "Subak Jatiluwih",
    area: "Kabupaten Tabanan",
    badge: "Warisan Alam",
    description: "Lanskap sawah terasering berbasis sistem irigasi tradisional Subak yang menekankan harmoni manusia, alam, dan spiritual.",
    dressCode: "Pakaian ringan nyaman & botol minum isi ulang",
    bestTime: "Pukul 06.30–09.00 WITA",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jatiluwih+Rice+Terraces+Tabanan+Bali",
    image: "",
    fallbackArt: createArtURI("hero")
  },
  {
    id: "sanur",
    name: "Pesisir Sanur",
    area: "Kota Denpasar",
    badge: "Wisata Pesisir",
    description: "Jalur pejalan kaki dan sepeda tepi pantai yang ramah keluarga, cocok untuk menikmati matahari terbit dengan prinsip wisata minim sampah.",
    dressCode: "Kasual pantai & tabir surya ramah terumbu karang",
    bestTime: "Pukul 05.45–08.00 WITA",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Sanur+Denpasar+Bali",
    image: "",
    fallbackArt: createArtURI("pantai")
  }
];

const CATEGORIES = [
  "Semua",
  "Ruang Sakral & Budaya",
  "Wisata Minim Plastik",
  "Sampah & Alam",
  "Regulasi"
];

const ARTICLES_DATA = [
  {
    id: "tri-hita-karana",
    title: "Mengenal Tri Hita Karana: 3 Prinsip Wisata Beretika di Bali",
    category: "Ruang Sakral & Budaya",
    readTime: "3 menit baca",
    tag: "Wajib Dibaca",
    source: "Filosofi Budaya Bali & Panduan Etika Wisatawan",
    excerpt: "Tiga prinsip harmoni masyarakat Bali yang bisa diterapkan wisatawan agar perjalanan terasa lebih bermakna sekaligus menghormati tuan rumah.",
    image: "",
    fallbackArt: createArtURI("pura"),
    bodyHtml: `
      <p>Berkunjung ke Bali selalu terasa berbeda karena alam dan kehidupan spiritual berjalan berdampingan setiap hari. Fondasi dari keseharian tersebut dikenal sebagai <strong>Tri Hita Karana</strong>, yaitu tiga penyebab kebahagiaan melalui keseimbangan hubungan.</p>
      <h4>1. Parahyangan (Harmoni dengan Tuhan)</h4>
      <p>Wujudkan dengan menghormati pura, pelinggih, dan sarana upacara seperti <em>canang sari</em>. Perhatikan posisi berjalan, hindari membuat keributan di area ibadah, dan kenakan pakaian adat yang sopan.</p>
      <h4>2. Pawongan (Harmoni dengan Sesama)</h4>
      <p>Sapa warga desa dengan ramah, hormati ruang pribadi saat memotret, dan utamakan membeli makanan atau kerajinan dari pelaku usaha lokal agar manfaat ekonomi dirasakan langsung oleh masyarakat.</p>
      <h4>3. Palemahan (Harmoni dengan Alam)</h4>
      <p>Jaga jalur trekking, pantai, serta sawah agar bebas dari sampah plastik sekali pakai. Membawa pulang kembali sampah sendiri adalah bentuk penghargaan paling sederhana.</p>
      <div class="modal-callout"><strong>Inti Praktis:</strong> Sebelum mengambil keputusan saat liburan, tanyakan pada diri sendiri—apakah tindakan ini menghormati tempat suci, warga lokal, dan alam sekitar?</div>
    `
  },
  {
    id: "etika-masuk-pura",
    title: "Do's & Don'ts Saat Masuk Pura dan Upacara Adat",
    category: "Ruang Sakral & Budaya",
    readTime: "4 menit baca",
    tag: "Panduan Cepat",
    source: "SE Gubernur Bali Nomor 7 Tahun 2025",
    excerpt: "Panduan berpakaian sopan, batas area suci Utamaning dan Madyaning Mandala, serta etika berfoto yang aman di lingkungan pura.",
    image: "",
    fallbackArt: createArtURI("pura"),
    bodyHtml: `
      <p>Pura bukan sekadar objek foto, melainkan tempat ibadah aktif bagi umat Hindu di Bali. Memahami batasan sejak awal membuat kunjungan tetap tenang bagi wisatawan maupun pemedek (jemaah).</p>
      <h4>Yang Dianjurkan (Do's)</h4>
      <ul>
        <li>Kenakan pakaian sopan serta <strong>kamen</strong> (kain) dan <strong>selendang</strong> yang diikat rapi di pinggang.</li>
        <li>Berbicara dengan suara tenang dan beri jalan kepada warga yang sedang membawa banten atau beribadah.</li>
        <li>Tanyakan terlebih dahulu kepada petugas atau pemandu lokal sebelum mengambil gambar di area khusus.</li>
      </ul>
      <h4>Yang Harus Dihindari (Don'ts)</h4>
      <ul>
        <li>Tidak memasuki area suci <strong>Utamaning Mandala</strong> dan <strong>Madyaning Mandala</strong> kecuali untuk tujuan beribadah dengan pakaian adat Bali serta tidak sedang menstruasi.</li>
        <li>Tidak memanjat bangunan suci maupun pohon yang dianggap sakral untuk kepentingan konten foto atau video.</li>
        <li>Tidak menggunakan kata kasar atau mengganggu jalannya prosesi upacara keagamaan.</li>
      </ul>
    `
  },
  {
    id: "minim-plastik",
    title: "Checklist Liburan Tanpa Plastik Sekali Pakai di Bali",
    category: "Wisata Minim Plastik",
    readTime: "3 menit baca",
    tag: "Tips Praktis",
    source: "Pergub Bali No. 97 Tahun 2018 & SE Gubernur Bali No. 2 Tahun 2025",
    excerpt: "Mulai dari tumbler hingga tas kain lipat—langkah ringan untuk mendukung pembatasan plastik sekali pakai di seluruh destinasi Bali.",
    image: "",
    fallbackArt: createArtURI("zerowaste"),
    bodyHtml: `
      <p>Sejak pemberlakuan <strong>Pergub Bali Nomor 97 Tahun 2018</strong> yang diperkuat melalui <strong>SE Gubernur Bali Nomor 2 Tahun 2025</strong> (efektif 3 Februari 2025), pembatasan kantong plastik, sedotan plastik, dan styrofoam menjadi bagian penting dalam menjaga ekosistem pulau.</p>
      <h4>Perlengkapan Wajib di Tas Wisata</h4>
      <ol>
        <li><strong>Tumbler isi ulang:</strong> Pilih botol stainless atau bebas BPA agar mudah diisi ulang di penginapan atau kafe ramah lingkungan.</li>
        <li><strong>Tas kain lipat:</strong> Selalu berguna saat belanja oleh-oleh, buah lokal, atau perlengkapan harian tanpa meminta kantong kresek.</li>
        <li><strong>Alat makan & sedotan guna ulang:</strong> Ringkas dan sangat membantu saat membeli kuliner lokal di pasar malam atau tepi pantai.</li>
      </ol>
      <div class="modal-callout"><strong>Dampak Nyata:</strong> Satu wisatawan yang mengganti 3 botol plastik per hari selama 4 hari liburan sudah mengurangi 12 sampah botol dari jalur limbah Bali.</div>
    `
  },
  {
    id: "pilah-sampah-3-jenis",
    title: "Cara Pilah 3 Jenis Sampah di Destinasi Wisata",
    category: "Sampah & Alam",
    readTime: "3 menit baca",
    tag: "Edukasi 3R",
    source: "SE Gubernur Bali Nomor 09 Tahun 2025 (Gerakan Bali Bersih Sampah)",
    excerpt: "Mengenal pemilahan organik, anorganik daur ulang, dan residu sesuai gerakan pengelolaan sampah berbasis sumber di Bali.",
    image: "",
    fallbackArt: createArtURI("sampah"),
    bodyHtml: `
      <p>Pemilahan dari sumber adalah langkah paling penting dalam <strong>SE Gubernur Bali Nomor 09 Tahun 2025</strong> tentang <em>Gerakan Bali Bersih Sampah</em>, yang mendorong pengelolaan sampah terpilah mulai 1 Januari 2026.</p>
      <h4>3 Kategori Utama</h4>
      <ul>
        <li><strong>Organik:</strong> Sisa makanan, kulit buah, daun kering, dan sisa sarana upacara alami. Dapat diolah menjadi kompos.</li>
        <li><strong>Anorganik Daur Ulang:</strong> Botol plastik bersih, kaleng minuman, kertas kering, dan kardus. Pastikan tidak bercampur sisa kuah agar mudah didaur ulang.</li>
        <li><strong>Residu:</strong> Tisu basah, popok, puntung rokok, atau kemasan berlapis yang tidak dapat dikompos maupun didaur ulang.</li>
      </ul>
      <p>Jika di sebuah titik alam belum tersedia tempat sampah terpilah, simpan sampah sementara dalam kantong kecil di tas Anda lalu buang saat menemukan fasilitas yang sesuai.</p>
    `
  },
  {
    id: "aksi-nyata-tegalalang",
    title: "Aksi Nyata 3R di Banjar Tengah, Desa Tegalalang",
    category: "Sampah & Alam",
    readTime: "4 menit baca",
    tag: "Studi Lapangan",
    source: "Dokumentasi Program AKSOSMA 2026 — Gianyar, Bali",
    excerpt: "Cerita kolaborasi mahasiswa dan warga dalam survei pembuangan sampah, pembuatan tempat sampah daur ulang, serta kerajinan upcycle plastik.",
    image: "",
    fallbackArt: createArtURI("tegalalang"),
    bodyHtml: `
      <p>Sebagai bagian dari kegiatan pengabdian masyarakat <strong>Aksi Sosial Mahasiswa (AKSOSMA) 2026</strong> di Banjar Tengah, Desa Tegalalang, Kabupaten Gianyar, prinsip <em>Green Tourism</em> diterjemahkan langsung ke dalam aksi nyata bersama warga.</p>
      <h4>Rangkaian Kegiatan Utama</h4>
      <ul>
        <li><strong>Survei & Aksi Bersih Lingkungan:</strong> Pemetaan kebiasaan pembuangan sampah setempat dilanjutkan kegiatan bersih-bersih bersama.</li>
        <li><strong>Tempat Sampah Daur Ulang:</strong> Pembuatan tempat sampah memanfaatkan kayu, kawat ram, dan kemasan bekas untuk mendorong pemilahan sampah harian.</li>
        <li><strong>Kerajinan Upcycle:</strong> Pemanfaatan plastik bekas menjadi pot tanaman, dekorasi dinding, dan wadah penyimpanan bernilai guna.</li>
        <li><strong>Edukasi Digital 3R:</strong> Pembuatan materi video edukasi <em>Reduce, Reuse, Recycle</em> untuk memperkuat kesadaran jangka panjang.</li>
      </ul>
      <div class="modal-callout"><strong>Tip Penulis:</strong> Saat presentasi proyek, kamu bisa mengganti ilustrasi artikel ini dengan foto dokumentasi asli dari kegiatan AKSOSMA 2026 di folder <code>assets/images/</code>.</div>
    `
  },
  {
    id: "regulasi-wisatawan-bali",
    title: "Ringkasan Aturan Resmi Wisatawan Bali (SE No. 7 Tahun 2025)",
    category: "Regulasi",
    readTime: "3 menit baca",
    tag: "Info Resmi",
    source: "SE Gubernur Bali Nomor 7 Tahun 2025 & Portal Love Bali",
    excerpt: "Rangkuman singkat kewajiban pembayaran pungutan wisatawan asing, transaksi Rupiah/QRIS, penggunaan pemandu berlisensi, dan kanal laporan.",
    image: "",
    fallbackArt: createArtURI("regulasi"),
    bodyHtml: `
      <p>Untuk menjaga kualitas pariwisata budaya sekaligus melindungi lingkungan, Pemerintah Provinsi Bali menerbitkan tatanan perilaku bagi wisatawan asing melalui <strong>SE Gubernur Bali Nomor 7 Tahun 2025</strong>.</p>
      <h4>Poin-Poin Utama</h4>
      <ul>
        <li><strong>Pungutan Wisatawan Asing:</strong> Sebesar <strong>Rp150.000</strong> melalui situs resmi <code>lovebali.baliprov.go.id</code> sebelum atau selama kunjungan di Bali.</li>
        <li><strong>Transaksi Resmi:</strong> Gunakan mata uang Rupiah, kode QR standar Indonesia (QRIS), atau sarana pembayaran resmi lainnya.</li>
        <li><strong>Pemandu Wisata Berlisensi:</strong> Disarankan saat mengunjungi daya tarik wisata alam maupun adat untuk memahami konteks budaya secara akurat.</li>
        <li><strong>Kanal Pelaporan Pelanggaran:</strong> Masyarakat maupun wisatawan dapat menghubungi layanan <strong>WhatsApp Siaga</strong> di nomor <strong>081-287-590-999</strong>.</li>
      </ul>
    `
  }
];

const UMKM_DATA = [
  {
    id: "wa-siaga",
    type: "Layanan Resmi Pemprov Bali",
    title: "WhatsApp Siaga Wisata",
    description: "Kanal resmi pelaporan pelanggaran aturan dan perilaku wisatawan di Bali sesuai SE Gubernur Bali No. 7 Tahun 2025.",
    value: "081-287-590-999",
    copyLabel: "Salin Nomor",
    linkLabel: "Buka WhatsApp",
    linkUrl: "https://wa.me/6281287590999"
  },
  {
    id: "love-bali",
    type: "Portal Resmi Pemprov Bali",
    title: "Pungutan Wisatawan Asing",
    description: "Laman resmi kontribusi pelestarian budaya dan alam Bali sebesar Rp150.000 bagi wisatawan mancanegara.",
    value: "https://lovebali.baliprov.go.id",
    copyLabel: "Salin Tautan",
    linkLabel: "Kunjungi Portal",
    linkUrl: "https://lovebali.baliprov.go.id"
  },
  {
    id: "umkm-upcycle",
    type: "Contoh Data Demo • Komunitas",
    title: "Kreasi Upcycle Banjar Tengah",
    description: "Contoh profil komunitas pengolah plastik bekas menjadi pot tanaman, hiasan dinding, dan wadah serbaguna.",
    value: "Banjar Tengah, Tegalalang, Gianyar",
    copyLabel: "Salin Lokasi",
    linkLabel: "Lihat di Maps",
    linkUrl: "https://www.google.com/maps/search/?api=1&query=Banjar+Tengah+Tegalalang+Gianyar"
  },
  {
    id: "umkm-anyam",
    type: "Contoh Data Demo • UMKM Lokal",
    title: "Karya Anyaman & Kopi Desa",
    description: "Contoh kartu mitra lokal ramah lingkungan (tanpa sedotan plastik) untuk menampilkan potensi ekonomi warga desa wisata.",
    value: "Desa Wisata Bali (Isi kontak mitra)",
    copyLabel: "Salin Info",
    linkLabel: "Cari Inspirasi",
    linkUrl: "https://www.google.com/maps/search/?api=1&query=UMKM+Kerajinan+Bambu+Bali"
  }
];

const CHECKLIST_DATA = [
  {
    id: "chk-tumbler",
    title: "Membawa tumbler minum isi ulang",
    sub: "Mengurangi pembelian botol plastik sekali pakai selama di perjalanan."
  },
  {
    id: "chk-tote",
    title: "Menyiapkan tas kain lipat",
    sub: "Dipakai saat membeli oleh-oleh, buah, atau belanja di pasar lokal."
  },
  {
    id: "chk-dress",
    title: "Membawa pakaian sopan & selendang",
    sub: "Siap berkunjung ke pura dan kawasan desa adat dengan hormat."
  },
  {
    id: "chk-sort",
    title: "Memilah sampah menjadi 3 jenis",
    sub: "Pisahkan organik, anorganik daur ulang, dan residu sesuai petunjuk."
  },
  {
    id: "chk-umkm",
    title: "Mendukung pelaku UMKM lokal",
    sub: "Belanja kerajinan atau kuliner langsung dari masyarakat sekitar."
  },
  {
    id: "chk-rules",
    title: "Mengetahui aturan & nomor penting Bali",
    sub: "Hormati area sakral dan simpan layanan WhatsApp Siaga jika diperlukan."
  }
];

const DEFAULT_NOTES = [
  {
    id: "seed-1",
    name: "Putu Adi",
    place: "Gianyar",
    tag: "Minim Plastik",
    message: "Bawa tumbler 1 liter dari penginapan sangat membantu saat keliling sawah Tegalalang, jadi hemat sekaligus bebas sampah botol.",
    date: "2026",
    isUser: false
  },
  {
    id: "seed-2",
    name: "Nadia Putri",
    place: "Surabaya",
    tag: "Etika Pura",
    message: "Selalu tanyakan ke petugas sebelum masuk area pura dan perhatikan langkah kaki supaya tidak menginjak canang sari di jalan.",
    date: "2026",
    isUser: false
  },
  {
    id: "seed-3",
    name: "Made Raka",
    place: "Bangli",
    tag: "Dukung Lokal",
    message: "Cicipi kopi dan jajanan pasar di desa wisata—rasanya autentik dan langsung membantu perputaran ekonomi warga lokal.",
    date: "2026",
    isUser: false
  }
];
