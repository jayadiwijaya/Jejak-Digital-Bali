/* =========================================================
   JEJAKLESTARI BALI — DATA INFOGRAFIS & EDITORIAL
========================================================= */

function createFallbackArt(titleText = "Bali") {
  const safeTitle = titleText.replace(/[<>&"']/g, "");
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' preserveAspectRatio='xMidYMid slice'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#061428'/>
          <stop offset='55%' stop-color='#13315c'/>
          <stop offset='100%' stop-color='#2563eb'/>
        </linearGradient>
      </defs>
      <rect width='800' height='500' fill='url(#g)'/>
      <circle cx='650' cy='110' r='140' fill='#38bdf8' opacity='0.18'/>
      <circle cx='160' cy='410' r='180' fill='#ffffff' opacity='0.06'/>
      <path d='M0 360 Q220 270 430 340 T800 300 L800 500 L0 500Z' fill='#0a1e38' opacity='0.55'/>
      <path d='M0 415 Q260 355 500 420 T800 385 L800 500 L0 500Z' fill='#040d1b' opacity='0.68'/>
      <text x='400' y='246' text-anchor='middle' font-family='sans-serif' font-size='34' font-weight='700' fill='#ffffff' opacity='0.92'>${safeTitle}</text>
      <text x='400' y='282' text-anchor='middle' font-family='sans-serif' font-size='15' fill='#bae6fd' opacity='0.85'>JejakLestari Bali</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg.trim());
}

const HERO_SLIDES = [
  {
    label: "Subak Ceking, Tegalalang",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tegalalang_Rice_Terrace_-_Subak_Ceking_on_Bali_41.jpg?width=1200",
    fallback: createFallbackArt("Subak Ceking, Tegalalang")
  },
  {
    label: "Desa Wisata Penglipuran, Bangli",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Penglipuran_Village_walkpath_2.jpg?width=1200",
    fallback: createFallbackArt("Desa Penglipuran")
  },
  {
    label: "Subak Jatiluwih, Tabanan",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bali-_Jatiluwih_rice_terraces_-_50281829296.jpg?width=1200",
    fallback: createFallbackArt("Subak Jatiluwih")
  },
  {
    label: "Pesisir Sanur, Denpasar",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sanur_Beach,_Bali.jpg?width=1200",
    fallback: createFallbackArt("Pesisir Sanur")
  },
  {
    label: "Pura Ulun Danu Bratan, Bedugul",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pura_Ulun_Danu_Bratan,_Bedugul,_Bali.jpg?width=1200",
    fallback: createFallbackArt("Ulun Danu Bratan")
  }
];

const HARMONY_DATA = [
  {
    num: "01",
    title: "Parahyangan",
    summary: "Harmoni manusia dengan Tuhan, pura, dan seluruh ruang sakral di Bali.",
    backLabel: "Penerapan Utama",
    backTitle: "Menghormati Ruang Suci",
    tips: [
      "Pakai kamen & selendang di area pura",
      "Hindari menginjak canang sari",
      "Jaga ketenangan saat upacara adat"
    ]
  },
  {
    num: "02",
    title: "Pawongan",
    summary: "Harmoni antar sesama manusia, sopan santun dengan warga, dan ekonomi lokal.",
    backLabel: "Penerapan Utama",
    backTitle: "Menghargai Tuan Rumah",
    tips: [
      "Minta izin sebelum memotret warga",
      "Belanja langsung dari UMKM desa wisata",
      "Gunakan pemandu wisata berlisensi"
    ]
  },
  {
    num: "03",
    title: "Palemahan",
    summary: "Harmoni manusia dengan lingkungan alam sawah, pesisir, dan hutan.",
    backLabel: "Penerapan Utama",
    backTitle: "Merawat Ekosistem Bali",
    tips: [
      "Bawa tumbler & tas kain lipat",
      "Pilah sampah ke 3 kategori utama",
      "Tetap di jalur pejalan kaki tersedia"
    ]
  }
];

const PILLARS_DATA = [
  {
    id: "budaya",
    category: "Ruang Sakral & Budaya",
    title: "Ruang Sakral & Budaya",
    description: "Pahami etika berpakaian, batas area suci pura, serta sikap sopan saat upacara adat.",
    icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 9h16L12 3Z"/><path d="M6 9v10"/><path d="M18 9v10"/><path d="M10 19v-5h4v5"/><path d="M3 19h18"/></svg>`
  },
  {
    id: "zerowaste",
    category: "Wisata Minim Plastik",
    title: "Wisata Minim Plastik",
    description: "Gunakan tumbler, tas kain, dan peralatan guna ulang sesuai aturan pembatasan plastik Bali.",
    icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.79 1.79 0 0 0 0-1.79l-1.5-2.6"/><path d="m14 9.5-2-3.5-2 3.5"/><path d="M12 6v6"/></svg>`
  },
  {
    id: "ekonomi",
    category: "Sampah & Alam",
    title: "Alam & Aksi 3R",
    description: "Kenali pemilahan sampah berbasis sumber dan inisiatif konservasi komunitas desa.",
    icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
  }
];

const DESTINATIONS_DATA = [
  {
    id: "penglipuran",
    name: "Desa Wisata Penglipuran",
    area: "Kabupaten Bangli",
    badge: "Desa Budaya",
    description: "Desa adat berkonsep Tri Hita Karana dengan jalur utama bebas kendaraan bermotor serta tata ruang bersih dan simetris.",
    dressCode: "Pakaian sopan; kamen & selendang untuk area pura",
    bestTime: "Pukul 07.30–10.00 WITA",
    highlight: "Kawasan bebas kendaraan bermotor di jalan utama",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Desa+Wisata+Penglipuran+Bangli+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Penglipuran_Village_walkpath_2.jpg?width=1000",
    credit: "Foto: Wikimedia Commons",
    fallbackArt: createFallbackArt("Desa Penglipuran")
  },
  {
    id: "tegalalang",
    name: "Banjar Tengah, Tegalalang",
    area: "Kabupaten Gianyar",
    badge: "Aksi 3R & Sawah",
    description: "Kawasan perdesaan hijau bernuansa terasering yang menumbuhkan kebiasaan pilah sampah, wadah daur ulang, dan kreasi upcycle.",
    dressCode: "Kasual sopan & alas kaki anti selip",
    bestTime: "Pukul 07.00–09.30 WITA",
    highlight: "Gerakan edukasi 3R & pengelolaan sampah warga",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tegalalang+Gianyar+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rice_terraces_on_Bali_-_Tegalalang_Rice_Terrace_-_Indonesia_04.jpg?width=1000",
    credit: "Foto: Wikimedia Commons",
    fallbackArt: createFallbackArt("Tegalalang, Gianyar")
  },
  {
    id: "jatiluwih",
    name: "Subak Jatiluwih",
    area: "Kabupaten Tabanan",
    badge: "Warisan Alam",
    description: "Hamparan sawah terasering berbasis irigasi tradisional Subak yang memadukan harmoni alam, budaya, dan spiritual.",
    dressCode: "Pakaian ringan nyaman & tumbler isi ulang",
    bestTime: "Pukul 06.30–09.00 WITA",
    highlight: "Jalur trekking ramah lingkungan dengan panorama luas",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jatiluwih+Rice+Terraces+Tabanan+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bali-_Jatiluwih_rice_terraces_-_50281829296.jpg?width=1000",
    credit: "Foto: Wikimedia Commons",
    fallbackArt: createFallbackArt("Subak Jatiluwih")
  },
  {
    id: "sanur",
    name: "Pesisir Sanur",
    area: "Kota Denpasar",
    badge: "Wisata Pesisir",
    description: "Jalur jalan pagi dan sepeda tepi pantai yang nyaman bagi keluarga dengan semangat menjaga pesisir tetap bersih.",
    dressCode: "Kasual pantai & tabir surya ramah terumbu karang",
    bestTime: "Pukul 05.45–08.00 WITA",
    highlight: "Jalur pesisir tenang ramah pejalan kaki & pesepeda",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Sanur+Denpasar+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sanur_Beach,_Bali.jpg?width=1000",
    credit: "Foto: Wikimedia Commons",
    fallbackArt: createFallbackArt("Pesisir Sanur")
  },
  {
    id: "ulundanu",
    name: "Danau & Pura Ulun Danu",
    area: "Bedugul, Tabanan",
    badge: "Ruang Sakral",
    description: "Kawasan danau sejuk di dataran tinggi Bedugul yang memadukan keagungan pura tepi air dan kelestarian kawasan hulu.",
    dressCode: "Pakaian sopan hangat; kamen bila menuju area peribadatan",
    bestTime: "Pukul 07.00–09.30 WITA",
    highlight: "Menjaga ketenangan & kebersihan tepi danau hulu",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pura+Ulun+Danu+Bratan+Bedugul+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pura_Ulun_Danu_Bratan,_Bedugul,_Bali.jpg?width=1000",
    credit: "Foto: Wikimedia Commons",
    fallbackArt: createFallbackArt("Ulun Danu Bratan")
  }
];

const INFOGRAPHIC_RINGS = [
  {
    value: "Rp150rb",
    title: "Kontribusi Asing",
    desc: "Pungutan resmi via Portal Love Bali (SE No. 7/2025)",
    progress: 100,
    color: "#0b1f3b"
  },
  {
    value: "3 Jenis",
    title: "Pilah Sampah",
    desc: "Organik, daur ulang, dan residu (SE No. 09/2025)",
    progress: 75,
    color: "#1d4ed8"
  },
  {
    value: "3 Pilar",
    title: "Tri Hita Karana",
    desc: "Harmoni Tuhan, sesama manusia, dan alam",
    progress: 100,
    color: "#0284c7"
  },
  {
    value: "0 Plastik",
    title: "Sekali Pakai",
    desc: "Semangat Pergub No. 97/2018 & SE No. 2/2025",
    progress: 85,
    color: "#38bdf8"
  }
];

const DOS_DONTS_DATA = {
  "Pura & Adat": {
    dos: [
      "Kenakan kamen dan selendang rapi di pinggang saat berkunjung ke pura.",
      "Berbicara tenang dan beri jalan warga yang membawa sarana upacara.",
      "Minta izin petugas sebelum memotret area ibadah tertentu."
    ],
    donts: [
      "Memasuki Utamaning atau Madyaning Mandala tanpa tujuan ibadah adat.",
      "Memanjat bangunan suci maupun pohon sakral untuk konten foto.",
      "Menginjak atau menendang canang sari di jalan maupun pelataran."
    ]
  },
  "Minim Plastik": {
    dos: [
      "Bawa tumbler isi ulang berbahan stainless atau bebas BPA.",
      "Sediakan tas kain lipat saat berbelanja kebutuhan atau oleh-oleh.",
      "Pilih kedai atau kafe yang menyediakan air isi ulang dan sedotan alami."
    ],
    donts: [
      "Meminta kantong plastik sekali pakai untuk barang yang muat di tas.",
      "Membuang botol, sedotan, atau bungkus styrofoam sembarangan.",
      "Meninggalkan puntung rokok di area sawah, taman, maupun pasir pantai."
    ]
  },
  "Alam & 3R": {
    dos: [
      "Pisahkan sampah organik, anorganik daur ulang, dan residu.",
      "Ikuti jalur trekking dan pematang resmi agar tanaman tidak rusak.",
      "Gunakan tabir surya yang ramah ekosistem laut dan terumbu karang."
    ],
    donts: [
      "Mencabut bunga, tanaman, atau merusak sistem irigasi Subak.",
      "Meninggalkan sampah di jalur sepi tanpa fasilitas tempat sampah.",
      "Mengganggu satwa liar maupun menyentuh terumbu karang saat snorkeling."
    ]
  },
  "Aturan Resmi": {
    dos: [
      "Lakukan transaksi dengan Rupiah, QRIS, atau kanal pembayaran resmi.",
      "Gunakan pemandu wisata berlisensi untuk menjelajah kawasan adat.",
      "Simpan nomor WhatsApp Siaga (081-287-590-999) untuk keadaan darurat aturan."
    ],
    donts: [
      "Melakukan transaksi langsung menggunakan mata uang asing ilegal.",
      "Mengabaikan rambu kawasan terlarang atau petunjuk petugas adat.",
      "Menyebarkan konten yang merendahkan adat istiadat dan keyakinan lokal."
    ]
  }
};

const FACTS_DATA = [
  {
    badge: "Filosofi Lokal",
    title: "Harmoni sebagai Panduan Sehari-hari",
    text: "Tri Hita Karana bukan sekadar slogan wisata, melainkan tata nilai hidup masyarakat Bali yang mengatur keseimbangan antara spiritualitas, hubungan sosial, dan kelestarian alam."
  },
  {
    badge: "Kebijakan Plastik",
    title: "Bali Membatasi Plastik Sekali Pakai Sejak 2018",
    text: "Pergub Bali Nomor 97 Tahun 2018 diperkuat oleh SE Gubernur Bali Nomor 2 Tahun 2025 (efektif 3 Februari 2025) guna menekan penggunaan kantong kresek, sedotan plastik, dan styrofoam."
  },
  {
    badge: "Gerakan Bersih",
    title: "Pilah Sampah Dimulai dari Sumbernya",
    text: "Melalui SE Gubernur Bali Nomor 09 Tahun 2025 tentang Gerakan Bali Bersih Sampah, pemilahan dibagi tiga: organik, anorganik daur ulang, dan residu untuk pengelolaan yang lebih efektif."
  },
  {
    badge: "Tatanan Wisata",
    title: "Kontribusi Resmi Wisatawan Mancanegara",
    text: "Setiap wisatawan asing dikenakan pungutan Rp150.000 melalui portal resmi lovebali.baliprov.go.id sebagai wujud partisipasi menjaga budaya dan alam Bali."
  },
  {
    badge: "Warisan Irigasi",
    title: "Sistem Subak Menghubungkan Air dan Budaya",
    text: "Terasering seperti Jatiluwih dan Subak Ceking diatur oleh organisasi petani tradisional Subak yang membagi air secara adil berdasarkan gotong royong dan ritual adat."
  },
  {
    badge: "Dampak Kecil",
    title: "12 Botol Plastik Bisa Dihindari dalam 4 Hari",
    text: "Dengan membawa satu tumbler isi ulang dan menghindari rata-rata 3 botol minuman kemasan per hari, setiap pelancong sudah memangkas belasan limbah plastik dalam satu liburan singkat."
  }
];

const TIMELINE_DATA = [
  {
    step: "01",
    phase: "Sebelum Berangkat",
    title: "Siapkan Perlengkapan Ramah Lingkungan",
    description: "Masukkan tumbler isi ulang, tas kain lipat, dan pakaian sopan penutup bahu serta lutut.",
    extra: "Botol stainless 750–1000 ml memudahkan isi ulang air minum sepanjang hari tanpa membeli kemasan plastik."
  },
  {
    step: "02",
    phase: "Saat Tiba di Bali",
    title: "Gunakan Transportasi & Transaksi Tertib",
    description: "Utamakan pembayaran Rupiah atau QRIS, gunakan pemandu berlisensi, dan patuhi aturan lalu lintas.",
    extra: "Wisatawan mancanegara disarankan memastikan pembayaran kontribusi di lovebali.baliprov.go.id telah selesai."
  },
  {
    step: "03",
    phase: "Di Destinasi Wisata",
    title: "Jaga Kebersihan & Kesakralan Ruang",
    description: "Ikuti jalur jalan tersedia, hindari menginjak canang sari, dan pilah sampah sesuai kategorinya.",
    extra: "Bila di jalur alam belum ada tempat sampah terpilah, simpan sampah sementara di kantong kecil hingga menemukan fasilitas."
  },
  {
    step: "04",
    phase: "Sebelum Pulang",
    title: "Tinggalkan Dampak Ekonomi Positif",
    description: "Belanjakan oleh-oleh langsung dari pengrajin lokal dan bagikan cerita perjalanan positif.",
    extra: "Ulasan jujur membantu desa wisata lestari dan usaha kecil warga semakin berkembang."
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
    tag: "Wajib Baca",
    source: "Filosofi Budaya Bali & Panduan Etika Wisatawan",
    excerpt: "Tiga prinsip harmoni masyarakat Bali yang bisa diterapkan wisatawan agar perjalanan tetap menghormati budaya dan lingkungan.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Canang_sari_(46145271555).jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Canang sari, Bali)",
    fallbackArt: createFallbackArt("Tri Hita Karana"),
    bodyHtml: `
      <p>Berkunjung ke Bali selalu terasa istimewa karena alam dan kehidupan spiritual berjalan berdampingan. Landasan dari keseharian tersebut dikenal sebagai <strong>Tri Hita Karana</strong>—tiga sumber harmoni melalui keseimbangan hubungan.</p>
      <h4>1. Parahyangan (Harmoni dengan Tuhan)</h4>
      <p>Wujudkan dengan menghormati pura, pelinggih, dan sarana upacara seperti <em>canang sari</em>. Perhatikan langkah kaki, jaga ketenangan di area ibadah, dan kenakan pakaian adat yang sopan.</p>
      <h4>2. Pawongan (Harmoni dengan Sesama)</h4>
      <p>Sapa warga dengan ramah, minta izin sebelum memotret, dan utamakan membeli makanan atau kerajinan dari pelaku usaha lokal agar manfaat ekonomi langsung dirasakan masyarakat.</p>
      <h4>3. Palemahan (Harmoni dengan Alam)</h4>
      <p>Jaga jalur sawah, pantai, dan pegunungan agar bebas dari sampah plastik sekali pakai. Membawa kembali sampah sendiri adalah bentuk penghargaan sederhana bagi pulau.</p>
      <div class="modal-callout"><strong>Inti Praktis:</strong> Sebelum berfoto atau berbelanja di destinasi, pastikan tindakan tersebut tetap menghormati tempat suci, warga lokal, dan alam sekitar.</div>
    `
  },
  {
    id: "etika-masuk-pura",
    title: "Do's & Don'ts Saat Masuk Pura dan Upacara Adat",
    category: "Ruang Sakral & Budaya",
    readTime: "4 menit baca",
    tag: "Panduan Etika",
    source: "SE Gubernur Bali Nomor 7 Tahun 2025",
    excerpt: "Panduan berpakaian sopan, batas area suci Utamaning dan Madyaning Mandala, serta etika berfoto yang aman di pura.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pura_Tirta_Empul,_Bali.JPG?width=1000",
    credit: "Foto: Wikimedia Commons (Pura Tirta Empul, Bali)",
    fallbackArt: createFallbackArt("Etika Masuk Pura"),
    bodyHtml: `
      <p>Pura adalah tempat ibadah aktif bagi umat Hindu di Bali. Memahami batasan sejak awal menjaga kenyamanan bersama, baik bagi wisatawan maupun warga yang sedang bersembahyang.</p>
      <h4>Yang Dianjurkan (Do's)</h4>
      <ul>
        <li>Kenakan pakaian sopan serta <strong>kamen</strong> dan <strong>selendang</strong> yang diikat rapi di pinggang.</li>
        <li>Berbicara dengan suara tenang dan beri jalan kepada warga yang membawa banten.</li>
        <li>Tanyakan kepada petugas atau pemandu lokal sebelum memotret area khusus.</li>
      </ul>
      <h4>Yang Harus Dihindari (Don'ts)</h4>
      <ul>
        <li>Tidak memasuki area suci <strong>Utamaning Mandala</strong> dan <strong>Madyaning Mandala</strong> kecuali untuk beribadah dengan pakaian adat Bali serta tidak sedang menstruasi.</li>
        <li>Tidak memanjat bangunan suci atau pohon sakral demi konten foto maupun video.</li>
        <li>Tidak berkata kasar atau mengganggu jalannya prosesi upacara keagamaan.</li>
      </ul>
    `
  },
  {
    id: "minim-plastik",
    title: "Panduan Liburan Tanpa Plastik Sekali Pakai di Bali",
    category: "Wisata Minim Plastik",
    readTime: "3 menit baca",
    tag: "Tips Praktis",
    source: "Pergub Bali No. 97 Tahun 2018 & SE Gubernur Bali No. 2 Tahun 2025",
    excerpt: "Mulai dari tumbler hingga tas kain lipat—langkah ringan untuk mendukung pembatasan plastik sekali pakai di seluruh Bali.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Zero_waste.jpg?width=1000",
    credit: "Foto ilustrasi: Wikimedia Commons (Zero waste)",
    fallbackArt: createFallbackArt("Minim Plastik"),
    bodyHtml: `
      <p>Berdasarkan <strong>Pergub Bali Nomor 97 Tahun 2018</strong> yang diperkuat lewat <strong>SE Gubernur Bali Nomor 2 Tahun 2025</strong> (efektif 3 Februari 2025), pembatasan kantong plastik, sedotan plastik, dan styrofoam menjadi komitmen utama menjaga alam pulau.</p>
      <h4>Perlengkapan Wajib di Tas Wisata</h4>
      <ol>
        <li><strong>Tumbler isi ulang:</strong> Pilih botol stainless atau bebas BPA agar praktis diisi ulang di penginapan atau kafe.</li>
        <li><strong>Tas kain lipat:</strong> Berguna saat belanja buah lokal atau oleh-oleh tanpa meminta kantong kresek.</li>
        <li><strong>Alat makan &amp; sedotan guna ulang:</strong> Ringkas dan sangat membantu saat menikmati kuliner pasar malam.</li>
      </ol>
      <div class="modal-callout"><strong>Dampak Nyata:</strong> Mengganti 3 botol plastik per hari selama 4 hari liburan sudah mengurangi 12 limbah botol plastik dari jalur sampah Bali.</div>
    `
  },
  {
    id: "pilah-sampah-3-jenis",
    title: "Cara Pilah 3 Jenis Sampah di Destinasi Wisata",
    category: "Sampah & Alam",
    readTime: "3 menit baca",
    tag: "Edukasi 3R",
    source: "SE Gubernur Bali Nomor 09 Tahun 2025 (Gerakan Bali Bersih Sampah)",
    excerpt: "Mengenal pemilahan organik, anorganik daur ulang, dan residu sesuai gerakan pengelolaan sampah berbasis sumber.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Waste_sorting_bins.jpg?width=1000",
    credit: "Foto ilustrasi: Wikimedia Commons (Waste sorting bins)",
    fallbackArt: createFallbackArt("Pilah 3 Sampah"),
    bodyHtml: `
      <p>Pemilahan dari sumber adalah langkah kunci dalam <strong>SE Gubernur Bali Nomor 09 Tahun 2025</strong> tentang <em>Gerakan Bali Bersih Sampah</em>, yang mendorong pengelolaan sampah terpilah mulai 1 Januari 2026.</p>
      <h4>3 Kategori Utama</h4>
      <ul>
        <li><strong>Organik:</strong> Sisa makanan, kulit buah, daun kering, dan sisa sarana upacara alami.</li>
        <li><strong>Anorganik Daur Ulang:</strong> Botol plastik bersih, kaleng minuman, kertas kering, dan kardus.</li>
        <li><strong>Residu:</strong> Tisu basah, puntung rokok, atau kemasan berlapis yang tidak dapat didaur ulang.</li>
      </ul>
      <p>Jika di titik alam belum tersedia tempat sampah terpilah, simpan sementara di kantong kecil dalam tas dan buang saat menemukan fasilitas sesuai.</p>
    `
  },
  {
    id: "aksi-nyata-tegalalang",
    title: "Aksi 3R Berbasis Warga di Banjar Tengah, Tegalalang",
    category: "Sampah & Alam",
    readTime: "4 menit baca",
    tag: "Cerita Desa",
    source: "Inisiatif Lingkungan Kawasan Desa Tegalalang, Gianyar",
    excerpt: "Inisiatif pengelolaan sampah dari pemetaan titik bersih, tempat sampah daur ulang, hingga kerajinan upcycle plastik warga.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/1_Tegalalang_rice_terrace_ubud_bali.jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Tegalalang, Gianyar, Bali)",
    fallbackArt: createFallbackArt("Desa Tegalalang"),
    bodyHtml: `
      <p>Di tengah lanskap hijau Banjar Tengah, Desa Tegalalang, Gianyar, kesadaran merawat lingkungan tumbuh melalui kebiasaan sederhana berbasis gotong royong.</p>
      <h4>Rangkaian Inisiatif Lingkungan</h4>
      <ul>
        <li><strong>Pemetaan &amp; Kerja Bakti Bersih:</strong> Mengidentifikasi titik rawan sampah dilanjutkan aksi bersih-bersih lingkungan secara rutin.</li>
        <li><strong>Tempat Sampah Daur Ulang:</strong> Pemanfaatan material kayu, kawat ram, dan kemasan bekas untuk membuat wadah pemilahan sampah harian.</li>
        <li><strong>Kerajinan Upcycle Plastik:</strong> Mengubah kemasan plastik tak terpakai menjadi pot tanaman, hiasan dinding, dan wadah serbaguna.</li>
        <li><strong>Edukasi Visual 3R:</strong> Penyebaran pengingat <em>Reduce, Reuse, Recycle</em> yang ringan dan mudah dipahami lintas generasi.</li>
      </ul>
      <div class="modal-callout"><strong>Semangat Bersama:</strong> Perubahan besar di kawasan wisata selalu dimulai dari kebiasaan kecil warga dan tamu yang saling menjaga.</div>
    `
  },
  {
    id: "regulasi-wisatawan-bali",
    title: "Ringkasan Aturan Resmi Wisatawan Bali (SE No. 7 Tahun 2025)",
    category: "Regulasi",
    readTime: "3 menit baca",
    tag: "Info Resmi",
    source: "SE Gubernur Bali Nomor 7 Tahun 2025 & Portal Love Bali",
    excerpt: "Rangkuman pungutan wisatawan asing, transaksi Rupiah/QRIS, penggunaan pemandu berlisensi, dan kanal laporan resmi.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pura_Ulun_Danu_Bratan,_Bedugul,_Bali.jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Pura Ulun Danu Bratan, Bali)",
    fallbackArt: createFallbackArt("Regulasi Bali"),
    bodyHtml: `
      <p>Demi menjaga kualitas pariwisata budaya sekaligus lingkungan hidup, Pemerintah Provinsi Bali menetapkan panduan perilaku wisatawan asing melalui <strong>SE Gubernur Bali Nomor 7 Tahun 2025</strong>.</p>
      <h4>Poin-Poin Utama</h4>
      <ul>
        <li><strong>Pungutan Wisatawan Asing:</strong> Sebesar <strong>Rp150.000</strong> melalui situs resmi <code>lovebali.baliprov.go.id</code>.</li>
        <li><strong>Transaksi Resmi:</strong> Gunakan Rupiah, QRIS, atau kanal pembayaran resmi lainnya.</li>
        <li><strong>Pemandu Wisata Berlisensi:</strong> Dianjurkan saat mengunjungi destinasi alam dan budaya adat.</li>
        <li><strong>Kanal Pelaporan Pelanggaran:</strong> Hubungi <strong>WhatsApp Siaga</strong> di nomor <strong>081-287-590-999</strong>.</li>
      </ul>
    `
  }
];

const CONTACTS_DATA = [
  {
    id: "wa-siaga",
    type: "Layanan Resmi Pemprov",
    title: "WhatsApp Siaga Wisata",
    description: "Kanal resmi pelaporan pelanggaran aturan dan perilaku wisatawan di Bali sesuai SE No. 7 Tahun 2025.",
    value: "081-287-590-999",
    copyLabel: "Salin Nomor",
    linkLabel: "Buka WhatsApp",
    linkUrl: "https://wa.me/6281287590999",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`
  },
  {
    id: "love-bali",
    type: "Portal Resmi Pemprov",
    title: "Portal Love Bali",
    description: "Laman resmi kontribusi pelestarian budaya dan alam Bali sebesar Rp150.000 bagi wisatawan mancanegara.",
    value: "https://lovebali.baliprov.go.id",
    copyLabel: "Salin Tautan",
    linkLabel: "Kunjungi Portal",
    linkUrl: "https://lovebali.baliprov.go.id",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>`
  },
  {
    id: "dir-tegalalang",
    type: "Direktori Desa • Gianyar",
    title: "Banjar Tengah, Tegalalang",
    description: "Titik kawasan sawah terasering sekaligus ruang inisiatif pemilahan sampah dan kerajinan upcycle warga.",
    value: "Banjar Tengah, Tegalalang, Gianyar",
    copyLabel: "Salin Lokasi",
    linkLabel: "Buka Maps",
    linkUrl: "https://www.google.com/maps/search/?api=1&query=Banjar+Tengah+Tegalalang+Gianyar",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`
  },
  {
    id: "dir-penglipuran",
    type: "Direktori Desa • Bangli",
    title: "Desa Wisata Penglipuran",
    description: "Sentra desa adat berkonsep Tri Hita Karana dengan hutan bambu dan tradisi kerajinan ramah lingkungan.",
    value: "Desa Penglipuran, Kubu, Bangli",
    copyLabel: "Salin Lokasi",
    linkLabel: "Buka Maps",
    linkUrl: "https://www.google.com/maps/search/?api=1&query=Desa+Wisata+Penglipuran+Bangli+Bali",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 9h16L12 3Z"/><path d="M6 9v10"/><path d="M18 9v10"/><path d="M3 19h18"/></svg>`
  },
  {
    id: "dir-jatiluwih",
    type: "Direktori Kawasan • Tabanan",
    title: "Subak Jatiluwih",
    description: "Kawasan wisata edukasi sistem irigasi tradisional Subak yang menjaga keberlanjutan pertanian Bali.",
    value: "Jatiluwih, Penebel, Tabanan",
    copyLabel: "Salin Lokasi",
    linkLabel: "Buka Maps",
    linkUrl: "https://www.google.com/maps/search/?api=1&query=Jatiluwih+Rice+Terraces+Tabanan+Bali",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
  }
];
