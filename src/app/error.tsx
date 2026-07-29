"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-app flex min-h-[60vh] items-center justify-center py-16">
      <div className="max-w-lg text-center">
        <AlertTriangle className="mx-auto size-12 text-destructive" aria-hidden />
        <h1 className="mt-5 font-serif text-3xl font-bold text-primary">Terjadi kesalahan</h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          Halaman tidak dapat dimuat. Silakan mencoba kembali.
        </p>
        <Button className="mt-6" onClick={reset}><RotateCcw aria-hidden /> Coba lagi</Button>
      </div>
    </div>
  );
}
