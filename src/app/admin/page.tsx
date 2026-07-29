import type { Metadata } from "next";
import {
  CheckCircle2,
  ClipboardCheck,
  FileClock,
  Files,
  Gauge,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { legalCases } from "@/data/legal-cases";
import { getCaseCompleteness, getCategoryCount } from "@/lib/case-utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Dashboard pengelolaan konten kasus AILegal Flow.",
};

export default function AdminPage() {
  const categoryCount = getCategoryCount();
  const published = legalCases.filter((item) => item.publicationStatus === "published").length;
  const review = legalCases.filter((item) => item.publicationStatus === "review").length;
  const draft = legalCases.filter((item) => item.publicationStatus === "draft").length;
  const averageCompleteness = Math.round(
    legalCases.reduce((sum, item) => sum + getCaseCompleteness(item), 0) / legalCases.length,
  );

  return (
    <div className="container-app py-14 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-strong">Dashboard konten</p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-primary sm:text-5xl">Pengelolaan AILegal Flow</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Ringkasan status publikasi, kelengkapan data, dan distribusi kategori kasus.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Metric icon={Files} label="Total kasus" value={String(legalCases.length)} />
        <Metric icon={CheckCircle2} label="Dipublikasikan" value={String(published)} />
        <Metric icon={ClipboardCheck} label="Dalam review" value={String(review)} />
        <Metric icon={FileClock} label="Draft" value={String(draft)} />
        <Metric icon={Gauge} label="Kelengkapan rata-rata" value={`${averageCompleteness}%`} />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <Card>
          <CardHeader><CardTitle>Distribusi kategori</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(categoryCount).sort((a, b) => b[1] - a[1]).map(([category, count]) => (
              <div key={category}>
                <div className="flex justify-between gap-4 text-sm">
                  <span>{category}</span><span className="font-semibold">{count}</span>
                </div>
                <Progress value={(count / legalCases.length) * 100} className="mt-2" label={`Proporsi ${category}`} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Status verifikasi dasar hukum</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              Seluruh rujukan hukum hasil visualisasi mahasiswa diberi penanda “perlu verifikasi”
              secara default. Status tersebut mencegah aplikasi menyajikan rujukan sebagai nasihat
              hukum final sebelum ditelaah oleh reviewer akademik atau praktisi.
            </p>
            <div className="mt-6 rounded-xl bg-amber-50 p-5 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100">
              <p className="font-semibold">Rekomendasi alur review</p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
                <li>Verifikasi nomenklatur dan versi regulasi.</li>
                <li>Cocokkan pasal dengan isu hukum dan masa kejadian.</li>
                <li>Periksa kompetensi absolut dan relatif lembaga.</li>
                <li>Ubah status menjadi “terverifikasi” setelah review terdokumentasi.</li>
              </ol>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader><CardTitle>Tabel pengelolaan kasus</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No.</TableHead>
                <TableHead>Kasus</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Kelengkapan</TableHead>
                <TableHead>Kontributor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {legalCases.map((item) => {
                const completeness = getCaseCompleteness(item);
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.number}</TableCell>
                    <TableCell className="min-w-[300px] font-medium">{item.title}</TableCell>
                    <TableCell className="min-w-[200px] text-muted-foreground">{item.category}</TableCell>
                    <TableCell>
                      <Badge variant={item.publicationStatus === "published" ? "success" : item.publicationStatus === "review" ? "warning" : "secondary"}>
                        {item.publicationStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="min-w-[160px]">
                      <div className="flex items-center gap-3">
                        <Progress value={completeness} className="w-24" label={`Kelengkapan ${item.title}`} />
                        <span className="text-xs">{completeness}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="min-w-[180px] text-muted-foreground">{item.contributor}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" aria-hidden />
        </div>
        <p className="mt-4 font-serif text-3xl font-bold text-primary">{value}</p>
        <p className="mt-1 text-sm text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}
