import { buildLegalCase } from "@/lib/build-legal-case";

const case01 = buildLegalCase({
  "id": "ALF-001",
  "number": 1,
  "slug": "perlindungan-hukum-guru",
  "title": "Penegakan Kedisiplinan Siswa dan Perlindungan Hukum Guru",
  "category": "Hukum Pendidikan",
  "summary": "Simulasi penanganan pengaduan atas tindakan disiplin guru dengan mengutamakan klarifikasi, pemeriksaan etik, perlindungan anak, dan penyelesaian restoratif yang proporsional.",
  "facts": [
    "Guru melakukan tindakan penegakan disiplin yang dipersepsikan melanggar hak siswa.",
    "Orang tua atau wali menyampaikan pengaduan kepada sekolah atau instansi berwenang.",
    "Sekolah perlu membedakan tindakan edukatif, pelanggaran etik, sengketa perdata, dan dugaan tindak pidana.",
    "Dokumen tata tertib, SOP, keterangan para pihak, dan rekaman kejadian menjadi dasar pemeriksaan."
  ],
  "parties": [
    {
      "name": "Guru",
      "role": "Pendidik yang melakukan tindakan disiplin",
      "rights": [
        "Didampingi dan memperoleh perlindungan hukum"
      ],
      "obligations": [
        "Mematuhi kode etik, SOP, dan prinsip perlindungan anak"
      ]
    },
    {
      "name": "Siswa",
      "role": "Penerima layanan pendidikan",
      "rights": [
        "Perlindungan, didengar, dan diperlakukan secara proporsional"
      ],
      "obligations": [
        "Memberikan keterangan secara jujur"
      ]
    },
    {
      "name": "Orang tua atau wali",
      "role": "Pelapor dan pendamping siswa",
      "rights": [
        "Mengajukan keberatan dan memperoleh informasi"
      ],
      "obligations": [
        "Menjaga proses penyelesaian yang beritikad baik"
      ]
    },
    {
      "name": "Sekolah dan Dinas Pendidikan",
      "role": "Pemeriksa awal dan pembina",
      "rights": [
        "Melakukan klarifikasi"
      ],
      "obligations": [
        "Menjamin pemeriksaan objektif dan terdokumentasi"
      ]
    }
  ],
  "legalIssues": [
    "Apakah tindakan guru merupakan tindakan edukatif yang proporsional atau pelanggaran hukum?",
    "Apakah perkara layak diselesaikan melalui restorative justice pendidikan?",
    "Bagaimana memastikan perlindungan hak siswa dan hak guru secara seimbang?"
  ],
  "complexity": "Menengah",
  "legalBases": [
    {
      "id": "edu-1",
      "title": "Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen",
      "provisions": [
        "Pasal 39"
      ],
      "verificationStatus": "perlu-verifikasi",
      "note": "Rujukan utama pada visualisasi mahasiswa."
    },
    {
      "id": "edu-2",
      "title": "Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Perlu pemeriksaan pasal yang relevan dengan hak peserta didik dan kewajiban pendidik."
    },
    {
      "id": "edu-3",
      "title": "Peraturan internal sekolah, tata tertib, SOP, dan kode etik profesi",
      "provisions": [],
      "verificationStatus": "perlu-verifikasi",
      "note": "Harus disesuaikan dengan dokumen sekolah yang berlaku."
    }
  ],
  "documents": [
    "Tata tertib sekolah",
    "SOP penanganan disiplin",
    "Buku pelanggaran siswa",
    "Berita acara klarifikasi",
    "Dokumentasi kejadian"
  ],
  "institutions": [
    "Sekolah",
    "Dinas Pendidikan",
    "Organisasi profesi guru",
    "Aparat penegak hukum bila terdapat unsur pidana"
  ],
  "stagePlan": [
    {
      "title": "Dugaan kasus dalam penegakan disiplin",
      "description": "Mencatat peristiwa, waktu, lokasi, tindakan guru, dan dampak pada siswa.",
      "actor": "Guru, siswa, dan saksi",
      "institution": "Sekolah"
    },
    {
      "title": "Pengaduan atau laporan orang tua",
      "description": "Menerima pengaduan melalui kanal resmi dan memberikan nomor registrasi.",
      "actor": "Orang tua atau wali",
      "institution": "Sekolah atau Dinas Pendidikan"
    },
    {
      "title": "Klarifikasi awal dan pengumpulan dokumen",
      "description": "Memeriksa keterangan guru, siswa, orang tua, saksi, tata tertib, dan SOP.",
      "actor": "Tim pemeriksa",
      "institution": "Sekolah"
    },
    {
      "title": "Pemeriksaan etik dan disiplin",
      "description": "Menilai kesesuaian tindakan dengan kode etik, standar profesi, dan proporsionalitas.",
      "actor": "Tim etik atau organisasi profesi",
      "institution": "Sekolah dan organisasi profesi"
    },
    {
      "title": "Identifikasi ranah pertanggungjawaban",
      "description": "Menentukan apakah perkara berupa disiplin internal, etik, perdata, atau pidana.",
      "actor": "Tim hukum",
      "institution": "Sekolah atau instansi berwenang"
    },
    {
      "title": "Apakah perkara layak diselesaikan melalui restorative justice pendidikan?",
      "description": "Uji kesukarelaan, kepentingan terbaik bagi anak, pemulihan, dan tidak adanya tindak pidana berat.",
      "actor": "Para pihak dan mediator",
      "institution": "Sekolah atau fasilitator"
    }
  ],
  "decisionQuestion": "Apakah perkara layak diselesaikan melalui restorative justice pendidikan?",
  "decisionOptions": [
    {
      "id": "ya-restoratif",
      "label": "Ya, jalur restoratif",
      "description": "Para pihak bersedia berdialog dan kerugian dapat dipulihkan.",
      "consequence": "Dilakukan mediasi, permintaan maaf, pemulihan hubungan, serta pembinaan karakter.",
      "result": "Perdamaian, pemulihan hak, dan perlindungan hukum yang proporsional."
    },
    {
      "id": "tidak-formal",
      "label": "Tidak, jalur formal",
      "description": "Terdapat unsur berat, ketidaksepakatan, atau kebutuhan pemeriksaan formal.",
      "consequence": "Perkara diteruskan ke pemeriksaan dinas, organisasi profesi, perdata, atau pidana sesuai kewenangan.",
      "result": "Putusan atau keputusan formal disertai pemulihan hak para pihak."
    }
  ],
  "risks": [
    "Kriminalisasi tindakan edukatif tanpa pemeriksaan proporsional",
    "Pelanggaran hak anak",
    "Konflik berkepanjangan antara sekolah dan orang tua"
  ],
  "alternatives": [
    {
      "name": "Restorative justice pendidikan",
      "description": "Dialog terstruktur untuk memulihkan hubungan dan mencegah pengulangan.",
      "advantages": [
        "Cepat",
        "Berorientasi pemulihan",
        "Menjaga lingkungan belajar"
      ],
      "limitations": [
        "Tidak tepat untuk tindak pidana berat"
      ]
    },
    {
      "name": "Proses hukum formal",
      "description": "Pemeriksaan oleh instansi atau pengadilan sesuai ranah perkara.",
      "advantages": [
        "Memberi putusan mengikat",
        "Menjamin prosedur pembuktian"
      ],
      "limitations": [
        "Lebih lama dan berpotensi memperuncing konflik"
      ]
    }
  ],
  "recommendations": [
    "Utamakan klarifikasi internal sebelum eskalasi",
    "Pastikan pendampingan guru dan siswa",
    "Dokumentasikan setiap tindakan dan keputusan",
    "Gunakan prinsip kepentingan terbaik bagi anak"
  ],
  "publicationStatus": "published",
  "contributor": "Six Hastuti Ariasati",
  "visualizationImage": "/case-visuals/perlindungan-hukum-guru.webp",
  "featured": true
});

export default case01;
