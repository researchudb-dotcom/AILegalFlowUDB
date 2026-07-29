import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalCases } from "@/data/legal-cases";
import { getCaseBySlug } from "@/lib/case-utils";
import { SimulationPlayer } from "@/components/simulation-player";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legalCases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  return {
    title: item ? `Simulasi: ${item.title}` : "Simulasi tidak ditemukan",
    description: item?.summary,
  };
}

export default async function SimulationPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) notFound();

  return (
    <div className="container-app py-10 sm:py-14">
      <div className="mb-8 max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-strong">
          Simulasi interaktif
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-primary sm:text-5xl">
          {item.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Pilihan tersimpan otomatis pada perangkat. Anda dapat memulai ulang simulasi kapan saja.
        </p>
      </div>
      <SimulationPlayer item={item} />
    </div>
  );
}
