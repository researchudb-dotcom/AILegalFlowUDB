import type { Metadata } from "next";
import { legalCases } from "@/data/legal-cases";
import { getCategories } from "@/lib/case-utils";
import { CasesExplorer } from "@/components/cases-explorer";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Daftar Kasus",
  description: "Telusuri dan simulasikan 24 kasus hukum Indonesia dalam AILegal Flow.",
};

export default function CasesPage() {
  return (
    <div className="container-app py-14 sm:py-20">
      <SectionHeading
        eyebrow="Katalog kasus"
        title="Daftar 24 kasus hukum"
        description="Gunakan pencarian dan filter untuk menemukan perkara berdasarkan kategori serta tingkat kompleksitas."
      />
      <div className="mt-10">
        <CasesExplorer items={legalCases} categories={getCategories()} />
      </div>
    </div>
  );
}
