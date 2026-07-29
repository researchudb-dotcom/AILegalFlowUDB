import { buildLegalCase } from "@/lib/build-legal-case";

const case22 = buildLegalCase({
  "id": "ALF-022",
  "number": 22,
  "slug": "wanprestasi-konsumen-lembaga-pembiayaan",
  "title": "Wanprestasi Konsumen pada Lembaga Pembiayaan dan Eksekusi Jaminan",
  "category": "Perlindungan Konsumen dan Pembiayaan",
  "summary": "Simulasi penagihan dan eksekusi jaminan fidusia terhadap konsumen wanprestasi dengan menjaga hak konsumen, kesepakatan cidera janji, dan due process of law.",
  "facts": [
    "Konsumen terlambat atau gagal membayar angsuran.",
    "Lembaga pembiayaan memberikan somasi, penjadwalan ulang, atau restrukturisasi.",
    "Penagihan harus dilakukan tanpa ancaman, kekerasan, atau mempermalukan konsumen.",
    "Eksekusi fidusia perlu menilai sertifikat, kesepakatan cidera janji, dan penyerahan sukarela."
  ],
  "parties": [
    {
      "name": "Konsumen atau debitur",
      "role": "Penerima pembiayaan",
      "rights": [
        "Perlindungan konsumen dan restrukturisasi"
      ],
      "obligations": [
        "Membayar sesuai perjanjian"
      ]
    },
    {
      "name": "Lembaga pembiayaan",
      "role": "Kreditur dan pelaku usaha jasa keuangan",
      "rights": [
        "Menerima pembayaran atau eksekusi sah"
      ],
      "obligations": [
        "Menagih secara patut"
      ]
    },
    {
      "name": "Pihak penagih",
      "role": "Pelaksana penagihan",
      "rights": [
        "Bekerja sesuai mandat"
      ],
      "obligations": [
        "Mematuhi batas waktu, tempat, dan perilaku"
      ]
    },
    {
      "name": "Pengadilan atau BPSK",
      "role": "Forum sengketa",
      "rights": [
        "Memeriksa perkara"
      ],
      "obligations": [
        "Menjamin due process"
      ]
    }
  ],
  "legalIssues": [
    "Apakah cidera janji disepakati?",
    "Apakah penyerahan objek sukarela?",
    "Apakah penagihan dan eksekusi sesuai hukum?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "consumer-finance-1",
      "title": "Kitab Undang-Undang Hukum Perdata",
      "provisions": [
        "Pasal 1238",
        "Pasal 1243"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "consumer-finance-2",
      "title": "Undang-Undang Nomor 8 Tahun 1999 tentang Perlindungan Konsumen",
      "provisions": [
        "Pasal 4"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "consumer-finance-3",
      "title": "Undang-Undang Nomor 42 Tahun 1999 tentang Jaminan Fidusia",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "consumer-finance-4",
      "title": "Putusan Mahkamah Konstitusi Nomor 18/PUU-XVII/2019",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "consumer-finance-5",
      "title": "Putusan Mahkamah Konstitusi Nomor 2/PUU-XIX/2021",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "consumer-finance-6",
      "title": "Peraturan Otoritas Jasa Keuangan Nomor 22 Tahun 2023 tentang Pelindungan Konsumen dan Masyarakat di Sektor Jasa Keuangan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Perjanjian pembiayaan",
    "Sertifikat fidusia",
    "Jadwal pembayaran",
    "Somasi",
    "Rekaman penagihan",
    "Kesepakatan cidera janji",
    "Berita acara penyerahan"
  ],
  "institutions": [
    "Lembaga pembiayaan",
    "OJK",
    "LAPS SJK",
    "BPSK",
    "Pengadilan Negeri"
  ],
  "stagePlan": [
    {
      "title": "Terjadi wanprestasi konsumen",
      "description": "Mencatat keterlambatan dan saldo kewajiban.",
      "actor": "Konsumen dan kreditur",
      "institution": "Lembaga pembiayaan"
    },
    {
      "title": "Somasi dan penawaran penyelesaian",
      "description": "Memberi peringatan dan opsi restrukturisasi.",
      "actor": "Kreditur",
      "institution": "Lembaga pembiayaan"
    },
    {
      "title": "Penagihan sesuai ketentuan",
      "description": "Menjaga perilaku, waktu, tempat, dan dokumentasi.",
      "actor": "Petugas penagihan",
      "institution": "Lembaga pembiayaan"
    },
    {
      "title": "Pemeriksaan dasar eksekusi fidusia",
      "description": "Memeriksa sertifikat, cidera janji, dan kesukarelaan penyerahan.",
      "actor": "Tim hukum",
      "institution": "Lembaga pembiayaan"
    },
    {
      "title": "Identifikasi kedudukan ganda konsumen",
      "description": "Menilai hak sebagai debitur sekaligus konsumen jasa keuangan.",
      "actor": "Tim kepatuhan",
      "institution": "Lembaga pembiayaan"
    }
  ],
  "decisionQuestion": "Apakah cidera janji dan penyerahan objek jaminan disepakati secara sukarela?",
  "decisionOptions": [
    {
      "id": "sukarela",
      "label": "Ya, penyelesaian sukarela",
      "description": "Para pihak sepakat dan konsumen menyerahkan objek secara sukarela.",
      "consequence": "Dilakukan restrukturisasi, penyerahan, atau pelunasan dengan perhitungan transparan.",
      "result": "Perdamaian dan pemulihan hak konsumen serta kepastian kreditur."
    },
    {
      "id": "tidak-sukarela",
      "label": "Tidak, jalur formal",
      "description": "Cidera janji diperselisihkan atau objek tidak diserahkan sukarela.",
      "consequence": "Eksekusi dilakukan melalui putusan pengadilan dan sengketa dapat diajukan ke OJK, LAPS SJK, BPSK, atau pengadilan.",
      "result": "Putusan, ganti rugi, atau sanksi ditetapkan secara formal."
    }
  ],
  "risks": [
    "Penarikan paksa",
    "Kekerasan atau ancaman",
    "Sengketa nilai pelunasan",
    "Pelanggaran hak konsumen"
  ],
  "alternatives": [
    {
      "name": "Restrukturisasi dan perdamaian",
      "description": "Penjadwalan atau penyerahan sukarela.",
      "advantages": [
        "Cepat",
        "Menjaga hubungan"
      ],
      "limitations": [
        "Membutuhkan kesepakatan"
      ]
    },
    {
      "name": "Eksekusi melalui pengadilan",
      "description": "Due process untuk sengketa cidera janji.",
      "advantages": [
        "Lebih aman secara hukum"
      ],
      "limitations": [
        "Waktu lebih lama"
      ]
    }
  ],
  "recommendations": [
    "Dokumentasikan somasi",
    "Tawarkan restrukturisasi nyata",
    "Jangan melakukan penarikan paksa",
    "Hitung sisa kewajiban secara transparan"
  ],
  "publicationStatus": "published",
  "contributor": "R. Dasep Seno Aji",
  "visualizationImage": "/case-visuals/wanprestasi-konsumen-lembaga-pembiayaan.webp",
  "featured": false
});

export default case22;
