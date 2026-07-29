import { buildLegalCase } from "@/lib/build-legal-case";

const case23 = buildLegalCase({
  "id": "ALF-023",
  "number": 23,
  "slug": "implementasi-program-sembako",
  "title": "Penyelesaian Permasalahan Implementasi Program Sembako",
  "category": "Administrasi Pemerintahan dan Pelayanan Publik",
  "summary": "Simulasi penanganan pengaduan Program Sembako dengan membedakan pengaduan tidak terbukti, kesalahan data, maladministrasi, sengketa administratif, dan dugaan tindak pidana.",
  "facts": [
    "Pengaduan dapat berupa bantuan tidak diterima, salah sasaran, data tidak sesuai, potongan, atau pelanggaran prosedur.",
    "Pengaduan harus diregistrasi, diberi nomor, dan diklasifikasikan.",
    "Verifikasi melibatkan data sosial ekonomi, identitas, riwayat bantuan, dan klarifikasi lapangan.",
    "Hasil pemeriksaan menentukan pemulihan hak, koreksi data, sanksi administrasi, sengketa, atau proses pidana."
  ],
  "parties": [
    {
      "name": "Penerima atau calon penerima",
      "role": "Pengadu",
      "rights": [
        "Informasi, koreksi data, dan bantuan yang layak"
      ],
      "obligations": [
        "Memberikan data benar"
      ]
    },
    {
      "name": "Pemerintah desa atau kelurahan",
      "role": "Verifikator lapangan",
      "rights": [
        "Mengakses data sesuai kewenangan"
      ],
      "obligations": [
        "Memverifikasi objektif"
      ]
    },
    {
      "name": "Dinas Sosial",
      "role": "Pengelola program",
      "rights": [
        "Menetapkan tindak lanjut"
      ],
      "obligations": [
        "Menjamin akuntabilitas"
      ]
    },
    {
      "name": "Ombudsman atau APIP",
      "role": "Pengawas pelayanan",
      "rights": [
        "Memeriksa maladministrasi"
      ],
      "obligations": [
        "Memberikan rekomendasi"
      ]
    },
    {
      "name": "Aparat penegak hukum",
      "role": "Penindak pidana",
      "rights": [
        "Mengamankan bukti"
      ],
      "obligations": [
        "Memproses sesuai kewenangan"
      ]
    }
  ],
  "legalIssues": [
    "Apakah terjadi kesalahan data atau maladministrasi?",
    "Apakah keputusan dapat diajukan keberatan?",
    "Apakah terdapat dugaan tindak pidana?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "sembako-1",
      "title": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
      "provisions": [
        "Pasal 34"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "sembako-2",
      "title": "Undang-Undang Nomor 11 Tahun 2009 tentang Kesejahteraan Sosial",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "sembako-3",
      "title": "Undang-Undang Nomor 13 Tahun 2011 tentang Penanganan Fakir Miskin",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "sembako-4",
      "title": "Undang-Undang Nomor 25 Tahun 2009 tentang Pelayanan Publik",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "sembako-5",
      "title": "Undang-Undang Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "sembako-6",
      "title": "Undang-Undang Nomor 37 Tahun 2008 tentang Ombudsman Republik Indonesia",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "sembako-7",
      "title": "Peraturan dan kebijakan Program Sembako serta DTSEN yang berlaku",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor dan tahun harus diverifikasi terhadap periode pelaksanaan."
    }
  ],
  "documents": [
    "Formulir pengaduan",
    "Nomor registrasi",
    "Data DTSEN atau basis data berlaku",
    "KTP dan KK",
    "Riwayat bantuan",
    "Berita acara verifikasi",
    "Keputusan pejabat"
  ],
  "institutions": [
    "Pemerintah Desa atau Kelurahan",
    "Dinas Sosial",
    "APIP",
    "Ombudsman",
    "PTUN",
    "Kepolisian dan kejaksaan"
  ],
  "stagePlan": [
    {
      "title": "Temuan atau pengaduan masyarakat",
      "description": "Menerima dan mencatat jenis masalah.",
      "actor": "Masyarakat",
      "institution": "Penyelenggara program"
    },
    {
      "title": "Registrasi dan pemeriksaan awal",
      "description": "Memberi nomor, memeriksa kelengkapan, dan menentukan instansi.",
      "actor": "Petugas layanan",
      "institution": "Dinas Sosial"
    },
    {
      "title": "Verifikasi dan pemutakhiran data",
      "description": "Mencocokkan identitas, kondisi sosial ekonomi, dan riwayat bantuan.",
      "actor": "Verifikator",
      "institution": "Pemerintah daerah"
    },
    {
      "title": "Asesmen kelayakan dan kewenangan",
      "description": "Membedakan kesalahan data, maladministrasi, sengketa, dan pidana.",
      "actor": "Pejabat berwenang",
      "institution": "Dinas Sosial atau APIP"
    },
    {
      "title": "Keputusan dan tindak lanjut",
      "description": "Menerbitkan keputusan tertulis dan akses keberatan.",
      "actor": "Pejabat berwenang",
      "institution": "Pemerintah daerah"
    },
    {
      "title": "Klasifikasi hasil pemeriksaan",
      "description": "Menetapkan kategori dan jalur pemulihan.",
      "actor": "Tim pemeriksa",
      "institution": "Instansi terkait"
    }
  ],
  "decisionQuestion": "Apakah hasil pemeriksaan memerlukan pemulihan administratif atau penegakan hukum?",
  "decisionOptions": [
    {
      "id": "pemulihan",
      "label": "Pemulihan administratif",
      "description": "Masalah berupa pengaduan tidak terbukti, kesalahan data, atau maladministrasi.",
      "consequence": "Diberikan penjelasan, pemutakhiran data, penyaluran susulan, koreksi prosedur, atau rekomendasi Ombudsman.",
      "result": "Hak dipulihkan dan tata kelola pelayanan diperbaiki."
    },
    {
      "id": "formal",
      "label": "Sengketa atau pidana",
      "description": "Terdapat keputusan yang disengketakan atau dugaan tindak pidana.",
      "consequence": "Ditempuh keberatan, PTUN, audit investigatif, atau proses pidana sesuai bukti.",
      "result": "Kepastian mekanisme sengketa dan perlindungan kepentingan publik."
    }
  ],
  "risks": [
    "Salah sasaran",
    "Kebocoran data pribadi",
    "Potongan bantuan",
    "Maladministrasi",
    "Korupsi atau penyalahgunaan"
  ],
  "alternatives": [
    {
      "name": "Koreksi administrasi",
      "description": "Pemutakhiran data dan pemulihan hak.",
      "advantages": [
        "Cepat",
        "Langsung dirasakan"
      ],
      "limitations": [
        "Bergantung kualitas data"
      ]
    },
    {
      "name": "Pengawasan dan penegakan",
      "description": "Ombudsman, PTUN, atau pidana.",
      "advantages": [
        "Akuntabilitas"
      ],
      "limitations": [
        "Proses lebih panjang"
      ]
    }
  ],
  "recommendations": [
    "Berikan nomor registrasi",
    "Pisahkan jenis pengaduan",
    "Lindungi data pribadi",
    "Pastikan keputusan tertulis",
    "Pantau tindak lanjut"
  ],
  "publicationStatus": "published",
  "contributor": "Sri Wardyati",
  "visualizationImage": "/case-visuals/implementasi-program-sembako.webp",
  "featured": false
});

export default case23;
