import { buildLegalCase } from "@/lib/build-legal-case";

const case06 = buildLegalCase({
  "id": "ALF-006",
  "number": 6,
  "slug": "sewa-tanah-kas-desa",
  "title": "Sengketa Sewa Tanah Kas Desa yang Melampaui Masa Jabatan Kepala Desa",
  "category": "BUM Desa dan Pemerintahan Desa",
  "summary": "Simulasi pemeriksaan kewenangan kepala desa dalam perjanjian sewa tanah kas desa, keabsahan masa sewa, perlindungan aset desa, dan penyelesaian melalui musyawarah atau proses formal.",
  "facts": [
    "Perjanjian sewa tanah kas desa dibuat dengan jangka waktu melampaui masa jabatan kepala desa.",
    "Pemerintah desa, penyewa, BPD, atau masyarakat dapat mengajukan keberatan.",
    "Keabsahan bergantung pada kewenangan, persetujuan, prosedur, dan aturan pengelolaan aset desa.",
    "Risiko mencakup pembatalan perjanjian, sengketa perdata, pelanggaran administrasi, atau pidana bila ada penyalahgunaan."
  ],
  "parties": [
    {
      "name": "Pemerintah Desa",
      "role": "Pemilik atau pengelola aset desa",
      "rights": [
        "Melindungi aset desa"
      ],
      "obligations": [
        "Mematuhi prosedur pengelolaan aset"
      ]
    },
    {
      "name": "Kepala Desa",
      "role": "Pejabat yang menandatangani perjanjian",
      "rights": [
        "Memberikan penjelasan"
      ],
      "obligations": [
        "Bertindak dalam batas kewenangan"
      ]
    },
    {
      "name": "Penyewa",
      "role": "Pihak dalam kontrak",
      "rights": [
        "Kepastian masa sewa dan perlindungan itikad baik"
      ],
      "obligations": [
        "Membayar dan memanfaatkan sesuai perjanjian"
      ]
    },
    {
      "name": "BPD dan masyarakat",
      "role": "Pengawas sosial dan kelembagaan",
      "rights": [
        "Mengajukan keberatan"
      ],
      "obligations": [
        "Mendukung penyelesaian tertib"
      ]
    }
  ],
  "legalIssues": [
    "Apakah kepala desa melampaui kewenangan?",
    "Apakah perjanjian dapat diteruskan, diubah, atau dibatalkan?",
    "Bagaimana melindungi penyewa beritikad baik dan aset desa?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "village-lease-1",
      "title": "Undang-Undang Nomor 6 Tahun 2014 tentang Desa beserta perubahannya",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "village-lease-2",
      "title": "Peraturan Menteri Dalam Negeri Nomor 1 Tahun 2016 tentang Pengelolaan Aset Desa",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "village-lease-3",
      "title": "Kitab Undang-Undang Hukum Perdata",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "village-lease-4",
      "title": "Peraturan Desa dan keputusan BPD terkait",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Perlu disesuaikan dengan desa yang menjadi objek kasus."
    }
  ],
  "documents": [
    "Perjanjian sewa",
    "Keputusan Kepala Desa",
    "Persetujuan BPD",
    "Peraturan Desa",
    "Bukti pembayaran",
    "Dokumen aset desa"
  ],
  "institutions": [
    "Pemerintah Desa",
    "BPD",
    "Camat",
    "Pemerintah Kabupaten",
    "Pengadilan Negeri",
    "Aparat penegak hukum bila relevan"
  ],
  "stagePlan": [
    {
      "title": "Terjadi sengketa",
      "description": "Mencatat jangka waktu sewa, objek, nilai, dan pihak penandatangan.",
      "actor": "Pemerintah Desa dan penyewa",
      "institution": "Desa"
    },
    {
      "title": "Pengaduan atau keberatan",
      "description": "Menerima keberatan dari pemerintah desa, penyewa, BPD, atau masyarakat.",
      "actor": "Pelapor",
      "institution": "Pemerintah Desa"
    },
    {
      "title": "Klarifikasi dan pemeriksaan dokumen",
      "description": "Memeriksa perjanjian, keputusan, persetujuan, dan dasar pengelolaan aset.",
      "actor": "Tim pemeriksa",
      "institution": "Pemerintah Desa atau kecamatan"
    },
    {
      "title": "Analisis kewenangan",
      "description": "Menilai apakah kepala desa bertindak dalam batas kewenangan.",
      "actor": "Bagian hukum",
      "institution": "Pemerintah Kabupaten"
    },
    {
      "title": "Identifikasi akibat hukum",
      "description": "Menentukan kemungkinan wanprestasi, pembatalan, sanksi administratif, atau pidana.",
      "actor": "Tim hukum",
      "institution": "Instansi berwenang"
    }
  ],
  "decisionQuestion": "Apakah sengketa dapat diselesaikan melalui musyawarah atau mediasi?",
  "decisionOptions": [
    {
      "id": "musyawarah",
      "label": "Ya, musyawarah",
      "description": "Para pihak bersedia mencari penyesuaian yang sah.",
      "consequence": "Dilakukan renegosiasi masa sewa, addendum, pengakhiran sukarela, atau kompensasi.",
      "result": "Kesepakatan tertulis yang melindungi aset desa dan penyewa beritikad baik."
    },
    {
      "id": "formal",
      "label": "Tidak, jalur formal",
      "description": "Tidak tercapai kesepakatan atau terdapat pelanggaran serius.",
      "consequence": "Ditempuh gugatan perdata, proses administrasi, ganti rugi, atau pidana jika terdapat unsur.",
      "result": "Status perjanjian dan tanggung jawab diputus oleh pejabat atau pengadilan."
    }
  ],
  "risks": [
    "Hilangnya manfaat ekonomi aset desa",
    "Ketidakpastian hak penyewa",
    "Penyalahgunaan kewenangan"
  ],
  "alternatives": [
    {
      "name": "Musyawarah dan mediasi",
      "description": "Penyesuaian perjanjian melalui fasilitasi pemerintah daerah.",
      "advantages": [
        "Cepat",
        "Menjaga hubungan"
      ],
      "limitations": [
        "Tidak selalu menghasilkan kesepakatan"
      ]
    },
    {
      "name": "Litigasi atau proses administrasi",
      "description": "Pengujian kewenangan dan keabsahan kontrak.",
      "advantages": [
        "Memberi kepastian"
      ],
      "limitations": [
        "Proses panjang"
      ]
    }
  ],
  "recommendations": [
    "Audit dasar kewenangan sebelum penandatanganan",
    "Libatkan BPD sesuai ketentuan",
    "Gunakan addendum untuk koreksi",
    "Utamakan perlindungan aset desa dan pihak beritikad baik"
  ],
  "publicationStatus": "published",
  "contributor": "Aris Carmadi",
  "visualizationImage": "/case-visuals/sewa-tanah-kas-desa.webp",
  "featured": false
});

export default case06;
