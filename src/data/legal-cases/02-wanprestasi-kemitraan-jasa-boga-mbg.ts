import { buildLegalCase } from "@/lib/build-legal-case";

const case02 = buildLegalCase({
  "id": "ALF-002",
  "number": 2,
  "slug": "wanprestasi-kemitraan-jasa-boga-mbg",
  "title": "Wanprestasi Perjanjian Kemitraan Penyedia Jasa Boga Program Makan Bergizi Gratis",
  "category": "Hukum Kontrak dan Perdata",
  "summary": "Analisis kegagalan pemenuhan prestasi dalam perjanjian kemitraan penyedia jasa boga, termasuk pengujian force majeure, kelalaian, somasi, renegosiasi, dan jalur penyelesaian sengketa.",
  "facts": [
    "Salah satu pihak tidak memenuhi kewajiban sebagaimana diperjanjikan dalam kemitraan penyedia jasa boga.",
    "Dokumen utama meliputi perjanjian, addendum, berita acara, bukti pembayaran, dan surat teguran.",
    "Kegagalan dapat berupa tidak melaksanakan prestasi, terlambat, tidak sesuai perjanjian, atau melanggar ketentuan.",
    "Keadaan memaksa harus diuji berdasarkan sifat tidak terduga, di luar kendali, dan tidak dapat dihindari."
  ],
  "parties": [
    {
      "name": "Penyedia jasa boga",
      "role": "Debitur atau pelaksana prestasi",
      "rights": [
        "Mendapat pembayaran sesuai kontrak"
      ],
      "obligations": [
        "Memberikan layanan sesuai mutu, jumlah, dan jadwal"
      ]
    },
    {
      "name": "Mitra program atau pemberi kerja",
      "role": "Kreditur atau pengguna jasa",
      "rights": [
        "Menerima prestasi sesuai perjanjian"
      ],
      "obligations": [
        "Membayar dan memberikan dukungan sesuai kontrak"
      ]
    },
    {
      "name": "Mediator atau arbiter",
      "role": "Fasilitator penyelesaian",
      "rights": [
        "Memeriksa dokumen dan mendengar para pihak"
      ],
      "obligations": [
        "Bersikap netral"
      ]
    }
  ],
  "legalIssues": [
    "Apakah terjadi wanprestasi?",
    "Apakah kegagalan termasuk force majeure?",
    "Apa bentuk pemulihan dan ganti rugi yang proporsional?"
  ],
  "complexity": "Menengah",
  "legalBases": [
    {
      "id": "contract-1",
      "title": "Kitab Undang-Undang Hukum Perdata",
      "provisions": [
        "Pasal 1238",
        "Pasal 1243",
        "Pasal 1244",
        "Pasal 1245",
        "Pasal 1338"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "contract-2",
      "title": "Perjanjian kemitraan dan addendum",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Klausul khusus harus diperiksa pada dokumen asli."
    },
    {
      "id": "contract-3",
      "title": "Undang-Undang Nomor 30 Tahun 1999 tentang Arbitrase dan Alternatif Penyelesaian Sengketa",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Perjanjian kemitraan",
    "Addendum",
    "Berita acara pelaksanaan",
    "Bukti pembayaran",
    "Somasi",
    "Dokumen force majeure"
  ],
  "institutions": [
    "Para pihak",
    "Mediator",
    "Lembaga arbitrase bila diperjanjikan",
    "Pengadilan Negeri"
  ],
  "stagePlan": [
    {
      "title": "Dugaan wanprestasi",
      "description": "Mengidentifikasi prestasi yang tidak dipenuhi atau dipenuhi tidak sebagaimana mestinya.",
      "actor": "Para pihak",
      "institution": "Unit pengelola kontrak"
    },
    {
      "title": "Verifikasi perjanjian dan dokumen",
      "description": "Mencocokkan kewajiban, tenggat, standar mutu, pembayaran, dan klausul sengketa.",
      "actor": "Tim kontrak",
      "institution": "Pemberi kerja dan penyedia"
    },
    {
      "title": "Identifikasi bentuk wanprestasi",
      "description": "Menentukan bentuk keterlambatan, ketidaksesuaian, tidak melaksanakan, atau pelanggaran klausul.",
      "actor": "Tim hukum",
      "institution": "Para pihak"
    },
    {
      "title": "Analisis penyebab kegagalan",
      "description": "Menguji hubungan kausal antara keadaan, kemampuan pelaksanaan, dan kewajiban mitigasi.",
      "actor": "Tim hukum dan teknis",
      "institution": "Para pihak"
    },
    {
      "title": "Uji force majeure dan kelalaian",
      "description": "Menilai unsur di luar kendali, tidak terduga, tidak dapat dihindari, dan bukan karena kesalahan pihak.",
      "actor": "Para pihak atau ahli",
      "institution": "Mediator atau forum sengketa"
    }
  ],
  "decisionQuestion": "Apakah kegagalan memenuhi prestasi termasuk force majeure?",
  "decisionOptions": [
    {
      "id": "force-majeure",
      "label": "Ya, force majeure",
      "description": "Unsur keadaan memaksa terpenuhi dan mitigasi telah dilakukan.",
      "consequence": "Prestasi dapat ditangguhkan, jadwal disesuaikan, atau kontrak direnegosiasi melalui addendum.",
      "result": "Kontrak disesuaikan secara adil dan kemitraan dapat dilanjutkan."
    },
    {
      "id": "wanprestasi",
      "label": "Tidak, wanprestasi",
      "description": "Kegagalan berkaitan dengan kelalaian atau risiko yang seharusnya dikendalikan.",
      "consequence": "Dapat dilakukan somasi, pemenuhan prestasi, ganti rugi, pembatalan, mediasi, arbitrase, atau gugatan.",
      "result": "Kewajiban dipulihkan atau sengketa diputus melalui forum yang disepakati."
    }
  ],
  "risks": [
    "Gangguan keberlanjutan layanan makan bergizi",
    "Kerugian finansial para pihak",
    "Sengketa pembayaran dan mutu"
  ],
  "alternatives": [
    {
      "name": "Renegosiasi dan mediasi",
      "description": "Penyesuaian kewajiban melalui dialog berbasis bukti.",
      "advantages": [
        "Cepat",
        "Menjaga kemitraan"
      ],
      "limitations": [
        "Membutuhkan kesediaan para pihak"
      ]
    },
    {
      "name": "Arbitrase atau pengadilan",
      "description": "Penyelesaian formal sesuai klausul kontrak.",
      "advantages": [
        "Putusan mengikat"
      ],
      "limitations": [
        "Biaya dan waktu lebih besar"
      ]
    }
  ],
  "recommendations": [
    "Pastikan kontrak mengatur force majeure secara rinci",
    "Gunakan somasi tertulis",
    "Dokumentasikan mutu dan volume layanan",
    "Utamakan negosiasi sebelum litigasi"
  ],
  "publicationStatus": "published",
  "contributor": "Linda Eka Nuryani",
  "visualizationImage": "/case-visuals/wanprestasi-kemitraan-jasa-boga-mbg.webp",
  "featured": true
});

export default case02;
