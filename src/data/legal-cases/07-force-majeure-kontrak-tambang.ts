import { buildLegalCase } from "@/lib/build-legal-case";

const case07 = buildLegalCase({
  "id": "ALF-007",
  "number": 7,
  "slug": "force-majeure-kontrak-tambang",
  "title": "Sengketa Kontrak Komersial: Force Majeure atau Kelalaian Pemasok",
  "category": "Hukum Kontrak dan Perdata",
  "summary": "Simulasi evaluasi penghentian suplai akibat penutupan tambang dengan membedakan force majeure dari kelalaian pemasok, termasuk kewajiban mitigasi dan pemulihan kontrak.",
  "facts": [
    "Pemasok gagal mengirim barang setelah terjadi penghentian operasi atau penutupan tambang.",
    "Dokumen mencakup kontrak, keputusan pemerintah, izin tambang, dan dokumen lingkungan.",
    "Force majeure harus bersifat di luar kendali, tidak terduga, dan tidak disebabkan kesalahan pemasok.",
    "Mitigasi seperti sumber alternatif atau substitusi pemasok memengaruhi tanggung jawab."
  ],
  "parties": [
    {
      "name": "Pemasok",
      "role": "Debitur kontrak",
      "rights": [
        "Mengajukan pembelaan force majeure"
      ],
      "obligations": [
        "Memberi pemberitahuan dan melakukan mitigasi"
      ]
    },
    {
      "name": "Pembeli",
      "role": "Kreditur",
      "rights": [
        "Menerima barang atau pemulihan"
      ],
      "obligations": [
        "Menilai bukti secara wajar"
      ]
    },
    {
      "name": "Pemerintah daerah atau otoritas tambang",
      "role": "Penerbit kebijakan atau izin",
      "rights": [
        "Melakukan pengawasan"
      ],
      "obligations": [
        "Memberi keputusan sesuai kewenangan"
      ]
    }
  ],
  "legalIssues": [
    "Apakah penutupan memenuhi unsur force majeure?",
    "Apakah pemasok telah melakukan mitigasi?",
    "Apakah pemutusan kontrak sepihak sah?"
  ],
  "complexity": "Menengah",
  "legalBases": [
    {
      "id": "mining-contract-1",
      "title": "Kitab Undang-Undang Hukum Perdata",
      "provisions": [
        "Pasal 1244",
        "Pasal 1245",
        "Pasal 1338"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "mining-contract-2",
      "title": "Kontrak pasokan dan klausul force majeure",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "mining-contract-3",
      "title": "Perizinan pertambangan dan dokumen lingkungan yang relevan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Kontrak pasokan",
    "Keputusan gubernur atau otoritas",
    "Izin tambang",
    "Dokumen lingkungan",
    "Pemberitahuan force majeure",
    "Bukti mitigasi"
  ],
  "institutions": [
    "Para pihak",
    "Mediator",
    "Lembaga arbitrase",
    "Pengadilan Negeri",
    "Otoritas pertambangan"
  ],
  "stagePlan": [
    {
      "title": "Penghentian suplai",
      "description": "Mencatat prestasi yang gagal, periode, dan dampak bisnis.",
      "actor": "Pemasok dan pembeli",
      "institution": "Unit kontrak"
    },
    {
      "title": "Klarifikasi bukti dan dokumen",
      "description": "Mengumpulkan kontrak, keputusan pemerintah, izin, dan korespondensi.",
      "actor": "Tim hukum",
      "institution": "Para pihak"
    },
    {
      "title": "Identifikasi alasan penutupan",
      "description": "Menguji penyebab, waktu kejadian, dan keterkaitannya dengan kewajiban pemasok.",
      "actor": "Tim teknis dan hukum",
      "institution": "Perusahaan"
    },
    {
      "title": "Analisis force majeure versus kelalaian",
      "description": "Menilai kendali, prediktabilitas, kesalahan, pemberitahuan, dan mitigasi.",
      "actor": "Para pihak atau ahli",
      "institution": "Forum sengketa"
    }
  ],
  "decisionQuestion": "Apakah keadaan ini termasuk force majeure?",
  "decisionOptions": [
    {
      "id": "force-majeure",
      "label": "Ya, force majeure",
      "description": "Kebijakan berlaku umum dan tidak ada kesalahan pemasok.",
      "consequence": "Kewajiban dapat ditangguhkan atau disesuaikan, dengan kewajiban mencari alternatif yang wajar.",
      "result": "Kontrak dipulihkan atau disesuaikan tanpa ganti rugi yang tidak proporsional."
    },
    {
      "id": "kelalaian",
      "label": "Tidak, kelalaian",
      "description": "Pemasok gagal memenuhi izin, pemberitahuan, atau mitigasi.",
      "consequence": "Pembeli dapat menuntut ganti rugi, pemenuhan prestasi, atau pemutusan sesuai kontrak.",
      "result": "Tanggung jawab pemasok ditetapkan melalui negosiasi atau proses formal."
    }
  ],
  "risks": [
    "Salah klasifikasi force majeure",
    "Pemutusan kontrak sepihak",
    "Gangguan rantai pasok"
  ],
  "alternatives": [
    {
      "name": "Renegosiasi kontrak",
      "description": "Penyesuaian volume, jadwal, atau sumber pasokan.",
      "advantages": [
        "Menjaga bisnis"
      ],
      "limitations": [
        "Memerlukan kepercayaan"
      ]
    },
    {
      "name": "Litigasi atau arbitrase",
      "description": "Penetapan tanggung jawab formal.",
      "advantages": [
        "Putusan mengikat"
      ],
      "limitations": [
        "Biaya tinggi"
      ]
    }
  ],
  "recommendations": [
    "Periksa klausul pemberitahuan",
    "Uji hubungan kausal",
    "Dokumentasikan mitigasi",
    "Hindari pemutusan sepihak tanpa prosedur"
  ],
  "publicationStatus": "published",
  "contributor": "Endi Yusuf M.",
  "visualizationImage": "/case-visuals/force-majeure-kontrak-tambang.webp",
  "featured": false
});

export default case07;
