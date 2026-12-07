# Kersen Panduan

Situs artikel SEO untuk `panduan.kersen.co.id`. Situs utama (`kersen.co.id`) tetap di Canva.

- Framework: Astro 5 (output statis, tanpa server)
- Editor konten: Sveltia CMS di `/admin`
- Artikel: file Markdown di `src/content/artikel/`

## Perintah

```bash
npm install       # sekali saja
npm run dev       # pratinjau lokal di http://127.0.0.1:4321
npm run build     # hasil statis ke folder dist/
```

## Yang sudah otomatis

| Fitur | Lokasi |
|---|---|
| Sitemap | `https://panduan.kersen.co.id/sitemap-index.xml` |
| robots.txt | dibuat dari `src/pages/robots.txt.ts` |
| Schema Organization | semua halaman (`src/layouts/Base.astro`) |
| Schema BlogPosting | tiap artikel |
| Schema FAQPage | dari field FAQ di artikel |
| Schema BreadcrumbList | tiap artikel |
| Canonical + OG tags | tiap halaman |

## Lingkungan yang dipakai

1. **Cloudflare Pages** — host situs, gratis.
2. **GitHub** — `aksarapenuhmakna-sudo/Boost-SEO-Kersen`, sumber konten & pemicu build.
3. **sveltia-cms-auth** — Cloudflare Worker kecil untuk login GitHub di CMS.

## Langkah deploy (sekali saja)

### 1. Buat repo GitHub

Buat repo **public atau private** bernama `kersen-panduan` di akun `aksarapenuhmakna-sudo`,
lalu dari folder ini:

```bash
git remote add origin https://github.com/aksarapenuhmakna-sudo/Boost-SEO-Kersen.git
git push -u origin main
```

### 2. Hubungkan Cloudflare Pages

Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git:

| Setting | Nilai |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 20 atau lebih baru (env `NODE_VERSION=20`) |

### 3. Pasang subdomain

Pages project → Custom domains → Add → `panduan.kersen.co.id`.

- Jika DNS `kersen.co.id` ada di akun Cloudflare yang sama, record CNAME dibuat otomatis.
- Jika DNS ada di registrar, tambahkan manual: `CNAME panduan → <project>.pages.dev`.
- Jangan menyentuh record `@` (apex) atau `www` — keduanya milik Canva.

### 4. Deploy auth worker untuk CMS

1. Buka https://github.com/sveltia/sveltia-cms-auth
2. Klik **Deploy to Cloudflare**, ikuti sampai selesai.
3. Catat URL worker, misalnya `https://sveltia-cms-auth.akun.workers.dev`.
4. Ganti `base_url` di `public/admin/config.yml` dengan URL tersebut, lalu commit & push.
5. Di worker itu, atur env `ALLOWED_DOMAINS=panduan.kersen.co.id`.

### 5. Login ke CMS

Buka `https://panduan.kersen.co.id/admin`, klik **Login with GitHub**, izinkan.
Setelah itu menulis artikel = isi form, klik Publish, situs ter-build otomatis (~1 menit).

## Menulis artikel

Field yang wajib: Judul, Deskripsi SEO (140–155 karakter), Tanggal, Kategori.
Centang **Simpan sebagai draft** untuk menyembunyikan artikel dari build.

Field **FAQ** opsional — setiap pasangan tanya-jawab menjadi schema FAQPage yang
berpeluang tampil sebagai rich result di Google.

## Layanan yang tertaut

Daftar tautan ke halaman layanan di situs Canva ada di `src/site.ts` (`LAYANAN`).
Ubah di sana kalau slug halaman Canva berubah.
