# 👕 KILAT.THRIFT — Curated Vintage & Streetwear

Website katalog e-commerce untuk produk thrift dan fashion. Menampilkan koleksi pakaian vintage & streetwear pilihan dengan pengalaman belanja modern, lalu checkout diarahkan ke WhatsApp admin.

**🌐 Demo Live:** https://katalog-thrift-fashion.vercel.app

## ✨ Fitur Utama

- **Katalog produk** — grid produk dengan foto, nama, harga, harga coret, dan badge diskon.
- **Filter, pencarian & pengurutan** — cari produk, filter kategori, dan urutkan harga.
- **Quick view** — detail produk muncul dalam modal tanpa pindah halaman.
- **Badge sold out & countdown promo** — informasi ketersediaan stok dan batas waktu promo.
- **Keranjang & checkout WhatsApp** — item keranjang dirangkum otomatis ke pesan WhatsApp.
- **Testimoni & FAQ** — meningkatkan kepercayaan calon pembeli.
- **Panel admin tanpa database** — kelola produk & stok dari halaman admin (`/admin`).
- **API produk** — endpoint serverless di folder `api/` untuk deploy Vercel.
- **Desain responsif** — optimal di desktop dan mobile.
- **Menu mobile beranimasi** — ikon hamburger bermorfosis menjadi X dan menu tirai gelap terbuka di atas konten (tanpa menggeser hero).

## 📸 Tampilan

| Desktop | Mobile |
| :---: | :---: |
| ![Tampilan Desktop](screenshot-desktop.png) | ![Tampilan Mobile](screenshot-mobile.png) |

**Menu navigasi mobile (terbuka)** — tirai gelap dengan animasi *reveal* ke bawah dan tautan besar yang masuk bergantian:

![Menu Mobile](screenshot-menu.png)

## 🛠 Teknologi

| Bagian | Teknologi |
| --- | --- |
| Markup & Style | HTML5, Tailwind CSS |
| Interaksi | Vanilla JavaScript |
| API | Vercel Serverless Function (`api/products.js`) |
| Admin | Halaman statis tanpa database (localStorage) |
| Server lokal | `serve` (npm) |
| Deploy | Vercel (`vercel.json`) |

## 📁 Struktur Proyek

```
01-katalog-thrift-fashion/
├─ index.html            # Halaman katalog utama
├─ admin.html            # Panel admin & manajemen stok
├─ api/
│  └─ products.js        # Endpoint serverless produk
├─ img/                  # Aset foto produk
├─ tailwind.js           # Tailwind CSS
├─ package.json
└─ vercel.json           # Rewrite /admin → admin.html
```

## 🚀 Cara Menjalankan

```bash
# opsi 1: tanpa install
buka index.html di browser

# opsi 2: server lokal
npm start          # atau: npx serve .
```

Buka `http://localhost:3000` untuk katalog dan `http://localhost:3000/admin.html` untuk panel admin.

> **Tips edit data toko:** buka `index.html`, cari bagian `KONFIGURASI TOKO` untuk mengubah nomor WhatsApp (`STORE.wa`), sosial media (`STORE.instagram`, `STORE.tiktok`), dan daftar produk (`PRODUCTS`).

## 🌐 Deploy

Proyek siap di-deploy ke Vercel (import repository → output direktori `.`). Konfigurasi rewrite `/admin` dan `/api/*` sudah tersedia di `vercel.json`.

---

Dibuat sebagai proyek portofolio PKL — Rekayasa Perangkat Lunak.
