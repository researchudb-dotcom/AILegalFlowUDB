import { buildLegalCase } from "@/lib/build-legal-case";

const case09 = buildLegalCase({
  "id": "ALF-009",
  "number": 9,
  "slug": "kebaharuan-hukum-pemilu",
  "title": "Kebaharuan Hukum Pemilihan Umum untuk Penguatan Ketatanegaraan Indonesia",
  "category": "Hukum Tata Negara dan Pemilu",
  "summary": "Simulasi evaluasi regulasi dan praktik Pemilu untuk merumuskan pembaruan hukum yang demokratis, berintegritas, akuntabel, dan berlandaskan konstitusi.",
  "facts": [
    "Terdapat kelemahan regulasi, tantangan penyelenggaraan, dan dinamika demokrasi.",
    "Evaluasi melibatkan masyarakat, akademisi, penyelenggara, dan peserta Pemilu.",
    "Pembaruan dapat berupa harmonisasi norma, penguatan kelembagaan, dan mekanisme pengawasan.",
    "Efektivitas kebijakan harus dipantau secara berkelanjutan."
  ],
  "parties": [
    {
      "name": "Pembentuk undang-undang",
      "role": "Perumus regulasi",
      "rights": [
        "Mendapat masukan publik"
      ],
      "obligations": [
        "Menyusun norma konstitusional"
      ]
    },
    {
      "name": "KPU dan Bawaslu",
      "role": "Penyelenggara dan pengawas",
      "rights": [
        "Menjalankan kewenangan"
      ],
      "obligations": [
        "Menjamin Pemilu berintegritas"
      ]
    },
    {
      "name": "Peserta Pemilu",
      "role": "Subjek hak politik",
      "rights": [
        "Perlakuan adil"
      ],
      "obligations": [
        "Mematuhi aturan"
      ]
    },
    {
      "name": "Masyarakat",
      "role": "Pemegang kedaulatan",
      "rights": [
        "Memilih dan mengawasi"
      ],
      "obligations": [
        "Berpartisipasi secara bertanggung jawab"
      ]
    }
  ],
  "legalIssues": [
    "Apakah pembaruan memperkuat demokrasi?",
    "Apakah regulasi harmonis dengan UUD 1945?",
    "Bagaimana meningkatkan akuntabilitas penyelenggara?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "election-1",
      "title": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
      "provisions": [
        "Pasal 1 ayat (2)",
        "Pasal 22E"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "election-2",
      "title": "Undang-Undang Nomor 7 Tahun 2017 tentang Pemilihan Umum beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "election-3",
      "title": "Undang-Undang Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "election-4",
      "title": "Undang-Undang Nomor 48 Tahun 2009 tentang Kekuasaan Kehakiman",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "election-5",
      "title": "Putusan Mahkamah Konstitusi yang berkaitan dengan Pemilu",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor putusan harus ditentukan sesuai isu pembaruan yang dianalisis."
    }
  ],
  "documents": [
    "Naskah akademik",
    "Data evaluasi Pemilu",
    "Putusan pengadilan",
    "Masukan publik",
    "Rancangan regulasi",
    "Laporan pengawasan"
  ],
  "institutions": [
    "DPR",
    "Pemerintah",
    "KPU",
    "Bawaslu",
    "Mahkamah Konstitusi",
    "Mahkamah Agung"
  ],
  "stagePlan": [
    {
      "title": "Identifikasi permasalahan Pemilu",
      "description": "Menginventarisasi kelemahan regulasi dan praktik.",
      "actor": "Tim kebijakan",
      "institution": "Pembentuk undang-undang"
    },
    {
      "title": "Evaluasi regulasi dan praktik",
      "description": "Mengukur efektivitas dan menghimpun masukan pemangku kepentingan.",
      "actor": "Akademisi dan penyelenggara",
      "institution": "Forum evaluasi"
    },
    {
      "title": "Perumusan pembaruan hukum",
      "description": "Menyusun norma, harmonisasi, kelembagaan, dan pengawasan.",
      "actor": "Pembentuk regulasi",
      "institution": "DPR dan Pemerintah"
    },
    {
      "title": "Implementasi kebijakan",
      "description": "Melakukan sosialisasi, penguatan kapasitas, dan penegakan hukum.",
      "actor": "Penyelenggara",
      "institution": "KPU dan Bawaslu"
    },
    {
      "title": "Monitoring dan evaluasi",
      "description": "Menilai dampak, legitimasi, dan kebutuhan perbaikan.",
      "actor": "Pengawas dan publik",
      "institution": "Lembaga negara"
    }
  ],
  "decisionQuestion": "Apakah kebaharuan hukum Pemilu memperkuat ketatanegaraan dan kualitas demokrasi?",
  "decisionOptions": [
    {
      "id": "memperkuat",
      "label": "Ya, memperkuat",
      "description": "Regulasi efektif, partisipatif, dan konsisten dengan konstitusi.",
      "consequence": "Kepatuhan, perlindungan hak politik, dan kepercayaan publik meningkat.",
      "result": "Pemilu berkualitas dan sistem ketatanegaraan semakin kokoh."
    },
    {
      "id": "belum",
      "label": "Belum, perlu perbaikan",
      "description": "Tumpang tindih, sengketa, atau kelemahan kelembagaan masih terjadi.",
      "consequence": "Dilakukan evaluasi ulang, harmonisasi, dan penguatan pengawasan.",
      "result": "Reformasi lanjutan diperlukan untuk mencegah pelemahan legitimasi."
    }
  ],
  "risks": [
    "Tumpang tindih regulasi",
    "Politik hukum tidak konsisten",
    "Kepastian hukum melemah",
    "Kepercayaan publik menurun"
  ],
  "alternatives": [
    {
      "name": "Reformasi bertahap",
      "description": "Perubahan regulasi berbasis evaluasi.",
      "advantages": [
        "Lebih terkendali"
      ],
      "limitations": [
        "Dapat lambat"
      ]
    },
    {
      "name": "Kodifikasi atau revisi komprehensif",
      "description": "Penataan menyeluruh sistem hukum Pemilu.",
      "advantages": [
        "Harmonisasi lebih kuat"
      ],
      "limitations": [
        "Kompleks dan politis"
      ]
    }
  ],
  "recommendations": [
    "Gunakan bukti evaluasi Pemilu",
    "Lakukan partisipasi bermakna",
    "Harmonisasikan regulasi",
    "Pastikan independensi lembaga penyelenggara"
  ],
  "publicationStatus": "draft",
  "contributor": "Aris Sinta Sumarahati",
  "visualizationImage": "/case-visuals/kebaharuan-hukum-pemilu.webp",
  "featured": false
});

export default case09;
