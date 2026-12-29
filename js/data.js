/* ==========================================================================
   DATA KONTEN — JEJAK LESTARI BALI
   --------------------------------------------------------------------------
   - Isi `brand.logoImage` dengan path logo pertamamu (mis. "assets/logo.png")
     agar langsung menggantikan SVG default tanpa mengubah HTML/CSS.
   - Isi properti `image` pada slide/jurnal/aksi dengan path foto aslimu
     (mis. "assets/subak.jpg"). Jika dikosongkan, ilustrasi SVG tematik Bali
     akan otomatis tampil agar website tetap rapi tanpa gambar rusak.
   ========================================================================== */

window.JLB_DATA = {
  brand: {
    name: "Jejak Lestari Bali",
    tagline: "Merawat Ruang Sakral & Budaya",
    logoImage: "" // <-- Contoh: "assets/logo-pertama.png"
  },

  categories: [
    { id: "semua", label: "Semua" },
    { id: "ruang-sakral", label: "Ruang Sakral" },
    { id: "budaya", label: "Budaya" }
  ],

  heroSlides: [
    {
      id: "hero-1",
      eyebrow: "Arsip Digital Bali",
      title: "Menjaga Ruang Sakral di Tengah Arus Zaman",
      subtitle: "Dokumentasi visual, cerita lapangan, dan aksi nyata untuk merawat harmoni pura, mata air suci, serta nilai adat Bali.",
      ctaLabel: "Jelajahi Jurnal",
      ctaTarget: "#jurnal",
      secondaryLabel: "Lihat Aksi Nyata",
      secondaryTarget: "#aksi-nyata",
      artTheme: "pura",
      image: ""
    },
    {
      id: "hero-2",
      eyebrow: "Warisan Irigasi",
      title: "Subak & Air Suci Penopang Kehidupan",
      subtitle: "Sistem pengairan berbasis gotong royong dan Tri Hita Karana yang telah menghidupi sawah serta komunitas Bali lintas generasi.",
      ctaLabel: "Baca Kisah Subak",
      ctaTarget: "#jurnal",
      secondaryLabel: "Ikut Gerakan",
      secondaryTarget: "#aksi-nyata",
      artTheme: "subak",
      image: ""
    },
    {
      id: "hero-3",
      eyebrow: "Tradisi & Identitas",
      title: "Budaya yang Hidup Karena Terus Dirawat",
      subtitle: "Dari lontar tua, gamelan banjar, hingga upacara harian—setiap jejak kecil menyambung napas kebudayaan Pulau Dewata.",
      ctaLabel: "Buka Fakta Menarik",
      ctaTarget: "#tahukah-kamu",
      secondaryLabel: "Arsip Budaya",
      secondaryTarget: "#jurnal",
      artTheme: "budaya",
      image: ""
    },
    {
      id: "hero-4",
      eyebrow: "Kolaborasi Warga",
      title: "Satu Langkah Kecil dari Setiap Banjar",
      subtitle: "Perubahan besar bermula dari bersih-bersih beji, pemetaan situs sakral, dan edukasi ramah lingkungan untuk generasi muda.",
      ctaLabel: "Mulai Berkontribusi",
      ctaTarget: "#aksi-nyata",
      secondaryLabel: "Salin Tautan",
      secondaryTarget: "#ctaHeading",
      artTheme: "pesisir",
      image: ""
    }
  ],

  stats: [
    { icon: "temple", value: 120, suffix: "+", label: "Ruang Sakral Terdokumentasi" },
    { icon: "leaf", value: 48, suffix: "", label: "Aksi Nyata Komunitas" },
    { icon: "users", value: 15, suffix: "rb+", label: "Pembaca & Kontributor" }
  ],

  jurnal: [
    {
      id: "jurnal-1",
      category: "ruang-sakral",
      title: "Beji dan Mata Air: Jantung Spiritual di Pinggir Desa",
      excerpt: "Lebih dari sekadar sumber air, beji merupakan ruang penyucian yang menjaga keselarasan warga desa adat dengan alam sekitar.",
      readTime: "4 mnt baca",
      date: "18 Des 2026",
      location: "Gianyar, Bali",
      artTheme: "subak",
      image: "",
      body: [
        "Di banyak desa adat di Bali, mata air atau beji tidak pernah dianggap sekadar titik geografis. Ia dirawat sebagai ruang sakral yang menghubungkan kebutuhan sehari-hari warga dengan rasa hormat kepada alam.",
        "Keberadaan pepohonan rindang di sekitar beji berfungsi ganda: menjadi peneduh upacara sekaligus menjaga daya serap tanah agar debit air tetap stabil sepanjang tahun.",
        "Pendataan ulang batas hijau di sekitar mata air menjadi kunci agar pembangunan fisik tidak menggerus ruang resapan yang telah dijaga turun-temurun."
      ],
      highlight: "Merawat mata air berarti menjaga napas spiritual sekaligus ketahanan air bersih generasi berikutnya."
    },
    {
      id: "jurnal-2",
      category: "ruang-sakral",
      title: "Etika Sederhana Saat Mengunjungi Pura",
      excerpt: "Memahami makna busana adat, area suci, dan ketenangan langkah agar kunjungan tetap menghormati fungsi sakral pura.",
      readTime: "3 mnt baca",
      date: "12 Des 2026",
      location: "Bali Tengah",
      artTheme: "pura",
      image: "",
      body: [
        "Pura adalah ruang ibadah yang hidup setiap hari, bukan semata panggung latar foto. Mengenakan kamen dan selendang menjadi bentuk penghormatan sederhana saat memasuki area dalam.",
        "Memperhatikan tanda batas area utama mandala, menjaga suara tetap lembut, serta tidak naik ke pelinggih membantu menjaga kekhusyukan umat yang sedang sembahyang.",
        "Edukasi singkat di gerbang pura dan media digital terbukti efektif menumbuhkan kesadaran wisatawan tanpa mengurangi keramahan tuan rumah."
      ],
      highlight: "Penghormatan terbaik bagi tempat suci adalah hadir dengan kesadaran, bukan sekadar kamera."
    },
    {
      id: "jurnal-3",
      category: "budaya",
      title: "Filosofi Canang Sari dalam Keseharian Masyarakat",
      excerpt: "Susunan bunga warna-warni setiap pagi mengajarkan rasa syukur, keseimbangan, dan kesadaran akan waktu yang berjalan.",
      readTime: "5 mnt baca",
      date: "04 Des 2026",
      location: "Denpasar, Bali",
      artTheme: "budaya",
      image: "",
      body: [
        "Di antara riuhnya lalu lintas pagi, tangan-tangan terampil tetap meletakkan canang sari dengan tenang. Setiap unsur di dalamnya—janur, bunga, dan dupa—menyimpan simbol rasa terima kasih.",
        "Kini semakin banyak keluarga yang memastikan bahan canang kembali sepenuhnya alami tanpa tambahan plastik atau kawat agar mudah menyatu kembali dengan tanah.",
        "Kebiasaan kecil yang tampak sederhana ini menunjukkan bagaimana tradisi bisa terus beradaptasi dengan prinsip ramah lingkungan."
      ],
      highlight: "Rasa syukur tidak harus mewah; ketulusan dan kepedulian pada alam menjadikannya utuh."
    },
    {
      id: "jurnal-4",
      category: "budaya",
      title: "Aksara di Atas Lontar: Merawat Pustaka Masa Lalu",
      excerpt: "Lembaran daun lontar menyimpan catatan pengobatan, tata ruang, dan sastra yang relevan dibaca kembali hari ini.",
      readTime: "6 mnt baca",
      date: "27 Nov 2026",
      location: "Karangasem, Bali",
      artTheme: "pesisir",
      image: "",
      body: [
        "Sebelum kertas dan layar digital hadir, para penulis Bali menggoreskan aksara di atas daun rontal yang diolah telaten agar tahan ratusan tahun.",
        "Upaya digitalisasi dan pembersihan rutin membantu menyelamatkan naskah dari kelembapan maupun serangga tanpa mencabut lontar dari lingkungan budayanya.",
        "Kolaborasi pemuda desa dengan para tetua membuka peluang agar isi lontar dapat dipelajari lebih luas dalam bahasa yang mudah dipahami."
      ],
      highlight: "Menjaga lontar bukan hanya mengawetkan daun tua, melainkan menghidupkan kembali pengetahuan leluhur."
    },
    {
      id: "jurnal-5",
      category: "ruang-sakral",
      title: "Candi Bentar dan Batas Antara Ramai serta Tenang",
      excerpt: "Gerbang terbelah simetris khas Bali menandai peralihan suasana batin sebelum seseorang melangkah masuk ke ruang persembahyangan.",
      readTime: "4 mnt baca",
      date: "19 Nov 2026",
      location: "Bangli, Bali",
      artTheme: "pura",
      image: "",
      body: [
        "Bentuk Candi Bentar yang seakan membelah gunung menjadi dua sisi melambangkan keseimbangan dua unsur kehidupan yang saling melengkapi.",
        "Secara psikologis dan arsitektural, melintasi ambang gerbang mengajak pengunjung memperlambat langkah, menarik napas, dan melepaskan hiruk-pikuk luar.",
        "Penggunaan batu alam lokal dan ukiran pengrajin setempat membuat tiap gerbang memiliki karakter khas desa masing-masing."
      ],
      highlight: "Arsitektur tradisional Bali dirancang bukan hanya untuk dilihat mata, melainkan untuk menenangkan batin."
    },
    {
      id: "jurnal-6",
      category: "budaya",
      title: "Balai Banjar: Ruang Tumbuhnya Gotong Royong",
      excerpt: "Dari latihan tabuh gamelan anak-anak hingga musyawarah desa, balai banjar menjaga ikatan sosial tetap hangat.",
      readTime: "4 mnt baca",
      date: "10 Nov 2026",
      location: "Badung, Bali",
      artTheme: "budaya",
      image: "",
      body: [
        "Hampir setiap desa di Bali berdenyut dari balai banjar. Di tempat terbuka inilah berbagai generasi bertemu tanpa sekat formal yang kaku.",
        "Saat menjelang hari raya, warga menyiapkan perlengkapan upacara bersama-sama sambil berbagi cerita dan tawa.",
        "Menjadikan balai banjar sebagai ruang belajar kreatif bagi anak muda memperkuat kesinambungan adat di tengah perubahan gaya hidup modern."
      ],
      highlight: "Kekuatan terbesar sebuah tradisi lahir dari rasa kebersamaan di ruang warganya sendiri."
    }
  ],

  aksi: [
    {
      id: "aksi-1",
      category: "ruang-sakral",
      title: "Gerakan Bersih Beji & Penanaman Pohon Penyerap Air",
      excerpt: "Aksi mingguan membersihkan jalur sampah dan menanam bibit lokal di sekitar mata air desa.",
      location: "Ubud & Sukawati",
      status: "Sedang Berjalan",
      participants: 84,
      target: 120,
      artTheme: "subak",
      image: "",
      body: [
        "Relawan warga dan pelajar berkumpul setiap akhir pekan untuk memilah sampah anorganik di sekitar aliran beji agar kesucian dan kejernihan air tetap terjaga.",
        "Selain kerja bakti, dilakukan penanaman bibit pohon lokal seperti beringin muda, pule, dan cempaka di zona penyangga.",
        "Setiap peserta akan mendapatkan panduan singkat etika kawasan mata air agar gerakan bisa direplikasi di banjar masing-masing."
      ],
      highlight: "Aksi kecil yang konsisten tiap bulan menjaga aliran mata air tetap hidup sepanjang musim."
    },
    {
      id: "aksi-2",
      category: "budaya",
      title: "Kelas Digitalisasi & Pengenalan Aksara Lontar Pemuda",
      excerpt: "Mengajak generasi muda membaca, memotret arsip secara aman, dan merawat koleksi lontar keluarga.",
      location: "Klungkung & Denpasar",
      status: "Terbuka",
      participants: 52,
      target: 80,
      artTheme: "budaya",
      image: "",
      body: [
        "Lokakarya praktis selama setengah hari ini memadukan pengenalan tata cara merawat lontar bersama tetua adat dan teknik pendokumentasian digital ramah cahaya.",
        "Peserta diajak mengenali kosakata dasar dan menyusun ringkasan isi naskah agar dapat dibagikan secara edukatif.",
        "Target akhirnya adalah membangun katalog lokal yang rapi dan mudah dicari generasi berikutnya."
      ],
      highlight: "Teknologi digital menjadi jembatan hangat untuk mempertemukan anak muda dengan warisan tertulis Bali."
    },
    {
      id: "aksi-3",
      category: "ruang-sakral",
      title: "Pemasangan Papan Etika Dwibahasa di Kawasan Pura",
      excerpt: "Menyusun informasi ramah pengunjung tentang area suci, busana adat, dan larangan meninggalkan sampah.",
      location: "Tampaksiring",
      status: "Sedang Berjalan",
      participants: 41,
      target: 60,
      artTheme: "pura",
      image: "",
      body: [
        "Papan informasi dirancang selaras dengan warna batu alam dan kayu setempat sehingga tidak merusak keindahan visual pintu masuk pura.",
        "Bahasa yang digunakan lugas, sopan, dan mudah dipahami baik oleh pengunjung nusantara maupun mancanegara.",
        "Bersamaan dengan pemasangan papan, relawan membagikan kantong kain guna ulang di beberapa titik parkir."
      ],
      highlight: "Informasi yang jelas dan santun membantu semua orang ikut menjaga kehormatan ruang suci."
    },
    {
      id: "aksi-4",
      category: "budaya",
      title: "Festival Kreasi Canang & Upakara Tanpa Plastik",
      excerpt: "Mendorong kembali pemakaian bahan alami serta pemilahan sisa bunga menjadi kompos subur.",
      location: "Gianyar",
      status: "Terbuka",
      participants: 68,
      target: 100,
      artTheme: "pesisir",
      image: "",
      body: [
        "Komunitas ibu-ibu banjar bersama generasi muda mendemonstrasikan cara merangkai upakara indah tanpa klip plastik, selotip, atau pembungkus sintetis.",
        "Sisa bunga upacara dikumpulkan untuk diolah menjadi pupuk kompos yang kembali dimanfaatkan di kebun warga.",
        "Gerakan ini juga membuka peluang bagi perajin janur dan bunga lokal untuk tumbuh bersama."
      ],
      highlight: "Tradisi asli Bali sejak dulu telah selaras dengan prinsip minim sampah."
    },
    {
      id: "aksi-5",
      category: "ruang-sakral",
      title: "Pemetaan Jalur Hijau & Ruang Terbuka Subak",
      excerpt: "Kolaborasi relawan muda dan pekaseh mendokumentasikan saluran air tradisional secara visual.",
      location: "Tabanan & Gianyar",
      status: "Sedang Berjalan",
      participants: 36,
      target: 50,
      artTheme: "subak",
      image: "",
      body: [
        "Pendataan jalur air, temuku, serta pura subak membantu mengenali titik rawan penyumbatan sebelum musim hujan tiba.",
        "Seluruh dokumentasi disusun bersama pengurus subak agar akurat dan bermanfaat untuk perencanaan perawatan bersama.",
        "Data visual juga menjadi bahan edukasi sekolah dasar sekitar agar anak-anak mengenal sumber pangan mereka."
      ],
      highlight: "Mengenal jalur air hari ini berarti menjaga masa depan sawah dan tradisi subak esok hari."
    },
    {
      id: "aksi-6",
      category: "budaya",
      title: "Ruang Latihan Gamelan & Tari Ramah Anak di Banjar",
      excerpt: "Membuka sesi sore mingguan agar anak-anak belajar seni tradisi dengan suasana menyenangkan.",
      location: "Badung & Denpasar",
      status: "Terbuka",
      participants: 93,
      target: 110,
      artTheme: "budaya",
      image: "",
      body: [
        "Sesi latihan terbuka ini mempertemukan pelatih lokal dengan anak-anak usia sekolah tanpa tekanan kompetisi berlebihan.",
        "Selain ketangkasan gerak dan tabuh, anak-anak belajar nilai disiplin, kerja sama, dan sopan santun panggung.",
        "Setiap akhir bulan diadakan pentas kecil sederhana bagi orang tua dan tetangga."
      ],
      highlight: "Ketika anak-anak menikmati proses belajarnya, budaya tidak perlu dipaksa untuk bertahan."
    }
  ],

  facts: [
    {
      num: "01",
      tag: "Ruang Sakral",
      question: "Mengapa kawasan suci di Bali selalu terbagi menjadi tiga halaman (Tri Mandala)?",
      answer: "Pembagian Nista, Madya, dan Utama Mandala mengajak manusia bergerak bertahap dari urusan duniawi menuju ruang hening terdalam, sekaligus menjaga keseimbangan antara aktivitas warga dan area persembahyangan."
    },
    {
      num: "02",
      tag: "Subak & Alam",
      question: "Apa yang membuat sistem Subak unik dibanding irigasi sawah biasa?",
      answer: "Subak bukan hanya soal pembagian air teknis, melainkan organisasi sosial dan spiritual yang mengatur jadwal tanam, musyawarah adil, serta upacara syukur melalui filosofi Tri Hita Karana."
    },
    {
      num: "03",
      tag: "Budaya",
      question: "Kenapa warna bunga pada Canang Sari tersusun menghadap arah berbeda?",
      answer: "Komposisi warna putih, merah, kuning, dan biru/hitam melambangkan penjuru mata angin dan kekuatan keseimbangan alam semesta sebagai bentuk rasa terima kasih harian."
    },
    {
      num: "04",
      tag: "Arsitektur",
      question: "Apa makna di balik gerbang Candi Bentar yang tampak terbelah dua?",
      answer: "Dua sisi yang simetris merepresentasikan dualitas hidup—seperti terang dan gelap atau baik dan buruk—yang harus berjalan berdampingan secara seimbang saat memasuki ruang suci."
    },
    {
      num: "05",
      tag: "Tradisi Lisan",
      question: "Berapa lama naskah daun lontar dapat bertahan bila dirawat dengan benar?",
      answer: "Dengan penyimpanan kering, ventilasi baik, dan pembersihan minyak kemiri secara berkala, lontar yang diolah tradisional mampu bertahan hingga ratusan tahun."
    },
    {
      num: "06",
      tag: "Harmoni Hidup",
      question: "Apa tiga pilar utama dalam filosofi Tri Hita Karana?",
      answer: "Kebahagiaan dan harmoni terjaga lewat hubungan selaras dengan Tuhan (Parahyangan), sesama manusia (Pawongan), serta alam lingkungan (Palemahan)."
    }
  ]
};
