/* ==========================================================================
   JejakLestari Bali — Data Konten & Generator Ilustrasi Fallback SVG
   Tip: Jika ingin memakai foto asli/lokal, cukup ganti properti `image`
   dengan path lokal ("images/nama-file.jpg") atau URL foto asli Anda.
   Jika file foto belum ada, fallback ilustrasi Bali otomatis tampil rapi.
   ========================================================================== */

(function () {
  function svgToDataUri(svg) {
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  // Generator visual lanskap Bali beresolusi tajam sebagai fallback anti-pecah
  function createBaliArt(opts) {
    const {
      skyTop = "#0B1E36",
      skyMid = "#1F5F9E",
      skyBot = "#60A5FA",
      hill1 = "#163B32",
      hill2 = "#1F4F42",
      hill3 = "#0E2925",
      sun = "#FDE68A",
      motif = "terrace",
    } = opts;

    let shape = "";
    if (motif === "terrace") {
      shape = `
        <path d="M0 390 Q240 310 480 370 T960 330 L960 600 L0 600 Z" fill="${hill1}" />
        <path d="M0 430 Q260 355 520 420 T960 390 L960 600 L0 600 Z" fill="${hill2}" />
        <path d="M0 465 Q240 410 500 465 T960 440 L960 600 L0 600 Z" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2.5" />
        <path d="M0 505 Q280 445 540 510 T960 485 L960 600 L0 600 Z" fill="${hill3}" />
        <path d="M0 538 Q260 492 520 542 T960 520 L960 600 L0 600 Z" fill="none" stroke="rgba(147,197,253,0.28)" stroke-width="2" />
      `;
    } else if (motif === "temple") {
      shape = `
        <path d="M0 420 Q480 360 960 420 L960 600 L0 600 Z" fill="${hill3}" />
        <g fill="#081525" opacity="0.92">
          <rect x="405" y="340" width="38" height="90" rx="2"/>
          <polygon points="396,342 424,295 452,342"/>
          <polygon points="402,310 424,268 446,310"/>
          <polygon points="408,282 424,242 440,282"/>
          <rect x="520" y="310" width="46" height="120" rx="2"/>
          <polygon points="508,312 543,258 578,312"/>
          <polygon points="516,274 543,222 570,274"/>
          <polygon points="524,240 543,190 562,240"/>
          <polygon points="532,208 543,164 554,208"/>
        </g>
        <path d="M0 450 Q240 430 480 455 T960 445 L960 600 L0 600 Z" fill="rgba(11,30,54,0.88)" />
        <ellipse cx="520" cy="485" rx="260" ry="18" fill="rgba(96,165,250,0.2)" />
      `;
    } else if (motif === "coast") {
      shape = `
        <path d="M0 360 Q210 270 390 365 L0 420 Z" fill="#0F2942" />
        <path d="M960 320 Q740 245 590 375 L960 420 Z" fill="#0B2238" />
        <rect x="0" y="395" width="960" height="205" fill="#134572" />
        <path d="M0 435 Q240 408 480 438 T960 430" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="3" />
        <path d="M0 475 Q260 448 520 480 T960 470" fill="none" stroke="rgba(147,197,253,0.42)" stroke-width="2.5" />
        <path d="M0 520 Q200 490 460 525 T960 510 L960 600 L0 600 Z" fill="#0B1E36" />
      `;
    } else if (motif === "volcano") {
      shape = `
        <polygon points="180,450 470,190 790,450" fill="#122B46" />
        <polygon points="470,190 610,450 790,450" fill="#0B1E36" opacity="0.65" />
        <path d="M0 425 Q240 370 480 425 T960 395 L960 600 L0 600 Z" fill="#0D2832" />
        <path d="M0 485 Q300 440 600 495 T960 470 L960 600 L0 600 Z" fill="#081A22" />
      `;
    } else {
      shape = `
        <path d="M0 365 Q240 280 480 355 T960 315 L960 600 L0 600 Z" fill="${hill1}" />
        <path d="M445 250 L495 250 L540 520 L400 520 Z" fill="rgba(186,230,253,0.65)" />
        <path d="M458 250 L482 250 L515 520 L425 520 Z" fill="rgba(255,255,255,0.55)" />
        <path d="M0 450 Q260 400 480 470 T960 430 L960 600 L0 600 Z" fill="${hill3}" />
        <ellipse cx="470" cy="522" rx="180" ry="26" fill="rgba(147,197,253,0.28)" />
      `;
    }

    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}"/>
            <stop offset="56%" stop-color="${skyMid}"/>
            <stop offset="100%" stop-color="${skyBot}"/>
          </linearGradient>
          <radialGradient id="glow" cx="68%" cy="32%" r="36%">
            <stop offset="0%" stop-color="${sun}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${sun}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="960" height="600" fill="url(#sky)"/>
        <rect width="960" height="600" fill="url(#glow)"/>
        <circle cx="660" cy="185" r="56" fill="${sun}" opacity="0.22"/>
        ${shape}
      </svg>
    `);
  }

  window.JEJAK_FALLBACKS = {
    jatiluwih: createBaliArt({ skyTop: "#0F2A2E", skyMid: "#1B4D3E", skyBot: "#4A8B71", hill1: "#143D30", hill2: "#1D5642", hill3: "#0A241C", sun: "#FEF08A", motif: "terrace" }),
    ulundanu: createBaliArt({ skyTop: "#0B1E36", skyMid: "#1F5F9E", skyBot: "#60A5FA", hill3: "#0F2F42", sun: "#FDE68A", motif: "temple" }),
    pandawa: createBaliArt({ skyTop: "#0A2440", skyMid: "#166296", skyBot: "#7DD3FC", sun: "#FDE68A", motif: "coast" }),
    agung: createBaliArt({ skyTop: "#0B1E36", skyMid: "#2A4E7A", skyBot: "#85B7E8", sun: "#FDBA74", motif: "volcano" }),
    sekumpul: createBaliArt({ skyTop: "#0A2622", skyMid: "#184F41", skyBot: "#4E8E78", hill1: "#123C32", hill3: "#09211B", sun: "#E0F2FE", motif: "waterfall" }),
    tirta: createBaliArt({ skyTop: "#112842", skyMid: "#1F5F9E", skyBot: "#6CA6CD", hill3: "#123338", sun: "#FDE68A", motif: "temple" }),
    penida: createBaliArt({ skyTop: "#081C30", skyMid: "#11517D", skyBot: "#4EA8DE", sun: "#FDE68A", motif: "coast" }),
    culture: createBaliArt({ skyTop: "#1F1D36", skyMid: "#3E3C66", skyBot: "#6F88B8", hill3: "#141A2E", sun: "#FCD34D", motif: "temple" }),
    plastic: createBaliArt({ skyTop: "#0B1E36", skyMid: "#1A567C", skyBot: "#38BDF8", sun: "#BAE6FD", motif: "coast" }),
    ubud: createBaliArt({ skyTop: "#0C2B27", skyMid: "#1B4D3E", skyBot: "#5CA384", hill1: "#143D32", hill2: "#21614E", hill3: "#0B261E", sun: "#FEF08A", motif: "terrace" }),
  };

  window.JEJAK_DATA = {
    aboutImage: "assets/images/ulundanu.jpg",
    aboutFallback: "ulundanu",

    heroSlides: [
      {
        eyebrow: "SUBAK JATILUWIH, TABANAN",
        title: "JejakLestari",
        italic: "Bali",
        desc: "Infografis dan panduan editorial pariwisata berkelanjutan di Bali—menjaga kesakralan budaya, mengurangi plastik sekali pakai, dan merawat lanskap alam pulau.",
        ctaPrimary: { label: "Lihat Infografis", href: "#tahukah-kamu" },
        ctaSecondary: { label: "Jelajahi Lokasi", href: "#destinasi" },
        image: "assets/images/jatiluwih.jpg",
        fallback: "jatiluwih",
      },
      {
        eyebrow: "DANAU BERATAN, BEDUGUL",
        title: "Menjaga",
        italic: "Ruang Sakral",
        desc: "Menghormati tata krama berpura, batas kawasan suci, dan ritual adat menjadikan setiap kunjungan penuh makna serta selaras dengan kearifan Tri Hita Karana.",
        ctaPrimary: { label: "Baca Etika Pura", href: "#panduan-lokasi" },
        ctaSecondary: { label: "Lihat Jurnal", href: "#jurnal" },
        image: "assets/images/ulundanu.jpg",
        fallback: "ulundanu",
      },
      {
        eyebrow: "PESISIR SELATAN, BADUNG",
        title: "Laut Bersih",
        italic: "Tanpa Plastik",
        desc: "Satu botol minum isi ulang dan tas belanja kain membantu mengurangi sampah plastik sekali pakai di pantai, sungai, hingga jalur pendakian Pulau Dewata.",
        ctaPrimary: { label: "Cek Tahukah Kamu", href: "#tahukah-kamu" },
        ctaSecondary: { label: "Aksi Bersama", href: "#mitra" },
        image: "assets/images/pandawa.jpg",
        fallback: "pandawa",
      },
      {
        eyebrow: "KINTAMANI & GUNUNG AGUNG",
        title: "Harmoni",
        italic: "Hulu ke Hilir",
        desc: "Hutan pegunungan menjaga mata air bagi sawah subak dan laut biru di pesisir selatan. Mari tetap berjalan di jalur resmi dan jaga keheningan alam.",
        ctaPrimary: { label: "Jelajah 360°", href: "#jelajah-virtual" },
        ctaSecondary: { label: "Agenda Lestari", href: "#acara" },
        image: "assets/images/agung.jpg",
        fallback: "agung",
      },
      {
        eyebrow: "SAWAN, BULELENG",
        title: "Warisan",
        italic: "Untuk Esok",
        desc: "Dukung usaha warga lokal, hormati kearifan desa adat, dan jadilah pelancong yang meninggalkan kenangan indah tanpa merusak ekosistem.",
        ctaPrimary: { label: "Ikut Komitmen", href: "#mitra" },
        ctaSecondary: { label: "Semua Destinasi", href: "#destinasi" },
        image: "assets/images/sekumpul.jpg",
        fallback: "sekumpul",
      },
    ],

    destinations: [
      {
        id: "dest-pandawa",
        tag: "Destinasi",
        title: "Pantai Pandawa",
        location: "Kabupaten Badung",
        image: "assets/images/pandawa.jpg",
        fallback: "pandawa",
        excerpt: "Berada di balik tebing kapur yang megah di Desa Kutuh, Pantai Pandawa kini menjadi contoh pengelolaan kawasan pesisir yang tertata dan semakin peduli terhadap kebersihan laut.",
        full: "Pantai Pandawa dulunya tersembunyi di balik perbukitan kapur selatan Bali. Kini kawasan ini tidak hanya menampilkan pasir putih dan perairan biru jernih, tetapi juga upaya kolektif desa adat menjaga kebersihan pantai dari plastik sekali pakai serta mendukung petani rumput laut setempat.",
        tips: [
          "Gunakan tabir surya ramah terumbu karang (reef-safe).",
          "Bawa kembali botol minuman atau isi ulang di titik air minum.",
          "Buang sampah pada tempat terpilah organik & anorganik.",
        ],
      },
      {
        id: "dest-jatiluwih",
        tag: "Warisan Dunia",
        title: "Subak Jatiluwih",
        location: "Penebel, Tabanan",
        image: "assets/images/jatiluwih.jpg",
        fallback: "jatiluwih",
        excerpt: "Hamparan sawah terasering seluas ratusan hektare yang menerapkan sistem irigasi tradisional Subak berlandaskan filosofi Tri Hita Karana.",
        full: "Diakui UNESCO sebagai Warisan Budaya Dunia, Subak Jatiluwih menunjukkan bagaimana masyarakat Bali mengelola air bersama secara adil selama berabad-abad. Menghormati jalur pematang sawah membantu menjaga hasil panen petani lokal.",
        tips: [
          "Selalu berjalan di jalur trekking resmi, hindari menginjak tanaman padi.",
          "Jaga volume suara agar ketenangan desa tetap terjaga.",
          "Belilah beras organik atau produk langsung dari petani lokal.",
        ],
      },
      {
        id: "dest-penida",
        tag: "Alam & Pesisir",
        title: "Nusa Penida",
        location: "Klungkung, Bali",
        image: "assets/images/penida.jpg",
        fallback: "penida",
        excerpt: "Pulau eksotis dengan tebing karang curam dan perairan kaya biodiversitas laut yang kini aktif mengembangkan pariwisata bertanggung jawab.",
        full: "Nusa Penida menjadi rumah bagi ikan pari manta dan ekosistem terumbu karang yang sensitif. Pembatasan jangkar kapal di area snorkeling serta pengurangan plastik membantu mempertahankan keindahan lautnya.",
        tips: [
          "Jangan menyentuh, menginjak, atau berdiri di atas terumbu karang.",
          "Jaga jarak aman saat berenang bersama biota laut.",
          "Ikuti batas aman pagar tebing demi keselamatan pribadi.",
        ],
      },
      {
        id: "dest-ulundanu",
        tag: "Ruang Sakral",
        title: "Pura Ulun Danu Beratan",
        location: "Bedugul, Tabanan",
        image: "assets/images/ulundanu.jpg",
        fallback: "ulundanu",
        excerpt: "Pura ikonik di tepi Danau Beratan tempat umat menghaturkan syukur atas keseimbangan sumber air bagi seluruh Bali.",
        full: "Pura Ulun Danu Beratan adalah simbol hubungan erat antara spiritualitas, air, dan pertanian Bali. Saat berkunjung, busana yang sopan dan sikap tenang adalah bentuk penghormatan utama terhadap ruang sakral.",
        tips: [
          "Gunakan pakaian sopan serta kain kamen/selendang saat memasuki area suci.",
          "Jangan menaiki pelinggih atau menghalangi umat yang sembahyang.",
          "Jaga area tepi danau bebas dari tisu maupun bungkus makanan.",
        ],
      },
      {
        id: "dest-sekumpul",
        tag: "Alam",
        title: "Air Terjun Sekumpul",
        location: "Sawan, Buleleng",
        image: "assets/images/sekumpul.jpg",
        fallback: "sekumpul",
        excerpt: "Gugusan tujuh air terjun yang tersembunyi di tengah hutan tropis asri Bali Utara dengan udara sejuk dan suara alam murni.",
        full: "Untuk mencapai Air Terjun Sekumpul, pengunjung menuruni jalur hijau melintasi sungai kecil. Menggunakan pemandu lokal sekaligus mendukung ekonomi desa dan menjaga keamanan trekking.",
        tips: [
          "Kenakan alas kaki antiselip dan patuhi arahan pemandu lokal.",
          "Hindari penggunaan sabun atau sampo di aliran sungai alami.",
          "Bawa tas kecil untuk menyimpan sampah pribadi hingga kembali ke atas.",
        ],
      },
      {
        id: "dest-tirta",
        tag: "Budaya",
        title: "Tirta Gangga",
        location: "Abang, Karangasem",
        image: "assets/images/tirta.jpg",
        fallback: "tirta",
        excerpt: "Taman air bersejarah peninggalan Kerajaan Karangasem yang memadukan arsitektur taman Bali, kolam mata air jernih, dan batu pijakan ikonik.",
        full: "Tirta Gangga memancarkan ketenangan taman air klasik di kaki timur Gunung Agung. Sumber air alaminya masih dimanfaatkan warga sekitar, sehingga kebersihan kolam dan taman sangat dijaga bersama.",
        tips: [
          "Jangan membuang koin atau benda asing ke dalam kolam.",
          "Berilah jalan bergantian saat berfoto di pijakan batu kolam.",
          "Dukung warung dan pengrajin lokal di area pintu keluar.",
        ],
      },
    ],

    guideLocations: [
      { id: "loc-ubud", name: "Ubud", region: "Gianyar", image: "assets/images/ubud.jpg", fallback: "ubud", note: "Pusat seni, jalur jalan kaki hijau, dan puluhan pura desa yang aktif digunakan beribadah setiap hari." },
      { id: "loc-jatiluwih", name: "Jatiluwih", region: "Tabanan", image: "assets/images/jatiluwih.jpg", fallback: "jatiluwih", note: "Patuhi batas jalur setapak sawah agar sistem pengairan tradisional subak tidak rusak." },
      { id: "loc-pandawa", name: "Uluwatu", region: "Badung", image: "assets/images/pandawa.jpg", fallback: "pandawa", note: "Jaga barang bawaan di dekat habitat satwa lokal dan hormati ketenangan saat matahari terbenam." },
      { id: "loc-sekumpul", name: "Munduk", region: "Buleleng", image: "assets/images/sekumpul.jpg", fallback: "sekumpul", note: "Kawasan hulu sejuk di Bali Utara—bawa botol isi ulang dan kurangi penggunaan kendaraan berlebih." },
      { id: "loc-penida", name: "Nusa Penida", region: "Klungkung", image: "assets/images/penida.jpg", fallback: "penida", note: "Pulau dengan ekosistem terumbu karang rentan. Gunakan sunscreen aman untuk laut." },
      { id: "loc-tirta", name: "Amed", region: "Karangasem", image: "assets/images/tirta.jpg", fallback: "tirta", note: "Surga penyelaman pesisir timur. Hormati tradisi nelayan lokal dan batas area melasti." },
    ],

    tahukahKamu: [
      {
        id: "tk-01",
        num: "01",
        category: "Bebas Plastik",
        stat: "Pengurangan Sampah",
        title: "Membawa Tumbler Hemat Puluhan Botol",
        summary: "Mengisi ulang botol minum selama liburan satu minggu mengurangi belasan hingga puluhan botol plastik sekali pakai di Bali.",
        image: "assets/images/plastic.jpg",
        fallback: "plastic",
        full: "Bali telah memiliki jaringan refil air minum di berbagai kafe, penginapan, hingga titik informasi wisata. Kebiasaan sederhana membawa tumbler logam membantu meringankan beban tempat pembuangan akhir sekaligus menjaga pantai dari serpihan mikroplastik.",
        tips: [
          "Siapkan tumbler 600–750 ml yang ringan sebelum keluar penginapan.",
          "Tanyakan titik refil air minum di hotel atau restoran lokal.",
          "Tolak sedotan plastik dan pilih minum langsung dari gelas.",
        ],
      },
      {
        id: "tk-02",
        num: "02",
        category: "Ruang Sakral",
        stat: "Kearifan Lokal",
        title: "Mengapa Pelinggih Pura Tidak Boleh Dinaiki?",
        summary: "Pelinggih merupakan tempat pemujaan suci dalam tradisi Hindu Bali, bukan sekadar properti foto atau tempat bersandar.",
        image: "assets/images/ulundanu.jpg",
        fallback: "ulundanu",
        full: "Setiap bangunan di kompleks pura memiliki fungsi dan tingkat kesucian berbeda (Nista, Madya, dan Utama Mandala). Menghormati ruang sakral berarti menjaga kenyamanan masyarakat setempat yang beribadah setiap hari.",
        tips: [
          "Selalu kenakan kamen dan selendang yang diikat rapi di pinggang.",
          "Perhatikan tanda larangan masuk bagi pengunjung di area Utama Mandala.",
          "Gunakan suara tenang dan hindari mengambil gambar dengan lampu kilat saat upacara.",
        ],
      },
      {
        id: "tk-03",
        num: "03",
        category: "Alam & Budaya",
        stat: "Sistem Subak",
        title: "Subak: Demokrasi Air Warisan Dunia",
        summary: "Pengelolaan air sawah Bali dijalankan secara gotong royong melalui pura air sejak abad ke-9 untuk menjamin keadilan hulu ke hilir.",
        image: "assets/images/jatiluwih.jpg",
        fallback: "jatiluwih",
        full: "Subak bukan hanya saluran irigasi, melainkan organisasi sosial-spiritual yang menyeimbangkan kebutuhan petani di pegunungan hingga pesisir. Saat berwisata ke kawasan persawahan, setiap langkah bijak kita ikut mendukung keberlangsungan pangan Bali.",
        tips: [
          "Berikan prioritas jalan kepada petani yang sedang membawa hasil panen.",
          "Jangan menerbangkan drone terlalu rendah di atas pekerja atau pura sawah.",
          "Cicipi kuliner berbahan beras dan rempah lokal di warung desa.",
        ],
      },
      {
        id: "tk-04",
        num: "04",
        category: "Alam & Pesisir",
        stat: "Konservasi Laut",
        title: "Terumbu Karang Hidup, Pesisir Aman",
        summary: "Selain rumah ribuan biota laut, terumbu karang sehat berfungsi sebagai pemecah ombak alami pencegah abrasi pantai Bali.",
        image: "assets/images/penida.jpg",
        fallback: "penida",
        full: "Satu sentuhan tangan atau tendangan sirip penyelam bisa mematahkan pertumbuhan karang yang membutuhkan bertahun-tahun untuk pulih. Menggunakan sunscreen berlabel bebas oxybenzone membantu menjaga kualitas air laut Bali.",
        tips: [
          "Gunakan pakaian renang lengan panjang (rash guard) untuk mengurangi bahan kimia di laut.",
          "Jangan pernah mengambil kerang, pasir, atau pecahan karang sebagai suvenir.",
          "Pilih operator snorkeling yang tidak menambatkan jangkar di atas karang.",
        ],
      },
      {
        id: "tk-05",
        num: "05",
        category: "Budaya",
        stat: "Filosofi Hidup",
        title: "Makna Canang Sari di Trotoar Bali",
        summary: "Canang sari adalah persembahan syukur harian—perhatikan langkah agar tidak menginjak atau menendangnya secara sengaja.",
        image: "assets/images/culture.jpg",
        fallback: "culture",
        full: "Setiap pagi masyarakat Bali meletakkan canang sari dari janur dan bunga segar sebagai wujud terima kasih atas keharmonisan alam. Apabila tidak sengaja terinjak, cukup meminta maaf dengan sopan dan tetap melangkah dengan penuh perhatian.",
        tips: [
          "Selalu melangkah di samping canang sari saat berjalan di trotoar.",
          "Jangan memindahkan persembahan untuk keperluan komposisi foto.",
          "Hormati prosesi warga saat menaruh sesaji di depan toko atau pura.",
        ],
      },
      {
        id: "tk-06",
        num: "06",
        category: "Aksi Nyata",
        stat: "Ekonomi Warga",
        title: "Dukung Pengrajin & Warung Lokal",
        summary: "Membelanjakan dana wisata di warung keluarga dan pengrajin asli membantu menjaga kelangsungan seni tradisional desa.",
        image: "assets/images/ubud.jpg",
        fallback: "ubud",
        full: "Pariwisata berkelanjutan juga berarti memastikan manfaat ekonomi dirasakan langsung oleh masyarakat setempat. Menawar dengan wajar dan menghargai proses karya tangan menjaga kualitas tradisi Bali tetap hidup.",
        tips: [
          "Pilih produk tenun, anyaman bambu, dan kopi lokal asli Bali.",
          "Tanyakan cerita di balik karya kepada pengrajin untuk lebih menghargainya.",
          "Bawa tas kain lipat sendiri saat berbelanja di pasar tradisional.",
        ],
      },
    ],

    virtualTours: [
      { id: "vt-1", title: "Tirta Gangga", loc: "Abang, Karangasem", image: "assets/images/tirta.jpg", fallback: "tirta", desc: "Nikmati panorama taman air bersejarah lengkap dengan kolam jernih dan latar perbukitan hijau Bali Timur." },
      { id: "vt-2", title: "Air Terjun Sekumpul", loc: "Sawan, Buleleng", image: "assets/images/sekumpul.jpg", fallback: "sekumpul", desc: "Rasakan ketenangan lembah air terjun kembar yang dikelilingi hutan tropis lebat." },
      { id: "vt-3", title: "Subak Jatiluwih", loc: "Penebel, Tabanan", image: "assets/images/jatiluwih.jpg", fallback: "jatiluwih", desc: "Menyusuri hamparan terasering hijau seluas mata memandang di lereng Gunung Batukaru." },
    ],

    events: [
      {
        id: "ev-1",
        tag: "Agenda Utama",
        title: "Festival Lestari Subak Bali",
        location: "Tabanan, Bali",
        date: "14–16 Agustus 2026",
        image: "assets/images/jatiluwih.jpg",
        fallback: "jatiluwih",
        excerpt: "Perayaan tahunan warisan sistem irigasi Subak dengan pasar petani organik, lokakarya kerajinan bambu, serta pertunjukan seni rakyat tanpa plastik sekali pakai.",
        tips: ["Bawa botol minum isi ulang sendiri.", "Gunakan parkir komunal yang disediakan panitia.", "Ikuti lokakarya anyaman janur gratis."],
      },
      {
        id: "ev-2",
        title: "Aksi Bersih Pesisir Selatan",
        location: "Badung, Bali",
        date: "Setiap Sabtu Pagi",
        image: "assets/images/pandawa.jpg",
        fallback: "pandawa",
        excerpt: "Gerakan kolektif sukarelawan lokal dan wisatawan membersihkan sampah pesisir serta memilah plastik untuk didaur ulang bersama bank sampah desa.",
        tips: ["Kumpul pukul 06.30 WITA.", "Sarung tangan kain disediakan di posko.", "Pakai topi dan bawa air minum."],
      },
      {
        id: "ev-3",
        title: "Pekan Budaya Tirta & Seni",
        location: "Karangasem, Bali",
        date: "22 September 2026",
        image: "assets/images/tirta.jpg",
        fallback: "tirta",
        excerpt: "Panggung kolaborasi tari klasik, gamelan, dan pameran fotografi konservasi mata air di Bali Timur.",
        tips: ["Berbusana rapi dan sopan.", "Hargai area persiapan penari.", "Tersedia stan kuliner tradisional bebas styrofoam."],
      },
      {
        id: "ev-4",
        title: "Jelajah Hijau Munduk",
        location: "Buleleng, Bali",
        date: "5 Oktober 2026",
        image: "assets/images/sekumpul.jpg",
        fallback: "sekumpul",
        excerpt: "Kegiatan jalan santai edukasi hutan lindung bersama komunitas pemuda dan petani kopi organik pegunungan.",
        tips: ["Gunakan sepatu trekking.", "Bawa jaket tipis pagi hari.", "Tanam 1 bibit pohon endemik bersama warga."],
      },
      {
        id: "ev-5",
        title: "Workshop Tenun & Pewarna Alam",
        location: "Gianyar, Bali",
        date: "18 Oktober 2026",
        image: "assets/images/ubud.jpg",
        fallback: "ubud",
        excerpt: "Belajar langsung proses pewarnaan kain alami dari daun tarum, kunyit, dan kulit mahoni ramah lingkungan.",
        tips: ["Peserta terbatas untuk 25 orang.", "Seluruh bahan alami ramah sungai.", "Hasil karya boleh dibawa pulang."],
      },
      {
        id: "ev-6",
        title: "Hari Peduli Terumbu Karang",
        location: "Nusa Penida, Klungkung",
        date: "8 November 2026",
        image: "assets/images/penida.jpg",
        fallback: "penida",
        excerpt: "Transplantasi karang dan edukasi snorkeling bertanggung jawab bersama pemandu bahari bersertifikat.",
        tips: ["Wajib memakai reef-safe sunscreen.", "Ikuti briefing keselamatan laut.", "Dokumentasi bawah air dibagikan gratis."],
      },
    ],

    journals: [
      {
        id: "jr-1",
        category: "Ruang Sakral",
        date: "Des 2026",
        title: "Etika Sederhana Saat Mengunjungi Pura Desa di Bali",
        excerpt: "Panduan berpakaian, batas kawasan suci, dan gestur hormat yang membuat pengalaman budaya jauh lebih bermakna.",
        image: "assets/images/ulundanu.jpg",
        fallback: "ulundanu",
        full: "Memasuki kawasan pura berarti memasuki ruang hidup spiritual masyarakat Bali. Menggunakan kamen dan selendang bukan sekadar aturan teknis, melainkan tanda kesediaan untuk menghormati harmoni tempat tersebut. Selalu ikuti rambu kawasan dan berikan ruang kepada umat yang sedang bersembahyang.",
        tips: ["Sewa atau bawa kamen sendiri dengan rapi.", "Hindari berada di posisi lebih tinggi dari pemangku saat upacara.", "Matikan bunyi ponsel di area tengah & utama pura."],
      },
      {
        id: "jr-2",
        category: "Budaya",
        date: "Des 2026",
        title: "Subak & Gotong Royong: Rahasia Hijau Lembah Tabanan",
        excerpt: "Menelusuri bagaimana petani lokal membagi air secara adil lewat kesepakatan bersama dan tradisi turun-temurun.",
        image: "assets/images/jatiluwih.jpg",
        fallback: "jatiluwih",
        full: "Di balik pemandangan sawah bertingkat yang memukau, terdapat sistem sosial bernama Subak. Setiap petani berkumpul rutin untuk mengatur jadwal tanam, menjaga saluran irigasi, serta mencegah konflik air dari hulu hingga hilir.",
        tips: ["Kunjungi saat pagi hari untuk cahaya terbaik dan suasana tenang.", "Gunakan jalur trekking yang sudah ditetapkan.", "Nikmati teh beras merah hangat buatan warga desa."],
      },
      {
        id: "jr-3",
        category: "Bebas Plastik",
        date: "Nov 2026",
        title: "7 Hari Menjelajah Bali Tanpa Plastik Sekali Pakai",
        excerpt: "Catatan lapangan membuktikan bahwa liburan hemat, nyaman, dan bebas sampah plastik sangat mudah dijalankan.",
        image: "assets/images/plastic.jpg",
        fallback: "plastic",
        full: "Dari pasar pagi di Gianyar hingga tepian pantai Badung, hampir semua pedagang kini tersenyum hangat ketika melihat pembeli membawa wadah atau tas kain sendiri. Kunci utamanya cukup menyiapkan starter kit kecil di tas harian.",
        tips: ["Starter kit ideal: tumbler, tas kain lipat, dan sedotan bambu.", "Ucapkan 'tidak pakai kantong plastik' sejak memesan.", "Pilih penginapan yang menyediakan dispenser air galon."],
      },
      {
        id: "jr-4",
        category: "Alam & Pesisir",
        date: "Nov 2026",
        title: "Merawat Birunya Pesisir Nusa Penida dari Sampah Laut",
        excerpt: "Kisah para pemuda bahari yang merutinkan bersih pantai dan edukasi wisata selam berkelanjutan.",
        image: "assets/images/penida.jpg",
        fallback: "penida",
        full: "Arus laut yang kuat sering membawa sampah kiriman ke beberapa teluk. Berkat kolaborasi pemandu wisata lokal, nelayan, dan wisatawan, aksi bersih pantai rutin kini menjadi bagian dari agenda bulanan pulau.",
        tips: ["Pilih operator wisata yang aktif mengelola sampahnya.", "Bawa kantong kecil untuk memungut sampah plastik ringan di pantai.", "Jangan mengganggu penyu atau pari manta."],
      },
      {
        id: "jr-5",
        category: "Ruang Sakral",
        date: "Okt 2026",
        title: "Menghargai Tradisi Melasti & Kesucian Sumber Air",
        excerpt: "Memahami pentingnya jalur menuju pantai dan danau sebagai pusat penyucian dalam kalender adat Bali.",
        image: "assets/images/tirta.jpg",
        fallback: "tirta",
        full: "Menjelang Hari Raya Nyepi, ribuan warga berjalan kaki menuju pantai dan sumber mata air dalam prosesi Melasti. Pengunjung sangat dihargai bila memilih memberi jalan, mengenakan busana sopan, dan menjaga ketertiban lalu lintas.",
        tips: ["Hindari menerobos barisan prosesi upacara.", "Matikan mesin kendaraan jika sedang berhenti di dekat iring-iringan.", "Tanyakan jadwal upacara kepada pengelola penginapan."],
      },
      {
        id: "jr-6",
        category: "Budaya",
        date: "Okt 2026",
        title: "Bangkitnya Kerajinan Bambu Ramah Lingkungan di Gianyar",
        excerpt: "Generasi muda Bali menghidupkan kembali tradisi anyaman bambu sebagai pengganti kemasan plastik modern.",
        image: "assets/images/ubud.jpg",
        fallback: "ubud",
        full: "Bambu tumbuh cepat tanpa merusak tanah dan dapat terurai alami. Banyak pengrajin di Gianyar kini menggabungkan teknik anyaman klasik dengan desain modern yang diminati pasar lokal maupun internasional.",
        tips: ["Pilih oleh-oleh fungsional berbahan alam.", "Tanyakan asal bahan kepada pengrajin.", "Bagikan kisah karya mereka untuk mendukung promosi lokal."],
      },
    ],
  };
})();
