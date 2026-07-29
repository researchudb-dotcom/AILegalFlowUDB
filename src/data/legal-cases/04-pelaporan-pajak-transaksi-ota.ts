import { buildLegalCase } from "@/lib/build-legal-case";

const case04 = buildLegalCase({
  "id": "ALF-004",
  "number": 4,
  "slug": "pelaporan-pajak-transaksi-ota",
  "title": "Ketidaksesuaian Pelaporan Pajak Transaksi Digital Perhotelan melalui OTA",
  "category": "Hukum Perpajakan",
  "summary": "Simulasi tanggung jawab perusahaan, staf internal, konsultan pajak, dan platform OTA ketika data transaksi digital tidak sesuai dengan pembukuan dan pelaporan pajak.",
  "facts": [
    "Terdapat perbedaan antara data OTA, omzet yang dibukukan, refund, komisi, dan payout.",
    "Kesalahan klasifikasi transaksi atau rekonsiliasi dapat menyebabkan kurang bayar atau salah lapor.",
    "Perusahaan tetap menjadi wajib pajak dan penanggung jawab utama terhadap negara.",
    "Audit internal dan klarifikasi kepada konsultan serta OTA diperlukan sebelum sengketa formal."
  ],
  "parties": [
    {
      "name": "Perusahaan hotel",
      "role": "Wajib pajak",
      "rights": [
        "Melakukan pembetulan dan upaya hukum"
      ],
      "obligations": [
        "Menyelenggarakan pembukuan dan pelaporan benar"
      ]
    },
    {
      "name": "Staf internal",
      "role": "Pengelola data transaksi",
      "rights": [
        "Memperoleh SOP yang jelas"
      ],
      "obligations": [
        "Melakukan rekonsiliasi"
      ]
    },
    {
      "name": "Konsultan pajak",
      "role": "Pendamping profesional",
      "rights": [
        "Memperoleh data lengkap"
      ],
      "obligations": [
        "Memberikan saran sesuai ketentuan"
      ]
    },
    {
      "name": "OTA",
      "role": "Penyedia data transaksi",
      "rights": [
        "Menjelaskan skema transaksi"
      ],
      "obligations": [
        "Memberikan data yang dapat ditelusuri"
      ]
    },
    {
      "name": "Direktorat Jenderal Pajak",
      "role": "Otoritas pajak",
      "rights": [
        "Memeriksa dan menetapkan"
      ],
      "obligations": [
        "Menjalankan kewenangan sesuai prosedur"
      ]
    }
  ],
  "legalIssues": [
    "Siapa yang bertanggung jawab atas ketidaksesuaian data?",
    "Apakah terdapat kelalaian profesional?",
    "Bagaimana pembetulan dan penyelesaian sengketa pajak dilakukan?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "ota-1",
      "title": "Undang-Undang Ketentuan Umum dan Tata Cara Perpajakan beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "ota-2",
      "title": "Undang-Undang Pajak Penghasilan beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "ota-3",
      "title": "Undang-Undang Pajak Pertambahan Nilai beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "ota-4",
      "title": "Kontrak kerja sama dengan OTA dan perjanjian jasa konsultan pajak",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Laporan transaksi OTA",
    "General ledger",
    "Rekening koran",
    "SPT",
    "Faktur pajak",
    "Kontrak OTA",
    "Laporan audit internal"
  ],
  "institutions": [
    "Perusahaan",
    "Konsultan pajak",
    "OTA",
    "Direktorat Jenderal Pajak",
    "Pengadilan Pajak"
  ],
  "stagePlan": [
    {
      "title": "Merangkum fakta hukum",
      "description": "Menginventarisasi periode, omzet, komisi, refund, payout, dan selisih data.",
      "actor": "Tim pajak internal",
      "institution": "Perusahaan"
    },
    {
      "title": "Mengidentifikasi isu hukum",
      "description": "Menentukan jenis ketidakpatuhan, pihak bertanggung jawab, dan potensi sanksi.",
      "actor": "Tim hukum dan pajak",
      "institution": "Perusahaan"
    },
    {
      "title": "Memetakan hubungan para pihak",
      "description": "Mengkaji kontrak, alur data, dan pembagian kewajiban.",
      "actor": "Manajemen",
      "institution": "Perusahaan"
    },
    {
      "title": "Analisis akar masalah",
      "description": "Menguji kesalahan input, rekonsiliasi, sinkronisasi OTA, dan pengawasan.",
      "actor": "Auditor internal",
      "institution": "Perusahaan"
    },
    {
      "title": "Analisis IRAC dan verifikasi bukti",
      "description": "Menerapkan ketentuan perpajakan pada fakta dan dokumen yang tersedia.",
      "actor": "Konsultan dan tim hukum",
      "institution": "Perusahaan"
    },
    {
      "title": "Pemilihan jalur penyelesaian",
      "description": "Menilai kemungkinan pembetulan, klarifikasi, mediasi, keberatan, atau litigasi.",
      "actor": "Wajib pajak",
      "institution": "DJP atau forum sengketa"
    }
  ],
  "decisionQuestion": "Apakah ketidaksesuaian dapat diselesaikan melalui pembetulan administratif?",
  "decisionOptions": [
    {
      "id": "administratif",
      "label": "Ya, pembetulan administratif",
      "description": "Data dapat direkonsiliasi dan kewajiban dapat dikoreksi.",
      "consequence": "Dilakukan pembetulan SPT, pembayaran kekurangan, perbaikan SOP, dan dokumentasi.",
      "result": "Kepatuhan pajak dipulihkan dan risiko sengketa diminimalkan."
    },
    {
      "id": "sengketa",
      "label": "Tidak, sengketa berlanjut",
      "description": "Terdapat perbedaan penetapan atau tanggung jawab yang tidak terselesaikan.",
      "consequence": "Ditempuh keberatan, banding, gugatan perdata, atau langkah lain sesuai ranah.",
      "result": "Sengketa diputus melalui forum yang berwenang."
    }
  ],
  "risks": [
    "Sanksi administrasi dan kurang bayar",
    "Tanggung jawab profesional konsultan",
    "Data transaksi tidak dapat diaudit"
  ],
  "alternatives": [
    {
      "name": "Pembetulan dan rekonsiliasi",
      "description": "Koreksi administratif berbasis audit data.",
      "advantages": [
        "Cepat",
        "Mengurangi sanksi"
      ],
      "limitations": [
        "Membutuhkan data lengkap"
      ]
    },
    {
      "name": "Upaya hukum pajak",
      "description": "Keberatan dan banding terhadap penetapan.",
      "advantages": [
        "Menguji legalitas koreksi"
      ],
      "limitations": [
        "Proses lebih panjang"
      ]
    }
  ],
  "recommendations": [
    "Bangun rekonsiliasi otomatis OTA dengan human review",
    "Tetapkan matriks tanggung jawab",
    "Simpan audit trail",
    "Lakukan pembetulan sebelum sengketa membesar"
  ],
  "publicationStatus": "published",
  "contributor": "Nyoman Sri Padmini",
  "visualizationImage": "/case-visuals/pelaporan-pajak-transaksi-ota.webp",
  "featured": false
});

export default case04;
