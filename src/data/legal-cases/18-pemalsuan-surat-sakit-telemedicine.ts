import { buildLegalCase } from "@/lib/build-legal-case";

const case18 = buildLegalCase({
  "id": "ALF-018",
  "number": 18,
  "slug": "pemalsuan-surat-sakit-telemedicine",
  "title": "Dugaan Pemalsuan Surat Keterangan Sakit melalui Konsultasi Online",
  "category": "Hukum Kesehatan dan Teknologi",
  "summary": "Simulasi penanganan surat keterangan sakit elektronik yang diduga palsu atau disalahgunakan melalui layanan telemedicine, dengan verifikasi dokter, log sistem, metadata, dan bukti digital.",
  "facts": [
    "Surat keterangan sakit diperoleh melalui konsultasi online dan digunakan untuk kepentingan tertentu.",
    "Pemberi kerja, fasilitas kesehatan, atau pihak dirugikan dapat melapor.",
    "Verifikasi harus mencakup dokter, rekam konsultasi, log sistem, metadata, dan saksi.",
    "Pihak yang terlibat dapat berupa pasien, dokter, pembuat dokumen, dan penyelenggara platform."
  ],
  "parties": [
    {
      "name": "Pengguna atau pasien",
      "role": "Pemohon surat",
      "rights": [
        "Mendapat pelayanan yang sah"
      ],
      "obligations": [
        "Memberikan data benar dan tidak menyalahgunakan dokumen"
      ]
    },
    {
      "name": "Dokter",
      "role": "Penerbit surat",
      "rights": [
        "Perlindungan profesi"
      ],
      "obligations": [
        "Memeriksa sesuai standar"
      ]
    },
    {
      "name": "Platform telemedicine",
      "role": "Penyelenggara sistem",
      "rights": [
        "Mengelola layanan"
      ],
      "obligations": [
        "Menjaga identitas, log, dan keamanan"
      ]
    },
    {
      "name": "Pemberi kerja atau pihak dirugikan",
      "role": "Pelapor",
      "rights": [
        "Memverifikasi keaslian"
      ],
      "obligations": [
        "Menggunakan data secara proporsional"
      ]
    }
  ],
  "legalIssues": [
    "Apakah surat dibuat atau digunakan secara palsu?",
    "Apakah identitas dan konsultasi dapat dibuktikan?",
    "Apakah restorative justice layak diterapkan?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "telemed-1",
      "title": "Kitab Undang-Undang Hukum Pidana",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "telemed-2",
      "title": "Undang-Undang Nomor 1 Tahun 2024 tentang perubahan kedua Undang-Undang ITE",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "telemed-3",
      "title": "Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "telemed-4",
      "title": "Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "telemed-5",
      "title": "Peraturan telemedicine dan standar profesi yang berlaku",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor regulasi harus diverifikasi sesuai model layanan."
    }
  ],
  "documents": [
    "Surat keterangan sakit",
    "Rekam konsultasi",
    "Log autentikasi",
    "Metadata dokumen",
    "Tanda tangan elektronik",
    "Keterangan dokter",
    "Keterangan saksi"
  ],
  "institutions": [
    "Fasilitas kesehatan",
    "Platform telemedicine",
    "Kepolisian",
    "Kejaksaan",
    "Pengadilan",
    "Organisasi profesi"
  ],
  "stagePlan": [
    {
      "title": "Dugaan pemalsuan surat",
      "description": "Mencatat dokumen, tujuan penggunaan, dan pihak yang dirugikan.",
      "actor": "Pelapor",
      "institution": "Pemberi kerja atau fasilitas"
    },
    {
      "title": "Pengaduan atau laporan",
      "description": "Meregistrasi laporan dan menjaga kerahasiaan data kesehatan.",
      "actor": "Pemberi kerja atau pihak dirugikan",
      "institution": "Instansi berwenang"
    },
    {
      "title": "Verifikasi dan pengumpulan bukti",
      "description": "Memeriksa dokter, fasilitas, log, metadata, dan saksi.",
      "actor": "Tim forensik dan penyidik",
      "institution": "Platform atau aparat"
    },
    {
      "title": "Analisis hukum dan unsur pidana",
      "description": "Menguji pembuatan, perubahan, penggunaan, niat, dan kerugian.",
      "actor": "Penyidik dan ahli",
      "institution": "Aparat penegak hukum"
    },
    {
      "title": "Identifikasi pihak dan peran",
      "description": "Menentukan peran pengguna, dokter, pembuat dokumen, dan platform.",
      "actor": "Penyidik",
      "institution": "Aparat penegak hukum"
    }
  ],
  "decisionQuestion": "Apakah perkara layak diselesaikan melalui restorative justice?",
  "decisionOptions": [
    {
      "id": "restoratif",
      "label": "Ya, restorative justice",
      "description": "Korban setuju, pelaku mengakui, kerugian dapat dipulihkan, dan bukan kejahatan berat atau terorganisasi.",
      "consequence": "Dilakukan mediasi, permintaan maaf, kompensasi, kesepakatan, dan evaluasi layanan.",
      "result": "Perdamaian dan pemulihan dengan pengawasan sesuai hukum."
    },
    {
      "id": "formal",
      "label": "Tidak, proses formal",
      "description": "Unsur berat, berulang, terorganisasi, atau kesepakatan tidak tercapai.",
      "consequence": "Dilakukan penyidikan, penuntutan, persidangan, dan sanksi profesi atau administrasi bila relevan.",
      "result": "Putusan pengadilan dan pemulihan korban."
    }
  ],
  "risks": [
    "Pemalsuan identitas",
    "Pelanggaran data kesehatan",
    "Kerusakan kepercayaan publik",
    "Tanggung jawab platform"
  ],
  "alternatives": [
    {
      "name": "Restorative justice",
      "description": "Pemulihan untuk perkara yang memenuhi syarat.",
      "advantages": [
        "Cepat",
        "Memulihkan kerugian"
      ],
      "limitations": [
        "Tidak berlaku untuk semua perkara"
      ]
    },
    {
      "name": "Proses pidana",
      "description": "Penegakan terhadap pemalsuan serius.",
      "advantages": [
        "Efek jera"
      ],
      "limitations": [
        "Proses panjang"
      ]
    }
  ],
  "recommendations": [
    "Gunakan tanda tangan elektronik terverifikasi",
    "Simpan log dan metadata",
    "Lakukan verifikasi identitas berlapis",
    "Perkuat tata kelola penerbitan surat"
  ],
  "publicationStatus": "published",
  "contributor": "Kholily As-Shauma",
  "visualizationImage": "/case-visuals/pemalsuan-surat-sakit-telemedicine.webp",
  "featured": false
});

export default case18;
