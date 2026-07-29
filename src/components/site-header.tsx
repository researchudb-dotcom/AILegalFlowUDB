import Link from "next/link";
import { Scale } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/cases", label: "Daftar Kasus" },
  { href: "/admin", label: "Dashboard" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="AILegal Flow, kembali ke beranda"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Scale className="size-5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-lg font-bold tracking-tight text-primary">
              AILegal Flow
            </span>
            <span className="hidden truncate text-[11px] text-muted-foreground sm:block">
              Magister Hukum Pascasarjana UDB
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Button key={item.href} variant="ghost" size="sm" asChild>
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Button size="sm" variant="gold" asChild className="hidden sm:inline-flex">
            <Link href="/cases">Mulai Simulasi</Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
      <nav className="container-app flex gap-1 overflow-x-auto border-t py-2 md:hidden" aria-label="Navigasi seluler">
        {navItems.map((item) => (
          <Button key={item.href} variant="ghost" size="sm" asChild>
            <Link href={item.href}>{item.label}</Link>
          </Button>
        ))}
      </nav>
    </header>
  );
}
