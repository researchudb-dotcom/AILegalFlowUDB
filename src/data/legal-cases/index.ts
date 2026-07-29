import case01 from "@/data/legal-cases/01-perlindungan-hukum-guru";
import case02 from "@/data/legal-cases/02-wanprestasi-kemitraan-jasa-boga-mbg";
import case03 from "@/data/legal-cases/03-pertanggungjawaban-pengelola-bum-desa";
import case04 from "@/data/legal-cases/04-pelaporan-pajak-transaksi-ota";
import case05 from "@/data/legal-cases/05-wanprestasi-jasa-konstruksi";
import case06 from "@/data/legal-cases/06-sewa-tanah-kas-desa";
import case07 from "@/data/legal-cases/07-force-majeure-kontrak-tambang";
import case08 from "@/data/legal-cases/08-sengketa-pelayanan-kefarmasian";
import case09 from "@/data/legal-cases/09-kebaharuan-hukum-pemilu";
import case10 from "@/data/legal-cases/10-sengketa-hpp-kredit-pph-23";
import case11 from "@/data/legal-cases/11-tindak-pidana-perpajakan-dermawati-turnip";
import case12 from "@/data/legal-cases/12-perlindungan-data-rekam-medis-elektronik";
import case13 from "@/data/legal-cases/13-kekeliruan-pengkreditan-pajak-masukan";
import case14 from "@/data/legal-cases/14-malpraktik-medis-informed-consent";
import case15 from "@/data/legal-cases/15-kematian-bayi-krisis-media-sosial";
import case16 from "@/data/legal-cases/16-keterlambatan-penyetoran-ppn";
import case17 from "@/data/legal-cases/17-kriminalisasi-tenaga-kesehatan";
import case18 from "@/data/legal-cases/18-pemalsuan-surat-sakit-telemedicine";
import case19 from "@/data/legal-cases/19-hak-cipta-karya-berbantuan-ai";
import case20 from "@/data/legal-cases/20-pencalonan-legislatif-perangkat-desa";
import case21 from "@/data/legal-cases/21-jaminan-tanggung-renteng-pembiayaan-kelompok";
import case22 from "@/data/legal-cases/22-wanprestasi-konsumen-lembaga-pembiayaan";
import case23 from "@/data/legal-cases/23-implementasi-program-sembako";
import case24 from "@/data/legal-cases/24-gangguan-sistem-oss-rba";

export const legalCases = [case01, case02, case03, case04, case05, case06, case07, case08, case09, case10, case11, case12, case13, case14, case15, case16, case17, case18, case19, case20, case21, case22, case23, case24].sort((a, b) => a.number - b.number);

export type { LegalCase } from "@/lib/legal-case-schema";
