import { buildLegalCase } from "@/lib/build-legal-case";

const case05 = buildLegalCase({
  "id": "ALF-005",
  "number": 5,
  "slug": "wanprestasi-jasa-konstruksi",
  "title": "Wanprestasi dalam Perjanjian Jasa Konstruksi",
  "category": "Hukum Konstruksi dan Kontrak",
  "summary": "Simulasi penyelesaian perselisihan proyek akibat keterlambatan, perubahan pekerjaan, mutu, dan pembayaran dengan menilai dokumen kontrak serta memilih negosiasi, mediasi, arbitrase, atau litigasi.",
  "facts": [
    "Proyek mengalami keterlambatan, perubahan desain, kenaikan harga material, atau sengketa mutu.",
    "Para pihak menyampaikan keberatan mengenai pembayaran termin atau pelaksanaan pekerjaan.",
    "Variation order dan perubahan waktu harus ditelusuri dalam kontrak atau addendum.",
    "Hubungan bisnis dapat dipertahankan melalui penyelesaian nonlitigasi bila para pihak beritikad baik."
  ],
  "parties": [
    {
      "name": "Kontraktor",
      "role": "Penyedia jasa konstruksi",
      "rights": [
        "Menerima pembayaran termin"
      ],
      "obligations": [
        "Melaksanakan pekerjaan sesuai spesifikasi"
      ]
    },
    {
      "name": "Pemilik proyek",
      "role": "Pengguna jasa",
      "rights": [
        "Menerima hasil sesuai kontrak"
      ],
      "obligations": [
        "Membayar dan memberikan akses kerja"
      ]
    },
    {
      "name": "Konsultan pengawas",
      "role": "Pengawas teknis",
      "rights": [
        "Memeriksa progres"
      ],
      "obligations": [
        "Menyusun laporan objektif"
      ]
    }
  ],
  "legalIssues": [
    "Apakah keterlambatan merupakan wanprestasi?",
    "Apakah variation order sah dan terdokumentasi?",
    "Forum sengketa apa yang sesuai klausul kontrak?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "construction-1",
      "title": "Kitab Undang-Undang Hukum Perdata",
      "provisions": [
        "Pasal 1238",
        "Pasal 1243",
        "Pasal 1338"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "construction-2",
      "title": "Undang-Undang Nomor 2 Tahun 2017 tentang Jasa Konstruksi beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "construction-3",
      "title": "Kontrak kerja konstruksi, SPK, dan addendum",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Kontrak kerja konstruksi",
    "SPK",
    "Shop drawing",
    "Progress report",
    "Addendum",
    "Berita acara pekerjaan",
    "Bukti pembayaran",
    "Komunikasi para pihak"
  ],
  "institutions": [
    "Pemilik proyek",
    "Kontraktor",
    "Mediator",
    "Lembaga arbitrase",
    "Pengadilan Negeri"
  ],
  "stagePlan": [
    {
      "title": "Perselisihan pelaksanaan proyek",
      "description": "Mencatat keterlambatan, perubahan, mutu, dan pembayaran.",
      "actor": "Kontraktor dan pemilik",
      "institution": "Proyek"
    },
    {
      "title": "Pengaduan atau keberatan",
      "description": "Menyampaikan klaim secara tertulis sesuai mekanisme kontrak.",
      "actor": "Pihak yang dirugikan",
      "institution": "Unit kontrak"
    },
    {
      "title": "Klarifikasi dokumen kontrak",
      "description": "Menilai kontrak, SPK, addendum, variation order, progres, dan pembayaran.",
      "actor": "Tim kontrak",
      "institution": "Para pihak"
    },
    {
      "title": "Pemeriksaan pelaksanaan kontrak",
      "description": "Membandingkan fakta lapangan dengan spesifikasi dan jadwal.",
      "actor": "Konsultan pengawas",
      "institution": "Proyek"
    },
    {
      "title": "Identifikasi dugaan wanprestasi",
      "description": "Menentukan pelanggaran prestasi dan tanggung jawab masing-masing pihak.",
      "actor": "Tim hukum",
      "institution": "Para pihak"
    }
  ],
  "decisionQuestion": "Apakah sengketa dapat diselesaikan melalui penyelesaian nonlitigasi?",
  "decisionOptions": [
    {
      "id": "nonlitigasi",
      "label": "Ya, nonlitigasi",
      "description": "Para pihak beritikad baik dan klausul ADR dapat diterapkan.",
      "consequence": "Dilakukan negosiasi, mediasi, atau arbitrase mengenai waktu, pembayaran, dan kompensasi.",
      "result": "Perdamaian, addendum, pembayaran, atau perpanjangan waktu."
    },
    {
      "id": "litigasi",
      "label": "Tidak, proses formal",
      "description": "Kesepakatan tidak tercapai atau diperlukan putusan mengikat.",
      "consequence": "Ditempuh gugatan wanprestasi, ganti rugi, pembatalan, atau eksekusi putusan.",
      "result": "Putusan pengadilan atau arbitrase dilaksanakan."
    }
  ],
  "risks": [
    "Penghentian proyek",
    "Pembengkakan biaya",
    "Penahanan pembayaran tanpa dasar",
    "Klaim variation order tidak terdokumentasi"
  ],
  "alternatives": [
    {
      "name": "Negosiasi teknis dan komersial",
      "description": "Penyesuaian proyek berdasarkan bukti progres.",
      "advantages": [
        "Menjaga proyek berjalan"
      ],
      "limitations": [
        "Memerlukan data teknis akurat"
      ]
    },
    {
      "name": "Arbitrase atau litigasi",
      "description": "Forum formal sesuai kontrak.",
      "advantages": [
        "Putusan mengikat"
      ],
      "limitations": [
        "Biaya dan waktu tinggi"
      ]
    }
  ],
  "recommendations": [
    "Tuangkan setiap perubahan dalam addendum",
    "Gunakan mekanisme klaim kontrak",
    "Pisahkan keterlambatan yang dapat dimaafkan dan yang dapat dikompensasi",
    "Jangan menahan pembayaran tanpa bukti mutu"
  ],
  "publicationStatus": "published",
  "contributor": "Ratih Intan Sari",
  "visualizationImage": "/case-visuals/wanprestasi-jasa-konstruksi.webp",
  "featured": false
});

export default case05;
