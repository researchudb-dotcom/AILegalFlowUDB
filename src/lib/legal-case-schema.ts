import { z } from "zod";

export const complexityValues = ["Dasar", "Menengah", "Tinggi"] as const;
export const publicationStatusValues = ["draft", "review", "published"] as const;
export const verificationStatusValues = ["terverifikasi", "perlu-verifikasi"] as const;

export type Complexity = (typeof complexityValues)[number];
export type PublicationStatus = (typeof publicationStatusValues)[number];
export type VerificationStatus = (typeof verificationStatusValues)[number];

export interface LegalParty {
  name: string;
  role: string;
  rights: string[];
  obligations: string[];
}

export interface LegalBasis {
  id: string;
  title: string;
  provisions: string[];
  note?: string;
  verificationStatus: VerificationStatus;
}

export interface StageChoice {
  id: string;
  label: string;
  description: string;
  consequence: string;
  nextStageId?: string;
  result?: string;
}

export interface LegalStage {
  id: string;
  order: number;
  title: string;
  description: string;
  actor: string;
  institution: string;
  documents: string[];
  legalBasisRefs: string[];
  choices: StageChoice[];
}

export interface AlternativeResolution {
  name: string;
  description: string;
  advantages: string[];
  limitations: string[];
}

export interface TimelineItem {
  label: string;
  title: string;
  description: string;
}

export interface LegalCase {
  id: string;
  number: number;
  slug: string;
  title: string;
  category: string;
  summary: string;
  facts: string[];
  parties: LegalParty[];
  legalIssues: string[];
  complexity: Complexity;
  legalBases: LegalBasis[];
  documents: string[];
  institutions: string[];
  stages: LegalStage[];
  choices: StageChoice[];
  consequences: string[];
  risks: string[];
  alternatives: AlternativeResolution[];
  recommendations: string[];
  timeline: TimelineItem[];
  publicationStatus: PublicationStatus;
  contributor: string;
  visualizationImage: string;
  featured: boolean;
}

export const partySchema = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  rights: z.array(z.string()).default([]),
  obligations: z.array(z.string()).default([]),
});

export const legalBasisSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(3),
  provisions: z.array(z.string()).default([]),
  note: z.string().optional(),
  verificationStatus: z.enum(verificationStatusValues),
});

export const stageChoiceSchema = z.object({
  id: z.string().min(2),
  label: z.string().min(2),
  description: z.string().min(2),
  consequence: z.string().min(2),
  nextStageId: z.string().optional(),
  result: z.string().optional(),
});

export const stageSchema = z.object({
  id: z.string().min(2),
  order: z.number().int().positive(),
  title: z.string().min(3),
  description: z.string().min(3),
  actor: z.string().min(2),
  institution: z.string().min(2),
  documents: z.array(z.string()),
  legalBasisRefs: z.array(z.string()),
  choices: z.array(stageChoiceSchema).min(1),
});

export const alternativeSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(3),
  advantages: z.array(z.string()),
  limitations: z.array(z.string()),
});

export const timelineSchema = z.object({
  label: z.string(),
  title: z.string(),
  description: z.string(),
});

export const legalCaseSchema = z.object({
  id: z.string().min(2),
  number: z.number().int().min(1).max(24),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(8),
  category: z.string().min(3),
  summary: z.string().min(20),
  facts: z.array(z.string()).min(3),
  parties: z.array(partySchema).min(2),
  legalIssues: z.array(z.string()).min(1),
  complexity: z.enum(complexityValues),
  legalBases: z.array(legalBasisSchema).min(1),
  documents: z.array(z.string()).min(1),
  institutions: z.array(z.string()).min(1),
  stages: z.array(stageSchema).min(2),
  choices: z.array(stageChoiceSchema).min(2),
  consequences: z.array(z.string()).min(2),
  risks: z.array(z.string()).min(1),
  alternatives: z.array(alternativeSchema).min(1),
  recommendations: z.array(z.string()).min(1),
  timeline: z.array(timelineSchema).min(2),
  publicationStatus: z.enum(publicationStatusValues),
  contributor: z.string().min(2),
  visualizationImage: z.string().startsWith("/"),
  featured: z.boolean().default(false),
});
