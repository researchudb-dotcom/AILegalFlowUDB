import { buildLegalCase } from "@/lib/build-legal-case";

const case03 = buildLegalCase({
  "id": "ALF-003",
  "number": 3,
  "slug": "pertanggungjawaban-pengelola-bum-desa",
  "title": "Pertanggungjawaban Perdata Pengelola BUM Desa atas Kerugian Usaha",
  "category": "BUM Desa dan Pemerintahan Desa",
  "summary": "Simulasi penetapan tanggung jawab pengelola BUM Desa berdasarkan audit, unsur kesalahan atau kelalaian, musyawarah desa, uji pembebasan tanggung jawab, dan risiko usaha murni.",
  "facts": [
    "BUM Desa mengalami kerugian berupa penurunan aset, pendapatan, atau hasil usaha.",
    "Pengawas melakukan pemeriksaan laporan keuangan dan kinerja pengelola.",
    "Kerugian harus dihubungkan dengan tindakan atau kelalaian organ pengelola.",
    "Kerugian murni sebagai risiko usaha tidak otomatis dibebankan kepada pengelola."
  ],
  "parties": [
    {
      "name": "Penasihat BUM Desa",
      "role": "Organ pemberi nasihat",
      "rights": [
        "Menerima laporan audit"
      ],
      "obligations": [
        "Menjalankan tugas dengan itikad baik"
      ]
    },
    {
      "name": "Pelaksana operasional",
      "role": "Pengelola kegiatan usaha",
      "rights": [
        "Membela diri berdasarkan bukti"
      ],
      "obligations": [
        "Mengelola usaha secara profesional"
      ]
    },
    {
      "name": "Pengawas",
      "role": "Pemeriksa internal",
      "rights": [
        "Mengakses dokumen"
      ],
      "obligations": [
        "Melakukan audit objektif"
      ]
    },
    {
      "name": "Musyawarah Desa",
      "role": "Forum pengambilan keputusan",
      "rights": [
        "Menetapkan tindak lanjut"
      ],
      "obligations": [
        "Menjamin keputusan transparan"
      ]
    }
  ],
  "legalIssues": [
    "Apakah kerugian disebabkan kesalahan atau kelalaian?",
    "Apakah syarat pembebasan tanggung jawab terpenuhi?",
    "Bagaimana bentuk pertanggungjawaban yang adil?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "bumdes-1",
      "title": "Peraturan Pemerintah Nomor 11 Tahun 2021 tentang Badan Usaha Milik Desa",
      "provisions": [
        "Pasal 61",
        "Pasal 62",
        "Pasal 63"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "bumdes-2",
      "title": "Anggaran Dasar, Anggaran Rumah Tangga, dan keputusan Musyawarah Desa",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Harus disesuaikan dengan dokumen BUM Desa terkait."
    }
  ],
  "documents": [
    "Laporan keuangan",
    "Laporan kinerja",
    "Hasil audit",
    "Keputusan Musyawarah Desa",
    "AD/ART BUM Desa",
    "SOP pengendalian internal"
  ],
  "institutions": [
    "BUM Desa",
    "Pemerintah Desa",
    "Musyawarah Desa",
    "Musyawarah Antar Desa",
    "Pengadilan Negeri bila diperlukan"
  ],
  "stagePlan": [
    {
      "title": "Terjadi kerugian usaha BUM Desa",
      "description": "Mencatat bentuk, nilai, periode, dan dampak kerugian usaha.",
      "actor": "Pelaksana operasional",
      "institution": "BUM Desa"
    },
    {
      "title": "Pemeriksaan atau audit oleh pengawas",
      "description": "Memeriksa laporan keuangan, kinerja, kepatuhan, dan alur persetujuan.",
      "actor": "Pengawas atau auditor",
      "institution": "BUM Desa"
    },
    {
      "title": "Penetapan hasil audit",
      "description": "Menentukan pihak terkait, tindakan, dan hubungan sebab akibat.",
      "actor": "Auditor dan pengawas",
      "institution": "BUM Desa"
    },
    {
      "title": "Uji unsur kesalahan atau kelalaian",
      "description": "Menguji niat, kewajiban kehati-hatian, konflik kepentingan, dan mitigasi.",
      "actor": "Penasihat, pengawas, pelaksana",
      "institution": "BUM Desa"
    },
    {
      "title": "Klasifikasi kerugian",
      "description": "Membedakan kerugian akibat kesalahan, kelalaian, dan risiko usaha murni.",
      "actor": "Musyawarah Desa",
      "institution": "Pemerintah Desa"
    }
  ],
  "decisionQuestion": "Apakah terdapat unsur kesalahan atau kelalaian pengelola?",
  "decisionOptions": [
    {
      "id": "ada-kesalahan",
      "label": "Ya, terdapat kesalahan",
      "description": "Audit menunjukkan pelanggaran kewajiban atau kelalaian.",
      "consequence": "Musyawarah menetapkan pengembalian kerugian, pemulihan aset, ganti rugi, atau proses hukum.",
      "result": "Pertanggungjawaban dilaksanakan dan aset BUM Desa dipulihkan."
    },
    {
      "id": "risiko-usaha",
      "label": "Tidak, risiko usaha murni",
      "description": "Pengelola bertindak dengan itikad baik dan memenuhi syarat pembebasan tanggung jawab.",
      "consequence": "Kerugian menjadi beban BUM Desa sebagai risiko usaha dan diikuti perbaikan manajerial.",
      "result": "Dilakukan evaluasi strategi, manajemen risiko, dan keputusan keberlanjutan usaha."
    }
  ],
  "risks": [
    "Pembebanan kerugian tanpa bukti kesalahan",
    "Konflik kepentingan",
    "Kerugian aset desa berulang"
  ],
  "alternatives": [
    {
      "name": "Musyawarah Desa",
      "description": "Penetapan tanggung jawab melalui forum kolektif.",
      "advantages": [
        "Selaras tata kelola desa",
        "Mendorong pemulihan"
      ],
      "limitations": [
        "Berisiko politisasi jika bukti lemah"
      ]
    },
    {
      "name": "Proses perdata",
      "description": "Gugatan untuk pemulihan kerugian.",
      "advantages": [
        "Putusan mengikat"
      ],
      "limitations": [
        "Membutuhkan pembuktian rinci"
      ]
    }
  ],
  "recommendations": [
    "Gunakan audit independen untuk kerugian material",
    "Pisahkan risiko usaha dan kelalaian",
    "Dokumentasikan keputusan bisnis",
    "Perkuat SOP dan manajemen risiko"
  ],
  "publicationStatus": "published",
  "contributor": "Suwoto",
  "visualizationImage": "/case-visuals/pertanggungjawaban-pengelola-bum-desa.webp",
  "featured": true
});

export default case03;
