import { legalCases } from "@/data/legal-cases";
import type { LegalCase } from "@/lib/legal-case-schema";

export function getCaseBySlug(slug: string): LegalCase | undefined {
  return legalCases.find((item) => item.slug === slug);
}

export function getCategories() {
  return Array.from(new Set(legalCases.map((item) => item.category))).sort();
}

export function getCaseCompleteness(item: LegalCase) {
  const fields = [
    item.summary,
    item.facts,
    item.parties,
    item.legalIssues,
    item.legalBases,
    item.documents,
    item.institutions,
    item.stages,
    item.risks,
    item.alternatives,
    item.recommendations,
  ];
  const completed = fields.filter((field) =>
    Array.isArray(field) ? field.length > 0 : Boolean(field),
  ).length;
  return Math.round((completed / fields.length) * 100);
}

export function getCategoryCount() {
  return legalCases.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    return acc;
  }, {});
}
