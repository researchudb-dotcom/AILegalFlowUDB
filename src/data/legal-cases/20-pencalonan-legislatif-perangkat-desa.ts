import { buildLegalCase } from "@/lib/build-legal-case";

const case20 = buildLegalCase({
  "id": "ALF-020",
  "number": 20,
  "slug": "pencalonan-legislatif-perangkat-desa",
  "title": "Sengketa Pencalonan Anggota Legislatif yang Berasal dari Perangkat Desa",
  "category": "Hukum Tata Negara dan Pemilu",
  "summary": "Simulasi verifikasi pencalonan perangkat desa sebagai anggota legislatif, termasuk status kepegawaian, pengunduran diri, keputusan administrasi, hak konstitusional, dan jalur sengketa Pemilu.",
  "facts": [
    "Perangkat desa mendaftarkan diri sebagai calon anggota legislatif melalui partai politik.",
    "KPU memeriksa status perangkat desa dan dokumen pengunduran diri.",
    "Permasalahan dapat berupa penolakan pencalonan, status jabatan, atau dugaan pelanggaran hak konstitusional.",
    "Belum seragamnya waktu efektif pengunduran diri dapat menimbulkan sengketa."
  ],
  "parties": [
    {
      "name": "Perangkat desa atau calon",
      "role": "Pemohon pencalonan",
      "rights": [
        "Hak politik dan kepastian status"
      ],
      "obligations": [
        "Memenuhi persyaratan dan netralitas"
      ]
    },
    {
      "name": "Pemerintah Desa dan Kepala Daerah",
      "role": "Pemberi keputusan kepegawaian",
      "rights": [
        "Mengelola administrasi"
      ],
      "obligations": [
        "Memberikan keputusan tepat waktu"
      ]
    },
    {
      "name": "KPU",
      "role": "Verifikator pencalonan",
      "rights": [
        "Memeriksa persyaratan"
      ],
      "obligations": [
        "Menerapkan aturan konsisten"
      ]
    },
    {
      "name": "Bawaslu",
      "role": "Pengawas dan mediator sengketa proses",
      "rights": [
        "Menerima permohonan"
      ],
      "obligations": [
        "Menangani sesuai kewenangan"
      ]
    }
  ],
  "legalIssues": [
    "Kapan pengunduran diri efektif?",
    "Apakah penolakan pencalonan sah?",
    "Bagaimana melindungi hak konstitusional dan netralitas desa?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "village-candidate-1",
      "title": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
      "provisions": [
        "Pasal 27",
        "Pasal 28D ayat (3)",
        "Pasal 28E ayat (3)",
        "Pasal 28J"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "village-candidate-2",
      "title": "Undang-Undang Nomor 6 Tahun 2014 tentang Desa beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "village-candidate-3",
      "title": "Undang-Undang Nomor 7 Tahun 2017 tentang Pemilihan Umum beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "village-candidate-4",
      "title": "Peraturan KPU tentang pencalonan anggota DPR dan DPRD",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor PKPU harus disesuaikan dengan tahapan Pemilu."
    },
    {
      "id": "village-candidate-5",
      "title": "Undang-Undang Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Dokumen pencalonan",
    "Surat pengunduran diri",
    "Keputusan Kepala Desa atau Bupati",
    "Bukti penerimaan dokumen",
    "Keputusan KPU",
    "Permohonan sengketa"
  ],
  "institutions": [
    "Pemerintah Desa",
    "Pemerintah Daerah",
    "KPU",
    "Bawaslu",
    "PTUN",
    "Mahkamah Agung",
    "Mahkamah Konstitusi"
  ],
  "stagePlan": [
    {
      "title": "Pendaftaran calon",
      "description": "Perangkat desa mengajukan pencalonan dan dokumen administrasi.",
      "actor": "Calon dan partai politik",
      "institution": "KPU"
    },
    {
      "title": "Verifikasi persyaratan",
      "description": "KPU memeriksa status jabatan dan pengunduran diri.",
      "actor": "KPU",
      "institution": "KPU"
    },
    {
      "title": "Pemeriksaan status kepegawaian",
      "description": "Memastikan kewenangan pejabat, tanggal efektif, dan keputusan.",
      "actor": "Pemerintah Desa atau Daerah",
      "institution": "Pemerintah Daerah"
    },
    {
      "title": "Identifikasi permasalahan hukum",
      "description": "Menentukan penolakan, sengketa administrasi, atau hak konstitusional.",
      "actor": "Tim hukum",
      "institution": "KPU atau Bawaslu"
    },
    {
      "title": "Analisis dasar hukum",
      "description": "Menerapkan UUD, UU Desa, UU Pemilu, PKPU, dan asas pemerintahan baik.",
      "actor": "Para pihak",
      "institution": "Forum sengketa"
    }
  ],
  "decisionQuestion": "Apakah sengketa dapat diselesaikan melalui jalur nonlitigasi?",
  "decisionOptions": [
    {
      "id": "nonlitigasi",
      "label": "Ya, nonlitigasi",
      "description": "Sengketa administratif dapat dikoreksi melalui musyawarah, mediasi, atau negosiasi.",
      "consequence": "Dilakukan klarifikasi status, penyelesaian hak administrasi, dan kesepakatan waktu efektif.",
      "result": "Status pencalonan memperoleh kepastian tanpa proses panjang."
    },
    {
      "id": "formal",
      "label": "Tidak, jalur formal",
      "description": "Keputusan tetap diperselisihkan atau diperlukan pengujian yudisial.",
      "consequence": "Ditempuh keberatan, sengketa proses, PTUN, uji PKPU, atau pengujian konstitusional sesuai kewenangan.",
      "result": "Putusan memberikan kepastian dan dapat mendorong harmonisasi regulasi."
    }
  ],
  "risks": [
    "Hak politik terhambat",
    "Netralitas pemerintahan desa terganggu",
    "Keputusan administrasi terlambat",
    "Regulasi tidak harmonis"
  ],
  "alternatives": [
    {
      "name": "Mediasi sengketa proses",
      "description": "Penyelesaian cepat melalui Bawaslu atau fasilitator.",
      "advantages": [
        "Cepat",
        "Spesifik Pemilu"
      ],
      "limitations": [
        "Terbatas kewenangan"
      ]
    },
    {
      "name": "PTUN atau pengujian norma",
      "description": "Kontrol yudisial.",
      "advantages": [
        "Putusan mengikat"
      ],
      "limitations": [
        "Proses kompleks"
      ]
    }
  ],
  "recommendations": [
    "Tentukan waktu efektif pengunduran diri secara jelas",
    "Koordinasikan KPU dan pemerintah daerah",
    "Gunakan asas proporsionalitas",
    "Lindungi hak politik tanpa mengorbankan netralitas"
  ],
  "publicationStatus": "review",
  "contributor": "Muhammad Abid",
  "visualizationImage": "/case-visuals/pencalonan-legislatif-perangkat-desa.webp",
  "featured": false
});

export default case20;
