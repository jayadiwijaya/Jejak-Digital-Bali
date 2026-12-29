/* =========================================================
   JEJAKLESTARI BALI — DATA TERSTRUKTUR & FOTO LOKASI ASLI
   Foto utama diambil dari Wikimedia Commons (Special:FilePath)
   lengkap dengan fallback SVG bernuansa biru tua jika offline.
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

const SITE_CONFIG = {
  // Jika sudah punya file foto sendiri di assets/images/, ganti URL di bawah dengan "assets/images/nama-file.jpg"
  heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Tegalalang_Rice_Terrace_-_Subak_Ceking_on_Bali_41.jpg?width=1200",
  heroFallback: createFallbackArt("Subak Ceking, Tegalalang")
};

const HARMONY_DATA = [
  {
    num: "01",
    title: "Parahyangan",
    summary: "Harmoni manusia dengan Tuhan, pura, dan seluruh ruang sakral di Bali.",
    backLabel: "Contoh Penerapan",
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
    backLabel: "Contoh Penerapan",
    backTitle: "Menghargai Tuan Rumah",
    tips: [
      "Minta izin sebelum memotret warga",
      "Belanja langsung di UMKM desa wisata",
      "Gunakan pemandu wisata berlisensi"
    ]
  },
  {
    num: "03",
    title: "Palemahan",
    summary: "Harmoni manusia dengan lingkungan alam sawah, pesisir, dan hutan.",
    backLabel: "Contoh Penerapan",
    backTitle: "Merawat Ekosistem Bali",
    tips: [
      "Bawa tumbler & tas kain lipat",
      "Pilah sampah ke 3 jenis kategori",
      "Ikuti jalur jalan agar tidak merusak flora"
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
    description: "Tips membawa tumbler, tas kain, dan perlengkapan isi ulang sesuai aturan Bali.",
    icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.79 1.79 0 0 0 0-1.79l-1.5-2.6"/><path d="m14 9.5-2-3.5-2 3.5"/><path d="M12 6v6"/></svg>`
  },
  {
    id: "ekonomi",
    category: "Sampah & Alam",
    title: "Alam & Aksi 3R",
    description: "Kenali pemilahan sampah berbasis sumber dan konservasi berbasis komunitas desa.",
    icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
  }
];

const TIMELINE_DATA = [
  {
    step: "01",
    phase: "Sebelum Berangkat",
    title: "Siapkan Perlengkapan Ramah Lingkungan",
    description: "Siapkan tumbler isi ulang, tas kain lipat, dan pakaian sopan penutup bahu serta lutut.",
    extra: "Tip cepat: bawa botol stainless 750–1000 ml dan pastikan sudah menyimpan tautan portal resmi Bali."
  },
  {
    step: "02",
    phase: "Saat Tiba di Bali",
    title: "Gunakan Transportasi & Transaksi Tertib",
    description: "Utamakan pembayaran Rupiah atau QRIS, gunakan pemandu berlisensi, dan patuhi lalu lintas lokal.",
    extra: "Bagi wisatawan asing, pastikan kewajiban pungutan melalui lovebali.baliprov.go.id telah diselesaikan."
  },
  {
    step: "03",
    phase: "Di Destinasi Wisata",
    title: "Jaga Kebersihan & Kesakralan Ruang",
    description: "Ikuti jalur jalan tersedia, hindari menginjak canang sari, dan pilah sampah sesuai kategorinya.",
    extra: "Jika tidak menemukan tempat sampah terpilah di jalur alam, simpan sampah sementara di kantong lipat tas Anda."
  },
  {
    step: "04",
    phase: "Sebelum Pulang",
    title: "Tinggalkan Dampak Ekonomi Positif",
    description: "Belanjakan oleh-oleh langsung dari pengrajin desa dan bagikan pengalaman wisata positif Anda.",
    extra: "Ulasan jujur membantu destinasi lestari dan pelaku UMKM kecil semakin dikenal wisatawan lain."
  }
];

const DESTINATIONS_DATA = [
  {
    id: "penglipuran",
    name: "Desa Wisata Penglipuran",
    area: "Kabupaten Bangli",
    badge: "Desa Budaya",
    description: "Desa adat berkonsep Tri Hita Karana dengan jalur pejalan kaki bebas kendaraan bermotor dan tata ruang simetris yang asri.",
    dressCode: "Pakaian sopan; kamen & selendang untuk area pura",
    bestTime: "Pukul 07.30–10.00 WITA",
    highlight: "Kawasan bebas kendaraan bermotor di jalan utama desa",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Desa+Wisata+Penglipuran+Bangli+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Penglipuran_Village_walkpath_2.jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Penglipuran Village)",
    fallbackArt: createFallbackArt("Desa Penglipuran")
  },
  {
    id: "tegalalang",
    name: "Banjar Tengah, Tegalalang",
    area: "Kabupaten Gianyar",
    badge: "Aksi 3R & Sawah",
    description: "Kawasan terasering hijau yang juga menjadi ruang edukasi pengelolaan sampah, tempat sampah daur ulang, dan kerajinan upcycle.",
    dressCode: "Kasual sopan & alas kaki anti selip",
    bestTime: "Pukul 07.00–09.30 WITA",
    highlight: "Dokumentasi nyata edukasi 3R bersama warga lokal",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tegalalang+Gianyar+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rice_terraces_on_Bali_-_Tegalalang_Rice_Terrace_-_Indonesia_04.jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Tegalalang Rice Terrace)",
    fallbackArt: createFallbackArt("Tegalalang, Gianyar")
  },
  {
    id: "jatiluwih",
    name: "Subak Jatiluwih",
    area: "Kabupaten Tabanan",
    badge: "Warisan Alam",
    description: "Lanskap sawah terasering berbasis sistem irigasi tradisional Subak yang memadukan harmoni manusia, alam, dan spiritual.",
    dressCode: "Pakaian ringan nyaman & botol minum isi ulang",
    bestTime: "Pukul 06.30–09.00 WITA",
    highlight: "Jalur trekking ramah alam dengan panorama luas",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jatiluwih+Rice+Terraces+Tabanan+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bali-_Jatiluwih_rice_terraces_-_50281829296.jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Jatiluwih)",
    fallbackArt: createFallbackArt("Subak Jatiluwih")
  },
  {
    id: "sanur",
    name: "Pesisir Sanur",
    area: "Kota Denpasar",
    badge: "Wisata Pesisir",
    description: "Jalur jalan kaki dan sepeda tepi pantai yang ramah keluarga, ideal menikmati matahari terbit dengan prinsip minim sampah.",
    dressCode: "Kasual pantai & tabir surya ramah terumbu karang",
    bestTime: "Pukul 05.45–08.00 WITA",
    highlight: "Jalur pesisir tenang untuk jalan pagi & bersepeda",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pantai+Sanur+Denpasar+Bali",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sanur_Beach,_Bali.jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Sanur Beach)",
    fallbackArt: createFallbackArt("Pesisir Sanur")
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
    excerpt: "Tiga prinsip harmoni masyarakat Bali yang bisa diterapkan wisatawan agar perjalanan tetap menghormati budaya dan lingkungan.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Canang_sari_(46145271555).jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Canang sari, Uluwatu, Bali)",
    fallbackArt: createFallbackArt("Tri Hita Karana"),
    bodyHtml: `
      <p>Berkunjung ke Bali selalu terasa istimewa karena alam dan kehidupan spiritual berjalan berdampingan. Landasan dari keseharian tersebut dikenal sebagai <strong>Tri Hita Karana</strong>—tiga penyebab kebahagiaan melalui keseimbangan hubungan.</p>
      <h4>1. Parahyangan (Harmoni dengan Tuhan)</h4>
      <p>Wujudkan dengan menghormati pura, pelinggih, dan sarana upacara seperti <em>canang sari</em>. Perhatikan langkah kaki, jaga ketenangan di area ibadah, dan kenakan pakaian adat yang sopan.</p>
      <h4>2. Pawongan (Harmoni dengan Sesama)</h4>
      <p>Sapa warga dengan ramah, minta izin sebelum memotret, dan utamakan membeli makanan atau kerajinan dari pelaku usaha lokal agar ekonomi desa berkembang bersama.</p>
      <h4>3. Palemahan (Harmoni dengan Alam)</h4>
      <p>Jaga jalur sawah, pantai, dan pegunungan agar bebas dari sampah plastik sekali pakai. Membawa kembali sampah sendiri adalah bentuk penghargaan sederhana.</p>
      <div class="modal-callout"><strong>Inti Praktis:</strong> Sebelum berfoto atau berbelanja di destinasi, pastikan tindakan Anda menghormati tempat suci, warga lokal, dan alam sekitar.</div>
    `
  },
  {
    id: "etika-masuk-pura",
    title: "Do's & Don'ts Saat Masuk Pura dan Upacara Adat",
    category: "Ruang Sakral & Budaya",
    readTime: "4 menit baca",
    tag: "Panduan Cepat",
    source: "SE Gubernur Bali Nomor 7 Tahun 2025",
    excerpt: "Panduan berpakaian sopan, batas area suci Utamaning dan Madyaning Mandala, serta etika berfoto yang aman di pura.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pura_Tirta_Empul,_Bali.JPG?width=1000",
    credit: "Foto: Wikimedia Commons (Pura Tirta Empul, Bali)",
    fallbackArt: createFallbackArt("Etika Masuk Pura"),
    bodyHtml: `
      <p>Pura adalah tempat ibadah aktif bagi umat Hindu di Bali. Memahami batasan sejak awal menjaga kenyamanan baik bagi wisatawan maupun warga yang sedang bersembahyang.</p>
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
    title: "Checklist Liburan Tanpa Plastik Sekali Pakai di Bali",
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
      <div class="modal-callout"><strong>Dampak Nyata:</strong> Mengganti 3 botol plastik per hari selama 4 hari liburan sudah mengurangi 12 limbah botol plastik dari Bali.</div>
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
    title: "Aksi Nyata 3R di Banjar Tengah, Desa Tegalalang",
    category: "Sampah & Alam",
    readTime: "4 menit baca",
    tag: "Studi Lapangan",
    source: "Dokumentasi Program AKSOSMA 2026 — Gianyar, Bali",
    excerpt: "Cerita kolaborasi mahasiswa dan warga dalam survei sampah, tempat sampah daur ulang, serta kerajinan upcycle plastik.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/1_Tegalalang_rice_terrace_ubud_bali.jpg?width=1000",
    credit: "Foto: Wikimedia Commons (Tegalalang, Gianyar, Bali)",
    fallbackArt: createFallbackArt("AKSOSMA Tegalalang"),
    bodyHtml: `
      <p>Pada kegiatan pengabdian masyarakat <strong>Aksi Sosial Mahasiswa (AKSOSMA) 2026</strong> di Banjar Tengah, Desa Tegalalang, Gianyar, prinsip <em>Green Tourism</em> diterapkan langsung bersama masyarakat.</p>
      <h4>Rangkaian Kegiatan Utama</h4>
      <ul>
        <li><strong>Survei &amp; Aksi Bersih Lingkungan:</strong> Pemetaan kebiasaan pembuangan sampah dilanjutkan kerja bakti bersih lingkungan.</li>
        <li><strong>Tempat Sampah Daur Ulang:</strong> Pembuatan wadah terpilah berbahan kayu, kawat ram, dan kemasan bekas.</li>
        <li><strong>Kerajinan Upcycle:</strong> Mengolah plastik bekas menjadi pot tanaman, hiasan dinding, dan wadah serbaguna.</li>
        <li><strong>Edukasi Digital 3R:</strong> Produksi materi video edukasi <em>Reduce, Reuse, Recycle</em> untuk warga sekitar.</li>
      </ul>
      <div class="modal-callout"><strong>Tip Presentasi:</strong> Ganti tautan <code>image</code> pada item ini dengan foto asli kegiatan AKSOSMA 2026 di folder <code>assets/images/</code> agar dokumentasimu tampil 100% orisinal.</div>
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

const UMKM_DATA = [
  {
    id: "wa-siaga",
    type: "Layanan Resmi Pemprov Bali",
    title: "WhatsApp Siaga Wisata",
    description: "Kanal resmi pelaporan pelanggaran aturan dan perilaku wisatawan sesuai SE Gubernur Bali No. 7 Tahun 2025.",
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
    description: "Contoh mitra lokal ramah lingkungan (tanpa sedotan plastik) untuk memperkenalkan ekonomi kreatif desa.",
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
    message: "Selalu tanyakan ke petugas sebelum masuk area pura dan perhatikan langkah kaki supaya tidak menginjak canang sari.",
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
