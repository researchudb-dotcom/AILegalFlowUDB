# Deployment AILegal Flow ke Vercel

## Arti error `DEPLOYMENT_NOT_FOUND`

Error tersebut berarti URL yang dibuka menunjuk ke deployment yang sudah tidak ada, sudah dihapus, atau URL deployment-nya tidak tepat. Ini berbeda dari kegagalan kompilasi aplikasi. Gunakan deployment terbaru yang berstatus **Ready** atau domain produksi proyek.

## Struktur repositori yang benar

Pastikan `package.json`, `src`, `public`, dan `next.config.mjs` berada langsung di root repositori GitHub:

```text
ailegal-flow/
├── package.json
├── src/
├── public/
├── next.config.mjs
└── README.md
```

Jangan membuat susunan `repository/ailegal-flow/package.json` kecuali Root Directory di Vercel diarahkan ke folder `ailegal-flow`.

## Deployment baru dari GitHub

1. Ekstrak `ailegal-flow-fixed.zip`.
2. Buat repositori GitHub baru, misalnya `ailegal-flow`.
3. Unggah **isi folder** `ailegal-flow-fixed`, bukan folder induknya.
4. Buka Vercel, pilih **Add New > Project**, lalu impor repositori tersebut.
5. Gunakan pengaturan berikut:
   - Framework Preset: `Next.js`
   - Root Directory: `./`
   - Install Command: biarkan otomatis atau `npm install`
   - Build Command: biarkan otomatis atau `npm run build`
   - Output Directory: kosongkan
   - Node.js Version: `20.x`
6. Klik **Deploy**.
7. Setelah status deployment menjadi **Ready**, buka dari tombol **Visit**.

Variabel `NEXT_PUBLIC_APP_URL` bersifat opsional. Aplikasi akan menggunakan domain sistem Vercel secara otomatis. Apabila diisi, gunakan URL lengkap, misalnya:

```text
NEXT_PUBLIC_APP_URL=https://ailegal-flow.vercel.app
```

## Apabila proyek Vercel lama masih digunakan

1. Masuk ke halaman proyek di Vercel.
2. Buka tab **Deployments**.
3. Pilih deployment terbaru yang berstatus **Ready**.
4. Klik menu deployment dan pilih **Promote to Production** bila diperlukan.
5. Buka **Settings > Domains** dan pastikan domain produksi terhubung ke proyek yang benar.
6. Jangan menggunakan kembali URL deployment lama yang sudah dihapus.

## Pemeriksaan build

Jalankan pada komputer lokal sebelum push:

```bash
npm install
npm run typecheck
npm run build
```

Jika Vercel menampilkan status **Error**, buka deployment tersebut lalu salin bagian pertama dari **Build Logs** yang berwarna merah. Error build harus diperbaiki berdasarkan log tersebut, bukan berdasarkan halaman `DEPLOYMENT_NOT_FOUND`.
