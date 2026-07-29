import { buildLegalCase } from "@/lib/build-legal-case";

const case13 = buildLegalCase({
  "id": "ALF-013",
  "number": 13,
  "slug": "kekeliruan-pengkreditan-pajak-masukan",
  "title": "Kekeliruan Pengkreditan Pajak Masukan dalam Pelaporan PPN",
  "category": "Hukum Perpajakan",
  "summary": "Simulasi penanganan faktur pajak yang tidak memenuhi syarat formal atau material ketika sistem AI merekomendasikan pengkreditan tanpa human review yang memadai.",
  "facts": [
    "Terjadi kekeliruan pengkreditan Pajak Masukan pada SPT Masa PPN.",
    "Sistem AI merekomendasikan seluruh faktur layak dikreditkan.",
    "Human review tidak dilakukan secara menyeluruh.",
    "DJP menemukan faktur yang tidak memenuhi syarat dan dapat menerbitkan SKPKB serta sanksi."
  ],
  "parties": [
    {
      "name": "Wajib Pajak PKP",
      "role": "Penanggung jawab pelaporan",
      "rights": [
        "Membetulkan SPT dan mengajukan upaya hukum"
      ],
      "obligations": [
        "Memastikan syarat formal dan material"
      ]
    },
    {
      "name": "Staf pajak",
      "role": "Pelaksana administrasi",
      "rights": [
        "Mendapat SOP dan pelatihan"
      ],
      "obligations": [
        "Melakukan verifikasi"
      ]
    },
    {
      "name": "Pemasok",
      "role": "Penerbit faktur pajak",
      "rights": [
        "Memberikan klarifikasi"
      ],
      "obligations": [
        "Menerbitkan faktur benar"
      ]
    },
    {
      "name": "Penyedia atau sistem AI",
      "role": "Alat bantu teknologi",
      "rights": [
        "Digunakan sesuai desain"
      ],
      "obligations": [
        "Tidak menggantikan tanggung jawab manusia"
      ]
    },
    {
      "name": "DJP",
      "role": "Otoritas pajak",
      "rights": [
        "Memeriksa"
      ],
      "obligations": [
        "Menjalankan prosedur"
      ]
    }
  ],
  "legalIssues": [
    "Apakah Pajak Masukan memenuhi syarat formal dan material?",
    "Siapa bertanggung jawab atas penggunaan AI?",
    "Upaya hukum apa yang tersedia?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "inputvat-1",
      "title": "Undang-Undang Ketentuan Umum dan Tata Cara Perpajakan beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "inputvat-2",
      "title": "Undang-Undang Pajak Pertambahan Nilai beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "inputvat-3",
      "title": "Undang-Undang Nomor 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "inputvat-4",
      "title": "Peraturan pelaksanaan e-Faktur dan ketentuan administrasi terkait",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor peraturan harus disesuaikan dengan masa pajak kasus."
    }
  ],
  "documents": [
    "SPT Masa PPN",
    "Faktur pajak",
    "Data transaksi pemasok",
    "Audit trail AI",
    "SOP human review",
    "SKPKB",
    "Surat keberatan"
  ],
  "institutions": [
    "Wajib Pajak",
    "Direktorat Jenderal Pajak",
    "Pengadilan Pajak"
  ],
  "stagePlan": [
    {
      "title": "Audit internal",
      "description": "Mengidentifikasi faktur berisiko dan jejak keputusan sistem.",
      "actor": "Staf pajak dan auditor",
      "institution": "Perusahaan"
    },
    {
      "title": "Verifikasi faktur pajak",
      "description": "Menguji identitas, transaksi, masa pajak, dan syarat pengkreditan.",
      "actor": "Staf pajak",
      "institution": "Perusahaan"
    },
    {
      "title": "Human review",
      "description": "Menilai rekomendasi AI dan bukti material secara manual.",
      "actor": "Reviewer berwenang",
      "institution": "Perusahaan"
    },
    {
      "title": "Pembetulan dan pelunasan",
      "description": "Membetulkan SPT serta melunasi kekurangan bila ditemukan.",
      "actor": "Wajib Pajak",
      "institution": "DJP"
    },
    {
      "title": "Keberatan atau banding",
      "description": "Menilai dasar koreksi dan menempuh upaya hukum bila diperlukan.",
      "actor": "Wajib Pajak",
      "institution": "DJP atau Pengadilan Pajak"
    },
    {
      "title": "Evaluasi sistem AI",
      "description": "Memperbaiki rule, kontrol, audit trail, dan SOP penggunaan.",
      "actor": "Tim pajak dan TI",
      "institution": "Perusahaan"
    }
  ],
  "decisionQuestion": "Apakah koreksi dapat diselesaikan melalui pembetulan dan pelunasan?",
  "decisionOptions": [
    {
      "id": "selesai-admin",
      "label": "Ya, selesai administratif",
      "description": "Fakta dan kekurangan dapat dihitung serta diterima.",
      "consequence": "SPT dibetulkan, pajak dilunasi, SOP diperbaiki, dan AI tetap melalui human review.",
      "result": "Kepatuhan PPN dipulihkan dan risiko sengketa menurun."
    },
    {
      "id": "upaya-hukum",
      "label": "Tidak, tempuh upaya hukum",
      "description": "Wajib Pajak tidak sependapat dengan koreksi atau sanksi.",
      "consequence": "Diajukan keberatan dan banding berdasarkan bukti transaksi.",
      "result": "Sengketa diselesaikan melalui keputusan atau putusan berwenang."
    }
  ],
  "risks": [
    "Kredit Pajak Masukan ditolak",
    "Sanksi administrasi",
    "Ketergantungan pada AI",
    "Faktur pemasok bermasalah"
  ],
  "alternatives": [
    {
      "name": "Pembetulan sukarela",
      "description": "Koreksi sebelum sengketa.",
      "advantages": [
        "Cepat",
        "Mengurangi risiko"
      ],
      "limitations": [
        "Tetap dapat menimbulkan pembayaran"
      ]
    },
    {
      "name": "Keberatan dan banding",
      "description": "Pengujian formal koreksi.",
      "advantages": [
        "Perlindungan hak"
      ],
      "limitations": [
        "Membutuhkan bukti kuat"
      ]
    }
  ],
  "recommendations": [
    "Wajibkan human review",
    "Gunakan rule validasi formal dan material",
    "Simpan audit trail model",
    "Evaluasi pemasok dan faktur berisiko"
  ],
  "publicationStatus": "published",
  "contributor": "Made Konny Koswara",
  "visualizationImage": "/case-visuals/kekeliruan-pengkreditan-pajak-masukan.webp",
  "featured": false
});

export default case13;
