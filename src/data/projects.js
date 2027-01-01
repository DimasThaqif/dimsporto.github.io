import bincoImg from "../assets/img/bincobaru.png";
import absenImg from "../assets/img/absenbaru.png";
import konektraImg from "../assets/img/konektra.jpg";
import bengkelImg from "../assets/img/bengkelbaru.png";
import diggityImg from "../assets/img/diggitybaru.png";
import manajemenImg from "../assets/img/Manajemen.png";
import solarImg from "../assets/img/solar.png";
import karimunImg from "../assets/img/karimun.png";
import bookImg from "../assets/img/Book.png";
import cyclemotoImg from "../assets/img/cyclemoto.png";

import konektraShowcase from "../assets/img/previews/konektra-showcase.png";
import karimunSejarah from "../assets/img/previews/karimun-sejarah.png";
import karimunGeografis from "../assets/img/previews/karimun-geografis.png";
import karimunDemografi from "../assets/img/previews/karimun-demografi.png";
import bookshelfForm from "../assets/img/previews/bookshelf-form.png";
import bookshelfRacks from "../assets/img/previews/bookshelf-racks.png";
import bincoFigma from "../assets/img/previews/binco-figma.png";
import bengkelFigma from "../assets/img/previews/bengkel-figma.png";
import diggityFigma from "../assets/img/previews/diggity-figma.png";

export const uiuxProjects = [
  {
    id: "uiux-binco",
    title: "Company Profile",
    description: "PT Binco Ran Nusantara",
    imgUrl: bincoImg,
    gallery: [
      {
        src: bincoImg,
        caption: "Tampilan halaman katalog produk unggulan PT Binco Ran Nusantara",
      },
      {
        src: bincoFigma,
        caption: "Eksplorasi alur layar di Figma: Home, About, Product, Detail Produk, Gallery, dan Contact",
      },
    ],
    link: "https://docs.google.com/presentation/d/1OqlI_LPHiwV8RPvexBYxz6FBWv9dtHjJ2YqWPEHDmPM/edit?usp=sharing",
    linkLabel: "Lihat Presentasi UI/UX",
    category: "UI/UX Design",
    role: "UI/UX Designer (Freelance)",
    period: "Freelance Project (3 Bulan)",
    client: "PT Binco Ran Nusantara",
    fromCV: false,
    summary:
      "Perancangan antarmuka website Company Profile dan konsep dashboard internal untuk PT Binco Ran Nusantara guna memperkuat citra perusahaan serta mempermudah calon mitra memahami lini mesin pengolahan produk turunan serabut kelapa.",
    highlights: [
      "Menyusun arsitektur informasi dan alur navigasi utama mencakup Home, About, Product (termasuk halaman detail Cocorope & Flower Pot), Gallery, Contact, dan Login.",
      "Merancang katalog produk unggulan dan konsep dashboard internal dalam bentuk prototipe interaktif siap uji.",
      "Menyelaraskan identitas visual brand ke dalam tata letak web yang bersih, konsisten, dan responsif.",
    ],
    tools: ["Figma", "UI Design", "UX Research", "Wireframing", "Interactive Prototype"],
  },
  {
    id: "uiux-attendance",
    title: "Employee Attendance App",
    description: "Self Project",
    imgUrl: absenImg,
    link: "https://docs.google.com/presentation/d/1vaPH2t6QdaPOLfs_f_g-rvAojXYGiSTz2J9CAHNyAe8/edit?usp=sharing",
    linkLabel: "Lihat Presentasi UI/UX",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    period: "Self Project",
    client: "Self Project",
    fromCV: false,
    summary:
      "Perancangan antarmuka aplikasi mobile absensi pegawai berbasis GPS untuk menyederhanakan pencatatan kehadiran harian, pengajuan izin/cuti, serta pemantauan rekap kehadiran karyawan secara transparan.",
    highlights: [
      "Merancang alur autentikasi serta halaman utama absensi yang terintegrasi dengan verifikasi peta lokasi secara real-time.",
      "Mendesain form pengajuan perizinan dan cuti lengkap dengan pemilihan rentang tanggal serta unggah lampiran pendukung.",
      "Menyusun halaman rekap kehadiran berdasarkan rentang tanggal agar riwayat presensi cepat ditinjau.",
    ],
    tools: ["Figma", "Mobile UI/UX", "User Flow", "Prototyping"],
  },
  {
    id: "uiux-konektra",
    title: "Deaf and Speech Impaired App",
    description: "Bangkit Academy",
    imgUrl: konektraImg,
    gallery: [
      {
        src: konektraImg,
        caption: "Identitas visual & konsep antarmuka aplikasi mobile KonekTra",
      },
      {
        src: konektraShowcase,
        caption: "Showcase 4 layar utama: Deteksi Bahasa Isyarat, Splash Screen, Rekam Suara (Text to Sign), dan Output Teks",
      },
    ],
    link: "https://www.figma.com/proto/mhEqkLbxb0YR1KsQbDXhQd/KonekTra-Prototype?page-id=0%3A1&node-id=10-629&p=f&viewport=55%2C472%2C0.23&t=9nPuxdOgWnrwUgv0-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2%3A613",
    linkLabel: "Lihat Prototipe Figma",
    category: "UI/UX Design",
    role: "UI/UX Designer & Android Developer",
    period: "Agustus 2023 – Januari 2024",
    client: "Bangkit Academy led by Google, GoTo, and Traveloka",
    fromCV: true,
    cvExperience: "Android Developer (Kotlin) — Bangkit Academy",
    summary:
      "Perancangan UI/UX dan prototipe interaktif KonekTra (Capstone Team CH2-PS179) — aplikasi mobile inklusif yang menjembatani komunikasi tanpa hambatan bagi penyandang tunarungu dan tunawicara.",
    highlights: [
      "Merancang antarmuka komunikasi inklusif di Figma dengan fokus pada keterbacaan tinggi, alur sederhana, dan kemudahan akses bagi pengguna berkebutuhan khusus.",
      "Mendesain 3 fitur inti komunikasi: Text to Speech, Text to Sign, dan Sign to Text beserta kontrol simpan serta hapus riwayat percakapan.",
      "Menyiapkan komponen desain terstruktur di Figma agar langsung siap diimplementasikan ke aplikasi Android berbasis Kotlin.",
      "Berkolaborasi intensif bersama tim lintas disiplin (Machine Learning, Cloud Computing, Mobile Development) dari tahap riset hingga validasi prototipe.",
    ],
    tools: ["Figma", "Mobile UI/UX", "Interactive Prototype", "Accessibility"],
  },
  {
    id: "uiux-bengkel",
    title: "Workshop Ticket Retrieval App",
    description: "Bengkel Bowo",
    imgUrl: bengkelImg,
    gallery: [
      {
        src: bengkelImg,
        caption: "Tampilan utama pengambilan antrian digital dan katalog layanan servis Bengkel Bowo",
      },
      {
        src: bengkelFigma,
        caption: "Alur lengkap layar User (Antrian, History, Profile) dan Admin (Invoice Masuk, Detail Invoice) di Figma",
      },
    ],
    link: "https://docs.google.com/presentation/d/1HTgpOMMlc5Udu1qfUQwkA6KzCFIp9zr5W65Zr3WB3aE/edit?usp=sharing",
    linkLabel: "Lihat Presentasi UI/UX",
    category: "UI/UX Design",
    role: "UI/UX Designer (Freelance)",
    period: "Freelance Project (1 Bulan)",
    client: "Bengkel Bowo",
    fromCV: false,
    summary:
      "Perancangan UI/UX aplikasi mobile antrian dan pemesanan servis bengkel secara online untuk Bengkel Bowo, mengurangi waktu tunggu di lokasi melalui sistem tiket digital untuk pelanggan dan pengelola.",
    highlights: [
      "Melakukan user research, pemetaan user flow, dan wireframing untuk alur ambil antrian online, estimasi waktu tunggu, serta notifikasi status servis.",
      "Merancang sisi User mencakup Login, Homepage, Ambil Antrian, Katalog Jasa Servis, History, dan Profile.",
      "Merancang sisi Admin mencakup Register, Login, Homepage, Invoice Masuk, Detail Invoice, History, dan Profile.",
    ],
    tools: ["Figma", "Mobile UI/UX", "User Research", "Wireframing", "Prototyping"],
  },
  {
    id: "uiux-diggity",
    title: "Company Profile dan E-learning",
    description: "Diggity — CV. Sinergi Cita Digital",
    imgUrl: diggityImg,
    gallery: [
      {
        src: diggityImg,
        caption: "Desain halaman utama Company Profile dan solusi bisnis berbasis cloud Diggity",
      },
      {
        src: diggityFigma,
        caption: "Keseluruhan sistem desain halaman website, katalog produk, dan modul E-learning Diggity di Figma",
      },
    ],
    link: "https://docs.google.com/presentation/d/1ZJfwuTPfcEZGqHL1QIq8B3gLmpdgUUj6_Evz4PRKzdw/edit?usp=sharing",
    linkLabel: "Lihat Presentasi UI/UX",
    category: "UI/UX & Frontend",
    role: "UI/UX Designer & Frontend Developer",
    period: "CV. Sinergi Cita Digital (±1 Tahun)",
    client: "Diggity (CV. Sinergi Cita Digital)",
    fromCV: false,
    summary:
      "Redesain UI/UX sekaligus pengembangan antarmuka frontend untuk website Company Profile dan platform E-learning Diggity milik CV. Sinergi Cita Digital yang berfokus pada layanan digitalisasi bisnis berbasis cloud.",
    highlights: [
      "Melakukan riset pengguna, redesain user flow, dan perancangan antarmuka modern untuk halaman Layanan, Produk, Akademi (E-learning), Panduan, dan Tentang.",
      "Mengimplementasikan komponen frontend modular dan reusable menggunakan TypeScript agar antarmuka konsisten serta mudah dikembangkan.",
      "Membangun design system dan alur Sign In / Sign Up yang konsisten untuk pengalaman desktop maupun responsif.",
    ],
    tools: ["Figma", "TypeScript", "Web UI/UX", "Design System", "Prototyping"],
  },
  {
    id: "uiux-management",
    title: "Management App",
    description: "DianMandiri Group",
    imgUrl: manajemenImg,
    link: null,
    linkLabel: null,
    category: "UI/UX Design",
    role: "UI/UX Designer (Freelance)",
    period: "Freelance Project",
    client: "DianMandiri Group",
    fromCV: false,
    summary:
      "Perancangan UI/UX aplikasi mobile manajemen bisnis dan keuangan untuk DianMandiri Group guna memantau arus kas, stok barang, transaksi penjualan, serta laporan laba rugi secara terpusat.",
    highlights: [
      "Merancang dashboard Laporan Laba Rugi yang merangkum Total Pemasukan, Total Pengeluaran, dan Laba Bersih secara instan dan mudah dibaca.",
      "Mendesain navigasi operasional bisnis mencakup Barang/Jasa, Kategori, Manajemen Stok, Supplier, Pembelian Barang, dan Transaksi Penjualan.",
      "Menyusun halaman Laporan Penjualan bulanan lengkap dengan visualisasi grafik tren transaksi, filter staff, dan fitur ekspor laporan.",
    ],
    tools: ["Figma", "Mobile UI/UX", "Data Visualization UI", "Design System"],
  },
];

export const programmingProjects = [
  {
    id: "prog-konektra",
    title: "Deaf and Speech Impaired App",
    description: "Bangkit Academy",
    imgUrl: konektraImg,
    gallery: [
      {
        src: konektraShowcase,
        caption: "4 layar utama KonekTra: Deteksi Bahasa Isyarat (Sign to Text), Splash Screen, Rekam Suara (Text to Sign), dan Output Teks",
      },
      {
        src: konektraImg,
        caption: "Identitas aplikasi mobile KonekTra — Capstone Bangkit Academy CH2-PS179",
      },
    ],
    link: "https://github.com/DimasThaqif/KonektraApplication",
    linkLabel: "Buka Repository GitHub",
    category: "Mobile Development",
    role: "Android Developer (Kotlin)",
    period: "Agustus 2023 – Januari 2024",
    client: "Bangkit Academy led by Google, GoTo, and Traveloka",
    fromCV: true,
    cvExperience: "Android Developer (Kotlin) — Bangkit Academy",
    summary:
      "Aplikasi Android inklusif KonekTra (Capstone Bangkit Academy CH2-PS179) yang dibangun menggunakan Kotlin untuk membantu komunikasi dua arah bagi teman tuli dan teman bisu melalui fitur Text to Speech, Text to Sign, dan Sign to Text secara real-time.",
    highlights: [
      "Mengonversi desain antarmuka dari Figma menjadi komponen aplikasi Android yang responsif menggunakan Kotlin dan Jetpack Components.",
      "Menerapkan Clean Architecture dan pola MVVM agar kode terstruktur rapi, mudah diuji, dan fleksibel untuk pengembangan fitur lanjutan.",
      "Mengintegrasikan aplikasi Android dengan REST API layanan Cloud Computing dan Firebase untuk pemrosesan serta pengelolaan data secara real-time.",
      "Berkolaborasi aktif dalam tim pengembangan lintas divisi menggunakan GitHub sebagai version control.",
    ],
    tools: ["Kotlin", "Android", "MVVM", "Clean Architecture", "Firebase", "REST API", "GitHub"],
  },
  {
    id: "prog-solarrepo",
    title: "Solar Repo",
    description: "PT. Bina Lintas Usaha Ekonomi",
    imgUrl: solarImg,
    gallery: [
      {
        src: solarImg,
        caption: "Peta interaktif monitoring sebaran panel surya di Indonesia dengan fitur pencarian lokasi dan pin dinamis",
      },
    ],
    link: "https://github.com/HajrilMalik/SolarRepo",
    linkLabel: "Buka Repository GitHub",
    category: "Web Development",
    role: "Frontend Developer (React.js)",
    period: "Agustus 2024 – Desember 2024",
    client: "PT. Bina Lintas Usaha Ekonomi",
    fromCV: true,
    cvExperience: "Frontend Developer (React.js) — PT. Bina Lintas Usaha Ekonomi",
    summary:
      "Aplikasi web monitoring sebaran penggunaan panel surya di Indonesia yang dibangun menggunakan React.js di PT. Bina Lintas Usaha Ekonomi, menghadirkan pemetaan lokasi interaktif, grafik data, serta pengelolaan data secara real-time.",
    highlights: [
      "Menghubungkan antarmuka frontend dengan layanan backend melalui integrasi REST API sehingga titik lokasi dan data monitoring tampil secara real-time.",
      "Membangun dashboard visualisasi data dan peta interaktif (Leaflet) lengkap dengan fitur pencarian lokasi serta optimasi state/render.",
      "Mengembangkan fitur CRUD (Create, Read, Update, Delete) untuk pengelolaan data sistem secara terstruktur.",
      "Menerapkan prinsip Clean Architecture untuk menjaga struktur kode tetap bersih, mudah dipahami, dan mudah beradaptasi terhadap perubahan.",
      "Berkolaborasi aktif bersama tim developer menggunakan GitHub sebagai alat manajemen versi kode.",
    ],
    tools: ["React.js", "REST API", "Clean Architecture", "CRUD", "Leaflet Map", "Tailwind CSS", "GitHub"],
  },
  {
    id: "prog-cyclemoto",
    title: "CycleMoto",
    description: "BNSP Project — Junior Web Developer",
    imgUrl: cyclemotoImg,
    gallery: [
      {
        src: cyclemotoImg,
        caption: "Halaman utama website profil usaha dan layanan bengkel sepeda motor CycleMoto (PHP Native & Bootstrap)",
      },
    ],
    link: null,
    linkLabel: null,
    category: "Web Development",
    role: "Junior Web Developer (PHP Native & HTML)",
    period: "Juni 2024 – Juli 2024",
    client: "Vocational School Graduate Academy DTS / Sertifikasi BNSP",
    fromCV: true,
    cvExperience: "Junior Web Developer (HTML) — VSGA Digital Talent Scholarship (BNSP)",
    summary:
      "Website profil usaha dan layanan bengkel sepeda motor CycleMoto yang dikembangkan untuk Uji Kompetensi Sertifikasi BNSP Junior Web Developer menggunakan PHP Native, HTML5, CSS (Bootstrap), dan MySQL tanpa framework eksternal.",
    highlights: [
      "Membangun halaman web fungsional meliputi Beranda, About Us, Produk Kami, Kontak Kami, Galeri, dan halaman Daftar menggunakan PHP Native, HTML, CSS, dan Bootstrap.",
      "Melakukan slicing desain antarmuka menjadi halaman web responsif dengan navigasi intuitif dan tata letak yang terstruktur.",
      "Mengimplementasikan validasi form sederhana, alur server-side PHP, serta koneksi database MySQL untuk pengelolaan data aplikasi.",
      "Menerapkan konsep Clean Architecture agar struktur file dan logika kode lebih terorganisir serta mudah dipelihara.",
    ],
    tools: ["PHP Native", "HTML5", "CSS3", "Bootstrap", "MySQL", "Clean Architecture"],
  },
  {
    id: "prog-karimun",
    title: "LandingPage Karimun",
    description: "Dicoding Project",
    imgUrl: karimunImg,
    gallery: [
      {
        src: karimunSejarah,
        caption: "Halaman utama: navigasi, artikel Sejarah Kabupaten Karimun, dan panel ringkasan informasi wilayah",
      },
      {
        src: karimunGeografis,
        caption: "Bagian Kecamatan & Geografis menampilkan peta sebaran 14 kecamatan di Kabupaten Karimun",
      },
      {
        src: karimunDemografi,
        caption: "Bagian Demografi & Keagamaan lengkap dengan data statistik penduduk dan footer responsif",
      },
    ],
    link: "https://github.com/DimasThaqif/Karimun",
    linkLabel: "Buka Repository GitHub",
    category: "Web Development",
    role: "Frontend Developer (JavaScript)",
    period: "Maret 2024 – April 2024",
    client: "DBS Foundation Coding Camp (Dicoding)",
    fromCV: true,
    cvExperience: "Frontend Developer (JavaScript) — DBS Foundation Coding Camp",
    summary:
      "Halaman landing page informatif dan responsif yang memperkenalkan Kabupaten Karimun (Provinsi Kepulauan Riau) mulai dari sejarah, peta geografis kecamatan, hingga data demografi dengan penerapan HTML5 semantik dan prinsip clean code.",
    highlights: [
      "Membangun halaman landing page yang interaktif dan responsif menggunakan HTML, CSS, dan JavaScript modern (ES6).",
      "Menerapkan elemen semantik HTML5 (header, nav, main, article, aside, footer) untuk meningkatkan keterbacaan kode, SEO, dan aksesibilitas.",
      "Menyusun tata letak konten dan panel informasi samping secara rapi agar tetap nyaman dibaca di berbagai ukuran layar.",
    ],
    tools: ["HTML5 Semantik", "CSS3", "JavaScript (ES6)", "Responsive Design", "GitHub"],
  },
  {
    id: "prog-bookshelf",
    title: "BookSelf",
    description: "Dicoding Project",
    imgUrl: bookImg,
    gallery: [
      {
        src: bookshelfForm,
        caption: "Form Tambah Buku Baru dan fitur pencarian judul buku secara instan",
      },
      {
        src: bookshelfRacks,
        caption: "Pengelolaan rak Belum Selesai Dibaca & Selesai Dibaca dengan aksi pindah rak dan hapus data (CRUD + Local Storage)",
      },
    ],
    link: "https://github.com/DimasThaqif/bookshelf-app-starter-project",
    linkLabel: "Buka Repository GitHub",
    category: "Web Development",
    role: "Frontend Developer (JavaScript)",
    period: "Maret 2024 – April 2024",
    client: "DBS Foundation Coding Camp (Dicoding)",
    fromCV: true,
    cvExperience: "Frontend Developer (JavaScript) — DBS Foundation Coding Camp",
    summary:
      "Aplikasi web manajemen daftar bacaan (Bookshelf App) berbasis JavaScript (ES6) dan Local Storage yang memungkinkan pengguna menambah, mencari, memindahkan status rak baca, serta menghapus data buku secara real-time di browser.",
    highlights: [
      "Merancang dan mengimplementasikan fitur CRUD (Create, Read, Update, Delete) manajemen buku secara penuh dengan persistensi data menggunakan Web Local Storage.",
      "Menerapkan atribut data-testid dan data-bookid pada elemen interaktif untuk mempermudah pengujian otomatis (automated testing) dan manipulasi DOM.",
      "Menulis kode dengan prinsip clean code dan elemen semantik HTML agar aplikasi mudah dipelihara serta ramah aksesibilitas.",
      "Memanfaatkan fitur JavaScript modern (ES6) serta memahami konsep otomatisasi pengujian menggunakan Node.js.",
    ],
    tools: ["HTML5 Semantik", "CSS3", "JavaScript (ES6)", "Local Storage", "Node.js", "CRUD"],
  },
];
