# AILegal Flow

AILegal Flow adalah aplikasi web untuk simulasi dan edukasi alur penyelesaian 24 kasus hukum di Indonesia. Aplikasi ini merupakan karya mahasiswa Magister Hukum Sekolah Pascasarjana Universitas Duta Bangsa Surakarta.

## Fitur utama

- Beranda dengan profil aplikasi, statistik, kasus unggulan, cara penggunaan, dan disclaimer.
- Katalog 24 kasus dengan pencarian serta filter kategori dan kompleksitas.
- Halaman detail perkara yang memuat fakta, pihak, isu hukum, dasar hukum, dokumen, lembaga, risiko, rekomendasi, timeline, visualisasi asli, dan diagram React Flow.
- Simulasi bertahap dengan progress bar, pilihan tindakan, konsekuensi, penyimpanan otomatis di `localStorage`, dan hasil akhir.
- Dashboard pengelolaan konten dengan statistik status publikasi dan kelengkapan data.
- Mode terang dan gelap.
- Metadata SEO, sitemap, robots.txt, loading state, error page, dan halaman 404.
- Validasi data menggunakan Zod.
- Tampilan responsif dan aksesibel.

## Teknologi

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- React Flow (`@xyflow/react`)
- Zod
- next-themes

## Menjalankan secara lokal

Persyaratan:

- Node.js 20.9 atau lebih baru
- npm

Langkah:

```bash
git clone https://github.com/USERNAME/ailegal-flow.git
cd ailegal-flow
cp .env.example .env.local
npm install
npm run dev
```

Buka `http://localhost:3000`.

Pemeriksaan sebelum publikasi:

```bash
npm run typecheck
npm run build
npm start
```

## Variabel lingkungan

Salin `.env.example` menjadi `.env.local`.

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Saat produksi, ubah nilainya menjadi domain Vercel, misalnya:

```env
NEXT_PUBLIC_APP_URL=https://ailegal-flow.vercel.app
```

## Struktur folder

```text
ailegal-flow/
├── public/
│   └── case-visuals/                 # 24 visualisasi mahasiswa
├── src/
│   ├── app/
│   │   ├── admin/                    # Dashboard
│   │   ├── cases/
│   │   │   └── [slug]/               # Detail kasus
│   │   ├── simulation/
│   │   │   └── [slug]/               # Simulasi interaktif
│   │   ├── error.tsx
│   │   ├── loading.tsx
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── ui/                       # Komponen gaya shadcn/ui
│   │   ├── flow-diagram.tsx
│   │   ├── simulation-player.tsx
│   │   └── cases-explorer.tsx
│   ├── data/
│   │   └── legal-cases/              # Satu file untuk setiap kasus
│   └── lib/
│       ├── legal-case-schema.ts       # Skema Zod
│       ├── build-legal-case.ts
│       └── case-utils.ts
├── .env.example
├── components.json
├── next.config.mjs
├── package.json
└── README.md
```

## Menambah atau mengubah kasus

Setiap kasus disimpan pada file terpisah di `src/data/legal-cases/`.

1. Duplikasi salah satu file kasus.
2. Ubah `id`, `number`, `slug`, judul, kategori, dan semua data substansial.
3. Tambahkan visualisasi ke `public/case-visuals/`.
4. Impor file baru pada `src/data/legal-cases/index.ts`.
5. Jalankan:

```bash
npm run typecheck
npm run build
```

Data divalidasi saat modul dimuat. Aplikasi akan gagal lebih awal apabila struktur data tidak sesuai skema Zod.

## Status dasar hukum

Rujukan hukum dari visualisasi mahasiswa diberi status `perlu-verifikasi` secara default. Status tersebut disengaja karena:

- perubahan regulasi dapat terjadi;
- pasal harus diperiksa terhadap periode peristiwa;
- kompetensi lembaga dapat berbeda berdasarkan objek sengketa;
- fakta perkara aktual dapat mengubah analisis.

Setelah review akademik atau profesional terdokumentasi, status dapat diubah menjadi `terverifikasi` pada data kasus terkait.

## Membuat repositori GitHub

### Melalui terminal

```bash
git init
git add .
git commit -m "Initial release AILegal Flow"
git branch -M main
git remote add origin https://github.com/USERNAME/ailegal-flow.git
git push -u origin main
```

### Melalui GitHub Desktop

1. Pilih **Add an Existing Repository from your Local Drive**.
2. Arahkan ke folder `ailegal-flow`.
3. Buat commit awal.
4. Klik **Publish repository**.

## Deployment ke Vercel

1. Push proyek ke GitHub.
2. Masuk ke Vercel.
3. Pilih **Add New Project**.
4. Impor repositori `ailegal-flow`.
5. Framework akan terdeteksi sebagai Next.js.
6. Tambahkan environment variable:

```text
NEXT_PUBLIC_APP_URL=https://DOMAIN-VERCEL-ANDA
```

7. Klik **Deploy**.
8. Setelah domain final tersedia, perbarui environment variable dan lakukan redeploy agar metadata, sitemap, dan canonical base menggunakan domain produksi.

Build command:

```text
npm run build
```

Output directory tidak perlu diisi karena Vercel mengenali Next.js secara otomatis.

## Checklist sebelum publikasi

- [ ] `npm run typecheck` berhasil.
- [ ] `npm run build` berhasil.
- [ ] Seluruh tombol detail dan simulasi dapat dibuka.
- [ ] Semua gambar visualisasi tersedia.
- [ ] Rujukan hukum telah direview.
- [ ] `NEXT_PUBLIC_APP_URL` menggunakan domain produksi.
- [ ] Disclaimer terlihat pada beranda, detail, dan hasil simulasi.
- [ ] Pengujian mobile, keyboard, mode gelap, dan pembaca layar telah dilakukan.

## Disclaimer

AILegal Flow merupakan media pendidikan. Aplikasi ini bukan pengganti konsultasi hukum dan tidak memberikan pendapat hukum yang mengikat. Pengguna wajib memeriksa fakta, bukti, peraturan terbaru, kewenangan lembaga, dan yurisdiksi dengan profesional yang berwenang.

## Catatan perbaikan deployment

Arsip distribusi terbaru menempatkan `package.json` langsung pada root arsip agar dapat diunggah ke root repositori GitHub. Panduan diagnosis error Vercel tersedia pada [`DEPLOYMENT-VERCEL.md`](./DEPLOYMENT-VERCEL.md).
