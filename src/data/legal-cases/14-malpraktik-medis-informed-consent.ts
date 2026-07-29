import { buildLegalCase } from "@/lib/build-legal-case";

const case14 = buildLegalCase({
  "id": "ALF-014",
  "number": 14,
  "slug": "malpraktik-medis-informed-consent",
  "title": "Sengketa Malpraktik Medis dan Kekuatan Hukum Informed Consent",
  "category": "Hukum Kesehatan",
  "summary": "Simulasi alur pengaduan malpraktik dengan menilai rekam medis, informed consent, standar profesi, disiplin, tanggung jawab perdata, pidana, dan institusional.",
  "facts": [
    "Pasien mengalami luka, cacat, trauma, kerugian ekonomi, atau kematian setelah tindakan medis.",
    "Pengaduan dapat disampaikan kepada rumah sakit, majelis disiplin profesi, atau aparat penegak hukum.",
    "Informed consent menjadi instrumen transparansi dan perlindungan preventif, tetapi bukan pembebasan tanggung jawab mutlak.",
    "Standar profesi, SOP, rekam medis, dan hubungan kausal harus diperiksa."
  ],
  "parties": [
    {
      "name": "Pasien atau keluarga",
      "role": "Pelapor dan penerima layanan",
      "rights": [
        "Informasi, rekam medis, pemulihan, dan upaya hukum"
      ],
      "obligations": [
        "Memberikan informasi kesehatan yang benar"
      ]
    },
    {
      "name": "Dokter atau tenaga medis",
      "role": "Pemberi pelayanan",
      "rights": [
        "Pembelaan dan perlindungan hukum"
      ],
      "obligations": [
        "Mematuhi standar profesi dan memperoleh persetujuan"
      ]
    },
    {
      "name": "Rumah sakit",
      "role": "Penyelenggara layanan",
      "rights": [
        "Melakukan audit dan pembinaan"
      ],
      "obligations": [
        "Menjamin sistem, tenaga, dan keselamatan pasien"
      ]
    },
    {
      "name": "Majelis disiplin atau organisasi profesi",
      "role": "Pemeriksa etik dan disiplin",
      "rights": [
        "Memeriksa kompetensi"
      ],
      "obligations": [
        "Menjaga objektivitas"
      ]
    }
  ],
  "legalIssues": [
    "Apakah terjadi pelanggaran standar profesi?",
    "Apakah informed consent sah dan memadai?",
    "Apakah kerugian memiliki hubungan kausal dengan tindakan medis?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "malpractice-1",
      "title": "Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "malpractice-2",
      "title": "Peraturan Menteri Kesehatan Nomor 290/MENKES/PER/III/2008 tentang Persetujuan Tindakan Kedokteran",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "malpractice-3",
      "title": "Kitab Undang-Undang Hukum Perdata",
      "provisions": [
        "Pasal 1365"
      ],
      "verificationStatus": "perlu-verifikasi",
      "note": "Penerapan harus disesuaikan dengan konstruksi gugatan."
    },
    {
      "id": "malpractice-4",
      "title": "Standar profesi, standar pelayanan, kode etik, dan SOP rumah sakit",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Rekam medis",
    "Formulir informed consent",
    "SOP tindakan",
    "Catatan anestesi",
    "Hasil pemeriksaan",
    "Pendapat ahli",
    "Laporan insiden keselamatan pasien"
  ],
  "institutions": [
    "Rumah sakit",
    "Majelis disiplin profesi",
    "Organisasi profesi",
    "Pengadilan Negeri",
    "Kepolisian dan kejaksaan bila relevan"
  ],
  "stagePlan": [
    {
      "title": "Dugaan malpraktik atau kerugian pasien",
      "description": "Mencatat tindakan, kondisi awal, hasil, dan kerugian.",
      "actor": "Pasien dan rumah sakit",
      "institution": "Fasilitas kesehatan"
    },
    {
      "title": "Pengaduan atau laporan",
      "description": "Meregistrasi laporan dan menjelaskan kanal penyelesaian.",
      "actor": "Pasien atau keluarga",
      "institution": "Rumah sakit atau lembaga profesi"
    },
    {
      "title": "Klarifikasi dan akses rekam medis",
      "description": "Mengamankan rekam medis, informed consent, dan bukti komunikasi.",
      "actor": "Tim medis dan hukum",
      "institution": "Rumah sakit"
    },
    {
      "title": "Pemeriksaan etik dan disiplin",
      "description": "Menguji kepatuhan pada standar profesi, SOP, dan kompetensi.",
      "actor": "Majelis disiplin",
      "institution": "Lembaga profesi"
    },
    {
      "title": "Identifikasi tanggung jawab hukum",
      "description": "Membedakan disiplin, perdata, pidana, dan tanggung jawab institusional.",
      "actor": "Tim hukum dan ahli",
      "institution": "Forum berwenang"
    }
  ],
  "decisionQuestion": "Apakah perkara layak diselesaikan melalui restorative justice atau mediasi?",
  "decisionOptions": [
    {
      "id": "damai",
      "label": "Ya, jalur damai",
      "description": "Korban menyetujui, kerugian dapat dipulihkan, dan bukan kelalaian berat.",
      "consequence": "Dilakukan pendampingan, kompensasi, pemulihan, permintaan maaf, dan evaluasi layanan.",
      "result": "Kesepakatan perdamaian dengan perlindungan pasien dan tenaga medis."
    },
    {
      "id": "formal",
      "label": "Tidak, proses formal",
      "description": "Terdapat kelalaian berat, pidana, atau kesepakatan tidak tercapai.",
      "consequence": "Ditempuh pemeriksaan disiplin, gugatan perdata, pidana, atau pertanggungjawaban institusi.",
      "result": "Tanggung jawab ditetapkan melalui putusan atau keputusan formal."
    }
  ],
  "risks": [
    "Kerugian pasien",
    "Kriminalisasi tenaga medis tanpa bukti",
    "Rekam medis tidak lengkap",
    "Reputasi rumah sakit"
  ],
  "alternatives": [
    {
      "name": "Mediasi kesehatan",
      "description": "Pemulihan melalui dialog berbasis bukti.",
      "advantages": [
        "Lebih cepat",
        "Menjaga komunikasi"
      ],
      "limitations": [
        "Tidak menggantikan proses wajib"
      ]
    },
    {
      "name": "Proses disiplin dan litigasi",
      "description": "Penetapan tanggung jawab formal.",
      "advantages": [
        "Akuntabilitas"
      ],
      "limitations": [
        "Dampak emosional dan biaya tinggi"
      ]
    }
  ],
  "recommendations": [
    "Jangan menjadikan informed consent sebagai pelepasan tanggung jawab",
    "Gunakan pendapat ahli independen",
    "Amankan rekam medis",
    "Nilai hubungan kausal secara ilmiah"
  ],
  "publicationStatus": "published",
  "contributor": "Lidia G. Sinaga",
  "visualizationImage": "/case-visuals/malpraktik-medis-informed-consent.webp",
  "featured": false
});

export default case14;
