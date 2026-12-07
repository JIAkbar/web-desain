# Spek #49 A: kop bersama landing shadcn (7 Des 2026)

Asal: Johan, 7 Des 2026: "kerjakan #49 A (navbar aneh di landing shadcn) navbar seperti smkn8 atau rakpintar saja, kombinasi juga boleh jangan aneh2, perbaiki dan kerjakan". Bentuk kerja dipilih Johan: kirim agen banyak.

## Acuan (dibaca, tidak disalin merek)
- RakPintar `C:/1-Johan/10. Pengembangan/RakPintar/app/src/App.tsx:98-124`: `sticky top-0 h-16 border-b bg-card`; logo + nama (subjudul kecil hilang saat gulir); nav teks `rounded px-3 py-2 text-sm`, aktif `bg-accent font-medium`; tombol tema di ujung; kop menyembunyikan diri saat gulir turun dan kembali saat gulir naik atau difokus.
- SMKN 8 `C:/1-Johan/10. Pengembangan/Perpustakaan SMKN 8/frontend/src/components/Kop.tsx`: baca untuk menu telepon (Sheet) dan tombol masuk.

## Komponen kit `SiteHeader` di `templates/_shadcn/kit.js` (ekspor baru)
Props: `brand` (teks), `sub` (teks kecil opsional), `logo` (elemen ikon/SVG kecil), `nav` (array `{label, href, items?}`; `items` = submenu lewat NavigationMenu), `cta` (`{label, href|onClick, icon?}` opsional), `extra` (elemen opsional di kanan sebelum tombol).

Tata letak:
- Laptop: logo + brand di kiri; nav teks lurus di tengah atau kiri setelah brand; di kanan berurutan: `extra`, `WireframeToggle` (ikon, ukuran sama dengan tombol tema), `ThemeToggle`, Button CTA.
- Semua tombol tinggi 36 px, tanpa rotasi atau kemiringan, tanpa gambar dekoratif di dalam tombol.
- Telepon (< 768 px): logo + brand pendek di kiri, lalu `WireframeToggle`, `ThemeToggle`, dan tombol Menu yang membuka `Sheet` berisi nav + CTA. Nama merek wajib tampil.
- `sticky top-0`, `bg-background/90 backdrop-blur border-b`, tinggi 64 px. Sembunyi saat gulir turun lebih dari 80 px, kembali saat gulir naik atau saat fokus. `prefers-reduced-motion` tanpa animasi.
- Warna dari token tema (`--primary`, `--background`), jadi tiap landing beda lewat token, bukan bentuk.
- `data-slot="site-header"`, masuk `SLOT_NAMES` supaya mode Label menamainya "SiteHeader".
- Aksesibilitas: `<header>` + `<nav aria-label="Menu utama">`, tautan aktif `aria-current`.

## Kriteria terima komponen
- `templates/_shadcn/demo.html` memakai `SiteHeader`.
- `node tools/audit_shadcn.js http://127.0.0.1:<port>/templates/_shadcn/demo.html` → `gagal = 0`.
- Tidak ada luap di 320/412/1536.
- Brief `docs/brief-landing-shadcn-agen.md` butir 9–11 bagian kop DIGANTI: kop wajib `SiteHeader`, bentuk kop bertema dilarang; kreativitas pindah ke hero, bingkai data, dan harga.

## Sapuan landing (sesudah komponen jadi)
Tiap landing shadcn: kop buatan sendiri dihapus dan diganti `SiteHeader` dengan brand, logo kecil, nav, dan CTA yang sama dengan isi lama. Gaya CSS kop lama ikut dihapus. Isi lain tidak diubah. Kriteria per landing: audit `gagal = 0`, cek pola `gagal = 0`, tangkapan laptop + telepon dilihat.
