# Spek: landing shadcn/ui + mode wireframe (antrean #41 A)

Asal: Johan, 6 Des 2026: "jangan buat web threejs lagi, tapi kembangkan landing page yang gallery sebelumnya itu, karena kita kekurangan" + "landing yan gkita buat itu referensi dari sakti yang skrg lagi di kembangin, rak pintar, perpustakaan smkn 8 dengan desisgn system shacdn ui, untuk isi landing dan lain sebagainya tidak boleh homogen harus revamp artinya berbeda antara landing 1 dengan landing yang lain, tapi di pastikan semua komponen, aksi, modal, dan lain sebagainya tersedia dan tidak lupa ada wireframe jika di klik itu ada misal ini komponen ini dan itu". Jawaban kotak pilihan: semua shadcn/ui; acuan = pola UI tiga aplikasi, tema isi bebas; wireframe = tombol alih di kop + klik elemen membuka panel; jumlah = 5 landing per giliran sampai kuota mingguan 88%.

Repo: `C:\1-Johan\10. Pengembangan\Portoweb\.claude\worktrees\baca-hemat-ffa433`. Bahasa halaman: Indonesia. Semua nama, harga, angka fiktif; meta description dan kaki menyebut "contoh"/"fiktif".

## Pelajaran yang dipakai

| Sumber | Isi yang dipakai di sini |
|---|---|
| aturan 27 (UI baku) | dropdown bertema, >5 pilihan searchable; tanpa `<select>`/date bawaan; modal `<dialog>` asli beranimasi masuk-keluar, tanpa `window.confirm`; lencana status = warna + ikon + teks dari satu peta; tabel `table-fixed` + kolom nomor-pilih gaya Airtable + bilah aksi massal; arsip sebelum hapus; skeleton; isian sandi bermata; tombol satu baris; batang gulir 3–5 px; tema terang bawaan + ganti tema View Transition 0,3 dtk + cadangan 400 ms; transisi masuk halaman; reduced-motion mematikan gerak |
| §WEB-254 butir 1–2 | enumerasi jenis kendali dulu; daftar melayang dirender lewat portal `position:fixed`, buka ke atas bila ruang kurang |
| §WEB-255 butir 1, 2, 3 | gerak diukur dengan rAF; reset global di `@layer base`; IntersectionObserver aman StrictMode (WeakSet) |
| §WEB-256 butir 2, 4, 6, 7, 8, 14, 15, 16, 21, 23 | Pilihan ≤5 tanpa Cari; tema anti macet; ChipStatus; sandi bermata; nomor-pilih Airtable; fokus kembali ke pemicu; tabel jadi kartu <640 px; selektor reduce sama persis; fokus lapisan sesudah dialog lain; reset isian lewat MutationObserver `open` |
| §WEB-258 | kartu timbul hangat sebagai SATU pilihan gaya, tidak semua landing |
| §WEB-259 | jalur shadcn/ui penuh (Radix + Tailwind + komponen salin) |
| §WEB-260 | palet merek tiap landing: blok terang DAN blok gelap menyetel semua token yang sama |
| §WEB-261 butir 2, 4, 6 | Tailwind v4 `translate` bukan `transform`; animasi masuk per kartu ber-`--i`; hover `translate` dalam `@media (hover:hover)` |
| aturan 04 | uji laptop 1536x960 + telepon 412x915 |
| aturan 08 | fon bernol polos; `tabular-nums`; `code,kbd,pre,button,input{font-family:inherit}` |
| aturan 25 | foto/ikon contoh hanya dari sumber berlisensi; tanpa foto orang nyata |
| aturan 32 | tidak ada kata Claude/Anthropic/AI-asisten di isi halaman |
| `docs/brief-landing-motion.md` §4–§6 | penanda siap `html[data-ready="1"]`, uji tanpa luap 320/390/1440, Esc + fokus kembali, galat konsol 0, thumbnail sesudah siap |

Kotak masuk pelajaran: `grep -in shadcn kotak-masuk-pelajaran.md` = tidak ada kandidat khusus (6 Des 2026).

Yang TIDAK dipakai: three.js, Babylon, WebGL 3D apa pun (kata Johan). GSAP (lisensi bukan OSI), p5 (LGPL).

## Arsitektur: satu kit bersama, lima landing berbeda

### Kit `templates/_shadcn/` (dibangun sekali, dipakai semua landing)

- `kit.js` — modul ES: komponen shadcn/ui gaya **new-york v4** (kode sumber resmi MIT dari `github.com/shadcn-ui/ui` `apps/v4/registry/new-york-v4/ui/*.tsx`, diterjemahkan ke JS + `htm`, kelas Tailwind dipertahankan). Tiap komponen memasang `data-slot` PERSIS seperti sumber resmi (`data-slot="button"`, `"card-header"`, `"dialog-content"` …) plus `data-variant` / `data-size` bila komponen punya varian.
- `kit.css` — token shadcn (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--ring`, `--radius`, `--chart-1..5`, `--sidebar-*`) terang + `.dark`, `@layer base` reset, batang gulir 4 px, gaya mode wireframe.
- `wireframe.js` — mode wireframe (lihat bawah).
- `demo.html` — halaman etalase semua komponen kit (acuan pembangun + bukti kit jalan). Tidak masuk galeri.
- `LISENSI.md` — versi dan lisensi tiap paket.

Paket (esm.sh / jsDelivr, versi dikunci persis, lisensi dicek dari berkas LICENSE): react + react-dom 19.2.x (pola importmap `templates/169-sawah/template-sawah.html`), `htm` (Apache-2.0), `radix-ui` (MIT), `class-variance-authority`, `clsx`, `tailwind-merge` (MIT), `@tailwindcss/browser` v4 (MIT), `lucide-react` (ISC), `sonner` (MIT), `cmdk` (MIT), `react-day-picker` v9 (MIT), `embla-carousel-react` (MIT). Satu salinan React (cek `?external=react,react-dom`).

Komponen wajib di kit (nama = nama shadcn): Accordion, Alert, AlertDialog, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Carousel, Checkbox, Collapsible, Combobox (Popover + Command), Command, DatePicker (Popover + Calendar), Dialog, DropdownMenu, HoverCard, Input, InputOTP opsional, Label, NavigationMenu, Pagination, Popover, Progress, RadioGroup, ScrollArea, Select (≤5 pilihan), Separator, Sheet, Skeleton, Slider, Sonner (toast), Switch, Table, Tabs, Textarea, Toggle, ToggleGroup, Tooltip. Tambahan pola aplikasi Johan (gaya shadcn, `data-slot` sendiri): `status-badge` (peta status: warna + ikon lucide + teks), `password-input` (tombol mata), `data-table` (nomor-pilih Airtable + bilah aksi massal + Arsip/Pulihkan + pagination + Cari + skeleton), `theme-toggle`, `empty-state`, `stat-card`.

Penyimpangan dari shadcn resmi yang DISENGAJA (aturan 27 menang): Dialog, AlertDialog, Sheet memakai elemen `<dialog>` asli (`showModal`), bukan portal Radix; kelas dan `data-slot` tetap sama dengan shadcn. Esc menutup, fokus kembali ke pemicu, animasi masuk dan keluar, muat tanpa gulir (maks 94dvh). Select hanya untuk ≤5 pilihan; >5 = Combobox searchable. Calendar/DatePicker menggantikan input tanggal bawaan.

### Mode komponen (`wireframe.js`, satu untuk semua landing; diubah 7 Des 2026, antrean #43 opsi C)

Dua mode terpisah, urutan Mati → Label → Kerangka (tombol `[data-wf-toggle]`, pintasan W, Esc mematikan):
- **Label** (`html[data-komponen-label]`): rupa asli tetap; label nama komponen di atas tiap komponen (dari `data-slot`); hitungan komponen per section ("Bagian ini: N komponen", telepon "N komp.").
- **Kerangka** (`html[data-wireframe]`): kerangka abu-abu seperti butir di bawah.

Klik elemen membuka panel "Komponen ini" (opak dan terang di kedua mode). Audit menguji Label (label ≥ 10, hitungan section ≥ 3, latar `body` tidak berubah, panel opak, tanpa luap horizontal di 412) dan Kerangka. Butir lama di bawah berlaku untuk mode Kerangka:

1. Tombol `Wireframe` (komponen Toggle, ikon lucide `Frame`) di kop tiap landing; keadaan di `localStorage` `<slug>-wireframe`; pintasan keyboard `W` (bukan saat fokus di isian).
2. Mode nyala: `html[data-wireframe]` → halaman jadi kerangka abu-abu: warna diganti abu, gambar/kanvas/video jadi kotak abu bertanda silang, tiap `[data-slot]` akar komponen bergaris putus-putus dengan label kecil nama komponen (mis. `Button · outline`). Animasi dihentikan.
3. Klik elemen apa pun saat mode nyala (fase capture, aksi aslinya ditahan) → panel Sheet kanan "Komponen ini":
   - nama komponen shadcn (dari `data-slot` → nama, mis. `dialog-content` → Dialog › DialogContent),
   - varian/ukuran (`data-variant`, `data-size`),
   - aksi: teks dari atribut `data-aksi` yang ditulis pembangun (mis. "Membuka dialog Pesan Katering"), atau "Tidak ada aksi" untuk elemen pasif,
   - jalur induk (komponen yang membungkusnya),
   - tautan dokumentasi `https://ui.shadcn.com/docs/components/<nama>`,
   - tombol "Sorot semua <nama> di halaman".
4. Panel juga punya tab "Daftar komponen": semua jenis komponen di halaman + jumlahnya, diklik = gulir ke contoh pertama.
5. Di telepon panel jadi Sheet bawah. Esc menutup panel; Esc kedua mematikan mode.

### Lima landing giliran 1 (tiap landing BERBEDA)

| Slug | Tema fiktif | Anatomi | Teknik gerak (non-3D) | Gaya rupa |
|---|---|---|---|---|
| `180-tabungdesa` | Koperasi simpan pinjam desa "Tabung Desa" (acuan SAKTI: keuangan, transaksi, laporan) | split lengket: kiri narasi lengket, kanan demo dasbor bergulir | `motion` (paket `motion`, MIT; SAKTI memakai framer-motion): layout animation, angka berjalan | kartu timbul hangat §WEB-258, serif judul |
| `181-servis` | Antrean servis bengkel motor "Servis Kilat" | linimasa vertikal tahapan servis | Web Animations API + SVG (garis linimasa tergambar, roda berputar) | industri: gelap-terang kontras, aksen kuning |
| `182-rantang` | Katering rantang harian "Rantang Ibu" (acuan RakPintar: katalog + pilih) | bento grid | CSS scroll-driven animation + View Transitions (ganti menu hari) | hangat-pastel, sudut besar |
| `183-kemah` | Persewaan alat kemah "Tenda Pinjam" (acuan Perpustakaan SMKN 8: pinjam, kembali, sanksi telat) | gulir horizontal katalog di jalur sendiri | AutoAnimate (`@formkit/auto-animate`, MIT) untuk daftar keranjang/filter + SVG peta jalur | hijau hutan, kartu garis tipis |
| `184-cucian` | Laundry kiloan "Cucian Wangi" (status pesanan, timbang, antar) | majalah kolom | Two.js (MIT) gelembung/mesin cuci 2D yang dikendalikan Slider/ToggleGroup | biru muda bersih, tipografi editorial |

Tema giliran 2–3 ditulis sesudah giliran 1 dinilai (dilarang mengulang tema, anatomi, teknik, atau gaya yang sama).

## Isi wajib tiap landing ("semua komponen, aksi, modal tersedia")

1. **Kop**: NavigationMenu (≥1 menu bertingkat), tombol Wireframe, ThemeToggle, Button utama; di telepon Sheet menu.
2. **Hero** dengan teknik gerak landing itu; minimal satu kendali shadcn (Slider/ToggleGroup/Tabs/Switch) yang MENGUBAH gambar gerak.
3. **Fitur** (Card / Tabs / Accordion / HoverCard / Tooltip).
4. **Coba aplikasi** — demo hidup ala SAKTI/RakPintar/SMKN 8 dengan `data-table`: Cari, filter Combobox (>5 opsi) + Select (≤5), DatePicker rentang, StatusBadge ≥3 status berbeda ikon, nomor-pilih + aksi massal (Arsipkan, Ekspor → Sonner), tab Aktif/Arsip, hapus permanen hanya dari Arsip lewat AlertDialog, Pagination, Skeleton saat "memuat" 0,8 dtk, EmptyState.
5. **Formulir** dalam Dialog: Input, Textarea, Label, Checkbox, RadioGroup, Switch, PasswordInput (bila ada akun), Calendar/DatePicker, validasi + pesan galat, kirim → Sonner sukses + baris baru di tabel.
6. **Harga/paket** dengan Switch bulanan/tahunan atau ToggleGroup; Badge "Paling laris".
7. **Testimoni** dengan Avatar (inisial berwarna, tanpa foto orang) + Carousel.
8. **FAQ** Accordion; **ajakan** dengan Popover/DropdownMenu; **kaki** dengan Breadcrumb/Separator.
9. Sheet (laci detail baris tabel), AlertDialog, Dialog, DropdownMenu, Tooltip, Popover, Sonner: semuanya MUNCUL di halaman.
10. **Tidak ada tombol mati**: tiap Button/tautan punya efek (dialog, toast, gulir, ubah data, tautan nyata) dan atribut `data-aksi` berkalimat Indonesia.

Kriteria terima per landing (dijalankan `tools/audit_shadcn.js`, dibuat agen kit):
- jenis komponen akar berbeda (`data-slot` dipetakan ke nama komponen) ≥ 28;
- Dialog, AlertDialog, Sheet, DropdownMenu, Popover, Tooltip, Sonner, Combobox, DatePicker, data-table, StatusBadge, Skeleton masing-masing ≥ 1 (wajib);
- klik tiap Button yang terlihat → ada perubahan (DOM berubah, dialog terbuka, toast, gulir, atau navigasi); tombol tanpa efek = 0; tombol tanpa `data-aksi` = 0;
- mode wireframe: tombol menyala → `html[data-wireframe]`; klik 3 elemen acak → panel menyebut nama komponen yang benar;
- luap horizontal 0 di 320, 390, 412, 1440, 1536; galat konsol 0; `<select>` dan `input[type=date]` = 0; `window.confirm/alert/prompt` = 0 (grep);
- reduced-motion: `animationName` = `none` di elemen gerak; kontras ≥ 4,5:1 tombol, badge, teks redup, terang + gelap;
- `cek_pola_ai.py` `gagal = 0`; grep fon terlarang = 0.

## Galeri

Kategori baru `shadcn` "shadcn/ui × Wireframe" (ikon sendiri) di `gallery.html`; tiap landing juga `motion` supaya kategori animasi bertambah. Thumbnail `thumbnails/<slug>.webp` lewat `tools/buat_thumbnail.py`. Sesi utama yang menyunting `gallery.html`, bukan agen.

## Pembagian kerja

- Tahap 0: agen kit (`sonnet`) — `templates/_shadcn/*` + `tools/audit_shadcn.js`.
- Tahap 1: 5 agen pembangun (`sonnet`), satu slug per agen, hanya menyunting `templates/<slug>/` + `tools/.shot/<slug>.png` + `thumbnails/<slug>.webp`.
- Pemeriksa (`opus`): rupa lima landing tidak seragam + jalankan ulang audit + serang celah.
- Sesi utama: galeri, uji dua layar, papan, antrean, commit. Push hanya atas kata Johan.

## Batas kuota dan pola kerja (Johan, 6 Des 2026)

Asal: "kalau sudah 88% selesaikan dulu putaran agent sampai selesai meskipun lebih ke 89-90 gak masalah supaya tidak terpotong kode nya, perbaiki pola kerjanya dan kerjakan".

1. Sesi utama membaca `get_usage` SEBELUM mengirim giliran baru (#41) atau landing berikutnya (#42). ≥ 88% = tidak ada kiriman baru.
2. Agen yang sudah berjalan TIDAK dihentikan saat kuota lewat 88%; putarannya diselesaikan sampai berkas utuh, diaudit, dan dicatat (boleh berakhir 89–90%).
3. Agen menulis halaman dalam satu berkas utuh yang langsung bisa dibuka; tidak meninggalkan berkas setengah jadi. Bila agen gagal di tengah, sesi utama memindahkan berkas setengah jadi ke luar galeri (tidak dimasukkan ke `gallery.html`) dan mencatatnya di antrean.
4. Commit lokal per giliran sesudah audit lolos, supaya kerja yang selesai tidak ikut hilang bila giliran berikutnya terpotong. Push hanya atas kata Johan.
