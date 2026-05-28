# Lovelly Studio — Website Standalone

Website marketing + pemesanan undangan digital. **100% standalone** — tidak bergantung pada Base44 atau backend eksternal apapun.

## Cara Menjalankan Lokal

**Prasyarat:** Node.js 18+ → https://nodejs.org

```bash
npm install
npm run dev
# Buka http://localhost:5173
```

## Konfigurasi Penting

### 1. Nomor WhatsApp
Buka `src/pages/Order.jsx` baris 14, ganti:
```js
const WA_NUMBER = '62895637368893'; // ← ganti dengan nomor WA kamu
```

### 2. Password Admin
Buka `src/api/base44Client.js` baris 26, ganti:
```js
const ADMIN_PASSWORD = 'lovelly2025'; // ← ganti password
```
Akses halaman admin di: `/admin`

## Deploy ke Internet

### Netlify (gratis, direkomendasikan)
1. Buat akun di [netlify.com](https://netlify.com)
2. Drag & drop folder `dist/` setelah build — ATAU
3. Connect ke GitHub dan auto-deploy setiap push

```bash
npm run build   # hasilnya di folder dist/
```

### Vercel (gratis)
```bash
npm install -g vercel
vercel
```

### Hosting biasa (cPanel, Niagahoster, Dewaweb, dll.)
```bash
npm run build
# Upload isi folder dist/ ke public_html
```
File `vercel.json` dan `public/_redirects` sudah disertakan untuk routing SPA.

## Struktur Halaman

| Route | Halaman |
|---|---|
| `/` | Beranda |
| `/template` | Galeri Template |
| `/pesan` | Form Pemesanan |
| `/blog` | Blog |
| `/tentang` | Tentang Kami |
| `/admin` | Dashboard Admin (butuh password) |

## Cara Kerja Pesanan

1. Pelanggan isi form di `/pesan`
2. Klik "Konfirmasi" → WhatsApp otomatis terbuka dengan detail pesanan
3. Pesanan tersimpan di browser (localStorage)
4. Admin lihat semua pesanan di `/admin`
5. Admin update status: Menunggu → Diproses → Selesai

## Tech Stack
- React 18 + Vite
- Tailwind CSS + shadcn/ui
- Framer Motion
- React Router DOM
- Tanstack Query
