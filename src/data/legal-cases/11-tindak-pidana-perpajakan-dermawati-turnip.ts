import { buildLegalCase } from "@/lib/build-legal-case";

const case11 = buildLegalCase({
  "id": "ALF-011",
  "number": 11,
  "slug": "tindak-pidana-perpajakan-dermawati-turnip",
  "title": "Tindak Pidana Perpajakan dalam Perkara Dermawati Turnip",
  "category": "Hukum Perpajakan",
  "summary": "Simulasi analisis pertanggungjawaban pidana direktur badan usaha karena tidak menyampaikan SPT Tahunan PPh Badan dan menimbulkan kerugian pada pendapatan negara.",
  "facts": [
    "Dermawati Turnip bertindak sebagai Direktur CV Lorin Jaya Prima.",
    "SPT Tahunan PPh Badan tahun pajak 2011 sampai 2014 tidak disampaikan.",
    "Kerugian negara dalam visualisasi disebut sekitar Rp6,6 miliar.",
    "Putusan menjatuhkan pidana penjara dua tahun dan denda dua kali pajak terutang."
  ],
  "parties": [
    {
      "name": "Direktur perusahaan",
      "role": "Terdakwa dan pengurus badan usaha",
      "rights": [
        "Mendapat pembelaan dan peradilan yang adil"
      ],
      "obligations": [
        "Menjamin kepatuhan perpajakan badan"
      ]
    },
    {
      "name": "Perusahaan",
      "role": "Wajib pajak badan",
      "rights": [
        "Menjalankan kegiatan usaha"
      ],
      "obligations": [
        "Menyampaikan SPT dan membayar pajak"
      ]
    },
    {
      "name": "Direktorat Jenderal Pajak",
      "role": "Penyidik atau otoritas pajak",
      "rights": [
        "Melakukan pemeriksaan dan penegakan"
      ],
      "obligations": [
        "Memenuhi prosedur pembuktian"
      ]
    },
    {
      "name": "Pengadilan Negeri",
      "role": "Forum pidana",
      "rights": [
        "Memeriksa dan memutus"
      ],
      "obligations": [
        "Menjamin due process"
      ]
    }
  ],
  "legalIssues": [
    "Apakah unsur sengaja tidak menyampaikan SPT terpenuhi?",
    "Dapatkah direktur dimintai pertanggungjawaban pidana?",
    "Apakah penyelesaian administratif masih dimungkinkan?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "taxcrime-1",
      "title": "Undang-Undang Nomor 6 Tahun 1983 tentang Ketentuan Umum dan Tata Cara Perpajakan beserta perubahannya",
      "provisions": [
        "Pasal 3",
        "Pasal 39 ayat (1) huruf c"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "taxcrime-2",
      "title": "Undang-Undang Nomor 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "taxcrime-3",
      "title": "Putusan Pengadilan Negeri Medan Nomor 1770/Pid.Sus/2023/PN Mdn",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "taxcrime-4",
      "title": "Doktrin pertanggungjawaban pidana pengurus badan usaha",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "SPT Tahunan",
    "Pembukuan perusahaan",
    "Surat pemeriksaan",
    "Bukti transaksi",
    "Putusan pengadilan",
    "Dokumen jabatan direktur"
  ],
  "institutions": [
    "Direktorat Jenderal Pajak",
    "Kejaksaan",
    "Pengadilan Negeri"
  ],
  "stagePlan": [
    {
      "title": "Identifikasi kedudukan pengurus",
      "description": "Menentukan kewenangan direktur dalam kepatuhan pajak badan.",
      "actor": "Penyidik dan perusahaan",
      "institution": "DJP"
    },
    {
      "title": "Pemeriksaan kewajiban SPT",
      "description": "Menguji periode, batas waktu, dan status penyampaian SPT.",
      "actor": "Pemeriksa pajak",
      "institution": "DJP"
    },
    {
      "title": "Perhitungan kerugian pendapatan negara",
      "description": "Menentukan pajak terutang dan dampak fiskal.",
      "actor": "Ahli pajak",
      "institution": "DJP"
    },
    {
      "title": "Penilaian kegiatan dan transaksi perusahaan",
      "description": "Menguji apakah perusahaan aktif dan memiliki kemampuan memenuhi kewajiban.",
      "actor": "Penyidik",
      "institution": "Perusahaan"
    },
    {
      "title": "Analisis unsur pidana dan pertanggungjawaban pengurus",
      "description": "Menguji kesengajaan, peran, kendali, dan hubungan dengan kerugian negara.",
      "actor": "Penyidik, penuntut, dan hakim",
      "institution": "Peradilan"
    }
  ],
  "decisionQuestion": "Apakah unsur tindak pidana perpajakan dan tanggung jawab pidana direktur terpenuhi?",
  "decisionOptions": [
    {
      "id": "administratif",
      "label": "Belum, utamakan administratif",
      "description": "Unsur pidana belum cukup atau masih tersedia penyelesaian administratif sesuai hukum.",
      "consequence": "Dilakukan pemeriksaan, penagihan aktif, pembayaran, dan penguatan kepatuhan.",
      "result": "Kewajiban pajak dipulihkan tanpa mengabaikan ketentuan penegakan."
    },
    {
      "id": "pidana",
      "label": "Ya, proses pidana pajak",
      "description": "Unsur kesengajaan dan pertanggungjawaban pengurus terbukti.",
      "consequence": "Penyidikan, penuntutan, pidana penjara, dan denda dilaksanakan sesuai putusan.",
      "result": "Kepentingan fiskal terlindungi dan efek jera ditegakkan."
    }
  ],
  "risks": [
    "Kerugian pendapatan negara",
    "Pidana bagi pengurus",
    "Denda besar",
    "Reputasi perusahaan"
  ],
  "alternatives": [
    {
      "name": "Penegakan administratif",
      "description": "Pemeriksaan dan penagihan sebelum pidana bila dibenarkan hukum.",
      "advantages": [
        "Memulihkan penerimaan"
      ],
      "limitations": [
        "Tidak tepat jika unsur pidana kuat"
      ]
    },
    {
      "name": "Proses pidana pajak",
      "description": "Penegakan terhadap perbuatan sengaja.",
      "advantages": [
        "Efek jera"
      ],
      "limitations": [
        "Konsekuensi berat"
      ]
    }
  ],
  "recommendations": [
    "Pisahkan kelalaian administratif dan kesengajaan",
    "Pastikan audit peran direktur",
    "Hitung kerugian secara transparan",
    "Verifikasi status putusan sebelum publikasi"
  ],
  "publicationStatus": "review",
  "contributor": "Rahmat Arafat Nasution",
  "visualizationImage": "/case-visuals/tindak-pidana-perpajakan-dermawati-turnip.webp",
  "featured": false
});

export default case11;
