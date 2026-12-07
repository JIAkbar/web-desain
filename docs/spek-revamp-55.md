# Spek #55: revamp landing lama seperti 216/217, palet A (7 Des 2026)

Asal: Johan "kerjakan #55 A (revamp semua landing, warna merek tetap)" lalu "habiskan token weekly sampai 98% yaaa, kirim beberapa agent membuat seperti 216-217" (7 Des 2026).
Gelombang 1 (contoh per kelompok, dinilai Johan sebelum massal): 180-tabungdesa, 181-servis (kit shadcn), 178-roti, 179-mangrove (non-shadcn).

## Acuan
- Implementasi acuan: `templates/216-suratwarga/template-suratwarga.html`, `templates/217-lumbungperkakas/template-lumbungperkakas.html`. Salin pola, susunan, dan cara pakai komponennya.
- Aturan rupa: `docs/spek-landing-ds-gabungan-52.md` bagian "Design system gabungan", "Isi wajib", "Kriteria terima", KECUALI warna (lihat palet A).
- Komponen tambahan: `docs/spek-kit-plus-54.md` (25 komponen `kit-plus.js`, `kit-ai.js`).

## Palet A (keputusan Johan)
- Warna aksi, warna merek, dan fon judul landing lama DIPERTAHANKAN (baca dari berkas lama sebelum mengubah). Teks putih di atas warna aksi kontras >= 4,5:1; kalau kurang, gelapkan sedikit warna yang sama dan catat nilai lama/baru.
- Yang diambil dari 216/217: rupa tenang (kartu tanpa bayangan, tanpa gradien, tanpa kop/bingkai berbentuk benda), radius kartu 12 px / kontrol 8 px lewat `@theme inline { --radius-md: 8px; --radius-xl: 12px; }`, isi `Inter`, lebar isi `max-w-[1280px]`, pita section selang-seling, gerak masuk RakPintar, semua komponen kit + 25 komponen #54.
- Nama merek, domain usaha, dan isi (teks, layanan, data contoh) landing lama dipertahankan dan diperkaya; bukan landing baru.

## Kit sesudah #53 (jangan ditimpa ulang di landing)
- `Card`/`StatCard` sudah tanpa bayangan.
- `StatusBadge`: warna lewat token `--status-<success|warning|danger|info|accent>-<bg|fg|border>` di `:root` dan `.dark`.
- `SiteHeader` punya prop `width` (bawaan `max-w-6xl`); pakai `width="max-w-[1280px]"`.
- `Carousel` sudah memberi bantalan 48 px dan tombol di dalamnya: JANGAN beri `-left-*`/`-right-*` ke `CarouselPrevious/Next`.

## Kriteria terima per landing (keluaran ditempel di laporan agen)
1. `node tools/audit_shadcn.js http://127.0.0.1:<port>/templates/<slug>/<berkas>.html` -> `gagal = 0`, jenis komponen >= 60.
2. `python "C:\1-Johan\10. Pengembangan\AI Skill\00 - Dokumentasi\cek_pola_ai.py" templates/<slug>/<berkas>.html` -> `gagal = 0`.
3. Playwright 1536x960 dan 412x915 (mobile, touch): `[data-slot=site-header]` = 1, tinggi 64, `documentElement.scrollWidth <= clientWidth`.
4. grep `linear-gradient|radial-gradient|JetBrains|Fira Code|Roboto Mono|Claude|Anthropic` di berkas = 0.
5. Warna aksi sama dengan landing lama (sebut hex lama dan baru).
6. Thumbnail `python tools/buat_thumbnail.py <slug>` dijalankan.

## Berkas hasil (#57 A, kata Johan 7 Des 2026)
- Hasil revamp ditulis ke BERKAS BARU `templates/<slug>/template-<nama>-revamp.html`; berkas lama tidak diubah (pola 06/15/86). Thumbnail `thumbnails/<slug>-revamp.webp`. Sesi utama memindah entri galeri ke berkas revamp.

## Catatan wajib dari gelombang 1 (7 Des 2026)
- Carousel: JANGAN dibungkus div ber-padding (`px-10/11/12`) dan JANGAN diberi `px-0`; kit sudah memberi px-12. Slide ±266-292 px di 412, tombol tidak menimpa (temuan pemeriksa).
- Token `--status-*`: setel di `:root` DAN `.dark` bersama, atau pakai bawaan kit.
- Pembicara obrolan = peran manusia ("Petugas contoh"), bukan "asisten" (aturan 32). MessageScroller harus berisi pesan saat digulir.
- Panel `ScrollArea`/Resizable: `[&_[data-slot=scroll-area-viewport]>div]:!block` agar tidak terpotong kanan.
- Grid `lg:grid-cols-[..]` diberi `grid-cols-1 min-w-0` dasar; cek luap di 320 px; label Tabs pendek.
- Formulir dialog muat di 412 dengan galat tampil, sisa ruang lega.
- Warna aksi digelapkan HANYA bila teks di atasnya < 4,5:1; catat lama/baru.
- Buang klaim karangan dari isi lama (sertifikasi, rating bintang, angka "terpercaya oleh") dan foto orang.
- Landing generik: thumbnail `python tools/buat_thumbnail.py <slug>-revamp` dari `tools/.shot/<slug>-revamp.png` 1440x900; jangan hapus/timpa `tools/.shot/` atau skrip ukur milik agen lain (beri nama skrip unik).

## Batas
- Satu agen satu folder landing. Dilarang menyunting `templates/_shadcn/*`, `gallery.html`, `docs/*`, landing lain. Butuh perubahan kit = tulis di laporan.
- Server statis sendiri di port yang diberikan (`npx serve -l <port> .` dari akar worktree), cek `netstat` dulu, matikan sesudah selesai, sebut PID.
- Ukur dengan Playwright, bukan chrome-devtools MCP. Tidak commit, tidak push.
