import { buildLegalCase } from "@/lib/build-legal-case";

const case21 = buildLegalCase({
  "id": "ALF-021",
  "number": 21,
  "slug": "jaminan-tanggung-renteng-pembiayaan-kelompok",
  "title": "Jaminan Tanggung Renteng dalam Pembiayaan Kelompok",
  "category": "Perlindungan Konsumen dan Pembiayaan",
  "summary": "Simulasi penyelesaian tunggakan anggota kelompok dengan klausul tanggung renteng, hak regres, restrukturisasi, mediasi, arbitrase, dan litigasi secara adil serta proporsional.",
  "facts": [
    "Seorang anggota tidak membayar angsuran sesuai jadwal.",
    "Kreditur atau anggota kelompok melaporkan masalah kepada pengurus kelompok.",
    "Kemampuan ekonomi, itikad baik, dan riwayat pembayaran perlu dievaluasi.",
    "Klausul tanggung renteng harus jelas, transparan, dan dipahami semua anggota."
  ],
  "parties": [
    {
      "name": "Anggota menunggak",
      "role": "Debitur utama",
      "rights": [
        "Restrukturisasi dan perlakuan adil"
      ],
      "obligations": [
        "Membayar sesuai kesepakatan"
      ]
    },
    {
      "name": "Anggota kelompok lain",
      "role": "Penanggung bersama",
      "rights": [
        "Informasi dan hak regres"
      ],
      "obligations": [
        "Memenuhi kewajiban sesuai klausul sah"
      ]
    },
    {
      "name": "Lembaga pembiayaan",
      "role": "Kreditur",
      "rights": [
        "Menerima pelunasan"
      ],
      "obligations": [
        "Menagih secara patut dan transparan"
      ]
    },
    {
      "name": "Pengurus kelompok",
      "role": "Koordinator internal",
      "rights": [
        "Memfasilitasi penyelesaian"
      ],
      "obligations": [
        "Menjaga dokumentasi"
      ]
    }
  ],
  "legalIssues": [
    "Apakah klausul tanggung renteng sah dan dipahami?",
    "Bagaimana hak regres anggota?",
    "Apakah restrukturisasi lebih proporsional daripada litigasi?"
  ],
  "complexity": "Menengah",
  "legalBases": [
    {
      "id": "joint-liability-1",
      "title": "Kitab Undang-Undang Hukum Perdata",
      "provisions": [
        "Pasal 1320",
        "Pasal 1338",
        "Pasal 1243"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "joint-liability-2",
      "title": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
      "provisions": [
        "Pasal 28D ayat (1)"
      ],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "joint-liability-3",
      "title": "Undang-Undang Nomor 30 Tahun 1999 tentang Arbitrase dan Alternatif Penyelesaian Sengketa",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "joint-liability-4",
      "title": "Perjanjian pembiayaan kelompok dan klausul tanggung renteng",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Perjanjian pembiayaan",
    "Jadwal angsuran",
    "Riwayat pembayaran",
    "Notulen kelompok",
    "Surat pemberitahuan",
    "Dokumen restrukturisasi"
  ],
  "institutions": [
    "Lembaga pembiayaan",
    "Kelompok debitur",
    "Mediator",
    "Lembaga arbitrase",
    "Pengadilan"
  ],
  "stagePlan": [
    {
      "title": "Terjadi tunggakan",
      "description": "Mencatat nilai, jangka waktu, dan alasan keterlambatan.",
      "actor": "Anggota dan kreditur",
      "institution": "Kelompok pembiayaan"
    },
    {
      "title": "Pengaduan atau pemberitahuan",
      "description": "Memberitahukan masalah secara tertulis dan patut.",
      "actor": "Kreditur atau anggota",
      "institution": "Pengurus kelompok"
    },
    {
      "title": "Klarifikasi awal",
      "description": "Mengumpulkan keterangan dan bukti pembayaran.",
      "actor": "Pengurus kelompok",
      "institution": "Kelompok"
    },
    {
      "title": "Penyelesaian internal",
      "description": "Melakukan musyawarah awal tanpa intimidasi.",
      "actor": "Para anggota",
      "institution": "Kelompok"
    },
    {
      "title": "Evaluasi kemampuan dan itikad",
      "description": "Menilai kemampuan ekonomi, itikad, dan opsi restrukturisasi.",
      "actor": "Kreditur dan mediator",
      "institution": "Lembaga pembiayaan"
    },
    {
      "title": "Menentukan jalur penyelesaian",
      "description": "Memilih mediasi atau proses formal sesuai kompleksitas.",
      "actor": "Para pihak",
      "institution": "Mediator atau forum"
    }
  ],
  "decisionQuestion": "Apakah sengketa dapat diselesaikan melalui mediasi sebagai pilihan utama?",
  "decisionOptions": [
    {
      "id": "mediasi",
      "label": "Ya, mediasi",
      "description": "Para pihak bersedia dan tidak ada unsur pidana.",
      "consequence": "Disusun skema pembayaran, restrukturisasi, hak regres, dan kesepakatan tertulis.",
      "result": "Kesepakatan damai yang mengikat dan hubungan kelompok terjaga."
    },
    {
      "id": "formal",
      "label": "Tidak, proses formal",
      "description": "Mediasi gagal atau diperlukan putusan mengikat.",
      "consequence": "Ditempuh restrukturisasi formal, arbitrase bila diperjanjikan, atau litigasi.",
      "result": "Putusan dapat dieksekusi dan kewajiban ditetapkan."
    }
  ],
  "risks": [
    "Tekanan sosial terhadap anggota",
    "Klausul tidak transparan",
    "Penagihan tidak patut",
    "Konflik kelompok"
  ],
  "alternatives": [
    {
      "name": "Mediasi",
      "description": "Solusi win-win dan restrukturisasi.",
      "advantages": [
        "Cepat",
        "Murah"
      ],
      "limitations": [
        "Membutuhkan kesediaan"
      ]
    },
    {
      "name": "Arbitrase atau litigasi",
      "description": "Penyelesaian formal.",
      "advantages": [
        "Mengikat"
      ],
      "limitations": [
        "Dapat merusak hubungan kelompok"
      ]
    }
  ],
  "recommendations": [
    "Jelaskan klausul sebelum penandatanganan",
    "Atur hak regres",
    "Lakukan monitoring dan pembinaan",
    "Hindari penagihan yang mempermalukan"
  ],
  "publicationStatus": "published",
  "contributor": "Khabib Asnawi",
  "visualizationImage": "/case-visuals/jaminan-tanggung-renteng-pembiayaan-kelompok.webp",
  "featured": false
});

export default case21;
