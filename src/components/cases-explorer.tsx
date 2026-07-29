"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { z } from "zod";
import type { LegalCase } from "@/lib/legal-case-schema";
import { CaseCard } from "@/components/case-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const filterSchema = z.object({
  search: z.string().max(120),
  category: z.string().max(100),
  complexity: z.enum(["Semua", "Dasar", "Menengah", "Tinggi"]),
});

export function CasesExplorer({
  items,
  categories,
}: {
  items: LegalCase[];
  categories: string[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [complexity, setComplexity] = useState<"Semua" | "Dasar" | "Menengah" | "Tinggi">("Semua");

  const filtered = useMemo(() => {
    const parsed = filterSchema.safeParse({ search, category, complexity });
    if (!parsed.success) return [];

    const query = parsed.data.search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      const matchesCategory =
        parsed.data.category === "Semua" || item.category === parsed.data.category;
      const matchesComplexity =
        parsed.data.complexity === "Semua" ||
        item.complexity === parsed.data.complexity;
      return matchesSearch && matchesCategory && matchesComplexity;
    });
  }, [category, complexity, items, search]);

  const reset = () => {
    setSearch("");
    setCategory("Semua");
    setComplexity("Semua");
  };

  return (
    <div>
      <div className="rounded-2xl border bg-card p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_0.8fr_auto]">
          <label className="relative block">
            <span className="sr-only">Cari kasus</span>
            <Search className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden />
            <Input
              value={search}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)}
              className="pl-9"
              placeholder="Cari judul, kategori, atau ringkasan..."
              maxLength={120}
            />
          </label>

          <label>
            <span className="sr-only">Filter kategori</span>
            <select
              value={category}
              onChange={(event: ChangeEvent<HTMLSelectElement>) => setCategory(event.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option>Semua</option>
              {categories.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>

          <label>
            <span className="sr-only">Filter kompleksitas</span>
            <select
              value={complexity}
              onChange={(event: ChangeEvent<HTMLSelectElement>) => setComplexity(event.target.value as typeof complexity)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option>Semua</option>
              <option>Dasar</option>
              <option>Menengah</option>
              <option>Tinggi</option>
            </select>
          </label>

          <Button variant="outline" onClick={reset}>
            <X aria-hidden /> Reset
          </Button>
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <SlidersHorizontal className="size-4" aria-hidden />
          Menampilkan {filtered.length} dari {items.length} kasus.
        </div>
      </div>

      {filtered.length ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => <CaseCard key={item.id} item={item} />)}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed p-12 text-center">
          <p className="font-semibold">Kasus tidak ditemukan</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Ubah kata kunci atau filter yang digunakan.
          </p>
          <Button variant="outline" className="mt-5" onClick={reset}>
            Tampilkan semua kasus
          </Button>
        </div>
      )}
    </div>
  );
}
