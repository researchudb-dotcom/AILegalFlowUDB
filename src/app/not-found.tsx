import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-app flex min-h-[60vh] items-center justify-center py-16">
      <div className="max-w-xl text-center">
        <FileQuestion className="mx-auto size-14 text-primary" aria-hidden />
        <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-gold-strong">404</p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-primary">Halaman tidak ditemukan</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Alamat yang Anda buka tidak tersedia atau kasus telah dipindahkan.
        </p>
        <Button className="mt-7" asChild><Link href="/cases">Kembali ke daftar kasus</Link></Button>
      </div>
    </div>
  );
}
