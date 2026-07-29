import { buildLegalCase } from "@/lib/build-legal-case";

const case12 = buildLegalCase({
  "id": "ALF-012",
  "number": 12,
  "slug": "perlindungan-data-rekam-medis-elektronik",
  "title": "Perlindungan Data Pribadi pada Rekam Medis Elektronik",
  "category": "Hukum Kesehatan dan Data Pribadi",
  "summary": "Simulasi penanganan akses dan pengungkapan data kesehatan melalui akun rekam medis elektronik, dengan fokus pada pembuktian akses, dasar pemrosesan, keamanan, dan tanggung jawab rumah sakit.",
  "facts": [
    "Satu nomor telepon digunakan untuk pendaftaran beberapa pasien.",
    "Akun seseorang dapat mengakses diagnosis, hasil laboratorium, radiologi, surat kontrol, dan riwayat pelayanan pasien lain.",
    "Informasi kesehatan kemudian disampaikan kepada pihak lain di lingkungan tempat tinggal.",
    "Rumah sakit harus menilai desain akses, audit trail, vendor, dan hubungan kausal dengan kerugian."
  ],
  "parties": [
    {
      "name": "Pasien pemilik data",
      "role": "Subjek data pribadi",
      "rights": [
        "Akses, koreksi, kerahasiaan, dan pemulihan"
      ],
      "obligations": [
        "Menjaga kredensial akun"
      ]
    },
    {
      "name": "Pengguna akun",
      "role": "Pihak yang memperoleh akses",
      "rights": [
        "Mendapat klarifikasi prosedur"
      ],
      "obligations": [
        "Tidak menyalahgunakan data"
      ]
    },
    {
      "name": "Rumah sakit",
      "role": "Pengendali data dan penyelenggara RME",
      "rights": [
        "Melakukan investigasi"
      ],
      "obligations": [
        "Menjamin keamanan dan tata kelola"
      ]
    },
    {
      "name": "Vendor sistem",
      "role": "Prosesor atau pihak pendukung",
      "rights": [
        "Bekerja sesuai instruksi"
      ],
      "obligations": [
        "Menerapkan keamanan teknis"
      ]
    }
  ],
  "legalIssues": [
    "Apakah akses dan pengungkapan tanpa dasar sah terjadi?",
    "Siapa pengendali dan prosesor data?",
    "Apakah terdapat hubungan kausal dengan kerugian pasien?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "rme-1",
      "title": "Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "rme-2",
      "title": "Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "rme-3",
      "title": "Peraturan Menteri Kesehatan Nomor 24 Tahun 2022 tentang Rekam Medis",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Audit trail akses",
    "Log autentikasi",
    "Kebijakan RBAC",
    "Perjanjian dengan vendor",
    "Rekam pengaduan",
    "SOP insiden data"
  ],
  "institutions": [
    "Rumah sakit",
    "Kementerian Kesehatan atau Dinas Kesehatan",
    "Otoritas perlindungan data sesuai ketentuan",
    "Pengadilan"
  ],
  "stagePlan": [
    {
      "title": "Pencatatan fakta perkara",
      "description": "Merekonstruksi pendaftaran, akun, akses, pengungkapan, dan dampak.",
      "actor": "Tim privasi",
      "institution": "Rumah sakit"
    },
    {
      "title": "Audit sistem RME",
      "description": "Menguji identitas, autentikasi, RBAC, least privilege, dan audit trail.",
      "actor": "Tim TI dan keamanan",
      "institution": "Rumah sakit"
    },
    {
      "title": "Verifikasi akses rekam medis",
      "description": "Menentukan siapa mengakses data, kapan, dan untuk tujuan apa.",
      "actor": "Petugas perlindungan data",
      "institution": "Rumah sakit"
    },
    {
      "title": "Pemeriksaan pengungkapan informasi",
      "description": "Menguji isi, penerima, dasar hukum, dan kerugian.",
      "actor": "Tim hukum",
      "institution": "Rumah sakit"
    },
    {
      "title": "Analisis unsur pelanggaran",
      "description": "Menguji akses, pengungkapan, pemrosesan, dasar pemrosesan, keamanan, dan kausalitas.",
      "actor": "Tim hukum dan privasi",
      "institution": "Rumah sakit"
    }
  ],
  "decisionQuestion": "Apakah terbukti terjadi pemrosesan data pribadi yang tidak sesuai hukum?",
  "decisionOptions": [
    {
      "id": "terbukti",
      "label": "Ya, pelanggaran terbukti",
      "description": "Akses atau pengungkapan tidak memiliki dasar yang sah dan menimbulkan risiko.",
      "consequence": "Dilakukan pemulihan hak, perbaikan sistem, pembatasan akses, evaluasi vendor, dan kompensasi bila memenuhi syarat.",
      "result": "Tata kelola RME diperbaiki dan perlindungan pasien dipulihkan."
    },
    {
      "id": "tidak-terbukti",
      "label": "Tidak terbukti",
      "description": "Akses sesuai kewenangan, dasar sah, dan keamanan memadai.",
      "consequence": "Evaluasi internal tetap dilakukan untuk menutup celah dan meningkatkan literasi pengguna.",
      "result": "Monitoring dan peningkatan keamanan sistem dilanjutkan."
    }
  ],
  "risks": [
    "Kebocoran data kesehatan",
    "Diskriminasi atau stigma",
    "Sanksi administratif",
    "Hilangnya kepercayaan pasien"
  ],
  "alternatives": [
    {
      "name": "Penyelesaian nonlitigasi",
      "description": "Negosiasi, mediasi, pemulihan, dan perbaikan sistem.",
      "advantages": [
        "Cepat",
        "Berorientasi pemulihan"
      ],
      "limitations": [
        "Tidak meniadakan kewajiban pelaporan"
      ]
    },
    {
      "name": "Proses formal",
      "description": "Pengaduan dan gugatan sesuai kewenangan.",
      "advantages": [
        "Akuntabilitas"
      ],
      "limitations": [
        "Lebih panjang"
      ]
    }
  ],
  "recommendations": [
    "Terapkan identitas pasien unik",
    "Audit akses berkala",
    "Gunakan least privilege",
    "Tetapkan peran vendor secara kontraktual",
    "Siapkan respons insiden"
  ],
  "publicationStatus": "published",
  "contributor": "Radhika Mahar Dhini",
  "visualizationImage": "/case-visuals/perlindungan-data-rekam-medis-elektronik.webp",
  "featured": true
});

export default case12;
