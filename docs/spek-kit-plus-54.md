# Spek #54: tambah 25 komponen resmi shadcn/ui ke kit, lalu pasang di landing 216 dan 217 (7 Des 2026)

Asal: Johan: "kerjakan #54 B (tambah 25 komponen termasuk blok AI)" (B mencakup A), bentuk kerja orkestra (kotak pilihan). Pertanyaan asal: "apakah sudah semua komponen ?" — patokan situs resmi https://ui.shadcn.com/docs/components (66 komponen, dibaca 7 Des 2026); kit memuat 41.

## Komponen yang ditambah (25)
- `kit-plus.js` (18, agen 1): Aspect Ratio, Button Group, Chart, Code Block, Context Menu, Direction, Drawer, Field, Input Group, Input OTP, Item, Kbd, Menubar, Native Select, Resizable, Sidebar, Spinner, Typography.
- `kit-ai.js` (7, agen 2): Attachment, Bubble, Marker, Message, Message Scroller, Questionnaire, Trace.

## Aturan teknis
1. Sumber: registry resmi shadcn (MIT) `https://github.com/shadcn-ui/ui/tree/main/apps/v4/registry/new-york-v4/ui/<nama>.tsx` (blok baru seperti Questionnaire dan Trace ada di `apps/v4/registry/bases/radix/` dengan kelas `cn-*` dari `registry/styles/style-*.css`; pustaka headless `@shadcn/react` boleh dipakai). Terjemahkan ke JS dengan pola `kit.js`: `h = React.createElement` atau `html` (htm), kelas Tailwind dan `data-slot` DIPERTAHANKAN persis seperti sumber. Kata Inggris yang tampil diganti Indonesia.
2. JANGAN menyunting `kit.js`, `kit.css`, `wireframe.js`, `demo.html`. Modul baru mengimpor yang dibutuhkan dari `./kit.js` (`cn`, `Button`, `Input`, `Separator`, `Sheet`, `Tooltip`, `ScrollArea`, dll. — cek ekspornya).
3. Pustaka tambahan hanya bila komponen resmi memakainya (Chart → `recharts`, Drawer → `vaul`, Input OTP → `input-otp`, Resizable → `react-resizable-panels`, Context Menu / Menubar → `radix-ui` yang sudah ada). Lewat esm.sh, versi dikunci, `?external=react,react-dom`. Baca LICENSE; bukan OSI = BERHENTI dan lapor. Tulis tambahan importmap yang dibutuhkan di kepala modul (komentar) dan di laporan.
4. Ikon: importmap landing membatasi ekspor `lucide-react` (`?exports=...`). Modul baru memakai SVG sebaris (pola `h("svg", ...)` di `SiteHeader`), BUKAN impor lucide baru.
5. Aturan 27 tetap: tanpa `<select>` bawaan kecuali **Native Select** (komponen resmi ini memang `<select>`; beri komentar `// pengecualian aturan 27: komponen resmi Native Select`), tanpa `confirm/alert`, Drawer/Sheet ikut tema, gulir 3-5 px.
6. Modul mengekspor juga `SLOT_NAMES_PLUS` / `SLOT_NAMES_AI`: peta `data-slot` → nama tampilan, format sama dengan `SLOT_NAMES` di `kit.js` (akar = "Nama", bagian = "Nama › Bagian"). Sesi utama menggabungnya ke `kit.js`.
7. Halaman uji sendiri: `templates/_shadcn/demo-plus.html` (agen 1) / `demo-ai.html` (agen 2), salin `<head>` dari `demo.html` + importmap tambahan, tiap komponen tampil minimal satu kali dengan isi Indonesia dan bisa dioperasikan.

## Kriteria terima tahap 1 (keluaran ditempel)
- `node --check` pada modul (dan skrip modul halaman demo yang diekstrak) tanpa galat.
- Demo dibuka Playwright 1536x960 dan 412x915 mobile: galat konsol 0, luap horizontal 0, tiap `data-slot` akar dari peta baru ada di DOM ≥ 1 (tempel daftar ada/tidak).
- Tema gelap: tidak ada teks berkontras < 4,5:1 di komponen baru (ukur).
- Lihat tangkapan sendiri 1536 + 412, terang + gelap.

## Tahap 2 (sesudah tahap 1 digabung sesi utama)
- Agen 3: `templates/216-suratwarga/template-suratwarga.html`; agen 4: `templates/217-lumbungperkakas/...`. Tambah importmap, impor dari `kit-plus.js` + `kit-ai.js`, pakai ke-25 komponen dengan MAKNA di domain landing (mis. 216: Sidebar di dasbor pengurus, Chart jumlah surat per bulan, Input OTP kode verifikasi warga, blok AI "Tanya petugas" dengan Message/Bubble/Attachment; 217: Resizable denah + rincian, Chart pinjaman per kategori, Questionnaire survei kebutuhan alat, Trace riwayat alat). Rupa tetap DS "Teduh Layanan" (`docs/spek-landing-ds-gabungan-52.md`); tanpa nama Claude/Anthropic; blok AI disebut "Tanya petugas"/"Asisten layanan contoh", bukan merek.
- Kriteria: audit_shadcn `gagal = 0`; hitungan 66/66 (41 kit + 25 baru) muncul di DOM pada suatu keadaan; kop 64 tanpa luap 1536/1380/412; satu tombol aksi di layar pertama tetap.

## Pembagian
Sesi utama (opus): spek, penggabungan SLOT_NAMES ke `kit.js`, `LISENSI.md`, tab live chrome-devtools, verifikasi, Papan, commit. Agen 1-4 `sonnet`. Pemeriksa `opus` terpisah sesudah tahap 2. Push hanya atas kata Johan.
