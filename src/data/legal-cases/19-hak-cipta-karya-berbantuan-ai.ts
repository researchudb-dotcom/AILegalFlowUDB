import { buildLegalCase } from "@/lib/build-legal-case";

const case19 = buildLegalCase({
  "id": "ALF-019",
  "number": 19,
  "slug": "hak-cipta-karya-berbantuan-ai",
  "title": "Sengketa Hak Cipta atas Karya Berbantuan Kecerdasan Artifisial",
  "category": "Kekayaan Intelektual dan Teknologi",
  "summary": "Simulasi sengketa kepemilikan, orisinalitas, hak moral, hak ekonomi, dan penggunaan karya berbantuan AI dengan penilaian kontribusi kreatif manusia serta integrasi perlindungan data pribadi.",
  "facts": [
    "Sengketa dapat berkaitan dengan kepemilikan, orisinalitas, pelanggaran hak moral atau ekonomi, dan penggunaan tanpa izin.",
    "Pemohon perlu menjelaskan deklarasi AI, draft, prompt, seleksi, editing, dan keputusan akhir.",
    "Kontribusi kreatif manusia dinilai berdasarkan parameter normatif.",
    "Jalur penyelesaian dapat berupa negosiasi, mediasi, konsiliasi, arbitrase, perdata, atau pidana."
  ],
  "parties": [
    {
      "name": "Pencipta atau pemegang hak",
      "role": "Pengklaim hak cipta",
      "rights": [
        "Hak moral dan ekonomi"
      ],
      "obligations": [
        "Membuktikan kontribusi dan kepemilikan"
      ]
    },
    {
      "name": "Pengguna karya",
      "role": "Pihak yang diduga melanggar",
      "rights": [
        "Menyampaikan pembelaan"
      ],
      "obligations": [
        "Menghormati lisensi"
      ]
    },
    {
      "name": "Direktorat Jenderal Kekayaan Intelektual",
      "role": "Pencatat dan pembina",
      "rights": [
        "Memverifikasi pencatatan"
      ],
      "obligations": [
        "Memberikan layanan administrasi"
      ]
    },
    {
      "name": "Penyedia AI",
      "role": "Penyedia teknologi",
      "rights": [
        "Menerapkan ketentuan layanan"
      ],
      "obligations": [
        "Transparansi dan keamanan sesuai kewajiban"
      ]
    }
  ],
  "legalIssues": [
    "Apakah karya memenuhi unsur perlindungan hak cipta?",
    "Seberapa besar kontribusi kreatif manusia?",
    "Apakah penggunaan data atau identitas melanggar hukum?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "ai-copyright-1",
      "title": "Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta",
      "provisions": [
        "Pasal 1",
        "Pasal 16",
        "Pasal 72",
        "Pasal 73",
        "Pasal 74",
        "Pasal 95",
        "Pasal 99",
        "Pasal 113"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "ai-copyright-2",
      "title": "Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "ai-copyright-3",
      "title": "Surat Edaran Menteri Komunikasi dan Informatika Nomor 9 Tahun 2023 tentang Etika Kecerdasan Artifisial",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Karya dan versi revisi",
    "Draft",
    "Prompt",
    "Riwayat editing",
    "Kontrak atau lisensi",
    "Bukti pencatatan",
    "Kebijakan platform AI"
  ],
  "institutions": [
    "Direktorat Jenderal Kekayaan Intelektual",
    "Mediator HKI",
    "Pengadilan Niaga",
    "Kepolisian dan pengadilan pidana bila relevan"
  ],
  "stagePlan": [
    {
      "title": "Terjadi sengketa hak cipta",
      "description": "Mencatat karya, klaim kepemilikan, dan penggunaan yang dipersoalkan.",
      "actor": "Pihak yang bersengketa",
      "institution": "Forum internal"
    },
    {
      "title": "Pengaduan atau laporan",
      "description": "Mengajukan pencatatan, pengaduan, atau laporan dengan bukti awal.",
      "actor": "Pihak dirugikan",
      "institution": "DJKI atau aparat"
    },
    {
      "title": "Verifikasi administratif",
      "description": "Memeriksa status pencatatan dan dokumen pendukung.",
      "actor": "Petugas DJKI",
      "institution": "DJKI"
    },
    {
      "title": "Pemeriksaan substansi dan kontribusi manusia",
      "description": "Menilai ide, konsep, prompt, seleksi, editing, dan keputusan kreatif.",
      "actor": "Ahli HKI",
      "institution": "DJKI atau mediator"
    },
    {
      "title": "Identifikasi dugaan pelanggaran",
      "description": "Membedakan pelanggaran hak cipta, data pribadi, identitas, perdata, dan pidana.",
      "actor": "Tim hukum",
      "institution": "Forum berwenang"
    },
    {
      "title": "Penetapan jalur penyelesaian",
      "description": "Menentukan ADR atau proses formal berdasarkan sifat sengketa.",
      "actor": "Para pihak",
      "institution": "Mediator atau pengadilan"
    }
  ],
  "decisionQuestion": "Apakah sengketa dapat diselesaikan secara alternatif?",
  "decisionOptions": [
    {
      "id": "adr",
      "label": "Ya, ADR",
      "description": "Para pihak bersedia bernegosiasi atau dimediasi.",
      "consequence": "Dilakukan negosiasi, mediasi, konsiliasi, atau arbitrase dengan kesepakatan tertulis.",
      "result": "Lisensi, pengakuan, pembagian keuntungan, atau penghentian penggunaan disepakati."
    },
    {
      "id": "formal",
      "label": "Tidak, jalur formal",
      "description": "Pelanggaran berat, pidana, atau kesepakatan tidak tercapai.",
      "consequence": "Diajukan gugatan ke Pengadilan Niaga atau laporan pidana sesuai unsur.",
      "result": "Putusan mengenai hak, ganti rugi, penghentian, atau sanksi."
    }
  ],
  "risks": [
    "Ketidakpastian kontribusi AI",
    "Pelanggaran data pribadi",
    "Plagiarisme atau pemalsuan identitas",
    "Kerugian ekonomi pencipta"
  ],
  "alternatives": [
    {
      "name": "ADR HKI",
      "description": "Negosiasi, mediasi, konsiliasi, atau arbitrase.",
      "advantages": [
        "Cepat",
        "Fleksibel"
      ],
      "limitations": [
        "Perlu kesediaan para pihak"
      ]
    },
    {
      "name": "Pengadilan Niaga atau pidana",
      "description": "Penegakan formal.",
      "advantages": [
        "Putusan mengikat"
      ],
      "limitations": [
        "Biaya tinggi"
      ]
    }
  ],
  "recommendations": [
    "Wajibkan deklarasi penggunaan AI",
    "Simpan prompt dan riwayat kreatif",
    "Perjelas parameter kontribusi manusia",
    "Gunakan lisensi dan atribusi yang transparan"
  ],
  "publicationStatus": "review",
  "contributor": "Safina Callista",
  "visualizationImage": "/case-visuals/hak-cipta-karya-berbantuan-ai.webp",
  "featured": true
});

export default case19;
