# DESIGN.md - Perpustakaan Sekolah Digital

## Arah visual
Antarmuka sederhana, bersih, dan fungsional untuk perpustakaan sekolah. Prioritas: keterbacaan, hierarki jelas, dan status yang mudah dipahami.

## Palet
- **Dasar:** slate/white (`slate-50` latar, `white` permukaan, `slate-900/700/500` teks)
- **Aksen utama:** indigo (`indigo-600` aksi utama, `indigo-50/100` permukaan lembut)
- **Semantik:** emerald (sukses/tersedia), amber (peringatan/menunggu), rose (error/denda/terlambat). Digunakan hanya untuk status/data.
- **Dilarang sebagai dekorasi:** gradien multi-warna, glow, orb blur, glassmorphism berat.

## Tipografi
- **Sans:** Inter (`--font-sans`) untuk UI.
- **Display:** Space Grotesk (`--font-display`) untuk judul/brand.
- **Mono:** Geist Mono (`--font-mono`) bila diperlukan.

## Komponen
- **Radius:** `rounded-lg` untuk kontrol/input, `rounded-xl` untuk card/panel, `rounded-full` hanya untuk avatar/dot status kecil.
- **Bayangan:** `shadow-sm` atau border untuk elevasi default; hindari shadow besar/glow.
- **Permukaan:** putih/slate tipis dengan border `slate-200`; tanpa backdrop-blur dekoratif.
- **Gerak:** transisi singkat fungsional (150-200ms), animasi masuk sederhana opsional; hormati `prefers-reduced-motion`. Tidak ada loop dekoratif.

## Aksesibilitas
- Kontras teks minimal WCAG AA.
- Focus ring terlihat (`focus:ring-*`).
- Kontrol punya nama aksesibel/label, target sentuh layak, gambar punya dimensi.

## Catatan
Arah ini adalah penyederhanaan dari UI existing; perubahan harus menjaga fungsi aplikasi.
