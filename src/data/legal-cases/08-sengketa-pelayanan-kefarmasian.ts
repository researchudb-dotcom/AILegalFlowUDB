import { buildLegalCase } from "@/lib/build-legal-case";

const case08 = buildLegalCase({
  "id": "ALF-008",
  "number": 8,
  "slug": "sengketa-pelayanan-kefarmasian",
  "title": "Sengketa Pelayanan Kefarmasian di Apotek",
  "category": "Hukum Kesehatan",
  "summary": "Simulasi penanganan dugaan kesalahan penyerahan obat, reaksi obat, keluhan pasien, atau selisih pencatatan dengan menekankan dokumentasi standar pelayanan kefarmasian.",
  "facts": [
    "Dugaan ketidaksesuaian dapat berupa salah penyerahan obat, reaksi tidak dikehendaki, atau selisih persediaan.",
    "Pengaduan berasal dari pasien atau temuan pengawasan internal.",
    "Dokumen resep, kartu stok, PIO/PTO, konseling, dan sistem informasi harus ditelusuri.",
    "Kelalaian tidak cukup dibuktikan hanya dengan kekosongan dokumen; hubungan kausal perlu dinilai."
  ],
  "parties": [
    {
      "name": "Apoteker",
      "role": "Penanggung jawab pelayanan",
      "rights": [
        "Perlindungan hukum berbasis bukti"
      ],
      "obligations": [
        "Menjamin pelayanan sesuai standar"
      ]
    },
    {
      "name": "Tenaga teknis kefarmasian",
      "role": "Pelaksana pelayanan",
      "rights": [
        "Mendapat supervisi"
      ],
      "obligations": [
        "Mencatat dan menyerahkan obat secara benar"
      ]
    },
    {
      "name": "Pasien",
      "role": "Penerima layanan",
      "rights": [
        "Informasi, keselamatan, dan ganti rugi bila terbukti"
      ],
      "obligations": [
        "Memberikan informasi penggunaan obat"
      ]
    },
    {
      "name": "Sarana apotek",
      "role": "Penyelenggara",
      "rights": [
        "Melakukan pengawasan internal"
      ],
      "obligations": [
        "Menjamin sistem dan SOP"
      ]
    }
  ],
  "legalIssues": [
    "Apakah standar pelayanan dipatuhi?",
    "Siapa yang bertanggung jawab?",
    "Apakah terdapat hubungan kausal dengan kerugian pasien?"
  ],
  "complexity": "Tinggi",
  "legalBases": [
    {
      "id": "pharmacy-1",
      "title": "Peraturan Menteri Kesehatan Nomor 73 Tahun 2016 tentang Standar Pelayanan Kefarmasian di Apotek",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "pharmacy-2",
      "title": "Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    },
    {
      "id": "pharmacy-3",
      "title": "Undang-Undang Nomor 8 Tahun 1999 tentang Perlindungan Konsumen",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi"
    }
  ],
  "documents": [
    "Resep",
    "Kartu stok",
    "Dokumentasi PIO/PTO",
    "Rekam konseling",
    "Log sistem informasi apotek",
    "SOP internal"
  ],
  "institutions": [
    "Apotek",
    "Organisasi profesi",
    "Dinas Kesehatan",
    "Pengadilan",
    "Badan penyelesaian sengketa konsumen bila relevan"
  ],
  "stagePlan": [
    {
      "title": "Timbul dugaan ketidaksesuaian",
      "description": "Mencatat obat, resep, waktu, petugas, dan dampak pada pasien.",
      "actor": "Pasien atau apotek",
      "institution": "Apotek"
    },
    {
      "title": "Pengaduan atau temuan internal",
      "description": "Meregistrasi aduan dan mengamankan bukti.",
      "actor": "Pasien atau auditor",
      "institution": "Apotek"
    },
    {
      "title": "Klarifikasi dan penelusuran dokumen",
      "description": "Menelusuri resep, stok, konseling, dan audit trail.",
      "actor": "Tim internal",
      "institution": "Apotek"
    },
    {
      "title": "Uji kepatuhan standar dan SOP",
      "description": "Membandingkan pelayanan dengan standar profesi dan SOP.",
      "actor": "Apoteker penanggung jawab",
      "institution": "Apotek"
    },
    {
      "title": "Pemetaan pihak dan unsur kelalaian",
      "description": "Menguji kewajiban, pelanggaran, kerugian, dan hubungan kausal.",
      "actor": "Tim etik dan hukum",
      "institution": "Organisasi profesi atau instansi"
    }
  ],
  "decisionQuestion": "Apakah kepatuhan terhadap standar dapat dibuktikan melalui dokumentasi?",
  "decisionOptions": [
    {
      "id": "terbukti-patuh",
      "label": "Ya, kepatuhan terbukti",
      "description": "Dokumen lengkap, sistem dapat ditelusuri, dan pelayanan sesuai standar.",
      "consequence": "Sengketa dapat diselesaikan internal dengan klarifikasi, koreksi SOP, dan pemulihan komunikasi.",
      "result": "Perlindungan preventif bekerja dan hak pasien tetap dipenuhi."
    },
    {
      "id": "bukti-lemah",
      "label": "Tidak, bukti lemah",
      "description": "Dokumentasi tidak memadai atau terdapat indikasi pelanggaran.",
      "consequence": "Dilanjutkan ke pemeriksaan etik, perdata, administrasi, atau forum formal.",
      "result": "Forum berwenang menetapkan tanggung jawab dan kewajiban pembenahan sistem."
    }
  ],
  "risks": [
    "Kesalahan obat",
    "Rekam pelayanan tidak lengkap",
    "Sanksi profesi atau administrasi",
    "Kerugian pasien"
  ],
  "alternatives": [
    {
      "name": "Penyelesaian internal",
      "description": "Klarifikasi dan koreksi sistem.",
      "advantages": [
        "Cepat",
        "Mendorong pencegahan"
      ],
      "limitations": [
        "Tidak cukup untuk kerugian berat"
      ]
    },
    {
      "name": "Forum formal",
      "description": "Etik, perdata, administrasi, atau pidana sesuai unsur.",
      "advantages": [
        "Akuntabilitas"
      ],
      "limitations": [
        "Proses lebih kompleks"
      ]
    }
  ],
  "recommendations": [
    "Perkuat audit trail",
    "Pisahkan reaksi idiosinkratik dari kesalahan pelayanan",
    "Lakukan stock opname dan supervisi",
    "Pastikan informed communication kepada pasien"
  ],
  "publicationStatus": "published",
  "contributor": "Wahyudi Rizki Mahendra",
  "visualizationImage": "/case-visuals/sengketa-pelayanan-kefarmasian.webp",
  "featured": false
});

export default case08;
