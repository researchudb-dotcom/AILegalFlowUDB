"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Landmark,
  RotateCcw,
  Scale,
  UserRound,
} from "lucide-react";
import { z } from "zod";
import type { LegalCase, StageChoice } from "@/lib/legal-case-schema";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const savedSchema = z.object({
  stageId: z.string(),
  history: z.array(z.object({
    stageId: z.string(),
    stageTitle: z.string(),
    choiceId: z.string(),
    choiceLabel: z.string(),
  })),
  result: z.string().nullable(),
});

type HistoryEntry = {
  stageId: string;
  stageTitle: string;
  choiceId: string;
  choiceLabel: string;
};

type SavedState = {
  stageId: string;
  history: HistoryEntry[];
  result: string | null;
};

export function SimulationPlayer({ item }: { item: LegalCase }) {
  const storageKey = `ailegal-flow:${item.slug}`;
  const firstStage = item.stages[0];
  const [stageId, setStageId] = useState(firstStage.id);
  const [history, setHistory] = useState<SavedState["history"]>([]);
  const [result, setResult] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = savedSchema.safeParse(JSON.parse(raw));
        if (parsed.success && item.stages.some((stage) => stage.id === parsed.data.stageId)) {
          setStageId(parsed.data.stageId);
          setHistory(parsed.data.history);
          setResult(parsed.data.result);
        }
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    } finally {
      setLoaded(true);
    }
  }, [item.stages, storageKey]);

  useEffect(() => {
    if (!loaded) return;
    const state: SavedState = { stageId, history, result };
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  }, [history, loaded, result, stageId, storageKey]);

  const currentStage = useMemo(
    () => item.stages.find((stage) => stage.id === stageId) ?? firstStage,
    [firstStage, item.stages, stageId],
  );

  const progress = result
    ? 100
    : Math.round(((currentStage.order - 1) / item.stages.length) * 100);

  const selectChoice = (choice: StageChoice) => {
    setHistory((current) => [
      ...current.filter((entry) => entry.stageId !== currentStage.id),
      {
        stageId: currentStage.id,
        stageTitle: currentStage.title,
        choiceId: choice.id,
        choiceLabel: choice.label,
      },
    ]);

    if (choice.nextStageId) {
      setStageId(choice.nextStageId);
      return;
    }
    setResult(choice.result ?? choice.consequence);
  };

  const reset = () => {
    setStageId(firstStage.id);
    setHistory([]);
    setResult(null);
    window.localStorage.removeItem(storageKey);
  };

  if (!loaded) {
    return (
      <div className="rounded-2xl border p-8">
        <div className="h-3 animate-pulse rounded bg-muted" />
        <div className="mt-8 h-64 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Button variant="outline" asChild>
            <Link href={`/cases/${item.slug}`}>
              <ArrowLeft aria-hidden /> Detail kasus
            </Link>
          </Button>
          <Button variant="ghost" onClick={reset}>
            <RotateCcw aria-hidden /> Mulai ulang
          </Button>
        </div>

        <div className="mb-6 rounded-xl border bg-card p-4">
          <div className="flex items-center justify-between text-sm">
            <span>Tahap {result ? item.stages.length : currentStage.order} dari {item.stages.length}</span>
            <span className="font-semibold">{progress}%</span>
          </div>
          <Progress value={progress} className="mt-3" label="Kemajuan simulasi" />
        </div>

        {result ? (
          <Card className="border-emerald-500/60">
            <CardHeader>
              <div className="flex size-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 aria-hidden />
              </div>
              <CardTitle className="pt-3 text-2xl">Hasil Simulasi</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-8">{result}</p>
              <Alert title="Catatan penting" className="mt-6">
                Hasil ini merupakan simulasi edukatif. Fakta, bukti, kompetensi lembaga,
                perubahan regulasi, dan strategi hukum pada perkara nyata harus diperiksa
                oleh profesional hukum yang berwenang.
              </Alert>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={reset}><RotateCcw aria-hidden /> Ulangi simulasi</Button>
                <Button variant="outline" asChild>
                  <Link href="/cases">Pilih kasus lain</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Tahap {currentStage.order}</Badge>
                <Badge variant="outline">{item.category}</Badge>
              </div>
              <CardTitle className="pt-3 font-serif text-2xl leading-8 sm:text-3xl">
                {currentStage.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-7 text-muted-foreground">
                {currentStage.description}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <Info icon={<UserRound />} label="Aktor" value={currentStage.actor} />
                <Info icon={<Landmark />} label="Lembaga" value={currentStage.institution} />
                <Info
                  icon={<FileText />}
                  label="Dokumen"
                  value={currentStage.documents.join(", ")}
                />
                <Info
                  icon={<Scale />}
                  label="Dasar hukum"
                  value={currentStage.legalBasisRefs.join("; ")}
                />
              </div>

              <div className="mt-8">
                <p className="mb-3 font-semibold">Pilih tindakan</p>
                <div className="grid gap-3">
                  {currentStage.choices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => selectChoice(choice)}
                      className="rounded-xl border bg-background p-4 text-left transition hover:border-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="font-semibold text-primary">{choice.label}</span>
                      <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                        {choice.description}
                      </span>
                      <span className="mt-3 block text-xs font-medium text-foreground">
                        Konsekuensi: {choice.consequence}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <aside className="rounded-2xl border bg-card p-5 xl:sticky xl:top-24 xl:self-start" aria-label="Riwayat simulasi">
        <h2 className="font-semibold">Riwayat Pilihan</h2>
        {history.length ? (
          <ol className="mt-4 space-y-4">
            {history.map((entry, index) => (
              <li key={`${entry.stageId}-${entry.choiceId}`} className="relative pl-7 text-sm">
                <span className="absolute left-0 top-0 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <p className="font-medium">{entry.stageTitle}</p>
                <p className="mt-1 text-muted-foreground">{entry.choiceLabel}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Pilihan Anda akan tersimpan otomatis di perangkat ini.
          </p>
        )}
      </aside>
    </div>
  );
}

function Info({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-muted/60 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
        <span className="[&_svg]:size-4">{icon}</span>
        {label}
      </div>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{value}</p>
    </div>
  );
}
