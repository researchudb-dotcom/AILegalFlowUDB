import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Building2,
  FileText,
  GitBranch,
  Lightbulb,
  PlayCircle,
  Scale,
  ShieldAlert,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { legalCases } from "@/data/legal-cases";
import { getCaseBySlug } from "@/lib/case-utils";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FlowDiagram } from "@/components/flow-diagram";
import { Separator } from "@/components/ui/separator";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legalCases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return { title: "Kasus tidak ditemukan" };

  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function CaseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) notFound();

  return (
    <div className="container-app py-10 sm:py-14">
      <Button variant="ghost" asChild className="mb-5">
        <Link href="/cases"><ArrowLeft aria-hidden /> Kembali ke daftar kasus</Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge>Kasus {item.number}</Badge>
            <Badge variant="outline">{item.category}</Badge>
            <Badge variant={item.complexity === "Tinggi" ? "destructive" : item.complexity === "Menengah" ? "warning" : "success"}>
              Kompleksitas {item.complexity}
            </Badge>
          </div>
          <h1 className="mt-5 text-balance font-serif text-4xl font-bold leading-tight text-primary sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">{item.summary}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Kontributor visualisasi: <span className="font-medium text-foreground">{item.contributor}</span>
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" variant="gold" asChild>
              <Link href={`/simulation/${item.slug}`}><PlayCircle aria-hidden /> Mulai Simulasi</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#diagram"><GitBranch aria-hidden /> Lihat Diagram</a>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="relative aspect-[4/3] bg-muted">
            <Image
              src={item.visualizationImage}
              alt={`Visualisasi asli ${item.title}`}
              fill
              className="object-contain"
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <CardContent className="p-4 text-xs leading-5 text-muted-foreground">
            Visualisasi asli mahasiswa digunakan sebagai referensi. Detail hukum tetap
            harus diverifikasi terhadap dokumen dan peraturan terbaru.
          </CardContent>
        </Card>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <InfoCard icon={FileText} title="Fakta utama" items={item.facts} />
        <InfoCard icon={Scale} title="Isu hukum" items={item.legalIssues} />
        <InfoCard
          icon={Users}
          title="Para pihak"
          items={item.parties.map((party) => `${party.name}: ${party.role}`)}
        />
        <InfoCard icon={Building2} title="Lembaga berwenang" items={item.institutions} />
        <InfoCard icon={BookOpen} title="Dokumen relevan" items={item.documents} />
        <InfoCard icon={ShieldAlert} title="Risiko" items={item.risks} />
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-3xl font-bold text-primary">Dasar hukum</h2>
        <div className="mt-6 grid gap-4">
          {item.legalBases.map((basis) => (
            <Card key={basis.id}>
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold">{basis.title}</p>
                  {basis.provisions.length ? (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {basis.provisions.join(", ")}
                    </p>
                  ) : null}
                  {basis.note ? (
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{basis.note}</p>
                  ) : null}
                </div>
                <Badge variant={basis.verificationStatus === "terverifikasi" ? "success" : "warning"}>
                  {basis.verificationStatus === "terverifikasi" ? "Terverifikasi" : "Perlu verifikasi"}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-gold-strong" /> Rekomendasi</CardTitle>
          </CardHeader>
          <CardContent>
            <List items={item.recommendations} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Alternatif penyelesaian</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {item.alternatives.map((alternative, index) => (
              <div key={alternative.name}>
                {index ? <Separator className="mb-5" /> : null}
                <p className="font-semibold">{alternative.name}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{alternative.description}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                  Kelebihan
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{alternative.advantages.join(", ")}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                  Keterbatasan
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{alternative.limitations.join(", ")}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-3xl font-bold text-primary">Timeline penyelesaian</h2>
        <ol className="mt-6 grid gap-4">
          {item.timeline.map((entry, index) => (
            <li key={`${entry.label}-${entry.title}`} className="grid gap-3 rounded-xl border bg-card p-5 sm:grid-cols-[90px_1fr]">
              <Badge variant="outline" className="w-fit self-start">{entry.label}</Badge>
              <div>
                <p className="font-semibold">{entry.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{entry.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="diagram" className="mt-12 scroll-mt-24">
        <h2 className="font-serif text-3xl font-bold text-primary">Diagram alur interaktif</h2>
        <p className="mt-2 text-muted-foreground">
          Gunakan kontrol untuk memperbesar, memperkecil, memindahkan kanvas, atau menggeser node.
        </p>
        <div className="mt-6"><FlowDiagram item={item} /></div>
      </section>

      <Alert title="Bukan nasihat hukum" className="mt-10">
        Aplikasi tidak menentukan benar atau salah dalam perkara nyata. Konsultasikan
        fakta dan dokumen kepada profesional hukum yang berwenang.
      </Alert>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  items,
}: {
  icon: LucideIcon;
  title: string;
  items: string[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl"><Icon className="size-5 text-primary" /> {title}</CardTitle>
      </CardHeader>
      <CardContent><List items={items} /></CardContent>
    </Card>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-strong" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
