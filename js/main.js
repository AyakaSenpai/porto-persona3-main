/**
 * ==========================================================================
 * Persona 3 Reload - Portfolio Interaction & Animation Engine
 * Authentic Atlus Aesthetic (60fps, Zero-Latency Audio, Zero Bugs)
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. Data Structures & Configuration
// --------------------------------------------------------------------------
const colors = ["fill-button-1", "fill-button-2", "fill-button-3"];

const options = [
  {
    name: "PROJECT",
    description: "View Featured Works & Projects",
    rotation: -20,
    zIndex: 1,
    offsetX: -40,
    offsetY: 25,
    fontSize: "5.15rem",
    bannerScaleX: 1.07,
    bannerScaleY: 3.35,
    tag: "PORTFOLIO WORKS",
    summary: "Featured full-stack web, mobile Flutter & machine learning NLP projects by Syaeful Ardhi",
    cards: []
  },
  {
    name: "SKILLS",
    description: "View Technical Abilities & Stack",
    rotation: -12,
    zIndex: 2,
    offsetX: -65,
    offsetY: 30,
    fontSize: "4.55rem",
    bannerScaleX: 0.96,
    bannerScaleY: 3.05,
    tag: "ABILITIES & PROFICIENCY",
    summary: "Front-end, back-end, machine learning & Cisco network engineering stack",
    cards: []
  },
  {
    name: "ABOUT",
    description: "Developer Profile & Philosophy",
    rotation: -4,
    zIndex: 3,
    offsetX: -80,
    offsetY: 35,
    fontSize: "4.85rem",
    bannerScaleX: 1.02,
    bannerScaleY: 3.25,
    tag: "PROFILE & JOURNEY",
    summary: "Syaeful Ardhi — Full-Stack, Machine Learning & Network Engineer",
    cards: []
  },
  {
    name: "CONTACT",
    description: "Initiate Communication",
    rotation: 5,
    zIndex: 4,
    offsetX: -85,
    offsetY: 40,
    fontSize: "4.65rem",
    bannerScaleX: 1.04,
    bannerScaleY: 3.2,
    tag: "COMMUNICATION CHANNELS",
    summary: "Open for full-time roles, internships, and technical collaborations",
    cards: []
  }
];

const slinkData = [
  {
    id: "rs-bethesda",
    numeral: "I",
    arcana: "ARCANA I · HIEROPHANT",
    category: "FULL-STACK WEB",
    title: "RS BETHESDA YOGYAKARTA",
    subtitle: "6-Role Hospital System · PHP & MySQL",
    liveBadge: "6-ROLE WORKFLOW LIVE",
    summary: "Sistem informasi pelayanan pasien rumah sakit end-to-end dengan 6 peran aktor, alur ganda BPJS & Umum (Kasir), observasi IGD/rawat inap transaksional, antrean TV, dan laporan terpadu PDF/Excel.",
    metrics: [
      { val: "6 Actors", lbl: "Role Workflows" },
      { val: "56 Files", lbl: "PHP Architecture" },
      { val: "BPJS / Cash", lbl: "Dual Billing" },
      { val: "IGD + TV", lbl: "Live Queue" }
    ],
    techStack: ["PHP Native", "MySQL / MariaDB", "PDO Transactions", "HTML5 / CSS3", "JavaScript", "CSRF Security"],
    repoUrl: "https://github.com/AyakaSenpai",
    repoLabel: "VIEW ON GITHUB",
    caseStudy: [
      {
        title: "Multi-Role Architecture (6 Actors)",
        desc: "Memisahkan hak akses dan dashboard untuk Pasien, Admin/IT, 14 Dokter (termasuk Klinik Umum), Farmasi, Kasir, dan Kepala Rumah Sakit dengan notifikasi lintas tahap."
      },
      {
        title: "Dual-Path Billing (Umum vs. BPJS)",
        desc: "Pasien Umum otomatis memicu tagihan konsultasi & obat di Kasir (Tunai, Debit, QRIS, Transfer + cetak struk bernomor unik) dengan kunci status lunas, sedangkan BPJS langsung mengalir tanpa kasir."
      },
      {
        title: "IGD, Rawat Inap & Antrean Live",
        desc: "Mengelola observasi IGD dan pemindahan kamar memakai row-level locking (FOR UPDATE), layar monitor antrean_tv.php, serta kuota dokter real-time dengan batas jam tiket."
      },
      {
        title: "Audit Trail & Executive Reporting",
        desc: "Dilengkapi proteksi CSRF, log aktivitas dan riwayat login Kepala RS (waktu, IP, perangkat), serta ekspor laporan harian hingga bulanan ke PDF, Excel, dan CSV."
      }
    ]
  },
  {
    id: "dani-perhutani",
    numeral: "II",
    arcana: "ARCANA II · CHARIOT",
    category: "FLUTTER MOBILE",
    title: "APLIKASI PRESENSI DANI",
    subtitle: "Offline-First GPS App · Perum Perhutani",
    liveBadge: "OFFLINE-FIRST AUTO-SYNC",
    summary: "Aplikasi presensi mobile pegawai BUMN Perum Perhutani berbasis Flutter dengan validasi koordinat GPS, peta interaktif, penyimpanan lokal SQLite saat offline, dan sinkronisasi otomatis ke REST API.",
    metrics: [
      { val: "Flutter 3", lbl: "Dart Mobile" },
      { val: "SQLite", lbl: "Offline Queue" },
      { val: "GPS Map", lbl: "Radius Check" },
      { val: "3 Channels", lbl: "Smart Alerts" }
    ],
    techStack: ["Flutter", "Dart", "Provider", "SQLite (sqflite)", "Geolocator", "flutter_map", "REST API"],
    repoUrl: "https://github.com/AyakaSenpai",
    repoLabel: "VIEW ON GITHUB",
    caseStudy: [
      {
        title: "Enterprise IT Internship Solution",
        desc: "Dikembangkan saat magang di Divisi Teknologi Informasi Perum Perhutani dan terhubung ke endpoint staging (stg-dani.perhutani.id) untuk kebutuhan absensi lapangan pegawai."
      },
      {
        title: "Offline-First & Timestamp Integrity",
        desc: "Saat koneksi hilang di area hutan/lapangan, presensi disimpan ke SQLite lokal lalu otomatis disinkronisasi oleh SyncService via connectivity_plus sambil mempertahankan tanggal & jam asli perangkat."
      },
      {
        title: "GPS Radius & Interactive Map",
        desc: "Menggunakan Geolocator dan flutter_map untuk mengambil koordinat real-time, menghitung jarak terhadap radius kerja, dan memverifikasi lokasi check-in/check-out."
      },
      {
        title: "Timezone-Aware Notifications & UX",
        desc: "Tiga kanal notifikasi Android (Absen Masuk, Peringatan Keluar, Darurat Keluar) berbasis flutter_timezone, dukungan Dark/Light Mode, splash animation kustom, dan penanganan error jaringan yang jelas."
      }
    ]
  },
  {
    id: "hsr-sentiment",
    numeral: "III",
    arcana: "ARCANA III · HERMIT",
    category: "MACHINE LEARNING · NLP",
    title: "HSR SENTIMENT ANALYSIS",
    subtitle: "IndoBERT, Naive Bayes, SVM & BiLSTM",
    liveBadge: "NLP 3-MODEL PIPELINE",
    summary: "Pipeline analisis sentimen ulasan pemain Indonesia game Honkai: Star Rail di Google Play Store: scraping terfilter tanggal, stemming Sastrawi, auto-labeling IndoBERT, hingga komparasi 3 model ML & Deep Learning.",
    metrics: [
      { val: "406 Data", lbl: "Play Reviews" },
      { val: "IndoBERT", lbl: "Auto-Label" },
      { val: "3 Models", lbl: "NB · SVM · DL" },
      { val: "BiLSTM", lbl: "Keras / TF" }
    ],
    techStack: ["Python", "IndoBERT (Hugging Face)", "Scikit-Learn", "TensorFlow / Keras", "Sastrawi", "TF-IDF"],
    repoUrl: "https://github.com/AyakaSenpai",
    repoLabel: "VIEW ON GITHUB",
    caseStudy: [
      {
        title: "Targeted Play Store Scraping",
        desc: "Mengumpulkan 406 ulasan lokal Indonesia aplikasi Honkai: Star Rail menggunakan google-play-scraper dengan continuation token, filter rentang tanggal (Nov–Des 2025), dan jeda anti-spam."
      },
      {
        title: "Indonesian NLP & IndoBERT Labeling",
        desc: "Pembersihan teks regex, stemming Sastrawi, penghapusan stopword (nlp-id), dan pelabelan otomatis Positif/Negatif/Netral via w11wo/indonesian-roberta-base-sentiment-classifier untuk menangkap slang & sarkasme."
      },
      {
        title: "Classical ML vs Deep Learning",
        desc: "Membandingkan performa TF-IDF + Multinomial Naive Bayes dan Support Vector Machine (Linear SVM) terhadap arsitektur Deep Learning Bidirectional LSTM (Embedding + SpatialDropout1D + BiLSTM)."
      },
      {
        title: "Visual Evaluation & Live Predictor",
        desc: "Menyajikan Confusion Matrix, grafik akurasi pelatihan/validasi BiLSTM, WordCloud per kelas sentimen, serta antarmuka CLI interaktif untuk menguji prediksi ketiga model secara bersamaan."
      }
    ]
  }
];

const skillTabsList = [
  { id: "frontend", code: "01", label: "FRONTEND" },
  { id: "backend", code: "02", label: "BACKEND" },
  { id: "ai", code: "03", label: "AI & ML" },
  { id: "networking", code: "04", label: "NETWORKING" }
];

const skillGroupsData = [
  {
    id: "frontend",
    title: "FRONTEND · WEBSITE & APPLICATION",
    code: "01",
    skills: [
      { name: "HTML5 · CSS3 · React · Next.js", level: 98 },
      { name: "PHP · JavaScript", level: 90 },
      { name: "UI/UX · Figma · Stitch AI", level: 90 },
      { name: "State Mgmt · Provider & SQLite", level: 85 },
      { name: "WebGL · Canvas · Google AI Studio", level: 80 },
      { name: "Flutter · Dart Mobile App", level: 78 }
    ]
  },
  {
    id: "backend",
    title: "BACKEND & CLOUD ARCHITECTURE",
    code: "02",
    skills: [
      { name: "Git · GitHub · Workflows", level: 95 },
      { name: "SQL · PHP · MySQL", level: 90 },
      { name: "Node.js · REST APIs", level: 88 },
      { name: "Python · FastAPI · Golang", level: 86 },
      { name: "Docker · CI/CD · Cloud Hosting", level: 70 }
    ]
  },
  {
    id: "ai",
    title: "AI & MACHINE LEARNING",
    code: "03",
    skills: [
      { name: "Prompt Engineering & AI Agents", level: 98 },
      { name: "Decision Tree · K-Nearest Neighbors", level: 90 },
      { name: "NLP & LLM API Integrations", level: 88 },
      { name: "TensorFlow / PyTorch · Neural Nets", level: 78 }
    ]
  },
  {
    id: "networking",
    title: "NETWORKING · IOT & LANGUAGES",
    code: "04",
    skills: [
      { name: "Cisco CCNA · VLAN & Routing", level: 88 },
      { name: "VoIP (CME) · Packet Tracer", level: 85 },
      { name: "IoT · ESP32 · Arduino · RFID", level: 85 },
      { name: "Network Security & Automation", level: 82 },
      { name: "Bahasa Indonesia · English (EPT)", level: 90 }
    ]
  }
];

const certificatesData = [
  {
    id: "ccna-cisco",
    featured: false,
    badge: "NETWORKING · CISCO",
    issuer: "CISCO NETWORKING ACADEMY",
    emblem: "CISCO CCNA",
    title: "CCNA: Enterprise Networking, Security, and Automation",
    year: "18 Sep 2026 · Universitas Pamulang",
    desc: "Sertifikasi resmi Cisco Networking Academy (Instructor: Ika Setiawan) tentang arsitektur jaringan enterprise, routing & switching, keamanan jaringan, dan otomasi. Cert ID: dfb6d2eb-fcc9-4da7-860f-f7c8f07b9d38.",
    image: "assets/certs/ccna-cisco.jpg",
    fallbackImage: "assets/certs/ccna-cisco.jpg",
    tags: ["Cisco CCNA", "ENSA", "Enterprise Networking", "Network Security", "Automation", "Packet Tracer"],
    details: [
      {
        title: "Official Credential Info",
        desc: "Issued by Cisco Networking Academy through Universitas Pamulang on 18 September 2026. Instructor: Ika Setiawan · Cert ID: dfb6d2eb-fcc9-4da7-860f-f7c8f07b9d38."
      },
      {
        title: "Core Competencies",
        desc: "Enterprise routing & switching, VLAN segmentation, VoIP (CME), ACL security policies, troubleshooting, and network automation fundamentals."
      }
    ],
    verifyUrl: "https://github.com/AyakaSenpai",
    verifyLabel: "VIEW GITHUB PROFILE"
  },
  {
    id: "dicoding-azure-genai",
    featured: false,
    badge: "GEN AI · MICROSOFT AZURE",
    issuer: "DICODING INDONESIA × MICROSOFT",
    emblem: "AZURE GEN AI",
    title: "Membangun Aplikasi Gen AI dengan Microsoft Azure",
    year: "17 Apr 2026 · Valid until Apr 2029",
    desc: "Kompetensi pengembangan aplikasi Generative AI di Azure AI Foundry: deployment LLM, Prompt Flow, Retrieval-Augmented Generation (RAG) dengan Azure AI Search, fine-tuning, dan Responsible AI (8 jam).",
    image: "assets/certs/dicoding-azure-genai.jpg",
    fallbackImage: "assets/certs/dicoding-azure-genai.jpg",
    tags: ["Azure AI Foundry", "Generative AI", "LLM Deployment", "RAG", "Prompt Flow", "Fine-Tuning"],
    details: [
      {
        title: "Credential Verification",
        desc: "Dicoding Competency Certificate ID: 53XE1QWQVZRN · Issued 17 April 2026 (Valid until 17 April 2029) · 8 Hours."
      },
      {
        title: "Key Modules Mastered",
        desc: "Azure AI Foundry SDK, LLM Model Catalog deployment, Prompt Flow, RAG indexing via Azure AI Search, open-source LLM fine-tuning, Responsible AI, and AI evaluation pipelines."
      }
    ],
    verifyUrl: "https://www.dicoding.com/certificates/53XE1QWQVZRN",
    verifyLabel: "VERIFY ON DICODING"
  },
  {
    id: "dicoding-fabric",
    featured: false,
    badge: "DATA SCIENCE · MS FABRIC",
    issuer: "DICODING INDONESIA × MICROSOFT",
    emblem: "MS FABRIC",
    title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
    year: "07 Jan 2026 · Valid until Jan 2029",
    desc: "Penerapan alur Data Science end-to-end di Microsoft Fabric: eksplorasi data di Notebook, preprocessing dengan Data Wrangler, pelacakan eksperimen Machine Learning via MLflow, hingga Batch Prediction (6 jam).",
    image: "assets/certs/dicoding-fabric.jpg",
    fallbackImage: "assets/certs/dicoding-fabric.jpg",
    tags: ["Microsoft Fabric", "Data Science", "Data Wrangler", "MLflow", "Batch Prediction", "Notebooks"],
    details: [
      {
        title: "Credential Verification",
        desc: "Dicoding Competency Certificate ID: 81P25R78YPOY · Issued 07 January 2026 (Valid until 07 January 2029) · 6 Hours."
      },
      {
        title: "Key Modules Mastered",
        desc: "End-to-end analytics on Microsoft Fabric, exploratory Notebooks, Data Wrangler preprocessing & feature transformation, MLflow experiment tracking, and deployed model batch predictions."
      }
    ],
    verifyUrl: "https://www.dicoding.com/certificates/81P25R78YPOY",
    verifyLabel: "VERIFY ON DICODING"
  },
  {
    id: "ibm-career",
    featured: false,
    badge: "PROFESSIONAL · CREDLY",
    issuer: "IBM SKILLSBUILD",
    emblem: "IBM SKILLSBUILD",
    title: "Career Management Essentials",
    year: "21 Dec 2025 · Verified Credly Badge",
    desc: "Kredensial digital resmi IBM SkillsBuild terverifikasi Credly yang mencakup perencanaan karier strategis, komunikasi profesional, dan kesiapan kerja di industri teknologi.",
    image: "assets/certs/ibm-career.jpg",
    fallbackImage: "assets/certs/ibm-career.jpg",
    tags: ["IBM SkillsBuild", "Credly Verified", "Career Strategy", "Professional Excellence"],
    details: [
      {
        title: "Credential Verification",
        desc: "Issued by IBM SkillsBuild on December 21, 2025 · Verified digital badge hosted on Credly."
      },
      {
        title: "Core Focus",
        desc: "Professional communication, career roadmap management, personal branding, and workplace readiness for engineering roles."
      }
    ],
    verifyUrl: "https://www.credly.com/badges/3306d1d3-854b-4f2f-b6ed-801480ce14b4",
    verifyLabel: "VERIFY ON CREDLY"
  }
];


function makeKotonePlaceholder(code, label, sublabel) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500"><defs><linearGradient id="kg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#2b0714"/><stop offset="55%" stop-color="#6b1030"/><stop offset="100%" stop-color="#19040c"/></linearGradient></defs><rect width="800" height="500" fill="url(#kg)"/><polygon points="0,370 800,255 800,335 0,445" fill="#ff5a8a" opacity="0.22"/><polygon points="560,0 800,0 800,210 640,245" fill="#ff85a8" opacity="0.18"/><rect x="28" y="28" width="744" height="444" fill="none" stroke="#ff7aa2" stroke-width="3" opacity="0.7"/><polygon points="48,74 218,74 198,112 28,112" fill="#ff5a8a"/><text x="122" y="99" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-style="italic" font-size="18" fill="#1b040c">${code}</text><text x="400" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-style="italic" font-size="34" fill="#ffffff">${label}</text><text x="400" y="288" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="20" fill="#ffb8cb">${sublabel}</text><line x1="190" y1="332" x2="610" y2="332" stroke="#ff7aa2" stroke-width="2" opacity="0.65"/><text x="400" y="378" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#ffd6e2" opacity="0.85">Simpan foto asli di assets/magang/ untuk mengganti preview ini</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const certTabsList = [
  { id: "certificates", code: "01", label: "CERTIFICATES", banner: "CERTIFICATES" },
  { id: "internship",   code: "02", label: "DOKUMEN MAGANG", banner: "INTERNSHIP" }
];

const internshipDocsData = [
  {
    id: "magang-perhutani-app",
    badge: "MAGANG · DIVISI TI",
    issuer: "PERUM PERHUTANI KANTOR PUSAT",
    title: "Pengembangan Aplikasi Presensi Mobile DANI (Flutter)",
    year: "Apr – Jul 2026 · Pasar Minggu, Jakarta Selatan",
    desc: "Merancang dan membangun prototipe aplikasi presensi mobile pegawai berbasis Flutter dengan validasi koordinat GPS, peta interaktif, dan sinkronisasi REST API staging.",
    image: "assets/magang/magang-1.jpg",
    fallbackImage: makeKotonePlaceholder("DOC 01 · FLUTTER", "APLIKASI PRESENSI DANI", "Divisi TI Perum Perhutani Kantor Pusat"),
    tags: ["Kerja Praktik", "Flutter & Dart", "GPS Geolocator", "REST API", "Perum Perhutani"],
    details: [
      {
        title: "Peran & Tanggung Jawab",
        desc: "Memimpin tim Kerja Praktik beranggotakan 3 mahasiswa Teknik Informatika UNPAM dalam perancangan UI/UX hingga implementasi kode Flutter."
      },
      {
        title: "Output Utama",
        desc: "Prototipe aplikasi mobile DANI yang terintegrasi ke endpoint staging stg-dani.perhutani.id lengkap dengan dark/light mode dan riwayat kehadiran."
      }
    ],
    verifyUrl: "https://github.com/AyakaSenpai",
    verifyLabel: "VIEW GITHUB PROFILE"
  },
  {
    id: "magang-offline-sync",
    badge: "TESTING · OFFLINE-FIRST",
    issuer: "PERUM PERHUTANI · FIELD TEST",
    title: "Uji Lapangan Offline-First SQLite & Smart Notification",
    year: "Mei – Jun 2026 · Validasi Teknis",
    desc: "Pengujian skenario sinyal lemah/offline memakai antrean lokal SQLite (sqflite) dengan auto-sync saat internet kembali, plus 3 kanal pengingat absen berbasis zona waktu perangkat.",
    image: "assets/magang/magang-2.jpg",
    fallbackImage: makeKotonePlaceholder("DOC 02 · OFFLINE SYNC", "SQLITE & GPS VALIDATION", "Auto-Sync & Smart Notification Testing"),
    tags: ["SQLite (sqflite)", "Connectivity Plus", "Offline-First", "Timezone Alerts"],
    details: [
      {
        title: "Integritas Waktu Perangkat",
        desc: "Memastikan data absensi offline mengirim field tanggal (Y-m-d) dan jam asli (H:i:s) agar catatan kehadiran tetap akurat saat tersinkronisasi ke server."
      },
      {
        title: "Validasi Radius & Error UX",
        desc: "Pengujian perhitungan jarak radius kantor menggunakan Geolocator dan flutter_map serta pembedaan error jaringan dengan riwayat kosong."
      }
    ],
    verifyUrl: "https://github.com/AyakaSenpai",
    verifyLabel: "VIEW GITHUB PROFILE"
  },
  {
    id: "magang-koordinasi-tim",
    badge: "KOLABORASI · TIM KP",
    issuer: "DIVISI TI · PERUM PERHUTANI",
    title: "Koordinasi Mentor Backend & Evaluasi Sistem Presensi",
    year: "Apr – Jul 2026 · Dokumentasi Kegiatan",
    desc: "Sesi diskusi teknis, penyesuaian struktur payload API bersama mentor Divisi TI, serta evaluasi kebijakan kehadiran pegawai secara langsung di lingkungan kerja BUMN.",
    image: "assets/magang/magang-3.jpg",
    fallbackImage: makeKotonePlaceholder("DOC 03 · TEAMWORK", "DISKUSI & EVALUASI TI", "Koordinasi Mentor Divisi TI Perhutani"),
    tags: ["Team Leadership", "API Integration", "Agile Collaboration", "BUMN Internship"],
    details: [
      {
        title: "Sinkronisasi Backend & Mobile",
        desc: "Menyelaraskan kontrak JSON autentikasi, profil pegawai, absensi harian, dan riwayat bulanan bersama pembimbing teknis."
      },
      {
        title: "Dokumentasi Kerja Praktik",
        desc: "Menyusun laporan teknis, diagram alur sistem, dan panduan penggunaan aplikasi untuk kebutuhan serah terima magang."
      }
    ],
    verifyUrl: "https://github.com/AyakaSenpai",
    verifyLabel: "VIEW GITHUB PROFILE"
  },
  {
    id: "magang-seminar-jurnal",
    badge: "SEMINAR KP & PUBLIKASI",
    issuer: "UNIVERSITAS PAMULANG · IMJSSEM",
    title: "Seminar Kerja Praktik & Manuskrip Jurnal IMJSSEM",
    year: "Jun – Jul 2026 · Presentasi & Publikasi",
    desc: "Pemaparan hasil magang Kerja Praktik di Fakultas Ilmu Komputer Universitas Pamulang serta penyusunan artikel ilmiah berbasis pengembangan aplikasi presensi mobile DANI.",
    image: "assets/magang/magang-4.jpg",
    fallbackImage: makeKotonePlaceholder("DOC 04 · SEMINAR KP", "PRESENTASI & JURNAL", "Universitas Pamulang · IMJSSEM"),
    tags: ["Seminar KP", "Academic Writing", "IMJSSEM", "Teknik Informatika UNPAM"],
    details: [
      {
        title: "Presentasi & Demo Langsung",
        desc: "Mendemonstrasikan alur presensi GPS, mode offline, dan notifikasi pengingat di hadapan dosen penguji Seminar Kerja Praktik."
      },
      {
        title: "Lanjutan Riset Skripsi",
        desc: "Menjadi fondasi penelitian skripsi Analisis Pola Kehadiran Pegawai menggunakan Decision Tree dan K-Nearest Neighbors (KNN)."
      }
    ],
    verifyUrl: "https://github.com/AyakaSenpai",
    verifyLabel: "VIEW GITHUB PROFILE"
  }
];

// 2. Global State & DOM Element Cache
// --------------------------------------------------------------------------
let isLoaded = false;
let isStarted = false;
let selectedIndex = 0;
let isModalOpen = false;
let isProjectPageOpen = false;
let selectedSlinkIndex = 0;
let isSkillPageOpen = false;
let currentSkillTab = "frontend";
let isCertPageOpen = false;
let currentCertTab = "certificates";
let isAboutPageOpen = false;
let isContactPageOpen = false;
let selectedContactIndex = 0;
let isWavyTransitionRunning = false;
let activeStageTimer = null;

// DOM Elements: Main Menu & Background
const bgVideoIntro = document.getElementById("background-video-intro") || document.getElementById("background-video");
const bgVideoLoop = document.getElementById("background-video-loop");
const optionsList = document.getElementById("options-list");
const sideNumber = document.getElementById("side-number");
const wavyTransitionPortal = document.getElementById("wavy-transition-portal");
const openCertHudBtn = document.getElementById("open-cert-hud-btn");

// DOM Elements: Modal
const portfolioModal = document.getElementById("portfolio-modal");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalMediaWrap = document.getElementById("modal-media-wrap");
const modalSummary = document.getElementById("modal-summary");
const modalTechStrip = document.getElementById("modal-tech-strip");
const modalCardsContainer = document.getElementById("modal-cards-container");
const modalGithubBtn = document.getElementById("modal-github-btn");
const modalActionLabel = document.getElementById("modal-action-label");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalFooterCloseBtn = document.getElementById("modal-footer-close") || document.getElementById("modal-footer-close-btn");

// DOM Elements: Project Screen (S.Link + Arcana Dossier)
const projectPage = document.getElementById("project-page");
const slinkBgVideo = document.getElementById("slink-bg-video");
const slinkCardsContainer = document.getElementById("slink-cards-container");
const slinkShowcasePanel = document.getElementById("slink-showcase-panel");
const slinkConfirmBtn = document.getElementById("slink-confirm-btn");
const slinkBackBtn = document.getElementById("slink-back-btn");

// DOM Elements: Skill Screen
const skillPage = document.getElementById("skill-page");
const skillBgVideo = document.getElementById("skill-bg-video");
const skillHeaderDiv = document.getElementById("skill-header-div");
const skillTabsNav = document.getElementById("skill-tabs-nav");
const p3rSkillsContainer = document.getElementById("p3r-skills-container");
const skillBackBtn = document.getElementById("skill-back-btn");
const skillTabPrevBtn = document.getElementById("skill-tab-prev-btn");
const skillTabNextBtn = document.getElementById("skill-tab-next-btn");

// DOM Elements: Certificates & Magang Screen (Kotone Shiomi)
const certPage = document.getElementById("cert-page");
const certBgVideo = document.getElementById("cert-bg-video");
const certHeaderDiv = document.getElementById("cert-header-div");
const certHeaderText = document.getElementById("cert-header-text");
const certTabsNav = document.getElementById("cert-tabs-nav");
const certGrid = document.getElementById("p3r-cert-grid");
const certTabPrevBtn = document.getElementById("cert-tab-prev-btn");
const certTabNextBtn = document.getElementById("cert-tab-next-btn");
const certBackBtn = document.getElementById("cert-back-btn");

// DOM Elements: About Screen
const aboutPage = document.getElementById("about-page");
const aboutBgVideo = document.getElementById("about-bg-video");
const aboutHeaderDiv = document.getElementById("about-header-div");
const aboutBackBtn = document.getElementById("about-back-btn");

// DOM Elements: Contact Screen
const contactPage = document.getElementById("contact-page");
const contactBgVideo = document.getElementById("contact-bg-video");
const contactBackBtn = document.getElementById("contact-back-btn");
const contactMailRows = document.querySelectorAll(".p3r-mail-row");

// DOM Elements: Loading Screen
const loadingScreen = document.getElementById("loading-screen");
const loadingBar = document.getElementById("loading-bar");
const loadingPercent = document.getElementById("loading-percent");

// --------------------------------------------------------------------------
// 3. Low-Latency Audio Engine (Web Audio API + Audio Pools + HTML5 Fallbacks)
// --------------------------------------------------------------------------
let audioCtx = null;
let sfxAudioBuffer = null;
let closeMenuAudioBuffer = null;
let menuUtamaAudioBuffer = null;

const SFX_POOL_SIZE = 4;
const sfxAudioPool = [];
const closeMenuAudioPool = [];
const menuUtamaAudioPool = [];
let sfxPoolIndex = 0;
let closeMenuPoolIndex = 0;
let menuUtamaPoolIndex = 0;

let hasMenuUtamaSFXPlayed = false;
let experienceEntryTime = 0;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass({ latencyHint: "interactive" });
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Pre-create light fallback HTMLAudioElement pools
for (let i = 0; i < 2; i++) {
  const a = new Audio("sfx/navigation.wav");
  a.preload = "auto";
  a.volume = 0.6;
  sfxAudioPool.push(a);

  const b = new Audio("sfx/close-menu.mp3");
  b.preload = "auto";
  b.volume = 0.75;
  closeMenuAudioPool.push(b);

  const c = new Audio("sfx/menu-utama.mp3");
  c.preload = "auto";
  c.volume = 0.8;
  menuUtamaAudioPool.push(c);
}

// Background buffer decoding for instantaneous hardware playback
async function loadAudioBuffers() {
  try {
    const [navRes, closeRes, menuRes] = await Promise.all([
      fetch("sfx/navigation.wav"),
      fetch("sfx/close-menu.mp3"),
      fetch("sfx/menu-utama.mp3")
    ]);
    const ctx = getAudioContext();
    if (ctx) {
      if (navRes.ok && !sfxAudioBuffer) {
        const buf = await navRes.arrayBuffer();
        sfxAudioBuffer = await ctx.decodeAudioData(buf);
      }
      if (closeRes.ok && !closeMenuAudioBuffer) {
        const buf = await closeRes.arrayBuffer();
        closeMenuAudioBuffer = await ctx.decodeAudioData(buf);
      }
      if (menuRes.ok && !menuUtamaAudioBuffer) {
        const buf = await menuRes.arrayBuffer();
        menuUtamaAudioBuffer = await ctx.decodeAudioData(buf);
      }
    }
  } catch (_) {}
}
loadAudioBuffers();

// Clean unified audio playback dispatcher
function playAudioChannel({
  buffer,
  staticElId,
  pool,
  getPoolIdx,
  setPoolIdx,
  volume = 0.6,
  onPlaySuccess
}) {
  const ctx = getAudioContext();
  if (ctx && ctx.state === "running" && buffer) {
    try {
      const source = ctx.createBufferSource();
      const gainNode = ctx.createGain();
      gainNode.gain.value = volume;
      source.buffer = buffer;
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start(0);
      if (onPlaySuccess) onPlaySuccess();
      return true;
    } catch (_) {}
  }

  const staticEl = document.getElementById(staticElId);
  if (staticEl) {
    try {
      staticEl.currentTime = 0;
      staticEl.volume = volume;
      const p = staticEl.play();
      if (p !== undefined) {
        p.then(() => { if (onPlaySuccess) onPlaySuccess(); }).catch(() => {});
      }
      return true;
    } catch (_) {}
  }

  if (pool && pool.length > 0) {
    try {
      const idx = getPoolIdx();
      const sound = pool[idx];
      sound.currentTime = 0;
      sound.volume = volume;
      const sp = sound.play();
      if (sp !== undefined) {
        sp.then(() => { if (onPlaySuccess) onPlaySuccess(); }).catch(() => {});
      }
      setPoolIdx((idx + 1) % pool.length);
      return true;
    } catch (_) {}
  }
  return false;
}

function playSFX() {
  if (!isStarted) return;
  playAudioChannel({
    buffer: sfxAudioBuffer,
    staticElId: "sfx-navigation-el",
    pool: sfxAudioPool,
    getPoolIdx: () => sfxPoolIndex,
    setPoolIdx: (v) => { sfxPoolIndex = v; },
    volume: 0.6
  });
}

function playCloseMenuSFX() {
  playAudioChannel({
    buffer: closeMenuAudioBuffer,
    staticElId: "sfx-close-menu-el",
    pool: closeMenuAudioPool,
    getPoolIdx: () => closeMenuPoolIndex,
    setPoolIdx: (v) => { closeMenuPoolIndex = v; },
    volume: 0.75
  });
}

async function playMenuUtamaSFX() {
  if (hasMenuUtamaSFXPlayed) return true;
  const ctx = getAudioContext();
  if (ctx && ctx.state !== "running") {
    try { await ctx.resume(); } catch (_) {}
  }
  playAudioChannel({
    buffer: menuUtamaAudioBuffer,
    staticElId: "sfx-menu-utama-el",
    pool: menuUtamaAudioPool,
    getPoolIdx: () => menuUtamaPoolIndex,
    setPoolIdx: (v) => { menuUtamaPoolIndex = v; },
    volume: 0.95,
    onPlaySuccess: () => { hasMenuUtamaSFXPlayed = true; }
  });
  return true;
}

// Early Audio Unlocker on First User Gesture
async function unlockAudioEngine(evt) {
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state !== "running") {
      try { await ctx.resume(); } catch (_) {}
    }
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch (_) {}
  }

  if (isStarted && !hasMenuUtamaSFXPlayed) {
    if (Date.now() - experienceEntryTime < 2500) {
      playMenuUtamaSFX();
    } else {
      hasMenuUtamaSFXPlayed = true;
    }
  }

  // Mobile autoplay fallback: gently resume active background video on first touch
  if (isStarted) {
    const activeVid = isProjectPageOpen ? slinkBgVideo
      : isSkillPageOpen ? skillBgVideo
      : isCertPageOpen ? certBgVideo
      : isAboutPageOpen ? aboutBgVideo
      : isContactPageOpen ? contactBgVideo
      : (hasSwitchedToLoop ? bgVideoLoop : bgVideoIntro);
    if (activeVid && activeVid.paused) {
      activeVid.muted = true;
      activeVid.play().catch(() => {});
    }

    // Resume BGM automatically on first user gesture if browser blocked initial autoplay
    const clickedBgmWidget = evt && evt.target && evt.target.closest && evt.target.closest("#p3r-bgm-hud");
    if (!clickedBgmWidget && !bgmUserMuted && (bgmAwaitingGesture || !bgmIsPlaying)) {
      switchBgmForRoute(getActivePortfolioRoute());
    }
  }
}

["pointerdown", "mousedown", "touchstart", "touchend", "click", "keydown", "focus"].forEach((evt) => {
  window.addEventListener(evt, unlockAudioEngine, { capture: true, passive: true });
});

// --------------------------------------------------------------------------

// --------------------------------------------------------------------------
// 3B. Persona 3 Reload Dynamic BGM Engine (Per-Feature OST + Spinning Disc)
// --------------------------------------------------------------------------
const BGM_TRACKS = {
  main: {
    src: "music/main.mp3",
    title: "Full Moon Full Life",
    artist: "Azumi Takahashi & Lotus Juice",
    feature: "MENU UTAMA",
    theme: "makoto"
  },
  project: {
    src: "music/project.mp3",
    title: "When The Moon's Reaching Out Stars -Reload-",
    artist: "Azumi Takahashi · P3R OST",
    feature: "PROJECT · ARCANA",
    theme: "makoto"
  },
  skills: {
    src: "music/skills.mp3",
    title: "Iwatodai Dorm -Reload-",
    artist: "Lotus Juice · P3R OST",
    feature: "SKILLS · STATS",
    theme: "makoto"
  },
  certs: {
    src: "music/certs.mp3",
    title: "A Way of Life",
    artist: "Mayumi Fujita · Kotone Shiomi",
    feature: "CERTS & MAGANG",
    theme: "kotone"
  },
  about: {
    src: "music/about.mp3",
    title: "Color Your Night",
    artist: "Chewie Melodies & Pealeaf",
    feature: "ABOUT · PROFILE",
    theme: "makoto"
  },
  contact: {
    src: "music/about.mp3",
    title: "Color Your Night",
    artist: "Chewie Melodies & Pealeaf",
    feature: "CONTACT · MAIL",
    theme: "makoto"
  }
};

const bgmHudEl = document.getElementById("p3r-bgm-hud");
const bgmToggleBtn = document.getElementById("p3r-bgm-toggle");
const bgmFeatureEl = document.getElementById("p3r-bgm-feature");
const bgmStatusEl = document.getElementById("p3r-bgm-status");
const bgmTitleEl = document.getElementById("p3r-bgm-title");
const bgmArtistEl = document.getElementById("p3r-bgm-artist");
const bgmVolumeSlider = document.getElementById("p3r-bgm-volume");

const bgmDeckA = new Audio();
const bgmDeckB = new Audio();
[bgmDeckA, bgmDeckB].forEach((deck) => {
  deck.loop = true;
  deck.preload = "none";
  deck.volume = 0;
});

let bgmActiveDeck = bgmDeckA;
let bgmStandbyDeck = bgmDeckB;
let bgmCurrentRoute = "main";
let bgmCurrentSrc = "";
let bgmTargetVolume = 0.38;
let bgmUserMuted = false;
let bgmIsPlaying = false;
let bgmAwaitingGesture = false;
let bgmFadeRaf = null;

function cancelBgmFade() {
  if (bgmFadeRaf !== null) {
    cancelAnimationFrame(bgmFadeRaf);
    bgmFadeRaf = null;
  }
}

function refreshBgmTitleMarquee() {
  if (!bgmTitleEl || !bgmTitleEl.parentElement) return;
  bgmTitleEl.classList.remove("is-scrolling");
  bgmTitleEl.style.removeProperty("--marquee-dist");
  const viewportW = bgmTitleEl.parentElement.clientWidth;
  const textW = bgmTitleEl.scrollWidth;
  if (viewportW > 0 && textW > viewportW + 4) {
    const shift = -(textW - viewportW + 18);
    bgmTitleEl.style.setProperty("--marquee-dist", `${shift}px`);
    bgmTitleEl.classList.add("is-scrolling");
  }
}

function updateBgmHudUI(animateSwap = false) {
  const meta = BGM_TRACKS[bgmCurrentRoute] || BGM_TRACKS.main;
  if (!bgmHudEl) return;

  bgmHudEl.classList.toggle("kotone-theme", meta.theme === "kotone");
  bgmHudEl.classList.toggle("is-playing", bgmIsPlaying && !bgmUserMuted);
  bgmHudEl.classList.toggle("is-muted", bgmUserMuted);
  bgmHudEl.classList.toggle("is-awaiting", bgmAwaitingGesture && !bgmUserMuted && !bgmIsPlaying);

  if (bgmFeatureEl) bgmFeatureEl.textContent = meta.feature;
  if (bgmArtistEl) bgmArtistEl.textContent = meta.artist;

  if (bgmTitleEl) {
    const titleChanged = bgmTitleEl.textContent !== meta.title;
    bgmTitleEl.textContent = meta.title;
    if (animateSwap || titleChanged) {
      bgmTitleEl.classList.remove("track-swap-anim", "is-scrolling");
      void bgmTitleEl.offsetWidth;
      bgmTitleEl.classList.add("track-swap-anim");
      setTimeout(refreshBgmTitleMarquee, 420);
    }
  }

  if (bgmStatusEl) {
    if (bgmUserMuted) {
      bgmStatusEl.textContent = "MUTED";
    } else if (bgmIsPlaying) {
      bgmStatusEl.textContent = "NOW PLAYING";
    } else {
      bgmStatusEl.textContent = "TAP TO PLAY";
    }
  }
}

function crossfadeBgmDecks(fromDeck, toDeck, durationMs = 460) {
  cancelBgmFade();
  const startTime = performance.now();
  const fromStartVol = fromDeck ? fromDeck.volume : 0;
  const toTarget = bgmUserMuted ? 0 : bgmTargetVolume;

  function step(now) {
    const t = Math.min(1, (now - startTime) / durationMs);
    const eased = t * (2 - t); // ease-out quad

    if (fromDeck && fromDeck !== toDeck) {
      fromDeck.volume = Math.max(0, fromStartVol * (1 - eased));
    }
    if (toDeck) {
      toDeck.volume = Math.min(1, Math.max(0, toTarget * eased));
    }

    if (t < 1) {
      bgmFadeRaf = requestAnimationFrame(step);
    } else {
      bgmFadeRaf = null;
      if (fromDeck && fromDeck !== toDeck) {
        fromDeck.pause();
        fromDeck.volume = 0;
      }
      if (toDeck) {
        toDeck.volume = bgmUserMuted ? 0 : bgmTargetVolume;
      }
    }
  }

  bgmFadeRaf = requestAnimationFrame(step);
}

function switchBgmForRoute(routeKey, { forcePlay = false } = {}) {
  const track = BGM_TRACKS[routeKey] || BGM_TRACKS.main;
  const routeChanged = routeKey !== bgmCurrentRoute;
  const srcChanged = track.src !== bgmCurrentSrc;
  bgmCurrentRoute = routeKey;

  if (bgmHudEl && isStarted) {
    bgmHudEl.classList.add("visible");
  }

  // Respect user manual mute (still update UI title, feature badge & Kotone theme)
  if (bgmUserMuted && !forcePlay) {
    bgmCurrentSrc = track.src;
    updateBgmHudUI(routeChanged);
    return;
  }

  // Same MP3 file (e.g., ABOUT <-> CONTACT share Color Your Night) -> keep playing seamlessly!
  if (!srcChanged && bgmActiveDeck && bgmActiveDeck.src && !bgmActiveDeck.paused) {
    bgmIsPlaying = true;
    bgmAwaitingGesture = false;
    updateBgmHudUI(routeChanged);
    return;
  }

  // Load & crossfade to the new feature's track
  const nextDeck = srcChanged ? bgmStandbyDeck : bgmActiveDeck;
  const prevDeck = srcChanged ? bgmActiveDeck : null;

  if (srcChanged || !nextDeck.getAttribute("data-src") || nextDeck.getAttribute("data-src") !== track.src) {
    nextDeck.setAttribute("data-src", track.src);
    nextDeck.src = track.src;
    nextDeck.currentTime = 0;
  }

  nextDeck.volume = 0;
  const playPromise = nextDeck.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        bgmCurrentSrc = track.src;
        if (srcChanged) {
          bgmStandbyDeck = bgmActiveDeck;
          bgmActiveDeck = nextDeck;
        }
        bgmIsPlaying = true;
        bgmAwaitingGesture = false;
        crossfadeBgmDecks(prevDeck, bgmActiveDeck, 460);
        updateBgmHudUI(true);
      })
      .catch(() => {
        // Browser blocked autoplay before user click/tap -> arm gesture unlock
        bgmAwaitingGesture = true;
        bgmIsPlaying = false;
        updateBgmHudUI(routeChanged);
      });
  } else {
    bgmCurrentSrc = track.src;
    bgmIsPlaying = true;
    bgmAwaitingGesture = false;
    nextDeck.volume = bgmTargetVolume;
    updateBgmHudUI(true);
  }
}

function toggleBgmMute() {
  if (!isStarted) return;

  if (bgmUserMuted || !bgmIsPlaying) {
    bgmUserMuted = false;
    bgmAwaitingGesture = false;
    if (bgmTargetVolume <= 0.02) {
      bgmTargetVolume = 0.38;
      if (bgmVolumeSlider) bgmVolumeSlider.value = "38";
    }
    const track = BGM_TRACKS[bgmCurrentRoute] || BGM_TRACKS.main;
    if (bgmActiveDeck && bgmActiveDeck.getAttribute("data-src") === track.src && bgmCurrentSrc === track.src) {
      bgmActiveDeck.volume = 0;
      bgmActiveDeck.play()
        .then(() => {
          bgmIsPlaying = true;
          crossfadeBgmDecks(null, bgmActiveDeck, 300);
          updateBgmHudUI(false);
        })
        .catch(() => {
          switchBgmForRoute(bgmCurrentRoute, { forcePlay: true });
        });
    } else {
      switchBgmForRoute(bgmCurrentRoute, { forcePlay: true });
    }
  } else {
    bgmUserMuted = true;
    bgmIsPlaying = false;
    cancelBgmFade();
    if (bgmActiveDeck) {
      bgmActiveDeck.pause();
      bgmActiveDeck.volume = 0;
    }
    if (bgmStandbyDeck) {
      bgmStandbyDeck.pause();
      bgmStandbyDeck.volume = 0;
    }
    updateBgmHudUI(false);
  }
}

function getActivePortfolioRoute() {
  if (isProjectPageOpen) return "project";
  if (isSkillPageOpen) return "skills";
  if (isCertPageOpen) return "certs";
  if (isAboutPageOpen) return "about";
  if (isContactPageOpen) return "contact";
  return "main";
}

if (bgmToggleBtn) {
  bgmToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleBgmMute();
  });
}

if (bgmVolumeSlider) {
  bgmVolumeSlider.addEventListener("input", (e) => {
    e.stopPropagation();
    const val = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0));
    bgmTargetVolume = val / 100;
    if (val === 0) {
      bgmUserMuted = true;
      bgmIsPlaying = false;
      if (bgmActiveDeck) {
        bgmActiveDeck.pause();
        bgmActiveDeck.volume = 0;
      }
      updateBgmHudUI(false);
    } else {
      if (bgmUserMuted || !bgmIsPlaying) {
        bgmUserMuted = false;
        switchBgmForRoute(bgmCurrentRoute, { forcePlay: true });
      } else if (bgmActiveDeck) {
        bgmActiveDeck.volume = bgmTargetVolume;
      }
    }
  });
}

window.addEventListener("resize", () => {
  refreshBgmTitleMarquee();
}, { passive: true });

// --------------------------------------------------------------------------
// 4. Main Menu SVG Dynamic Mask Inversion Engine
// --------------------------------------------------------------------------
const selectorPath = "M 24.853754, 93.31573 135.14625, 49.684266 114.14751, 97.331142 Z";
const selectorBackgroundPath = "M 12.7428765,95.50088 144.25712,47.499123 116.75625,95.465764 Z";

let cachedOptionItems = [];

function renderOptions() {
  optionsList.innerHTML = "";
  cachedOptionItems = [];

  options.forEach((opt, index) => {
    const colorClass = colors[(index + 2) % colors.length];
    const cleanName = opt.name.replace(/ /g, "");
    const bannerScaleFactorX = opt.bannerScaleX || 1.0;
    const bannerScaleY = opt.bannerScaleY || 3.2;
    const scaleX = (cleanName.length * 0.52 + 1.6) * bannerScaleFactorX;
    const selectorTransform = `translate(-60, -9) rotate(8, 0, 100) scale(${scaleX}, ${bannerScaleY})`;
    const maskId = `selector-mask-${index}`;

    const item = document.createElement("div");
    item.className = `option-item ${index === 0 ? "selected" : ""}`;
    item.id = `option-item-${index}`;
    item.style.zIndex = index === 0 ? 15 : opt.zIndex;

    item.innerHTML = `
      <button 
        class="option-hitbox" 
        data-index="${index}" 
        aria-label="${opt.name}">
      </button>

      <svg
        width="950"
        height="200"
        xmlns="http://www.w3.org/2000/svg"
        class="option-svg"
        style="transform: translate(${opt.offsetX}px, ${opt.offsetY}px) rotate(${opt.rotation}deg);"
      >
        <defs>
          <mask
            id="${maskId}"
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="950"
            height="200"
          >
            <rect width="100%" height="100%" fill="black" />
            <g transform="${selectorTransform}" transform-origin="left center">
              <path fill="white" d="${selectorPath}" />
              <path class="pulse-anim" transform-origin="52 100" fill="white" d="${selectorBackgroundPath}" />
            </g>
          </mask>
        </defs>

        <!-- Selector banner when selected -->
        <g class="selector-group" transform="${selectorTransform}" transform-origin="left center">
          <path class="fill-pink pulse-anim" transform-origin="52 100" d="${selectorBackgroundPath}" />
          <path class="fill-fg" d="${selectorPath}" />
        </g>

        <!-- Base Text -->
        <text
          x="150"
          y="122"
          class="option-text base-text ${colorClass}"
          style="font-size: ${opt.fontSize || '4.8rem'};"
        >
          ${opt.name}
        </text>

        <!-- Masked Red Text (Over the white selector) -->
        <g class="masked-red-group" mask="url(#${maskId})">
          <text
            x="150"
            y="122"
            class="option-text fill-red"
            style="font-size: ${opt.fontSize || '4.8rem'};"
          >
            ${opt.name}
          </text>
        </g>
      </svg>
    `;

    // Interactive event triggers
    const hitbox = item.querySelector(".option-hitbox");
    hitbox.addEventListener("mouseenter", () => {
      if (selectedIndex !== index) {
        setIndex(index);
      }
    });

    hitbox.addEventListener("click", (e) => {
      setIndex(index);
      handleOptionConfirm(index, e);
    });

    optionsList.appendChild(item);
    cachedOptionItems.push(item);
  });
}

function setIndex(index) {
  if (index === selectedIndex && cachedOptionItems.length > 0) return;
  selectedIndex = index;

  playSFX();

  if (sideNumber) {
    sideNumber.textContent = (selectedIndex + 1).toString().padStart(2, "0");
  }

  // Speculatively preload the selected subpage's video just in time
  if (index === 0 && slinkBgVideo && slinkBgVideo.preload !== "auto") slinkBgVideo.preload = "auto";
  else if (index === 1 && skillBgVideo && skillBgVideo.preload !== "auto") skillBgVideo.preload = "auto";
  else if (index === 2 && aboutBgVideo && aboutBgVideo.preload !== "auto") aboutBgVideo.preload = "auto";
  else if (index === 3 && contactBgVideo && contactBgVideo.preload !== "auto") contactBgVideo.preload = "auto";

  for (let idx = 0; idx < cachedOptionItems.length; idx++) {
    const item = cachedOptionItems[idx];
    if (idx === selectedIndex) {
      item.classList.add("selected");
      item.style.zIndex = 15;
    } else {
      item.classList.remove("selected");
      item.style.zIndex = options[idx].zIndex;
    }
  }
}

// --------------------------------------------------------------------------
// 5. Wavy Ripple Geometric Math & Screen Transition Engine
// --------------------------------------------------------------------------
function generateWavyPolygon(
  cx, 
  cy, 
  r, 
  numPoints = 72, 
  waves1 = 7, 
  amp1 = 0.085, 
  waves2 = 14, 
  amp2 = 0.035, 
  phase = 0.0, 
  scaleX = 1.25, 
  scaleY = 1.05
) {
  if (r <= 0.5) {
    const pt = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    return `polygon(${new Array(numPoints).fill(pt).join(", ")})`;
  }
  const points = [];
  const step = (2 * Math.PI) / numPoints;
  for (let i = 0; i < numPoints; i++) {
    const theta = i * step;
    const wave = 1.0 + amp1 * Math.sin(waves1 * theta + phase) + amp2 * Math.cos(waves2 * theta + phase * 1.6);
    const px = cx + r * wave * Math.cos(theta) * scaleX;
    const py = cy + r * wave * Math.sin(theta) * scaleY;
    points.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
  }
  return `polygon(${points.join(", ")})`;
}

function calculateTargetRadius(origin) {
  const maxDist = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );
  return Math.ceil(maxDist * 1.85);
}

// Universal Origin Locators
function getOptionCenter(optionIndex, clickEvent, fallbackXRatio = 0.56, fallbackYRatio = 0.48) {
  if (clickEvent && typeof clickEvent.clientX === "number" && (clickEvent.clientX > 0 || clickEvent.clientY > 0)) {
    return { x: clickEvent.clientX, y: clickEvent.clientY };
  }

  const optionItem = document.getElementById(`option-item-${optionIndex}`) || document.querySelectorAll(".option-item")[optionIndex];
  if (optionItem) {
    const textEls = optionItem.querySelectorAll(".option-text");
    for (let i = 0; i < textEls.length; i++) {
      const tr = textEls[i].getBoundingClientRect();
      if (tr.width > 0 && tr.height > 0) {
        return {
          x: tr.left + tr.width * 0.5,
          y: tr.top + tr.height * 0.5
        };
      }
    }
    const ir = optionItem.getBoundingClientRect();
    if (ir.width > 0 && ir.height > 0) {
      return {
        x: ir.left + ir.width * 0.45,
        y: ir.top + ir.height * 0.5
      };
    }
  }

  return {
    x: window.innerWidth * fallbackXRatio,
    y: window.innerHeight * fallbackYRatio
  };
}

function getExitOrigin(buttonElOrId, fallbackX, fallbackY) {
  const btn = typeof buttonElOrId === "string" ? document.getElementById(buttonElOrId) : buttonElOrId;
  if (btn) {
    const r = btn.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return {
        x: r.left + r.width * 0.5,
        y: r.top + r.height * 0.5
      };
    }
  }
  return {
    x: fallbackX !== undefined ? fallbackX : window.innerWidth - 120,
    y: fallbackY !== undefined ? fallbackY : window.innerHeight - 55
  };
}

// Named Aliases for Backward Compatibility & Direct Script Control (Updated for menu layout)
const getProjectOptionCenter = (evt) => getOptionCenter(0, evt, 0.62, 0.38);
const getSkillOptionCenter   = (evt) => getOptionCenter(1, evt, 0.60, 0.48);
const getAboutOptionCenter   = (evt) => getOptionCenter(2, evt, 0.58, 0.57);
const getContactOptionCenter = (evt) => getOptionCenter(3, evt, 0.57, 0.66);

const getProjectExitOrigin = () => getExitOrigin(slinkBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getSkillExitOrigin   = () => getExitOrigin(skillBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getAboutExitOrigin   = () => getExitOrigin(aboutBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getContactExitOrigin = () => getExitOrigin(contactBackBtn, 80, window.innerHeight - 60);

// Unified WAAPI Ripple Reveal & Close Transitions
function executeWavyReveal({
  pageEl,
  origin,
  bodyClass,
  videoEl,
  onStart,
  onComplete,
  duration = 520,
  easing = "cubic-bezier(0.2, 1, 0.35, 1)"
}) {
  if (!pageEl) {
    if (bodyClass) document.body.classList.add(bodyClass);
    if (onComplete) onComplete();
    return;
  }

  isWavyTransitionRunning = true;
  if (onStart) onStart();

  // Cancel any pending main menu intro timers
  if (mainIntroFadeTimer) {
    clearTimeout(mainIntroFadeTimer);
    mainIntroFadeTimer = null;
  }
  if (mainIntroPlayTimer) {
    clearTimeout(mainIntroPlayTimer);
    mainIntroPlayTimer = null;
  }

  const targetRadius = calculateTargetRadius(origin);
  const polyPts = window.innerWidth < 768 ? 36 : 72;
  pageEl.scrollTop = 0;

  pageEl.classList.remove("active");
  pageEl.classList.add("circle-transitioning");
  pageEl.setAttribute("aria-hidden", "false");

  if (videoEl) {
    videoEl.currentTime = 0;
    videoEl.muted = true;
    videoEl.play().catch(() => {});
  }

  const anim = pageEl.animate([
    { 
      clipPath: generateWavyPolygon(origin.x, origin.y, 0, polyPts, 7, 0.085, 14, 0.035, 0.0, 1.25, 1.05) 
    },
    { 
      clipPath: generateWavyPolygon(origin.x + 22, origin.y - 12, targetRadius * 0.45, polyPts, 7, 0.09, 14, 0.035, 1.2, 1.25, 1.05),
      offset: 0.38
    },
    { 
      clipPath: generateWavyPolygon(origin.x + 10, origin.y - 5, targetRadius * 0.85, polyPts, 7, 0.075, 14, 0.025, 2.2, 1.20, 1.05),
      offset: 0.70
    },
    { 
      clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius, polyPts, 7, 0.05, 14, 0.015, 3.4, 1.15, 1.02) 
    }
  ], {
    duration,
    easing,
    fill: "forwards"
  });

  anim.onfinish = () => {
    pageEl.classList.remove("circle-transitioning");
    pageEl.classList.add("active");
    pageEl.style.clipPath = "";
    if (bodyClass) document.body.classList.add(bodyClass);
    try { anim.cancel(); } catch (_) {}

    // Subpage now fully covers the screen: pause loop & pre-cue water-splash intro at 0s
    prepareMainIntroVideo();
    resetMainMenuEntrance();

    isWavyTransitionRunning = false;
    if (onComplete) onComplete();
  };
}

function executeWavyClose({
  pageEl,
  exitOrigin,
  bodyClass,
  videoEl,
  onComplete,
  duration = 480,
  easing = "cubic-bezier(0.16, 1, 0.3, 1)"
}) {
  playCloseMenuSFX();

  if (!pageEl) {
    if (bodyClass) document.body.classList.remove(bodyClass);
    isWavyTransitionRunning = false;
    return;
  }

  isWavyTransitionRunning = true;
  const targetRadius = calculateTargetRadius(exitOrigin);
  const polyPts = window.innerWidth < 768 ? 36 : 72;

  if (bodyClass) document.body.classList.remove(bodyClass);

  // Ensure water-splash intro (bg-intro.mp4) is pre-cued at 0s behind the closing subpage
  prepareMainIntroVideo();

  pageEl.classList.remove("active");
  pageEl.classList.add("circle-transitioning");

  // Start water-splash intro at 220ms so peak cyan splash bursts right as subpage clears (480ms)
  if (mainIntroPlayTimer) clearTimeout(mainIntroPlayTimer);
  mainIntroPlayTimer = setTimeout(() => {
    mainIntroPlayTimer = null;
    playMainIntroVideo();
    triggerMainMenuEntrance();
  }, 220);

  const anim = pageEl.animate([
    { 
      clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, targetRadius, polyPts, 9, 0.07, 18, 0.025, 0.0, 1.15, 1.25) 
    },
    { 
      clipPath: generateWavyPolygon(exitOrigin.x - 20, exitOrigin.y - 12, targetRadius * 0.80, polyPts, 9, 0.08, 18, 0.03, 1.0, 1.15, 1.25),
      offset: 0.32
    },
    { 
      clipPath: generateWavyPolygon(exitOrigin.x - 28, exitOrigin.y - 18, targetRadius * 0.42, polyPts, 9, 0.085, 18, 0.03, 2.0, 1.15, 1.25),
      offset: 0.65
    },
    { 
      clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, 0, polyPts, 9, 0.08, 18, 0.025, 3.0, 1.15, 1.25) 
    }
  ], {
    duration,
    easing,
    fill: "forwards"
  });

  anim.onfinish = () => {
    pageEl.classList.remove("circle-transitioning", "active");
    pageEl.style.clipPath = "";
    pageEl.setAttribute("aria-hidden", "true");
    if (videoEl) videoEl.pause();

    // Guarantee water-splash intro is actively playing
    if (!hasSwitchedToLoop && bgVideoIntro && bgVideoIntro.paused) {
      playMainIntroVideo();
    } else if (hasSwitchedToLoop && bgVideoLoop && bgVideoLoop.paused) {
      bgVideoLoop.muted = true;
      bgVideoLoop.play().catch(() => {});
    }

    try { anim.cancel(); } catch (_) {}
    isWavyTransitionRunning = false;
    if (onComplete) onComplete();
  };
}

// --------------------------------------------------------------------------
// 6. Subpage: PROJECT (3 Featured Projects + Animated Arcana Dossier)
// --------------------------------------------------------------------------
function triggerProjectTitleAnimation() {
  const projectDiv = document.getElementById("slink-project-div");
  if (projectDiv) {
    projectDiv.classList.remove("animating");
    void projectDiv.offsetWidth;
    projectDiv.classList.add("animating");
  }
}

function stopStageAnimationLoop() {
  if (activeStageTimer) {
    clearInterval(activeStageTimer);
    activeStageTimer = null;
  }
}

function buildProjectStageHTML(item) {
  if (item.id === "rs-bethesda") {
    return `
      <div class="dossier-stage">
        <img src="assets/projects/rs-preview.jpg" alt="RS Bethesda Yogyakarta" class="dossier-stage-bg" />
        <div class="dossier-stage-overlay" aria-hidden="true"></div>
        <div class="dossier-scanline" aria-hidden="true"></div>
        <div class="rs-stage-hud">
          <div class="rs-brand-row">
            <div class="rs-logo-chip">
              <img src="assets/projects/rs-logo.jpg" alt="Logo RS Bethesda" />
              <div>
                <div class="rs-logo-chip-text">RS BETHESDA YOGYAKARTA</div>
                <div class="rs-logo-chip-sub">SIMRS · Dual-Path Billing &amp; IGD</div>
              </div>
            </div>
            <div class="rs-path-badge" id="rs-active-role-label">STAGE 01 · PASIEN</div>
          </div>
          <div class="rs-workflow-box">
            <div class="rs-workflow-header">
              <span>LIVE 6-ACTOR WORKFLOW SIMULATION</span>
              <span>BPJS · UMUM · IGD</span>
            </div>
            <div class="rs-workflow-track">
              <div class="rs-wf-node active" data-step="0"><span class="rs-wf-num">01</span><span class="rs-wf-label">Pasien</span></div>
              <div class="rs-wf-node" data-step="1"><span class="rs-wf-num">02</span><span class="rs-wf-label">Admin</span></div>
              <div class="rs-wf-node" data-step="2"><span class="rs-wf-num">03</span><span class="rs-wf-label">Kasir</span></div>
              <div class="rs-wf-node" data-step="3"><span class="rs-wf-num">04</span><span class="rs-wf-label">Dokter</span></div>
              <div class="rs-wf-node" data-step="4"><span class="rs-wf-num">05</span><span class="rs-wf-label">Farmasi</span></div>
              <div class="rs-wf-node" data-step="5"><span class="rs-wf-num">06</span><span class="rs-wf-label">Kepala</span></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (item.id === "dani-perhutani") {
    return `
      <div class="dossier-stage">
        <img src="assets/projects/dani-forest.jpg" alt="Perum Perhutani Forest" class="dossier-stage-bg" />
        <div class="dossier-stage-overlay" aria-hidden="true"></div>
        <div class="dossier-scanline" aria-hidden="true"></div>
        <div class="dani-stage-hud">
          <div class="dani-phone-wrap" aria-hidden="true">
            <div class="dani-phone-notch"></div>
            <div class="dani-radar-box">
              <div class="dani-radar-ring"></div>
              <div class="dani-radar-ring"></div>
              <div class="dani-radar-ring"></div>
              <img src="assets/projects/dani-icon.png" alt="Perhutani" class="dani-phone-logo" />
            </div>
            <div class="dani-phone-status" id="dani-phone-pill">GPS LOCKED ✓</div>
          </div>
          <div class="dani-telemetry-col">
            <div class="dani-tel-card">
              <div class="dani-tel-title">OFFLINE-FIRST SYNC ENGINE</div>
              <div class="dani-tel-val" id="dani-sync-text">SQLite Local Queue → Auto-Sync Ready</div>
              <div class="dani-sync-track"><div class="dani-sync-bar"></div></div>
            </div>
            <div class="dani-tel-card">
              <div class="dani-tel-title">LOCATION &amp; SMART REMINDER</div>
              <div class="dani-tel-val">Geolocator Radius · 3 Android Channels</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="dossier-stage">
      <div class="hsr-stage-bg" aria-hidden="true"></div>
      <div class="hsr-grid-lines" aria-hidden="true"></div>
      <div class="dossier-scanline" aria-hidden="true"></div>
      <div class="hsr-stage-hud">
        <div class="hsr-header-bar">
          <div class="hsr-dataset-chip">GOOGLE PLAY · 406 HSR REVIEWS</div>
          <div class="hsr-sentiment-badges">
            <span class="hsr-s-pill hsr-s-pos">POSITIF</span>
            <span class="hsr-s-pill hsr-s-neu">NETRAL</span>
            <span class="hsr-s-pill hsr-s-neg">NEGATIF</span>
          </div>
        </div>
        <div class="hsr-models-grid">
          <div class="hsr-model-card active" data-m="0">
            <div class="hsr-model-name"><span>IndoBERT Auto-Label</span><span>NLP</span></div>
            <div class="hsr-model-bar-bg"><div class="hsr-model-bar-fill" style="width: 94%;"></div></div>
          </div>
          <div class="hsr-model-card" data-m="1">
            <div class="hsr-model-name"><span>Multinomial NB</span><span>TF-IDF</span></div>
            <div class="hsr-model-bar-bg"><div class="hsr-model-bar-fill" style="width: 84%;"></div></div>
          </div>
          <div class="hsr-model-card" data-m="2">
            <div class="hsr-model-name"><span>Linear SVM</span><span>TF-IDF</span></div>
            <div class="hsr-model-bar-bg"><div class="hsr-model-bar-fill" style="width: 88%;"></div></div>
          </div>
          <div class="hsr-model-card" data-m="3">
            <div class="hsr-model-name"><span>BiLSTM Deep Learning</span><span>KERAS</span></div>
            <div class="hsr-model-bar-bg"><div class="hsr-model-bar-fill" style="width: 90%;"></div></div>
          </div>
        </div>
        <div class="hsr-pipeline-foot">
          <span id="hsr-stage-status">ACTIVE ENGINE · IndoBERT RoBERTa Classifier</span>
          <span>SASTRAWI + WORDCLOUD</span>
        </div>
      </div>
    </div>
  `;
}

function startStageAnimationLoop(projectId) {
  stopStageAnimationLoop();

  if (projectId === "rs-bethesda") {
    const labels = [
      "STAGE 01 · PASIEN DAFTAR",
      "STAGE 02 · VALIDASI ADMIN",
      "STAGE 03 · KASIR / BPJS",
      "STAGE 04 · DOKTER & IGD",
      "STAGE 05 · FARMASI & RESEP",
      "STAGE 06 · LAPORAN KEPALA"
    ];
    let step = 0;
    activeStageTimer = setInterval(() => {
      if (!isProjectPageOpen) return;
      step = (step + 1) % 6;
      const nodes = document.querySelectorAll(".rs-wf-node");
      nodes.forEach((n, i) => n.classList.toggle("active", i === step));
      const lbl = document.getElementById("rs-active-role-label");
      if (lbl) lbl.textContent = labels[step];
    }, 1350);
  } else if (projectId === "dani-perhutani") {
    const states = [
      { pill: "GPS LOCKED ✓", text: "Geolocator Valid · Radius Kantor Terverifikasi" },
      { pill: "OFFLINE SAFE", text: "No Signal? Saved to Local SQLite Queue" },
      { pill: "SYNCING API...", text: "Connectivity Restored · SyncService Running" },
      { pill: "SYNCED ✓", text: "Original Device Timestamp Preserved on Server" }
    ];
    let s = 0;
    activeStageTimer = setInterval(() => {
      if (!isProjectPageOpen) return;
      s = (s + 1) % states.length;
      const pill = document.getElementById("dani-phone-pill");
      const txt = document.getElementById("dani-sync-text");
      if (pill) pill.textContent = states[s].pill;
      if (txt) txt.textContent = states[s].text;
    }, 1850);
  } else if (projectId === "hsr-sentiment") {
    const stages = [
      "ACTIVE ENGINE · IndoBERT RoBERTa Auto-Labeling",
      "ACTIVE ENGINE · TF-IDF + Multinomial Naive Bayes",
      "ACTIVE ENGINE · TF-IDF + Support Vector Machine",
      "ACTIVE ENGINE · TensorFlow Bidirectional LSTM"
    ];
    let m = 0;
    activeStageTimer = setInterval(() => {
      if (!isProjectPageOpen) return;
      m = (m + 1) % 4;
      const cards = document.querySelectorAll(".hsr-model-card");
      cards.forEach((c, i) => c.classList.toggle("active", i === m));
      const status = document.getElementById("hsr-stage-status");
      if (status) status.textContent = stages[m];
    }, 1550);
  }
}

function renderProjectShowcase(index) {
  if (!slinkShowcasePanel) return;
  const item = slinkData[index];
  if (!item) return;

  const metricsHTML = item.metrics.map((m) => `
    <div class="dossier-metric-item">
      <div class="dossier-metric-val">${m.val}</div>
      <div class="dossier-metric-lbl">${m.lbl}</div>
    </div>
  `).join("");

  const techHTML = item.techStack.slice(0, 4).map((t) => `<span class="dossier-chip">${t}</span>`).join("");

  slinkShowcasePanel.innerHTML = `
    <div class="p3r-dossier-card" key="${item.id}">
      <div class="dossier-top-meta">
        <div class="dossier-arcana-tag"><span>${item.arcana}</span></div>
        <div class="dossier-live-pill">
          <span class="dossier-live-dot"></span>
          <span>${item.liveBadge}</span>
        </div>
      </div>

      ${buildProjectStageHTML(item)}

      <h2 class="dossier-title">${item.title}</h2>
      <p class="dossier-desc">${item.summary}</p>

      <div class="dossier-metrics-grid">${metricsHTML}</div>

      <div class="dossier-footer-row">
        <div class="dossier-tech-chips">${techHTML}</div>
        <button id="dossier-inspect-btn" class="dossier-inspect-btn" type="button">
          <span>CASE STUDY</span>
        </button>
      </div>
    </div>
  `;

  const inspectBtn = document.getElementById("dossier-inspect-btn");
  if (inspectBtn) {
    inspectBtn.addEventListener("click", () => confirmSlinkSelection());
  }

  startStageAnimationLoop(item.id);
}

function renderSlinkCards() {
  if (!slinkCardsContainer) return;
  slinkCardsContainer.innerHTML = "";

  slinkData.forEach((item, idx) => {
    const card = document.createElement("button");
    const isActive = idx === selectedSlinkIndex;
    card.className = `slink-card ${isActive ? "active" : ""}`;
    card.id = `slink-card-${idx}`;
    card.setAttribute("role", "tab");
    card.setAttribute("aria-selected", isActive ? "true" : "false");
    card.style.setProperty("--card-idx", idx);

    card.innerHTML = `
      <div class="card-unified-row">
        <div class="card-numeral-box">
          <span class="card-numeral-text">${item.numeral}</span>
        </div>
        <div class="card-main-body">
          <div class="card-title-text">${item.title}</div>
          <div class="card-badge-row">
            <span class="card-role-pill">${item.category}</span>
            <span class="card-subtitle-text" style="transform:none;margin-top:0;">${item.subtitle}</span>
          </div>
          <div class="card-red-accent" aria-hidden="true"></div>
        </div>
      </div>
    `;

    card.addEventListener("mouseenter", () => {
      if (isProjectPageOpen && !isWavyTransitionRunning && selectedSlinkIndex !== idx) {
        selectSlinkCard(idx);
      }
    });

    card.addEventListener("click", () => {
      if (isProjectPageOpen && !isWavyTransitionRunning) {
        if (selectedSlinkIndex !== idx) {
          selectSlinkCard(idx);
        } else {
          confirmSlinkSelection();
        }
      }
    });

    slinkCardsContainer.appendChild(card);
  });
}

function selectSlinkCard(index, silent = false) {
  selectedSlinkIndex = index;
  const cards = document.querySelectorAll(".slink-card");
  cards.forEach((c, idx) => {
    if (idx === selectedSlinkIndex) {
      c.classList.add("active");
      c.setAttribute("aria-selected", "true");
    } else {
      c.classList.remove("active");
      c.setAttribute("aria-selected", "false");
    }
  });
  renderProjectShowcase(selectedSlinkIndex);
  if (!silent) playSFX();
}

function confirmSlinkSelection() {
  const item = slinkData[selectedSlinkIndex];
  if (!item) return;
  openCaseStudyModal({
    tag: item.arcana,
    title: item.title,
    summary: item.summary,
    tech: item.techStack,
    cards: item.caseStudy,
    actionUrl: item.repoUrl,
    actionLabel: item.repoLabel || "VIEW ON GITHUB",
    mediaImg: item.id === "rs-bethesda" ? "assets/projects/rs-preview.jpg" : (item.id === "dani-perhutani" ? "assets/projects/dani-forest.jpg" : "")
  });
}

function openProjectPage(clickEvent) {
  if (isProjectPageOpen || isWavyTransitionRunning) return;
  isProjectPageOpen = true;
  selectedSlinkIndex = 0;
  playSFX();
  switchBgmForRoute("project");

  executeWavyReveal({
    pageEl: projectPage,
    origin: getProjectOptionCenter(clickEvent),
    bodyClass: "project-screen-active",
    videoEl: slinkBgVideo,
    onStart: () => {
      renderSlinkCards();
      selectSlinkCard(0, true);
      triggerProjectTitleAnimation();
    }
  });
}

function closeProjectPage() {
  if (!isProjectPageOpen || isWavyTransitionRunning) return;
  isProjectPageOpen = false;
  stopStageAnimationLoop();
  switchBgmForRoute("main");

  executeWavyClose({
    pageEl: projectPage,
    exitOrigin: getProjectExitOrigin(),
    bodyClass: "project-screen-active",
    videoEl: slinkBgVideo
  });
}

const playWavyCircleTransition = (clickEvent, onComplete) => {
  openProjectPage(clickEvent);
  if (onComplete) setTimeout(onComplete, 850);
};

// --------------------------------------------------------------------------
// 7. Subpage: SKILLS (Stats & Abilities Interface)
// --------------------------------------------------------------------------
function triggerSkillTitleAnimation() {
  if (skillHeaderDiv) {
    skillHeaderDiv.classList.remove("animating");
    void skillHeaderDiv.offsetWidth;
    skillHeaderDiv.classList.add("animating");
  }
}

function renderSkillsTabs() {
  if (!skillTabsNav) return;
  skillTabsNav.innerHTML = "";

  skillTabsList.forEach((tab) => {
    const btn = document.createElement("button");
    const isActive = (tab.id === currentSkillTab);
    btn.className = `p3r-skill-tab ${isActive ? "active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
    btn.innerHTML = `
      <span class="p3r-tab-tag">${tab.code}</span>
      <span class="p3r-tab-label">${tab.label}</span>
    `;

    btn.addEventListener("click", () => {
      if (currentSkillTab !== tab.id) {
        setSkillTab(tab.id);
      }
    });

    skillTabsNav.appendChild(btn);
  });
}

function setSkillTab(tabId) {
  currentSkillTab = tabId;
  playSFX();
  renderSkillsTabs();
  renderSkillStats(currentSkillTab);
}

function prevSkillTab() {
  const currIdx = skillTabsList.findIndex(t => t.id === currentSkillTab);
  const prevIdx = (currIdx - 1 + skillTabsList.length) % skillTabsList.length;
  setSkillTab(skillTabsList[prevIdx].id);
}

function nextSkillTab() {
  const currIdx = skillTabsList.findIndex(t => t.id === currentSkillTab);
  const nextIdx = (currIdx + 1) % skillTabsList.length;
  setSkillTab(skillTabsList[nextIdx].id);
}

function renderSkillStats(category = "frontend") {
  if (!p3rSkillsContainer) return;
  p3rSkillsContainer.innerHTML = "";

  const groupsToDisplay = skillGroupsData.filter(g => g.id === category);

  groupsToDisplay.forEach((group) => {
    const groupDiv = document.createElement("div");
    groupDiv.className = "p3r-skill-group";
    groupDiv.id = `skill-group-${group.id}`;

    let rowsHTML = "";
    group.skills.forEach((skill, idx) => {
      rowsHTML += `
        <div class="p3r-stat-row" style="animation-delay: ${idx * 0.06}s;">
          <div class="p3r-stat-name-col">
            <span class="p3r-stat-name">${skill.name}</span>
          </div>
          <div class="p3r-stat-bar-track">
            <div class="p3r-stat-bar-fill" data-v="${skill.level}" style="width: ${skill.level}%;">
              <div class="p3r-stat-bar-tip" aria-hidden="true"></div>
            </div>
          </div>
          <div class="p3r-stat-lv">
            <span class="p3r-stat-lv-prefix">LV</span>
            <span class="p3r-stat-lv-val">${skill.level}</span>
          </div>
        </div>
      `;
    });

    groupDiv.innerHTML = `
      <div class="p3r-skill-group-header">
        <h3 class="p3r-group-title">${group.title}</h3>
        <div class="p3r-group-line"></div>
      </div>
      <div class="p3r-skill-rows-list">
        ${rowsHTML}
      </div>
    `;

    p3rSkillsContainer.appendChild(groupDiv);
  });
}

function openSkillPage(clickEvent) {
  if (isSkillPageOpen || isWavyTransitionRunning) return;
  isSkillPageOpen = true;
  playSFX();
  switchBgmForRoute("skills");

  executeWavyReveal({
    pageEl: skillPage,
    origin: getSkillOptionCenter(clickEvent),
    bodyClass: "skill-screen-active",
    videoEl: skillBgVideo,
    onStart: () => {
      renderSkillsTabs();
      renderSkillStats(currentSkillTab);
      triggerSkillTitleAnimation();
    }
  });
}

function closeSkillPage() {
  if (!isSkillPageOpen || isWavyTransitionRunning) return;
  isSkillPageOpen = false;
  switchBgmForRoute("main");

  executeWavyClose({
    pageEl: skillPage,
    exitOrigin: getSkillExitOrigin(),
    bodyClass: "skill-screen-active",
    videoEl: skillBgVideo
  });
}

// --------------------------------------------------------------------------
// 8. Subpage: ABOUT (Profile & Philosophy Interface)
// --------------------------------------------------------------------------
function triggerAboutTitleAnimation() {
  if (aboutHeaderDiv) {
    aboutHeaderDiv.classList.remove("animating");
    void aboutHeaderDiv.offsetWidth;
    aboutHeaderDiv.classList.add("animating");
  }
}

function openAboutPage(clickEvent) {
  if (isAboutPageOpen || isWavyTransitionRunning) return;
  isAboutPageOpen = true;
  playSFX();
  switchBgmForRoute("about");

  executeWavyReveal({
    pageEl: aboutPage,
    origin: getAboutOptionCenter(clickEvent),
    bodyClass: "about-screen-active",
    videoEl: aboutBgVideo,
    onStart: () => {
      triggerAboutTitleAnimation();
    }
  });
}

function closeAboutPage() {
  if (!isAboutPageOpen || isWavyTransitionRunning) return;
  isAboutPageOpen = false;
  switchBgmForRoute("main");

  executeWavyClose({
    pageEl: aboutPage,
    exitOrigin: getAboutExitOrigin(),
    bodyClass: "about-screen-active",
    videoEl: aboutBgVideo
  });
}

// --------------------------------------------------------------------------
// 9. Subpage: CONTACT (Mail / Phone Messaging UI)
// --------------------------------------------------------------------------
function selectContactRow(index) {
  if (!contactMailRows || contactMailRows.length === 0) return;
  selectedContactIndex = Math.max(0, Math.min(index, contactMailRows.length - 1));
  contactMailRows.forEach((row, i) => {
    if (i === selectedContactIndex) {
      row.classList.add("active");
    } else {
      row.classList.remove("active");
    }
  });
  playSFX();
}

function triggerContactPhoneAnimation() {
  const phoneWrap = document.querySelector(".p3r-mail-phone-wrap");
  if (phoneWrap) {
    phoneWrap.style.animation = "none";
    void phoneWrap.offsetWidth;
    phoneWrap.style.animation = "";
  }
}

function openContactPage(clickEvent) {
  if (isContactPageOpen || isWavyTransitionRunning) return;
  isContactPageOpen = true;
  playSFX();
  switchBgmForRoute("contact");

  executeWavyReveal({
    pageEl: contactPage,
    origin: getContactOptionCenter(clickEvent),
    bodyClass: "contact-screen-active",
    videoEl: contactBgVideo,
    onStart: () => {
      triggerContactPhoneAnimation();
      selectContactRow(0);
    }
  });
}

function closeContactPage() {
  if (!isContactPageOpen || isWavyTransitionRunning) return;
  isContactPageOpen = false;
  switchBgmForRoute("main");

  executeWavyClose({
    pageEl: contactPage,
    exitOrigin: getContactExitOrigin(),
    bodyClass: "contact-screen-active",
    videoEl: contactBgVideo
  });
}

// --------------------------------------------------------------------------
// 9B. Subpage: CERTIFICATES & DOKUMENTASI MAGANG (Kotone Shiomi UI)
// --------------------------------------------------------------------------
function triggerCertTitleAnimation() {
  if (certHeaderDiv) {
    certHeaderDiv.classList.remove("animating");
    void certHeaderDiv.offsetWidth;
    certHeaderDiv.classList.add("animating");
  }
}

function getCertTriggerOrigin(clickEvent) {
  if (clickEvent && typeof clickEvent.clientX === "number" && (clickEvent.clientX > 0 || clickEvent.clientY > 0)) {
    return { x: clickEvent.clientX, y: clickEvent.clientY };
  }
  if (openCertHudBtn) {
    const r = openCertHudBtn.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
    }
  }
  return { x: window.innerWidth * 0.85, y: window.innerHeight * 0.14 };
}

const getCertExitOrigin = () => getExitOrigin(certBackBtn, window.innerWidth - 120, window.innerHeight - 55);



function renderCertTabs() {
  if (!certTabsNav) return;
  certTabsNav.innerHTML = "";

  const certCount = String(certificatesData.length).padStart(2, "0");
  const magangCount = String(internshipDocsData.length).padStart(2, "0");

  certTabsList.forEach((tab) => {
    const btn = document.createElement("button");
    const isActive = tab.id === currentCertTab;
    btn.type = "button";
    btn.className = `kotone-tab-btn ${isActive ? "active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", isActive ? "true" : "false");

    const countStr = tab.id === "certificates" ? certCount : magangCount;
    btn.innerHTML = `
      <span class="kotone-tab-code">${tab.code}</span>
      <span class="kotone-tab-label">${tab.label}</span>
      <span class="kotone-tab-count">${countStr}</span>
    `;

    btn.addEventListener("click", () => {
      if (currentCertTab !== tab.id) {
        setCertTab(tab.id);
      }
    });

    certTabsNav.appendChild(btn);
  });
}

function setCertTab(tabId) {
  currentCertTab = tabId;
  playSFX();
  const meta = certTabsList.find((t) => t.id === currentCertTab);
  if (certHeaderText && meta) {
    certHeaderText.textContent = meta.banner;
  }
  triggerCertTitleAnimation();
  renderCertTabs();
  renderCertificates();
  if (certGrid) certGrid.scrollTop = 0;
}

function prevCertTab() {
  const idx = certTabsList.findIndex((t) => t.id === currentCertTab);
  const prevIdx = (idx - 1 + certTabsList.length) % certTabsList.length;
  setCertTab(certTabsList[prevIdx].id);
}

function nextCertTab() {
  const idx = certTabsList.findIndex((t) => t.id === currentCertTab);
  const nextIdx = (idx + 1) % certTabsList.length;
  setCertTab(certTabsList[nextIdx].id);
}

function renderCertificates() {
  if (!certGrid) return;
  certGrid.innerHTML = "";

  const isMagang = currentCertTab === "internship";
  const list = isMagang ? internshipDocsData : certificatesData;

  list.forEach((item, idx) => {
    const card = document.createElement("article");
    card.className = `p3r-cert-card ${isMagang ? "is-magang-item" : "is-cert-item"}`;
    card.setAttribute("role", "listitem");
    card.style.animationDelay = `${idx * 0.06}s`;

    const fallbackSrc = item.fallbackImage || item.image || "";
    const thumbHTML = item.image
      ? `<img src="${item.image}" onerror="this.onerror=null;this.src='${fallbackSrc}';" alt="${item.title}" />`
      : `<div class="p3r-cert-emblem">${item.emblem || "DOC"}</div>`;

    card.innerHTML = `
      <div class="p3r-cert-thumb">
        ${thumbHTML}
        <span class="p3r-cert-badge-corner">${item.badge}</span>
      </div>
      <div class="p3r-cert-body">
        <div>
          <div class="p3r-cert-issuer">${item.issuer}</div>
          <h3 class="p3r-cert-title">${item.title}</h3>
          <p class="p3r-cert-desc">${item.desc}</p>
        </div>
        <div class="p3r-cert-foot">
          <span>${item.year}</span>
          <span>INSPECT →</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      if (portfolioModal) portfolioModal.classList.add("kotone-modal-active");
      openCaseStudyModal({
        tag: item.issuer,
        title: item.title,
        summary: `${item.year} — ${item.desc}`,
        tech: item.tags || [],
        cards: item.details || [],
        actionUrl: item.verifyUrl || "https://github.com/AyakaSenpai",
        actionLabel: item.verifyLabel || "VIEW PROFILE",
        mediaImg: item.image || "",
        mediaFallback: fallbackSrc
      });
    });

    certGrid.appendChild(card);
  });
}

function openCertPage(clickEvent) {
  if (isCertPageOpen || isWavyTransitionRunning || isProjectPageOpen || isSkillPageOpen || isAboutPageOpen || isContactPageOpen) return;
  isCertPageOpen = true;
  playSFX();
  switchBgmForRoute("certs");

  executeWavyReveal({
    pageEl: certPage,
    origin: getCertTriggerOrigin(clickEvent),
    bodyClass: "cert-screen-active",
    videoEl: certBgVideo,
    onStart: () => {
      const meta = certTabsList.find((t) => t.id === currentCertTab);
      if (certHeaderText && meta) certHeaderText.textContent = meta.banner;
      renderCertTabs();
      renderCertificates();
      triggerCertTitleAnimation();
    }
  });
}

function closeCertPage() {
  if (!isCertPageOpen || isWavyTransitionRunning) return;
  isCertPageOpen = false;
  switchBgmForRoute("main");

  executeWavyClose({
    pageEl: certPage,
    exitOrigin: getCertExitOrigin(),
    bodyClass: "cert-screen-active",
    videoEl: certBgVideo
  });
}

// --------------------------------------------------------------------------
// 10. Portfolio Case Study & Certificate Zoom Modal System
// --------------------------------------------------------------------------
function getModalExitOrigin() {
  if (modalCloseBtn) {
    const r = modalCloseBtn.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
    }
  }
  return { x: window.innerWidth * 0.78, y: window.innerHeight * 0.22 };
}

function openCaseStudyModal({ tag, title, summary, tech = [], cards = [], actionUrl = "https://github.com/AyakaSenpai", actionLabel = "GITHUB PROFILE", mediaImg = "", mediaFallback = "" }) {
  if (!portfolioModal) return;

  modalTag.textContent = tag || "DETAIL";
  modalTitle.textContent = title || "PROJECT";
  modalSummary.textContent = summary || "";

  if (modalMediaWrap) {
    if (mediaImg) {
      modalMediaWrap.style.display = "flex";
      const fallbackAttr = mediaFallback ? `onerror="this.onerror=null;this.src='${mediaFallback}';"` : "";
      modalMediaWrap.innerHTML = `<img src="${mediaImg}" ${fallbackAttr} alt="${title}" />`;
    } else {
      modalMediaWrap.style.display = "none";
      modalMediaWrap.innerHTML = "";
    }
  }

  if (modalTechStrip) {
    modalTechStrip.innerHTML = tech.map((t) => `<span class="modal-tech-pill"><span>${t}</span></span>`).join("");
  }

  modalCardsContainer.innerHTML = "";
  cards.forEach((card, idx) => {
    const cardEl = document.createElement("div");
    cardEl.className = "modal-info-card";
    cardEl.style.animationDelay = `${idx * 0.06}s`;
    cardEl.innerHTML = `
      <div class="info-card-title">${card.title}</div>
      <div class="info-card-desc">${card.desc}</div>
    `;
    modalCardsContainer.appendChild(cardEl);
  });

  if (modalGithubBtn) {
    modalGithubBtn.href = actionUrl || "https://github.com/AyakaSenpai";
  }
  if (modalActionLabel) {
    modalActionLabel.textContent = actionLabel || "GITHUB PROFILE";
  }

  isModalOpen = true;
  portfolioModal.classList.add("active");
  portfolioModal.setAttribute("aria-hidden", "false");
  playSFX();

  const origin = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
  const targetRadius = calculateTargetRadius(origin);

  const keyframes = [
    { clipPath: generateWavyPolygon(origin.x, origin.y, 0, 72, 6, 0.08, 12, 0.03, 0.0, 1.25, 1.05) },
    { clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius * 0.5, 72, 6, 0.08, 12, 0.03, 1.0, 1.25, 1.05), offset: 0.45 },
    { clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius, 72, 6, 0.05, 12, 0.015, 2.5, 1.15, 1.02) }
  ];

  const anim = portfolioModal.animate(keyframes, {
    duration: 460,
    easing: "cubic-bezier(0.2, 1, 0.35, 1)",
    fill: "forwards"
  });
  anim.onfinish = () => {
    portfolioModal.style.clipPath = "";
    try { anim.cancel(); } catch (_) {}
  };
}

function closeModal() {
  if (!isModalOpen) return;
  isModalOpen = false;
  playCloseMenuSFX();

  const exitOrigin = getModalExitOrigin();
  const targetRadius = calculateTargetRadius(exitOrigin);

  const closeAnim = portfolioModal.animate([
    { clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, targetRadius, 72, 8, 0.07, 16, 0.025, 0.0, 1.15, 1.25) },
    { clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, 0, 72, 8, 0.08, 16, 0.02, 2.5, 1.15, 1.25) }
  ], {
    duration: 420,
    easing: "cubic-bezier(0.2, 1, 0.35, 1)",
    fill: "forwards"
  });

  closeAnim.onfinish = () => {
    portfolioModal.classList.remove("active", "kotone-modal-active");
    portfolioModal.setAttribute("aria-hidden", "true");
    portfolioModal.style.clipPath = "";
    try { closeAnim.cancel(); } catch (_) {}
  };
}

// Option Confirmation Dispatcher (4 Main Menu Options: PROJECT, SKILLS, ABOUT, CONTACT)
function handleOptionConfirm(index, clickEvent) {
  if (index === 0) {
    openProjectPage(clickEvent);
  } else if (index === 1) {
    openSkillPage(clickEvent);
  } else if (index === 2) {
    openAboutPage(clickEvent);
  } else if (index === 3) {
    openContactPage(clickEvent);
  }
}

// --------------------------------------------------------------------------
// 11. Background Video Flow in Menu Utama (Intro Water Splash -> Seamless Loop)
// --------------------------------------------------------------------------
let hasSwitchedToLoop = false;
let mainIntroFadeTimer = null;
let mainIntroPlayTimer = null;

function resetMainMenuEntrance() {
  const menuColumn = document.getElementById("menu-column");
  if (menuColumn) menuColumn.classList.remove("menu-entered");
  const menuProfileHeader = document.getElementById("menu-profile-header");
  if (menuProfileHeader) menuProfileHeader.classList.remove("menu-entered");
}

function triggerMainMenuEntrance() {
  const menuColumn = document.getElementById("menu-column");
  const menuProfileHeader = document.getElementById("menu-profile-header");
  if (menuColumn) {
    menuColumn.classList.remove("menu-entered");
    void menuColumn.offsetWidth;
    menuColumn.classList.add("menu-entered");
  }
  if (menuProfileHeader) {
    menuProfileHeader.classList.remove("menu-entered");
    void menuProfileHeader.offsetWidth;
    menuProfileHeader.classList.add("menu-entered");
  }
}

function prepareMainIntroVideo() {
  if (mainIntroFadeTimer) {
    clearTimeout(mainIntroFadeTimer);
    mainIntroFadeTimer = null;
  }

  if (bgVideoLoop) {
    bgVideoLoop.pause();
    try { bgVideoLoop.currentTime = 0; } catch (_) {}
    bgVideoLoop.muted = true;
  }

  if (bgVideoIntro) {
    if (bgVideoIntro.preload !== "auto") bgVideoIntro.preload = "auto";
    bgVideoIntro.pause();
    bgVideoIntro.muted = true;
    bgVideoIntro.defaultMuted = true;
    try { bgVideoIntro.currentTime = 0; } catch (_) {}
    bgVideoIntro.style.display = "block";
    bgVideoIntro.classList.remove("fade-out");
    hasSwitchedToLoop = false;
  }
}

function playMainIntroVideo() {
  if (mainIntroFadeTimer) {
    clearTimeout(mainIntroFadeTimer);
    mainIntroFadeTimer = null;
  }

  if (bgVideoIntro) {
    bgVideoIntro.style.display = "block";
    bgVideoIntro.classList.remove("fade-out");
    bgVideoIntro.muted = true;
    hasSwitchedToLoop = false;
    if (bgVideoIntro.currentTime > 0.35) {
      try { bgVideoIntro.currentTime = 0; } catch (_) {}
    }
    const playP = bgVideoIntro.play();
    if (playP !== undefined) {
      playP.catch(() => {
        switchToLoopVideo();
      });
    }
  } else {
    switchToLoopVideo();
  }
}

function switchToLoopVideo() {
  if (hasSwitchedToLoop) return;
  hasSwitchedToLoop = true;

  if (mainIntroFadeTimer) {
    clearTimeout(mainIntroFadeTimer);
    mainIntroFadeTimer = null;
  }

  if (bgVideoLoop) {
    if (bgVideoLoop.preload !== "auto") bgVideoLoop.preload = "auto";
    bgVideoLoop.currentTime = 0;
    const playPromise = bgVideoLoop.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (bgVideoIntro) {
            bgVideoIntro.classList.add("fade-out");
            mainIntroFadeTimer = setTimeout(() => {
              if (bgVideoIntro && hasSwitchedToLoop) {
                bgVideoIntro.pause();
                bgVideoIntro.style.display = "none";
              }
              mainIntroFadeTimer = null;
            }, 300);
          }
        })
        .catch((err) => {
          console.warn("Loop video playback notice:", err);
          if (bgVideoIntro) bgVideoIntro.classList.add("fade-out");
        });
    } else {
      if (bgVideoIntro) bgVideoIntro.classList.add("fade-out");
    }
  }
}

if (bgVideoIntro) {
  bgVideoIntro.addEventListener("ended", () => {
    if (!bgVideoIntro.seeking && bgVideoIntro.currentTime > 0.5) {
      switchToLoopVideo();
    }
  });
  bgVideoIntro.addEventListener("error", switchToLoopVideo);
  bgVideoIntro.addEventListener("timeupdate", () => {
    if (!hasSwitchedToLoop && !bgVideoIntro.seeking && bgVideoIntro.duration > 0) {
      if (bgVideoIntro.currentTime >= bgVideoIntro.duration * 0.4) {
        if (bgVideoLoop && bgVideoLoop.preload !== "auto") {
          bgVideoLoop.preload = "auto";
        }
      }
      if (bgVideoIntro.currentTime > 0.5 && bgVideoIntro.currentTime >= bgVideoIntro.duration - 0.12) {
        switchToLoopVideo();
      }
    }
  });
}

// --------------------------------------------------------------------------
// 12. Loading Screen & Experience Entry Sequence
// --------------------------------------------------------------------------
let currentProgress = 0;
let targetProgress = 15;
let progressTimer = null;

function setProgress(val) {
  targetProgress = Math.min(100, Math.max(targetProgress, Math.round(val)));
}

function updateProgressUI(val) {
  const rounded = Math.min(100, Math.max(0, Math.round(val)));
  if (loadingBar) loadingBar.style.width = `${rounded}%`;
  if (loadingPercent) loadingPercent.textContent = `${rounded}%`;
  if (loadingScreen) loadingScreen.setAttribute("aria-valuenow", rounded);
}

function runProgressTicker() {
  return new Promise((resolve) => {
    function tick() {
      if (currentProgress < targetProgress) {
        const step = Math.max(1, Math.ceil((targetProgress - currentProgress) * 0.35));
        currentProgress = Math.min(targetProgress, currentProgress + step);
        updateProgressUI(currentProgress);
      }

      if (currentProgress >= 100) {
        updateProgressUI(100);
        resolve();
      } else {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  });
}

async function startLoadingSequence() {
  const tickerPromise = runProgressTicker();

  if (bgVideoIntro) {
    bgVideoIntro.muted = true;
    bgVideoIntro.defaultMuted = true;
  }
  if (bgVideoLoop) {
    bgVideoLoop.muted = true;
    bgVideoLoop.defaultMuted = true;
  }

  // Preload audio and fonts with minimal latency
  loadAudioBuffers();
  setProgress(55);

  try {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 120))
      ]);
    }
  } catch (_) {}

  setProgress(100);
  await tickerPromise;
  updateProgressUI(100);
  isLoaded = true;

  await new Promise((r) => setTimeout(r, 60));

  const ctx = getAudioContext();
  if (ctx && ctx.state !== "running") {
    ctx.resume().catch(() => {});
  }

  enterExperience();
}

function enterExperience() {
  if (isStarted) return;
  isStarted = true;
  experienceEntryTime = Date.now();

  playMenuUtamaSFX();
  switchBgmForRoute(getActivePortfolioRoute());

  if (loadingScreen) {
    loadingScreen.classList.add("dismissed");
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 450);
  }

  const menuColumn = document.getElementById("menu-column");
  if (menuColumn) menuColumn.classList.add("menu-entered");
  const menuProfileHeader = document.getElementById("menu-profile-header");
  if (menuProfileHeader) menuProfileHeader.classList.add("menu-entered");

  if (bgVideoIntro) {
    if (bgVideoIntro.preload !== "auto") bgVideoIntro.preload = "auto";
    bgVideoIntro.currentTime = 0;
    bgVideoIntro.muted = true;
    const playP = bgVideoIntro.play();
    if (playP !== undefined) {
      playP.catch((err) => {
        console.warn("Intro playback notice:", err);
        switchToLoopVideo();
      });
    }
  }
}

// --------------------------------------------------------------------------
// 13. Event Listeners & Keyboard Navigation
// --------------------------------------------------------------------------
if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
if (modalFooterCloseBtn) modalFooterCloseBtn.addEventListener("click", closeModal);
if (portfolioModal) {
  portfolioModal.addEventListener("click", (e) => {
    if (e.target === portfolioModal) closeModal();
  });
}

if (openCertHudBtn) openCertHudBtn.addEventListener("click", (e) => openCertPage(e));
if (certBackBtn) certBackBtn.addEventListener("click", closeCertPage);
if (certTabPrevBtn) certTabPrevBtn.addEventListener("click", prevCertTab);
if (certTabNextBtn) certTabNextBtn.addEventListener("click", nextCertTab);

if (slinkConfirmBtn) slinkConfirmBtn.addEventListener("click", confirmSlinkSelection);
if (slinkBackBtn) slinkBackBtn.addEventListener("click", closeProjectPage);
if (skillBackBtn) skillBackBtn.addEventListener("click", closeSkillPage);
if (skillTabPrevBtn) skillTabPrevBtn.addEventListener("click", prevSkillTab);
if (skillTabNextBtn) skillTabNextBtn.addEventListener("click", nextSkillTab);
if (aboutBackBtn) aboutBackBtn.addEventListener("click", closeAboutPage);
if (contactBackBtn) contactBackBtn.addEventListener("click", closeContactPage);

if (contactMailRows && contactMailRows.length > 0) {
  contactMailRows.forEach((row, idx) => {
    row.addEventListener("mouseenter", () => {
      if (!row.classList.contains("p3r-mail-row-empty")) {
        selectContactRow(idx);
      }
    });
  });
}

// Keyboard Router (Modal checked FIRST so ESC closes modal before closing subpage)
document.addEventListener("keydown", (e) => {
  if (!isStarted) {
    if (isLoaded || e.key === "Enter" || e.key === " ") {
      enterExperience();
    }
    return;
  }

  // Global Shortcut: M to Mute / Unmute BGM on any screen
  if (e.key.toLowerCase() === "m" && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    toggleBgmMute();
    return;
  }

  // Active Overlay: Modal (Highest priority)
  if (isModalOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeModal();
    }
    return;
  }

  // Active Screen: Project
  if (isProjectPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeProjectPage();
    } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
      e.preventDefault();
      selectSlinkCard((selectedSlinkIndex + 1) % slinkData.length);
    } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
      e.preventDefault();
      selectSlinkCard((selectedSlinkIndex - 1 + slinkData.length) % slinkData.length);
    } else if (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "a") {
      e.preventDefault();
      confirmSlinkSelection();
    }
    return;
  }

  // Active Screen: Skill
  if (isSkillPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeSkillPage();
    } else if (e.key.toLowerCase() === "q" || e.key === "ArrowLeft") {
      e.preventDefault();
      prevSkillTab();
    } else if (e.key.toLowerCase() === "e" || e.key === "ArrowRight") {
      e.preventDefault();
      nextSkillTab();
    }
    return;
  }

  // Active Screen: Certificates & Magang (Kotone Shiomi)
  if (isCertPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeCertPage();
    } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "q") {
      e.preventDefault();
      prevCertTab();
    } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "e") {
      e.preventDefault();
      nextCertTab();
    }
    return;
  }

  // Active Screen: About
  if (isAboutPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeAboutPage();
    }
    return;
  }

  // Active Screen: Contact
  if (isContactPageOpen) {
    const activeRows = Array.from(contactMailRows).filter((r) => !r.classList.contains("p3r-mail-row-empty"));
    const count = activeRows.length || contactMailRows.length;
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key.toLowerCase() === "backspace") {
      e.preventDefault();
      closeContactPage();
    } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
      e.preventDefault();
      selectContactRow((selectedContactIndex + 1) % count);
    } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
      e.preventDefault();
      selectContactRow((selectedContactIndex - 1 + count) % count);
    } else if (e.key === "Enter" || e.key === " ") {
      if (activeRows[selectedContactIndex]) {
        activeRows[selectedContactIndex].click();
      }
    }
    return;
  }

  // Main Menu Navigation
  if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
    e.preventDefault();
    setIndex((selectedIndex + 1) % options.length);
  } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
    e.preventDefault();
    setIndex((selectedIndex - 1 + options.length) % options.length);
  } else if (e.key.toLowerCase() === "c") {
    e.preventDefault();
    openCertPage();
  } else if (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "b") {
    e.preventDefault();
    handleOptionConfirm(selectedIndex);
  } else if (e.key === "Escape" || e.key.toLowerCase() === "a") {
    playSFX();
  }
});

// --------------------------------------------------------------------------
// 14. Initialization & Window Exports
// --------------------------------------------------------------------------
renderOptions();

const urlParams = new URLSearchParams(window.location.search);
const initialSelect = parseInt(urlParams.get("select"), 10);
if (!isNaN(initialSelect) && initialSelect >= 0 && initialSelect < options.length) {
  setIndex(initialSelect);
} else {
  setIndex(0);
}

window.openProjectPage = openProjectPage;
window.closeProjectPage = closeProjectPage;
window.openSkillPage = openSkillPage;
window.closeSkillPage = closeSkillPage;
window.openCertPage = openCertPage;
window.closeCertPage = closeCertPage;
window.openAboutPage = openAboutPage;
window.closeAboutPage = closeAboutPage;
window.openContactPage = openContactPage;
window.closeContactPage = closeContactPage;
window.triggerContactPhoneAnimation = triggerContactPhoneAnimation;
window.playWavyCircleTransition = playWavyCircleTransition;
window.toggleBgmMute = toggleBgmMute;
window.switchBgmForRoute = switchBgmForRoute;

if (urlParams.get("page") === "project") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openProjectPage();
  triggerProjectTitleAnimation();
} else if (urlParams.get("page") === "skill" || urlParams.get("page") === "skills") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  const tabParam = urlParams.get("tab") || urlParams.get("cat");
  if (tabParam && skillTabsList.some((t) => t.id === tabParam)) {
    currentSkillTab = tabParam;
  }
  openSkillPage();
  triggerSkillTitleAnimation();
} else if (urlParams.get("page") === "cert" || urlParams.get("page") === "certs" || urlParams.get("page") === "certificates") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openCertPage();
  triggerCertTitleAnimation();
} else if (urlParams.get("page") === "about") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openAboutPage();
  triggerAboutTitleAnimation();
} else if (urlParams.get("page") === "contact") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openContactPage();
} else if (urlParams.get("skip_loading") === "1") {
  if (loadingScreen) loadingScreen.style.display = "none";
  enterExperience();
  switchToLoopVideo();
} else {
  startLoadingSequence();
}
