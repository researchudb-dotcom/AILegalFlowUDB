import { buildLegalCase } from "@/lib/build-legal-case";

const case15 = buildLegalCase({
  "id": "ALF-015",
  "number": 15,
  "slug": "kematian-bayi-krisis-media-sosial",
  "title": "Dugaan Malpraktik, Kematian Bayi, Mediasi Adat, dan Krisis Media Sosial",
  "category": "Hukum Kesehatan",
  "summary": "Simulasi respons rumah sakit terhadap kematian bayi setelah persalinan dan rujukan, termasuk audit medis, mediasi, komunikasi keluarga, dan penanganan krisis media sosial.",
  "facts": [
    "Persalinan sectio caesarea dilakukan pada kehamilan kembar dan kondisi awal bayi diperiksa.",
    "Keluarga mengajukan keberatan dan mediasi adat menghasilkan kesepakatan awal.",
    "Setelah pulang, bayi mengalami gangguan napas, dirujuk, dan kemudian meninggal.",
    "Video keluarga viral dan menimbulkan persepsi dugaan malpraktik.",
    "Penyebab kematian harus ditentukan berdasarkan audit medis dan hubungan kausal."
  ],
  "parties": [
    {
      "name": "Keluarga pasien",
      "role": "Pelapor dan komunikator publik",
      "rights": [
        "Mendapat penjelasan dan pemulihan"
      ],
      "obligations": [
        "Tidak menyebarkan informasi menyesatkan"
      ]
    },
    {
      "name": "Rumah sakit awal",
      "role": "Pemberi layanan persalinan",
      "rights": [
        "Memberikan klarifikasi"
      ],
      "obligations": [
        "Menyimpan rekam medis dan melakukan audit"
      ]
    },
    {
      "name": "Rumah sakit rujukan",
      "role": "Pemberi perawatan lanjutan",
      "rights": [
        "Menjelaskan kondisi pasien"
      ],
      "obligations": [
        "Mendokumentasikan rujukan dan terapi"
      ]
    },
    {
      "name": "Tokoh adat atau mediator",
      "role": "Fasilitator dialog",
      "rights": [
        "Memfasilitasi kesepakatan"
      ],
      "obligations": [
        "Menjaga netralitas"
      ]
    }
  ],
  "legalIssues": [
    "Apakah kematian berhubungan langsung dengan pelayanan awal?",
    "Apakah mediasi adat sah sebagai ADR?",
    "Bagaimana rumah sakit merespons informasi viral secara etis?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "infant-1",
      "title": "Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan",
      "provisions": [
        "Pasal 306 ayat (3)"
      ],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor pasal perlu diverifikasi kembali terhadap konteks ADR."
    },
    {
      "id": "infant-2",
      "title": "Standar profesi, SOP persalinan, rujukan, dan keselamatan pasien",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "infant-3",
      "title": "Ketentuan kerahasiaan medis dan komunikasi publik layanan kesehatan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Rekam medis ibu dan bayi",
    "Catatan persalinan",
    "Formulir rujukan",
    "Audit medis",
    "Hasil pemeriksaan dokter anak",
    "Kesepakatan mediasi",
    "Materi komunikasi publik"
  ],
  "institutions": [
    "Rumah sakit",
    "Dinas Kesehatan",
    "Majelis disiplin profesi",
    "Mediator adat",
    "Pengadilan atau aparat penegak hukum bila relevan"
  ],
  "stagePlan": [
    {
      "title": "Rekonstruksi pelayanan persalinan",
      "description": "Mencatat indikasi operasi, kondisi bayi, dan tindakan awal.",
      "actor": "Tim medis",
      "institution": "Rumah sakit awal"
    },
    {
      "title": "Penerimaan keberatan keluarga",
      "description": "Meregistrasi aduan dan membuka komunikasi.",
      "actor": "Manajemen rumah sakit",
      "institution": "Rumah sakit"
    },
    {
      "title": "Evaluasi mediasi adat",
      "description": "Memeriksa isi, kesukarelaan, dan batas kesepakatan.",
      "actor": "Mediator dan para pihak",
      "institution": "Forum mediasi"
    },
    {
      "title": "Rekonstruksi kejadian setelah pulang",
      "description": "Mencatat gejala, tindakan keluarga, rujukan, dan waktu.",
      "actor": "Tim audit",
      "institution": "Rumah sakit"
    },
    {
      "title": "Audit penyebab kematian dan hubungan kausal",
      "description": "Menggunakan rekam medis, pendapat ahli, dan kajian ilmiah.",
      "actor": "Komite medis dan ahli",
      "institution": "Rumah sakit atau lembaga independen"
    },
    {
      "title": "Respons krisis komunikasi",
      "description": "Menyiapkan fakta terverifikasi tanpa membuka rahasia pasien.",
      "actor": "Tim krisis",
      "institution": "Rumah sakit"
    }
  ],
  "decisionQuestion": "Apakah ditemukan hubungan kausal dan unsur kelalaian?",
  "decisionOptions": [
    {
      "id": "ditemukan",
      "label": "Ya, ditemukan",
      "description": "Audit menunjukkan pelanggaran standar dan hubungan kausal.",
      "consequence": "Dilakukan pertanggungjawaban, kompensasi, pemeriksaan profesi, dan proses hukum bila memenuhi unsur.",
      "result": "Hak keluarga dipulihkan dan tindakan korektif diterapkan."
    },
    {
      "id": "tidak-ditemukan",
      "label": "Tidak ditemukan",
      "description": "Kematian tidak terbukti disebabkan kelalaian pelayanan awal.",
      "consequence": "Rumah sakit menyampaikan penjelasan berbasis fakta, tetap mengevaluasi layanan, dan menjaga komunikasi.",
      "result": "Klarifikasi terbuka dilakukan dengan tetap menjaga kerahasiaan medis."
    }
  ],
  "risks": [
    "Kesimpulan publik sebelum audit",
    "Pelanggaran kerahasiaan pasien",
    "Krisis reputasi",
    "Konflik dengan keluarga"
  ],
  "alternatives": [
    {
      "name": "Mediasi dan pemulihan",
      "description": "Dialog dengan keluarga serta tindak lanjut layanan.",
      "advantages": [
        "Mengurangi konflik"
      ],
      "limitations": [
        "Harus berbasis fakta"
      ]
    },
    {
      "name": "Proses formal",
      "description": "Disiplin, perdata, atau pidana jika unsur terpenuhi.",
      "advantages": [
        "Akuntabilitas"
      ],
      "limitations": [
        "Proses kompleks"
      ]
    }
  ],
  "recommendations": [
    "Bentuk tim krisis cepat",
    "Jangan berspekulasi sebelum audit",
    "Jaga kerahasiaan pasien",
    "Gunakan komunikasi empatik dan berbasis bukti"
  ],
  "publicationStatus": "review",
  "contributor": "Farida",
  "visualizationImage": "/case-visuals/kematian-bayi-krisis-media-sosial.webp",
  "featured": false
});

export default case15;
