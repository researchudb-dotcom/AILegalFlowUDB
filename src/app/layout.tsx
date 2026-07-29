import type { Metadata } from "next";
import "@xyflow/react/dist/style.css";
import "@/app/globals.css";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl } from "@/lib/site-url";

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "AILegal Flow | Simulasi Alur Penyelesaian Kasus Hukum",
    template: "%s | AILegal Flow",
  },
  description:
    "Platform edukasi dan simulasi 24 alur penyelesaian kasus hukum Indonesia karya mahasiswa Magister Hukum Sekolah Pascasarjana Universitas Duta Bangsa Surakarta.",
  keywords: [
    "AILegal Flow",
    "simulasi hukum",
    "Magister Hukum UDB",
    "alur penyelesaian sengketa",
    "edukasi hukum Indonesia",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "AILegal Flow",
    title: "AILegal Flow",
    description: "Simulasi dan edukasi alur penyelesaian 24 kasus hukum Indonesia.",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Lewati ke konten utama
        </a>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
