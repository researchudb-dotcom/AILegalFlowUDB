import { buildLegalCase } from "@/lib/build-legal-case";

const case17 = buildLegalCase({
  "id": "ALF-017",
  "number": 17,
  "slug": "kriminalisasi-tenaga-kesehatan",
  "title": "Perlindungan Tenaga Medis dan Tenaga Kesehatan dari Ancaman dan Kriminalisasi",
  "category": "Hukum Kesehatan",
  "summary": "Simulasi perlindungan tenaga medis dari ancaman verbal, fisik, doxing, atau pelaporan pidana setelah sengketa pelayanan, dengan tetap menjaga hak pasien dan mekanisme pengaduan yang sah.",
  "facts": [
    "Komplain pasien dapat dipicu perbedaan persepsi, miskomunikasi, atau ketidakpuasan pelayanan.",
    "Ancaman dapat berbentuk verbal, penghinaan, intimidasi, ancaman fisik, doxing, atau perekaman tanpa izin.",
    "Fasilitas kesehatan perlu menerima laporan internal dan mengumpulkan chat, CCTV, saksi, dan dokumen.",
    "Tidak semua komplain merupakan tindak pidana; unsur hukum harus diperiksa."
  ],
  "parties": [
    {
      "name": "Tenaga medis atau tenaga kesehatan",
      "role": "Pihak yang mendapat ancaman",
      "rights": [
        "Keamanan dan perlindungan hukum"
      ],
      "obligations": [
        "Mematuhi standar profesi"
      ]
    },
    {
      "name": "Pasien atau keluarga",
      "role": "Pengadu",
      "rights": [
        "Menyampaikan komplain dan memperoleh pelayanan"
      ],
      "obligations": [
        "Tidak melakukan ancaman atau kekerasan"
      ]
    },
    {
      "name": "Fasilitas kesehatan",
      "role": "Pemberi perlindungan kelembagaan",
      "rights": [
        "Mengelola pengaduan"
      ],
      "obligations": [
        "Melindungi pekerja dan pasien"
      ]
    },
    {
      "name": "Aparat penegak hukum",
      "role": "Penegak hukum",
      "rights": [
        "Memeriksa laporan"
      ],
      "obligations": [
        "Menerapkan unsur pidana secara proporsional"
      ]
    }
  ],
  "legalIssues": [
    "Apakah perbuatan memenuhi unsur tindak pidana?",
    "Bagaimana membedakan komplain, malpraktik, dan ancaman?",
    "Apa kewajiban fasilitas kesehatan melindungi pekerja?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "nakes-1",
      "title": "Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan",
      "provisions": [
        "Pasal 4",
        "Pasal 272",
        "Pasal 273",
        "Pasal 274",
        "Pasal 306",
        "Pasal 308"
      ],
      "verificationStatus": "perlu-verifikasi",
      "note": "Nomor pasal perlu diverifikasi sesuai konteks."
    },
    {
      "id": "nakes-2",
      "title": "Kitab Undang-Undang Hukum Pidana",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "nakes-3",
      "title": "Undang-Undang Nomor 1 Tahun 2024 tentang perubahan kedua Undang-Undang ITE",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "nakes-4",
      "title": "Standar profesi, kode etik, rekam medis, dan SOP fasilitas kesehatan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Laporan internal",
    "Chat dan rekaman",
    "CCTV",
    "Keterangan saksi",
    "Rekam medis",
    "SOP pelayanan",
    "Laporan insiden"
  ],
  "institutions": [
    "Fasilitas kesehatan",
    "Organisasi profesi",
    "Kepolisian",
    "Kejaksaan",
    "Pengadilan"
  ],
  "stagePlan": [
    {
      "title": "Peristiwa pelayanan kesehatan",
      "description": "Mencatat komplain dan konteks pelayanan.",
      "actor": "Tenaga kesehatan dan pasien",
      "institution": "Fasilitas kesehatan"
    },
    {
      "title": "Ancaman terhadap tenaga kesehatan",
      "description": "Mengamankan bukti ancaman verbal, digital, atau fisik.",
      "actor": "Korban dan keamanan",
      "institution": "Fasilitas kesehatan"
    },
    {
      "title": "Pelaporan internal",
      "description": "Meregistrasi laporan dan membentuk tim pemeriksa.",
      "actor": "Tenaga kesehatan",
      "institution": "Fasilitas kesehatan"
    },
    {
      "title": "Klarifikasi dan pemeriksaan awal",
      "description": "Memeriksa SOP, rekam medis, CCTV, saksi, dan bukti elektronik.",
      "actor": "Tim internal",
      "institution": "Fasilitas kesehatan"
    },
    {
      "title": "Identifikasi unsur hukum",
      "description": "Membedakan komplain, disiplin, perdata, dan pidana.",
      "actor": "Tim hukum",
      "institution": "Fasilitas kesehatan atau aparat"
    }
  ],
  "decisionQuestion": "Apakah perbuatan terhadap tenaga kesehatan memenuhi unsur tindak pidana?",
  "decisionOptions": [
    {
      "id": "pidana",
      "label": "Ya, proses hukum formal",
      "description": "Ancaman, kekerasan, atau perbuatan digital memenuhi unsur.",
      "consequence": "Dilakukan pelaporan, penyidikan, penuntutan, pendampingan, dan perlindungan korban.",
      "result": "Putusan dan perlindungan hukum bagi tenaga kesehatan."
    },
    {
      "id": "nonpidana",
      "label": "Tidak, penyelesaian internal",
      "description": "Perkara lebih tepat sebagai komplain atau sengketa layanan.",
      "consequence": "Dilakukan mediasi, edukasi, pendampingan, kesepakatan tertulis, dan perbaikan SOP.",
      "result": "Perdamaian, pencegahan konflik, dan peningkatan mutu pelayanan."
    }
  ],
  "risks": [
    "Ancaman keselamatan pekerja",
    "Kriminalisasi tanpa dasar",
    "Hak pasien terabaikan",
    "Konflik berulang"
  ],
  "alternatives": [
    {
      "name": "Restorative justice atau mediasi",
      "description": "Dialog dan pemulihan ketika tidak ada pidana berat.",
      "advantages": [
        "Cepat",
        "Menjaga hubungan"
      ],
      "limitations": [
        "Tidak tepat untuk ancaman serius"
      ]
    },
    {
      "name": "Proses pidana",
      "description": "Perlindungan terhadap ancaman atau kekerasan.",
      "advantages": [
        "Efek jera"
      ],
      "limitations": [
        "Memerlukan bukti kuat"
      ]
    }
  ],
  "recommendations": [
    "Bedakan komplain dan ancaman",
    "Fasilitas wajib menyediakan pendampingan",
    "Amankan bukti elektronik",
    "Gunakan komunikasi deeskalatif"
  ],
  "publicationStatus": "published",
  "contributor": "Okta",
  "visualizationImage": "/case-visuals/kriminalisasi-tenaga-kesehatan.webp",
  "featured": false
});

export default case17;
