# Spek #52: 2 landing dengan design system gabungan RakPintar + SMKN 8 + SAKTI (7 Des 2026)

Asal: Johan: "bisa buatkan 2 landing dengan design system dan referensinya dari rakpintar, smkn8 dan sakti yang baru dengan semua komponen di design sistem, termasuk gunakan wireframe dan tampilkomponen, kirim 2 agent". Pilihan kotak: "2 usaha baru, DS gabungan", tema dipilihkan sesi. Tambahan: "tampilkan juga secara live di devtools 2 tab".

Latar: landing 180-215 dibuat dengan kop/bingkai berbentuk benda tema (gimik), dan Johan menilainya aneh (#49). Dua landing ini sebaliknya: rupa TENANG seperti aplikasi nyata Johan (RakPintar, Perpustakaan SMKN 8, SAKTI). Bedanya dari landing lain ada di isi dan domain, BUKAN di bentuk komponen.

## Pelajaran yang dipakai
- §WEB-260: token merek di `<style id="merek">`, blok `:root` dan `.dark` menyetel token yang sama; kelas komponen kit tidak ditimpa.
- Aturan 27 (UI baku): dropdown bertema (>5 opsi searchable = Combobox), tanpa `<select>`/`input[type=date]`/`confirm()`; status = lencana warna + ikon + teks; tabel `table-fixed` + kolom nomor-pilih; arsip sebelum hapus; skeleton; modal `<dialog>`; tombol/chip satu baris; gulir 3-5 px.
- Aturan 08: fon tanpa nol bertitik; angka kolom `tabular-nums`.
- Aturan 25: tanpa foto orang; avatar inisial; data fiktif ditandai "contoh".
- Aturan 32: tanpa kata Claude/Anthropic/AI di isi.
- #49 A: kop WAJIB `SiteHeader` dari kit (sudah memuat tombol mode komponen = Wireframe/Label, dan tema).
- Anti-seragam lama di `docs/brief-landing-shadcn-agen.md` (kop/bingkai/harga berbentuk benda) TIDAK berlaku untuk #52; yang berlaku spek ini.

## Design system gabungan "Teduh Layanan"

Sumber per keputusan (dibaca 7 Des 2026):
| Bagian | Diambil dari | Nilai |
|---|---|---|
| Kanvas, kartu, garis | SMKN 8 `frontend/src/tema-dasar.css` (Notion) | kanvas `#ffffff`, kartu putih, garis `rgba(55,53,47,.09)`, kartu TANPA bayangan |
| Pita bagian (selang-seling) | RakPintar `app/src/tema.css` | `--muted: #f9f6f2` krem untuk latar section genap |
| Teks | SMKN 8 | teks `#37352f`, redup `#615d59` (5,99:1), judul `#1f1e1b` |
| Fon | SMKN 8 | judul Nunito 800 (letter-spacing -0.01em), isi Inter 400/500/600 (Google Fonts) |
| Radius | SAKTI `src/index.css` (peran radius) + SMKN 8 | kartu 12 px, kontrol (tombol/isian) 8 px = `min(kartu, 8px)`, pil 9999 px. Set `--radius: 0.75rem` dan pastikan tombol 8 px |
| Aksi utama | SMKN 8 (216) / RakPintar (217) | satu tombol utama berwarna per layar; lainnya outline/ghost |
| Warna status | RakPintar `--lbl-*` | hijau `#e3f4ea/#1b6640`, biru `#e4edfb/#1f4b9c`, kuning `#fbf0d2/#6e4b00`, merah `#fdeceb/#a61f15`, ungu `#efe8fb/#55349e`, abu `#eeebe5/#514f49` (lewat `StatusBadge`) |
| Tabel & angka | SAKTI | tabel padat (baris 40-44 px), angka `tabular-nums`, kartu ringkasan `StatCard` di atas tabel |
| Lebar isi | SMKN 8 | `max-w-[1280px] mx-auto px-5` |
| Gerak | RakPintar `index.css` | masuk halaman 0,2 dtk translateY(6px); blok berurutan jeda 30 ms (maks 120 ms); hover tombol naik 1 px; semua mati di `prefers-reduced-motion` |
| Gelap | SMKN 8 | latar `#191919`, kartu `#202020`, teks `#d4d4d4`, redup `#9b9b9b`, garis `rgba(255,255,255,.09)` |

Larangan rupa: gradien, bayangan tebal, bentuk benda di kop/bingkai, judul miring, teks di dalam gambar, emoji sebagai ikon, lebih dari satu warna aksi.

## Dua landing

| Slug | Merek (fiktif) | Domain | Aksi | Kategori galeri | Hero gerak (dari pola RakPintar/SAKTI) | Agen, port |
|---|---|---|---|---|---|---|
| `216-suratwarga` | Surat Warga | layanan surat pengantar RT/RW daring | biru `#0075de` (teks putih 4,57:1); gelap `#3a8fe0`-ish, ukur ≥4,5 | `portaldesa` | SVG alur surat: Pengajuan → RT → RW → Kelurahan, garis tergambar (stroke-dashoffset) lalu titik berjalan; `Tabs` jenis surat (Domisili, SKTM, Usaha, Pindah) mengubah jumlah tahap dan lama tiap tahap | agen 1, 8792 |
| `217-lumbungperkakas` | Lumbung Perkakas | perpustakaan alat warga (pinjam bor, tangga, tenda) | hijau `#278458` (teks putih 4,64:1); gelap ukur ≥4,5 | `komunitas` | SVG denah gudang dengan rak muncul bertahap (pola `rak-masuk` RakPintar) dan rute dari pintu ke rak; `ToggleGroup` kategori alat menyorot rak tujuan + rute | agen 2, 8793 |

Gerak dibuat tangan dengan SVG + CSS/WAAPI, tanpa pustaka.

## Isi wajib tiap landing
Ikuti "Isi wajib tiap landing" dan "Kriteria terima" di `docs/spek-landing-shadcn.md` (semua komponen kit, demo `DataTable` ala SAKTI dengan arsip/aksi massal, formulir dalam Dialog, harga, testimoni inisial, FAQ, kaki), dengan perubahan:
- Susunan halaman boleh seperti halaman produk biasa (kop, hero, fitur, coba aplikasi, harga, testimoni, FAQ, ajakan, kaki). Tenang dan rapi lebih penting dari unik.
- Harga: kartu sederhana (boleh 3 kolom) + `Switch` bulanan/tahunan. Untuk 217 boleh "Iuran anggota" (gratis/warga/lembaga).
- Mode komponen (`WireframeToggle` di `SiteHeader`): Label menampilkan nama komponen di tiap elemen, Kerangka menampilkan abu-abu; panel "Komponen ini" harus menyebut nama komponen benar.

## Kriteria terima (per landing, keluarannya ditempel)
1. `node tools/audit_shadcn.js http://127.0.0.1:<port>/templates/<slug>/<berkas>.html` → `gagal = 0`, jenis komponen ≥ 28.
2. `python "C:\1-Johan\10. Pengembangan\AI Skill\00 - Dokumentasi\cek_pola_ai.py" templates/<slug>/<berkas>.html` → `gagal = 0`.
3. Playwright 1536x960, 1380x860, 412x915 mobile: `[data-slot=site-header]` = 1, tinggi 64, tanpa luap horizontal, merek terlihat di 412.
4. `getComputedStyle` judul = Nunito, isi = Inter; radius kartu 12 px, tombol 8 px; tepat 1 tombol berwarna aksi di layar pertama di luar kop (ukur).
5. grep `linear-gradient|radial-gradient` di berkas = 0 (kecuali kerangka wireframe kit); grep `JetBrains|Fira Code|Roboto Mono` = 0.
6. Kendali hero mengubah gambar (selisih piksel area panggung > 5%, dengan reduced-motion) di 412 dan 1536.
7. Thumbnail `thumbnails/<slug>.webp` via `tools/buat_thumbnail.py <slug>` dari tangkapan 1440x900.

## Pembagian kerja
- Sesi utama (opus): spek ini, server live port 8781 + 2 tab chrome-devtools (dilihat Johan), galeri, verifikasi tiga ukuran, Papan, commit. Push hanya atas kata Johan.
- Agen 1 (`sonnet`): `templates/216-suratwarga/template-suratwarga.html` + shot + thumbnail.
- Agen 2 (`sonnet`): `templates/217-lumbungperkakas/template-lumbungperkakas.html` + shot + thumbnail.
- Pemeriksa (`opus`, agen terpisah sesudah keduanya selesai): menilai rupa terhadap tabel DS di atas, menjalankan ulang audit, menyerang celah.
- Agen memakai Playwright untuk ukur, BUKAN chrome-devtools MCP (dipakai sesi utama untuk tab live).
