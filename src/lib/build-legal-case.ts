import {
  legalCaseSchema,
  type LegalCase,
  type StageChoice,
} from "@/lib/legal-case-schema";

type InputLegalBasis = Omit<LegalCase["legalBases"][number], "verificationStatus"> & {
  verificationStatus?: "terverifikasi" | "perlu-verifikasi";
};

type StagePlan = {
  title: string;
  description: string;
  actor: string;
  institution: string;
  documents?: string[];
  legalBasisRefs?: string[];
};

type DecisionOption = {
  id: string;
  label: string;
  description: string;
  consequence: string;
  result: string;
};

type LegalCaseInput = Omit<
  LegalCase,
  "stages" | "choices" | "consequences" | "timeline" | "legalBases"
> & {
  legalBases: InputLegalBasis[];
  stagePlan: StagePlan[];
  decisionQuestion: string;
  decisionOptions: [DecisionOption, DecisionOption];
};

function slugPart(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function buildLegalCase(input: LegalCaseInput): LegalCase {
  const legalBases = input.legalBases.map((basis) => ({
    ...basis,
    verificationStatus: basis.verificationStatus ?? "perlu-verifikasi",
  }));

  const stages = input.stagePlan.map((stage, index) => {
    const id = `stage-${index + 1}`;
    const isDecision = index === input.stagePlan.length - 1;
    const choices: StageChoice[] = isDecision
      ? input.decisionOptions.map((option) => ({
          ...option,
          id: `${id}-${slugPart(option.id)}`,
        }))
      : [
          {
            id: `${id}-lanjut`,
            label: "Lanjutkan",
            description: `Lanjut ke tahap ${index + 2}.`,
            consequence: "Proses bergerak ke tahap berikutnya setelah data dan dokumen dinilai cukup.",
            nextStageId: `stage-${index + 2}`,
          },
        ];

    return {
      id,
      order: index + 1,
      title: isDecision ? input.decisionQuestion : stage.title,
      description: stage.description,
      actor: stage.actor,
      institution: stage.institution,
      documents: stage.documents ?? input.documents.slice(0, 3),
      legalBasisRefs:
        stage.legalBasisRefs ??
        legalBases.slice(0, 2).map((basis) => basis.title),
      choices,
    };
  });

  const choices = stages.flatMap((stage) => stage.choices);
  const consequences = Array.from(
    new Set(choices.map((choice) => choice.consequence)),
  );
  const timeline = input.stagePlan.map((stage, index) => ({
    label: `Tahap ${index + 1}`,
    title: index === input.stagePlan.length - 1 ? input.decisionQuestion : stage.title,
    description: stage.description,
  }));

  return legalCaseSchema.parse({
    ...input,
    legalBases,
    stages,
    choices,
    consequences,
    timeline,
  }) as LegalCase;
}
