import Link from "next/link";
import { Scale } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container-app grid gap-8 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-serif text-lg font-bold text-primary">
            <Scale className="size-5" aria-hidden />
            AILegal Flow
          </div>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
            Karya mahasiswa Magister Hukum Sekolah Pascasarjana Universitas Duta Bangsa
            Surakarta untuk simulasi dan edukasi alur penyelesaian kasus hukum di Indonesia.
          </p>
        </div>
        <div>
          <p className="font-semibold">Navigasi</p>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <Link href="/cases" className="hover:text-foreground">Daftar Kasus</Link>
            <Link href="/admin" className="hover:text-foreground">Dashboard</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold">Peringatan</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Informasi pada aplikasi bersifat edukatif dan bukan pengganti konsultasi
            dengan advokat, notaris, konsultan pajak, atau profesional hukum lain.
          </p>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © 2026 Sekolah Pascasarjana Universitas Duta Bangsa Surakarta.
      </div>
    </footer>
  );
}
