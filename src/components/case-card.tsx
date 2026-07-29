import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle, Scale } from "lucide-react";
import type { LegalCase } from "@/lib/legal-case-schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const complexityVariant = {
  Dasar: "success",
  Menengah: "warning",
  Tinggi: "destructive",
} as const;

export function CaseCard({ item }: { item: LegalCase }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/9] overflow-hidden border-b bg-muted">
        <Image
          src={item.visualizationImage}
          alt={`Visualisasi alur ${item.title}`}
          fill
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge>Kasus {item.number}</Badge>
          <Badge variant={complexityVariant[item.complexity]}>
            {item.complexity}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-3">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
          <Scale className="size-3.5" aria-hidden />
          {item.category}
        </div>
        <CardTitle className="line-clamp-3 text-xl leading-7">{item.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="line-clamp-4 text-sm leading-6 text-muted-foreground">
          {item.summary}
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          Kontributor: {item.contributor}
        </p>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2">
        <Button variant="outline" asChild>
          <Link href={`/cases/${item.slug}`}>
            Detail <ArrowRight aria-hidden />
          </Link>
        </Button>
        <Button asChild>
          <Link href={`/simulation/${item.slug}`}>
            <PlayCircle aria-hidden /> Simulasi
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
