import { buildLegalCase } from "@/lib/build-legal-case";

const case16 = buildLegalCase({
  "id": "ALF-016",
  "number": 16,
  "slug": "keterlambatan-penyetoran-ppn",
  "title": "Keterlambatan Penyetoran Pajak Pertambahan Nilai",
  "category": "Hukum Perpajakan",
  "summary": "Simulasi penyelesaian keterlambatan penyetoran PPN melalui identifikasi fakta, analisis hubungan hukum, audit internal, pembayaran, sanksi administrasi, keberatan, banding, atau proses pidana bila unsur terpenuhi.",
  "facts": [
    "PPN terlambat disetor karena penjualan terlambat menyerahkan dokumen, rekonsiliasi belum selesai, atau pembayaran PPN melewati batas waktu.",
    "Faktur pajak, SPT Masa PPN, bukti setor, SOP, dan uraian jabatan perlu diperiksa.",
    "Perseroan tetap bertanggung jawab memenuhi kewajiban perpajakan.",
    "Kelalaian pegawai tidak otomatis menghapus kewajiban Wajib Pajak."
  ],
  "parties": [
    {
      "name": "Perseroan atau PKP",
      "role": "Wajib Pajak",
      "rights": [
        "Membetulkan dan mengajukan upaya hukum"
      ],
      "obligations": [
        "Menyetor PPN tepat waktu"
      ]
    },
    {
      "name": "Direksi",
      "role": "Pengurus perusahaan",
      "rights": [
        "Mendapat laporan kepatuhan"
      ],
      "obligations": [
        "Menjamin pengendalian internal"
      ]
    },
    {
      "name": "Bagian penjualan dan akuntansi",
      "role": "Pelaksana proses",
      "rights": [
        "Mendapat SOP jelas"
      ],
      "obligations": [
        "Menyerahkan dan merekonsiliasi dokumen"
      ]
    },
    {
      "name": "DJP",
      "role": "Otoritas pajak",
      "rights": [
        "Menagih dan memeriksa"
      ],
      "obligations": [
        "Menjalankan prosedur"
      ]
    }
  ],
  "legalIssues": [
    "Apakah keterlambatan merupakan pelanggaran administrasi?",
    "Apakah dapat dikenakan sanksi?",
    "Apakah terdapat tanggung jawab perusahaan atau pegawai?"
  ],
  "complexity": "Menengah",
  "legalBases": [
    {
      "id": "latevat-1",
      "title": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
      "provisions": [
        "Pasal 23A"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "latevat-2",
      "title": "Undang-Undang Ketentuan Umum dan Tata Cara Perpajakan beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "latevat-3",
      "title": "Undang-Undang Pajak Pertambahan Nilai beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "latevat-4",
      "title": "Peraturan Menteri Keuangan dan peraturan pelaksanaan yang berlaku pada masa pajak",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor dan versi harus disesuaikan dengan periode kasus."
    }
  ],
  "documents": [
    "Kronologi",
    "Faktur pajak",
    "SPT Masa PPN",
    "Bukti setor",
    "Rekonsiliasi penjualan",
    "SOP perusahaan",
    "Uraian jabatan"
  ],
  "institutions": [
    "Perusahaan",
    "Direktorat Jenderal Pajak",
    "Pengadilan Pajak",
    "Aparat penegak hukum bila unsur pidana terpenuhi"
  ],
  "stagePlan": [
    {
      "title": "Identifikasi peristiwa hukum",
      "description": "Mencatat masa pajak, jatuh tempo, nilai, dan alasan keterlambatan.",
      "actor": "Tim pajak",
      "institution": "Perusahaan"
    },
    {
      "title": "Identifikasi fakta hukum",
      "description": "Mengumpulkan faktur, SPT, bukti setor, rekonsiliasi, dan SOP.",
      "actor": "LegalFlow atau auditor",
      "institution": "Perusahaan"
    },
    {
      "title": "Identifikasi isu hukum",
      "description": "Menentukan pelanggaran, sanksi, dan pihak bertanggung jawab.",
      "actor": "Tim hukum pajak",
      "institution": "Perusahaan"
    },
    {
      "title": "Analisis dasar dan hubungan hukum",
      "description": "Menguji kewajiban PKP, tugas direksi, dan peran unit kerja.",
      "actor": "Tim pajak",
      "institution": "Perusahaan"
    },
    {
      "title": "Analisis akar masalah",
      "description": "Menilai SOP, koordinasi, kontrol internal, dan kompetensi.",
      "actor": "Auditor internal",
      "institution": "Perusahaan"
    },
    {
      "title": "Analisis IRAC dan pemilihan jalur",
      "description": "Menerapkan aturan pada fakta dan menentukan penyelesaian.",
      "actor": "Wajib Pajak",
      "institution": "DJP"
    }
  ],
  "decisionQuestion": "Apakah perkara cukup diselesaikan melalui mekanisme administrasi perpajakan?",
  "decisionOptions": [
    {
      "id": "administratif",
      "label": "Ya, administratif",
      "description": "Tidak terdapat sengketa material atau unsur pidana.",
      "consequence": "PPN dibayar, SPT dibetulkan, sanksi administrasi dipenuhi, dan SOP diperbaiki.",
      "result": "Kepatuhan pulih, risiko hukum menurun, dan tata kelola membaik."
    },
    {
      "id": "berlanjut",
      "label": "Tidak, sengketa berlanjut",
      "description": "Terdapat perbedaan penetapan, keberatan, atau indikasi pidana.",
      "consequence": "Ditempuh keberatan, banding, peninjauan kembali, atau proses pidana sesuai unsur.",
      "result": "Kepastian hukum diperoleh melalui putusan atau keputusan berwenang."
    }
  ],
  "risks": [
    "Sanksi administrasi",
    "Arus kas terganggu",
    "Tanggung jawab pengurus",
    "Peningkatan risiko pemeriksaan"
  ],
  "alternatives": [
    {
      "name": "Pembayaran dan pembetulan",
      "description": "Penyelesaian administratif segera.",
      "advantages": [
        "Cepat",
        "Mengurangi eskalasi"
      ],
      "limitations": [
        "Menimbulkan beban pembayaran"
      ]
    },
    {
      "name": "Upaya hukum",
      "description": "Keberatan dan banding.",
      "advantages": [
        "Menguji penetapan"
      ],
      "limitations": [
        "Waktu panjang"
      ]
    }
  ],
  "recommendations": [
    "Gunakan kalender kepatuhan",
    "Otomatisasi rekonsiliasi dengan review manusia",
    "Tetapkan eskalasi jatuh tempo",
    "Audit SOP dan kompetensi SDM"
  ],
  "publicationStatus": "published",
  "contributor": "Dharmawan Arifin",
  "visualizationImage": "/case-visuals/keterlambatan-penyetoran-ppn.webp",
  "featured": false
});

export default case16;
