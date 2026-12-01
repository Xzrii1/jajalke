# DESIGN.md – Perpustakaan Sekolah Digital

## Arah visual
Proyek ini adalah portal peminjaman buku digital untuk siswa dan administrasi sekolah. Identitas visual didasarkan pada warna **indigo** (kepercayaan, peminjam), **violet** (kreativitas, teknologi), dan **fuchsia** (energi, sudut depan) sebagai aksen, dengan **slate** sebagai warna netral utama.

## Palet warna
- **Aksen utama:** `indigo-500`, `violet-500`, `fuchsia-500` (digunakan pada tombol, ikon, garis, badge).
- **Netral:** `slate-50` (fondo), `slate-800` (teks utama).
- **Warna latar hero:** foto sekolah ` /school-bg.jpg` dengan gradient transparan di atasnya dan orbes animatif.

## Tipografi
- **Font sans:** `Inter` (diasa dengan `next/font/google` untuk performa; fallback: `ui-sans-serif, system-ui, sans-serif`).
- **Font display:** `Space Grotesk` (judul, headline).
- **Font mono:** `Geist Mono` (kode, label kecil).

Semua font di‑load di `src/app/layout.tsx:2‑5` dengan `next/font/google`; `globals.css:3‑7` merekasnya ke variabel CSS `--font-sans`, `--font-display`, `--font-mono`.

## Struktur halaman
- **Hero:** foto sekolah di atas,partikel orb animatif, judul “Perpustakaan Sekolah” dengan gradient teks, dua tombol “Masuk” dan “Daftar”.
- **Prosedur pinjam:** 5 langkah sebagai card-grid, masing‑milik animasi rise.
- **Fitur:** 3 card fitur (Cari & Pinjam, Pantau & Kembalikan, Kelola Koleksi) dengan gradient latar dan shadow ring.
- **Navigasi:** sticky header, logo, link navigasi ke halaman admin/siswa.
- **Footer/branding:** badge “Portal Anggota” di atas H1 di halaman login/daftar, serta teks “Perpustakaan Sekolah” di seluruh halaman.

## Interaksi & stati
- **Animasi:** entrance rise/fade (durasi 0,7 s), hover‑effect pada kartu (`card-lift`), float orbes, marquee berjalan sekali (tidak looping tanpa henti setelah di‑atur `animation-iteration-count: 1`).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` mematikan animasi kontinu di `globals.css:146‑163`.
- **Sta‑tumpuk grafis:** `glass-panel` (blur 18px, saturate 1,35), `glass-chip` (blur 12px, saturate 1,3); pada layar kecil (`max-width: 640px`) blur dikurangi ke 10px dan saturate 1,2.
- **Radius:** penggunaan `rounded-xl`, `rounded-2xl`, `rounded‑3xl`, `rounded-full` sesuai komponen; tidak ada aturan sistematif strict.

## Aksesibilitas
- `html lang="id"` di root layout.
- Setiap halaman memiliki `<title>` dan `<main>` landmark.
- Focus ring (`focus:ring-*`) ganti `outline:none`; tombol dan link memiliki `cursor: pointer` (difinisi CSS).
- Gambar `logo` memiliki `alt="Logo perpustakaan"`; ikon SVG memiliki `stroke="currentColor"`.
- Input search/filter dilengkapi `aria-label` (akan diimplementasikan dalam kode).
- Tabel dan form memiliki label terlihat atau `aria-label`.

## Catatan Penting
- **R‑37 (Design Direction):** Arah di atas diambil dari kode dan resource visual yang sudah ada; jika perlu diubah, designer/pemilik produk harus menyunting `DESIGN.md`.
- **R‑02:** Hindari karakter em dash `—` di teks yang terlihat pengguna; gunakan koma atau titik.
- **R‑25:** Kontras warna diuji secara manual; warna aksen harus memiliki rasio minimal 4.5:1 terhadap latar belakang.
- **R‑40:** Setiap `<img>` harus memiliki `width`/`height` (atau `aspect-ratio`) untuk mencegah layout shift.

---
*File ini bersifat dokumentasi arah desain dan bukan gaya yang dipaksakan sempurna. Setiap perubahan visus sebaiknya didokumentasikan di sini dan disepakati dengan pemilik produk.*