import { buildLegalCase } from "@/lib/build-legal-case";

const case24 = buildLegalCase({
  "id": "ALF-024",
  "number": 24,
  "slug": "gangguan-sistem-oss-rba",
  "title": "Gangguan Sistem OSS-RBA dan Tanggung Jawab Administrasi Pemerintah",
  "category": "Administrasi Pemerintahan dan Pelayanan Publik",
  "summary": "Simulasi respons pemerintah terhadap gangguan sistem OSS-RBA melalui pemberitahuan resmi, koordinasi pusat-daerah, pemulihan teknis, layanan alternatif, dan penyelesaian keluhan pelaku usaha.",
  "facts": [
    "Sistem OSS-RBA terdeteksi bermasalah dan layanan perizinan terganggu.",
    "Pemerintah perlu mengumumkan gangguan melalui kanal resmi.",
    "BKPM berkoordinasi dengan DPMPTSP untuk penanganan dan informasi kepada pelaku usaha.",
    "Layanan alternatif harus disediakan bila sistem belum pulih.",
    "Gangguan berkepanjangan dapat menimbulkan kerugian dan sengketa administratif."
  ],
  "parties": [
    {
      "name": "Pelaku usaha",
      "role": "Pengguna layanan",
      "rights": [
        "Kepastian, informasi, dan layanan alternatif"
      ],
      "obligations": [
        "Menyampaikan data permohonan benar"
      ]
    },
    {
      "name": "BKPM atau pengelola OSS",
      "role": "Penyelenggara pusat",
      "rights": [
        "Mengelola sistem"
      ],
      "obligations": [
        "Menjamin keandalan dan koordinasi"
      ]
    },
    {
      "name": "DPMPTSP",
      "role": "Pelaksana layanan daerah",
      "rights": [
        "Menerima informasi pusat"
      ],
      "obligations": [
        "Memberikan bantuan dan kanal alternatif"
      ]
    },
    {
      "name": "Penyedia teknologi",
      "role": "Pendukung sistem",
      "rights": [
        "Melakukan pemulihan"
      ],
      "obligations": [
        "Menjaga keamanan dan ketersediaan"
      ]
    }
  ],
  "legalIssues": [
    "Apa tanggung jawab pemerintah saat sistem terganggu?",
    "Apakah layanan alternatif wajib tersedia?",
    "Bagaimana pemulihan kerugian pelaku usaha?"
  ],
  "complexity": "Menengah",
  "legalBases": [
    {
      "id": "oss-1",
      "title": "Undang-Undang Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan",
      "provisions": [
        "Pasal 10",
        "Pasal 11",
        "Pasal 17"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "oss-2",
      "title": "Undang-Undang Nomor 25 Tahun 2009 tentang Pelayanan Publik",
      "provisions": [
        "Pasal 4",
        "Pasal 15"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "oss-3",
      "title": "Undang-Undang Nomor 6 Tahun 2023 tentang Cipta Kerja",
      "provisions": [
        "Pasal 167-170"
      ],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor pasal perlu diverifikasi terhadap konteks OSS-RBA."
    },
    {
      "id": "oss-4",
      "title": "Peraturan Pemerintah Nomor 5 Tahun 2021 tentang Penyelenggaraan Perizinan Berusaha Berbasis Risiko",
      "provisions": [
        "Pasal 53",
        "Pasal 54",
        "Pasal 55"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "oss-5",
      "title": "Peraturan Pemerintah Nomor 71 Tahun 2019 tentang Penyelenggaraan Sistem dan Transaksi Elektronik",
      "provisions": [
        "Pasal 15",
        "Pasal 19"
      ],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Log gangguan",
    "Pengumuman resmi",
    "Tiket helpdesk",
    "Data permohonan",
    "Laporan pemulihan",
    "SOP layanan alternatif",
    "Korespondensi pusat-daerah"
  ],
  "institutions": [
    "BKPM atau Kementerian Investasi",
    "DPMPTSP",
    "Ombudsman",
    "Komisi Informasi",
    "PTUN"
  ],
  "stagePlan": [
    {
      "title": "Deteksi gangguan dan pemberitahuan resmi",
      "description": "Mencatat insiden dan mengumumkan secara cepat melalui kanal resmi.",
      "actor": "Pengelola OSS",
      "institution": "BKPM"
    },
    {
      "title": "Koordinasi pusat dan daerah",
      "description": "Menyelaraskan informasi, penanganan, dan bantuan kepada pemohon.",
      "actor": "BKPM dan DPMPTSP",
      "institution": "Pemerintah pusat dan daerah"
    },
    {
      "title": "Penanganan teknis dan pemulihan",
      "description": "Memperbaiki layanan, memulihkan data, dan memastikan keamanan.",
      "actor": "Tim teknis",
      "institution": "Pengelola OSS"
    },
    {
      "title": "Layanan alternatif",
      "description": "Menyediakan helpdesk, penerimaan manual, atau penjadwalan ulang.",
      "actor": "Petugas layanan",
      "institution": "DPMPTSP"
    },
    {
      "title": "Pemulihan penuh dan informasi publik",
      "description": "Mengumumkan normalisasi dan memproses backlog secara adil.",
      "actor": "Pengelola OSS",
      "institution": "BKPM"
    }
  ],
  "decisionQuestion": "Apakah layanan kembali normal dan menjamin kepastian hukum bagi pelaku usaha?",
  "decisionOptions": [
    {
      "id": "normal",
      "label": "Ya, layanan normal",
      "description": "Sistem pulih, permohonan diproses, dan informasi tersedia.",
      "consequence": "Perizinan diterbitkan sesuai ketentuan dan evaluasi insiden dilakukan.",
      "result": "Kepuasan pelaku usaha dan kepercayaan publik meningkat."
    },
    {
      "id": "berkepanjangan",
      "label": "Tidak, gangguan berlanjut",
      "description": "Layanan tidak dapat diakses dan pelaku usaha dirugikan.",
      "consequence": "Pelaku usaha dapat mengadu ke Ombudsman atau Komisi Informasi dan menempuh PTUN atau tuntutan sesuai dasar hukum.",
      "result": "Sengketa atau keluhan ditangani dan tanggung jawab administrasi diuji."
    }
  ],
  "risks": [
    "Perizinan tertunda",
    "Kehilangan peluang usaha",
    "Ketidakpastian hukum",
    "Kebocoran atau kehilangan data",
    "Turunnya kepercayaan publik"
  ],
  "alternatives": [
    {
      "name": "Layanan alternatif dan pemulihan",
      "description": "Penanganan administratif proaktif.",
      "advantages": [
        "Menjaga kontinuitas"
      ],
      "limitations": [
        "Membutuhkan SOP kesiapsiagaan"
      ]
    },
    {
      "name": "Pengaduan dan sengketa",
      "description": "Kontrol eksternal melalui Ombudsman atau PTUN.",
      "advantages": [
        "Akuntabilitas"
      ],
      "limitations": [
        "Proses lebih lama"
      ]
    }
  ],
  "recommendations": [
    "Tetapkan status page publik",
    "Sediakan layanan alternatif",
    "Koordinasikan pusat dan daerah",
    "Simpan log insiden",
    "Tetapkan mekanisme kompensasi atau pemulihan yang jelas"
  ],
  "publicationStatus": "published",
  "contributor": "Anggie Apriliana",
  "visualizationImage": "/case-visuals/gangguan-sistem-oss-rba.webp",
  "featured": true
});

export default case24;
