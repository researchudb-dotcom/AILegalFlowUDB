import { buildLegalCase } from "@/lib/build-legal-case";

const case10 = buildLegalCase({
  "id": "ALF-010",
  "number": 10,
  "slug": "sengketa-hpp-kredit-pph-23",
  "title": "Sengketa Koreksi HPP dan Kredit Pajak PPh Pasal 23",
  "category": "Hukum Perpajakan",
  "summary": "Simulasi sengketa pemeriksaan PPh Badan mengenai koreksi Harga Pokok Penjualan dan kredit PPh Pasal 23, dari SKPKB, keberatan, banding, hingga penilaian bukti oleh Pengadilan Pajak.",
  "facts": [
    "DJP mengoreksi HPP dan menolak sebagian kredit PPh Pasal 23 karena bukti dianggap tidak memadai.",
    "Wajib Pajak mengajukan keberatan atas SKPKB dan kemudian banding.",
    "Invoice, faktur pajak, bukti pembayaran, buku besar, dan bukti potong diperiksa dalam persidangan.",
    "Pengadilan Pajak mengabulkan sebagian banding berdasarkan bukti yang dapat diverifikasi."
  ],
  "parties": [
    {
      "name": "Wajib Pajak",
      "role": "Pemohon banding",
      "rights": [
        "Mengajukan keberatan dan banding"
      ],
      "obligations": [
        "Membuktikan biaya dan kredit pajak"
      ]
    },
    {
      "name": "Direktorat Jenderal Pajak",
      "role": "Terbanding",
      "rights": [
        "Melakukan pemeriksaan dan koreksi"
      ],
      "obligations": [
        "Menetapkan sesuai ketentuan"
      ]
    },
    {
      "name": "Majelis Hakim Pengadilan Pajak",
      "role": "Pemutus sengketa",
      "rights": [
        "Memeriksa alat bukti"
      ],
      "obligations": [
        "Memutus objektif"
      ]
    },
    {
      "name": "Pihak ketiga pemotong PPh 23",
      "role": "Penerbit bukti potong",
      "rights": [
        "Memberikan konfirmasi"
      ],
      "obligations": [
        "Menerbitkan bukti yang benar"
      ]
    }
  ],
  "legalIssues": [
    "Apakah koreksi HPP sesuai ketentuan?",
    "Apakah kredit PPh Pasal 23 dapat dibuktikan?",
    "Bagaimana standar pembuktian dalam sengketa pajak?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "hpp-1",
      "title": "Undang-Undang Pajak Penghasilan beserta perubahannya",
      "provisions": [
        "Pasal 6",
        "Pasal 9",
        "Pasal 28"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "hpp-2",
      "title": "Undang-Undang Ketentuan Umum dan Tata Cara Perpajakan beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "hpp-3",
      "title": "Undang-Undang Nomor 14 Tahun 2002 tentang Pengadilan Pajak",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "hpp-4",
      "title": "Keputusan Direktur Jenderal Pajak KEP-220/PJ/2002",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "hpp-5",
      "title": "Putusan Pengadilan Pajak Nomor PUT.30330/PP/M.XV/15/2011",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "SKPKB",
    "Keputusan keberatan",
    "Surat banding",
    "Commercial invoice",
    "Faktur pajak",
    "Bukti pembayaran",
    "General ledger",
    "Bukti potong PPh Pasal 23"
  ],
  "institutions": [
    "Direktorat Jenderal Pajak",
    "Pengadilan Pajak"
  ],
  "stagePlan": [
    {
      "title": "Pemeriksaan dan koreksi",
      "description": "DJP memeriksa biaya HPP dan kredit pajak.",
      "actor": "Pemeriksa pajak",
      "institution": "DJP"
    },
    {
      "title": "Identifikasi fakta dan bukti",
      "description": "Wajib Pajak menyiapkan dokumen transaksi dan pemotongan.",
      "actor": "Wajib Pajak",
      "institution": "Perusahaan"
    },
    {
      "title": "Penerbitan SKPKB",
      "description": "Koreksi dituangkan dalam surat ketetapan.",
      "actor": "DJP",
      "institution": "Kantor Pajak"
    },
    {
      "title": "Keberatan",
      "description": "Wajib Pajak mengajukan keberatan dengan alasan dan bukti.",
      "actor": "Wajib Pajak",
      "institution": "DJP"
    },
    {
      "title": "Banding ke Pengadilan Pajak",
      "description": "Majelis memeriksa sengketa, bukti, dan argumentasi.",
      "actor": "Para pihak",
      "institution": "Pengadilan Pajak"
    },
    {
      "title": "Penilaian kecukupan bukti",
      "description": "Menentukan bagian koreksi yang dapat dipertahankan.",
      "actor": "Majelis Hakim",
      "institution": "Pengadilan Pajak"
    }
  ],
  "decisionQuestion": "Apakah bukti Wajib Pajak cukup untuk membatalkan koreksi?",
  "decisionOptions": [
    {
      "id": "cukup",
      "label": "Ya, bukti cukup",
      "description": "Biaya dan kredit pajak dapat ditelusuri dan memenuhi syarat.",
      "consequence": "Koreksi dibatalkan seluruhnya atau sebagian sesuai bukti.",
      "result": "Banding dikabulkan pada bagian yang terbukti."
    },
    {
      "id": "tidak-cukup",
      "label": "Tidak, bukti tidak cukup",
      "description": "Dokumen tidak lengkap atau tidak meyakinkan.",
      "consequence": "Koreksi DJP dipertahankan dan kewajiban pajak tetap harus dipenuhi.",
      "result": "Banding ditolak pada bagian yang tidak terbukti."
    }
  ],
  "risks": [
    "Beban pajak dan sanksi",
    "Bukti transaksi tidak dapat ditelusuri",
    "Proses sengketa panjang"
  ],
  "alternatives": [
    {
      "name": "Pembahasan administratif",
      "description": "Melengkapi bukti sebelum ketetapan final.",
      "advantages": [
        "Lebih cepat"
      ],
      "limitations": [
        "Tergantung penerimaan fiskus"
      ]
    },
    {
      "name": "Keberatan dan banding",
      "description": "Pengujian formal atas koreksi.",
      "advantages": [
        "Putusan mengikat"
      ],
      "limitations": [
        "Waktu dan biaya tinggi"
      ]
    }
  ],
  "recommendations": [
    "Rekonsiliasi biaya dan bukti potong secara berkala",
    "Simpan dokumen pihak ketiga",
    "Susun matriks bukti per koreksi",
    "Gunakan argumentasi hukum yang konsisten"
  ],
  "publicationStatus": "published",
  "contributor": "Supono",
  "visualizationImage": "/case-visuals/sengketa-hpp-kredit-pph-23.webp",
  "featured": false
});

export default case10;
