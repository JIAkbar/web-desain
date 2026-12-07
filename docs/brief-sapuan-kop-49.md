# Brief sapuan kop #49 A (7 Des 2026)

Asal: Johan: "navbar seperti smkn8 atau rakpintar saja, kombinasi juga boleh jangan aneh2, perbaiki dan kerjakan". Bentuk kerja: kirim agen banyak (pilihan Johan). Komponen `SiteHeader` sudah ada di kit (`templates/_shadcn/kit.js`, commit e21dfdf, contoh di `templates/_shadcn/demo.html`).

Per landing di jatahmu:
1. Cari kop buatan sendiri (biasanya `<header>` atau komponen `Kop`/`Header` dan menu teleponnya). Catat brand, nav (termasuk submenu), dan CTA yang ada.
2. Ganti seluruh kop itu dengan satu `SiteHeader`:
   - `brand` = nama merek;
   - `sub` = keterangan pendek (opsional);
   - `logo` = SVG kecil yang sudah dipakai landing itu (tanpa bingkai dekoratif);
   - `nav` = menu yang sama;
   - `cta` = satu tombol utama yang sama;
   - `themeKey` = kunci tema yang sudah dipakai landing (cari `localStorage`).
   Tombol mode komponen dan tema SUDAH ada di dalam `SiteHeader`. Hapus `WireframeToggle`/`ThemeToggle` lain yang tadinya ada di kop, kecuali yang memang di luar kop.
3. Hapus CSS dan SVG kop lama yang tidak dipakai lagi (tali, ring, tag, pita, stik, dsb.). Jangan sentuh hero, bingkai data, harga, dan isi lain.
4. Kalau ada bilah tetap lain (bilah bawah telepon, baki melayang) yang hanya berisi nav/tombol yang kini ada di `SiteHeader`, hapus bilah itu. Bilah bawah yang berisi aksi lain dibiarkan.

Pagar:
- Hanya berkas di jatahmu. JANGAN sunting `gallery.html`, `templates/_shadcn/*`, `docs/*`. Jangan commit.
- Server: port sendiri; cek `netstat -ano | findstr :<port>`, jalankan `python -m http.server <port> --bind 127.0.0.1` dari akar repo, matikan sesudahnya, dan sebut PID.

Kriteria per landing (tempel ringkasan satu baris per landing):
- `node tools/audit_shadcn.js http://127.0.0.1:<port>/<path>` → `gagal = 0`. Pakai NODE_PATH=`C:\Users\Johan\.claude\skills\gstack\node_modules`, dan jalankan satu per satu, bukan paralel.
- Ukur dengan Playwright di 1536x960 dan 412x915 mobile:
  - `document.querySelectorAll('header').length` di atas = 1 kop, `[data-slot=site-header]` = 1;
  - tinggi kop 64;
  - merek terlihat di 412;
  - tidak ada luap horizontal.
- Tangkapan layar pertama laptop + telepon per landing ke `%TEMP%\kop49-<agen>\`. LIHAT sendiri minimal 3 landing di jatahmu, lalu sebutkan mana saja.
- `grep` nama kelas/komponen kop lama di berkas = 0. Tempel polanya.

Laporan ≤20 baris: tabel `landing | audit | kop 64 | merek 412 | luap | catatan`, landing yang gagal beserta sebabnya, dan Retrospektif/Distilasi/Retrofit.
