import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  FileSearch,
  GitBranch,
  GraduationCap,
  Landmark,
  PlayCircle,
  Scale,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { legalCases } from "@/data/legal-cases";
import { getCategories } from "@/lib/case-utils";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CaseCard } from "@/components/case-card";
import { SectionHeading } from "@/components/section-heading";

const steps = [
  {
    icon: FileSearch,
    title: "Pilih kasus",
    text: "Telusuri kategori dan baca ringkasan perkara yang ingin dipelajari.",
  },
  {
    icon: GitBranch,
    title: "Ikuti tahapan",
    text: "Pelajari aktor, dokumen, lembaga, dasar hukum, dan arah penyelesaian.",
  },
  {
    icon: CheckCircle2,
    title: "Ambil keputusan",
    text: "Pilih tindakan dan lihat konsekuensi serta hasil akhir simulasi.",
  },
];

export default function HomePage() {
  const categories = getCategories();
  const featured = legalCases.filter((item) => item.featured).slice(0, 3);

  return (
    <>
      <section className="hero-grid relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background/80 to-gold/10" />
        <div className="container-app relative grid min-h-[680px] items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Badge variant="outline" className="mb-6 border-gold/70 bg-gold/10 text-foreground">
              <GraduationCap className="mr-1 size-3.5" aria-hidden />
              Karya Mahasiswa Magister Hukum Pascasarjana UDB
            </Badge>
            <h1 className="text-balance font-serif text-5xl font-bold leading-[1.05] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              Memahami alur hukum secara visual, interaktif, dan terstruktur.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              AILegal Flow membantu mahasiswa dan masyarakat mempelajari tahapan
              penyelesaian 24 kasus hukum Indonesia melalui diagram interaktif dan
              simulasi berbasis pilihan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" variant="gold" asChild>
                <Link href="/cases">
                  <PlayCircle aria-hidden /> Mulai Simulasi
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#profil">
                  Pelajari Aplikasi <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary" /> Edukatif</span>
              <span className="flex items-center gap-2"><Scale className="size-4 text-primary" /> Berbasis alur hukum</span>
              <span className="flex items-center gap-2"><BookOpenCheck className="size-4 text-primary" /> Data terstruktur</span>
            </div>
          </div>

          <Card className="relative overflow-hidden border-primary/20 bg-primary text-primary-foreground shadow-2xl">
            <div className="absolute right-0 top-0 size-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-gold/20 blur-3xl" />
            <CardContent className="relative p-8 sm:p-10">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-white/10">
                <Scale className="size-8" aria-hidden />
              </div>
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-gold">
                AILegal Flow
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold leading-tight">
                Simulasi penyelesaian perkara dari fakta menuju hasil.
              </h2>
              <div className="mt-10 grid grid-cols-3 gap-3">
                <Stat value="24" label="Kasus hukum" />
                <Stat value={String(categories.length)} label="Kategori" />
                <Stat value="100%" label="Responsif" />
              </div>
              <div className="mt-8 rounded-xl border border-white/15 bg-white/10 p-4 text-sm leading-6 text-white/80">
                Setiap dasar hukum memiliki status verifikasi. Rujukan bertanda
                “perlu verifikasi” harus diperiksa kembali terhadap perubahan regulasi
                dan fakta perkara aktual.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="profil" className="container-app py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeading
            eyebrow="Profil"
            title="Laboratorium pembelajaran alur penyelesaian hukum"
            description="Aplikasi menyajikan hubungan antara fakta, para pihak, dokumen, lembaga, dasar hukum, pilihan tindakan, konsekuensi, dan hasil akhir dalam satu pengalaman belajar."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Feature icon={Landmark} title="Lintas ranah hukum" text="Perdata, perpajakan, kesehatan, tata negara, administrasi, konsumen, dan teknologi." />
            <Feature icon={GitBranch} title="Diagram interaktif" text="Zoom, drag, percabangan, serta detail node menggunakan React Flow." />
            <Feature icon={ShieldCheck} title="Disclaimer dan verifikasi" text="Membedakan materi edukatif dari nasihat hukum profesional." />
            <Feature icon={GraduationCap} title="Karya akademik" text="Dikembangkan dari visualisasi mahasiswa Magister Hukum Pascasarjana UDB." />
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/40 py-20">
        <div className="container-app">
          <SectionHeading
            eyebrow="Kasus unggulan"
            title="Mulai dari perkara yang paling relevan"
            description="Tiga contoh berikut menunjukkan variasi bidang hukum dan pola pengambilan keputusan."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((item) => <CaseCard key={item.id} item={item} />)}
          </div>
          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/cases">Lihat seluruh 24 kasus <ArrowRight aria-hidden /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container-app py-20">
        <SectionHeading
          eyebrow="Cara penggunaan"
          title="Tiga langkah untuk menjalankan simulasi"
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((item, index) => (
            <Card key={item.title} className="relative overflow-hidden">
              <CardContent className="p-7">
                <span className="absolute right-5 top-4 font-serif text-6xl font-bold text-primary/10">
                  {index + 1}
                </span>
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <item.icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-app pb-20">
        <Alert title="Disclaimer hukum">
          AILegal Flow bukan pengganti konsultasi hukum. Informasi, alur, dasar
          hukum, dan hasil simulasi harus diverifikasi berdasarkan fakta perkara,
          yurisdiksi, aturan terbaru, serta pendapat profesional yang berwenang.
        </Alert>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/10 p-4 text-center">
      <p className="font-serif text-3xl font-bold text-gold">{value}</p>
      <p className="mt-1 text-xs text-white/70">{label}</p>
    </div>
  );
}

function Feature({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <Icon className="size-6 text-primary" aria-hidden />
        <h3 className="mt-4 font-bold">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
      </CardContent>
    </Card>
  );
}
