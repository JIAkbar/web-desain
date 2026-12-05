# Spek revamp beranda Portoweb (antrean #38 A)

Ditulis 5 Des 2026 oleh sesi utama (aturan 03 pagar 5, aturan 29). Asal permintaan Johan: "isinya perlu kita revamp dimana proyek2 yang kita kerjakan terpampang nyata disana" (5 Des 2026). Bahan: `docs/kandidat-proyek-beranda.md` (19 proyek terpilih + 3 acuan terpilih), kanvas acuan https://claude.ai/artifact/DmfNqcaGZGaAmH4W7pCE7Y.

Berkas yang disentuh: `index.html` (satu berkas: HTML + `<style>` + `<script>` sebaris), `img/proyek/*.webp` (baru), `docs/referensi_portoweb.md` (bagian Transisi + sumber tangkapan layar), `sw.js` (naikkan versi cache bila daftar berkas berubah). `gallery.html` dan `templates/` TIDAK disentuh.

## 1. Keputusan yang masih milik Johan (bawaan di kolom "Bawaan spek")

Pembangun memakai bawaan ini kecuali Johan menjawab lain sebelum pembangunan.

| # | Keputusan | Pilihan | Bawaan spek | Alasan bawaan |
|---|---|---|---|---|
| K1 | Token rupa beranda | A: pertahankan token beranda sekarang ("studio isometrik": Archivo + Big Shoulders Display, kertas `#f4f3ef`, aksen oranye `#ff5b1f`). B: pindah ke design system JIA di kanvas (Inter, aksen `#2f5596`). | A | Tema terang/gelap, dua bahasa, OG, ikon, dan `theme-color` sudah terpasang di token A; B mengganti identitas seluruh situs dan ikon, di luar lingkup #38. Kanvas hanya memakai JIA sebagai bingkai pameran. |
| K2 | RIRJ (laporan klaim rumah sakit) tampil? | Tampil dengan tangkapan halaman masuk saja / tidak tampil. | Tampil, tangkapan halaman masuk saja, label "Tampilan halaman masuk; data pasien tidak ditampilkan" | Johan memilih 19 termasuk RIRJ ("yang kita buat saja kecuali SMKN 8 dan Rakpintar"); kandidat menandainya berisiko. Bila tangkapan yang ada memuat data, RIRJ dikeluarkan dan dilaporkan. |
| K3 | Bagian lama | Hero 3D isometrik, ticker, fakta, Layanan, Proses (peta isometrik bergulir), Lab, Tentang, Kontak. | Buang: hero 3D + ticker (kolom kiri menggantikan hero). Pertahankan, diurutkan sesudah Proyek: Layanan, Proses, Tentang, Kontak. Lab digabung jadi kartu "Template Library" di grid Proyek (kartu 19). | Tujuan revamp memajang proyek; Brittany Chiang tidak punya hero gambar. Proses isometrik tetap jadi ciri situs. |

## 2. Tata letak (re-layout: sketsa sebelum/sesudah per ukuran layar)

Acuan terpilih: 5 Brittany Chiang (split lengket), 9 Grégory Lallé (grid tangkapan layar bernomor), 3 Andy Clarke (satu baris masalah → hasil).

### Laptop 1536x960 (lebar isi maks `--max` 1240 px)

Sebelum:
```
[ kop lengket: logo | menu | EN | tema ]
[ hero: judul besar        | stage 3D isometrik ]
[ ticker berjalan ]
[ 01 Karya: 6 kartu, lebar w7/w5 berselang ]
[ Layanan ] [ Proses isometrik ] [ Lab ] [ Tentang ] [ Kontak ] [ kaki ]
```
Sesudah:
```
+-----------------------------+------------------------------------------+
| KOLOM KIRI (lengket, 100dvh)| KOLOM KANAN (bergulir)                   |
| JIA (logo + nama)           | 01 Proyek  — 19 kartu, grid 2 kolom      |
| Web Application Developer   |   [01 gambar 16:10] [02 gambar 16:10]    |
| satu kalimat pengantar      |   nama · kategori                         |
|                             |   masalah -> hasil (1 baris)              |
| — Proyek      (aktif: garis |   label syarat bila ada · tautan ↗       |
| — Layanan      memanjang)   |   ...                                    |
| — Proses                    | 02 Layanan (isi lama)                    |
| — Tentang                   | 03 Proses (peta isometrik lama)          |
| — Kontak                    | 04 Tentang (isi lama)                    |
|                             | 05 Kontak (formulir WA lama)             |
| [WA] [email] [GitHub?]      | kaki                                     |
| [EN] [tema]                 |                                          |
+-----------------------------+------------------------------------------+
```
- Kolom kiri ~38% (`grid-template-columns: minmax(300px, 5fr) 8fr`), `position: sticky; top: 0; height: 100dvh`, tanpa gulir sendiri.
- Kop lengket lama TIDAK tampil di ≥1024 px (kolom kiri menggantikannya).
- Menu kiri = penunjuk bagian aktif (scrollspy `IntersectionObserver`): garis di depan label memanjang 32 → 64 px dan teks jadi `--ink` saat bagian itu terlihat (pola Brittany Chiang).

### Telepon 412x915 (batas lipatan nyata 810 px)

Sebelum: kop + burger, hero bertumpuk (judul lalu stage 3D), 6 kartu satu kolom.
Sesudah:
```
[ kop lengket lama: logo | EN | tema | burger ]   (menu laci mnav lama)
[ JIA · Web Application Developer · 1 kalimat ]   (kolom kiri jadi blok biasa, tidak lengket)
[ 01 Proyek ]
[ kartu 01 gambar penuh lebar ]
[ nama · kategori / masalah -> hasil / tautan ]
...19 kartu satu kolom...
[ Layanan ] [ Proses ] [ Tentang ] [ Kontak ] [ kaki ]
```
- Blok pengantar + judul "01 Proyek" + gambar kartu 01 mulai terlihat di atas 810 px.
- Di 1024–561 px: satu kolom halaman, grid proyek 2 kolom; ≤560 px: 1 kolom.

## 3. Isi grid Proyek (19 kartu)

Kalimat "Ringkasan" diambil dari `og:description` / `description` produksi (curl 5 Des 2026), dipendekkan jadi satu baris masalah → hasil. Pembangun TIDAK mengarang klaim baru (angka pengguna, rating, nama klien di luar yang tertulis di situsnya). Versi EN ditulis pembangun dari kalimat ID yang sama (situs dua bahasa: `.id` / `.en`). Hosting dari domain: `pages.dev` = Cloudflare Pages, `vercel.app` = Vercel, `.my.id` = domain sendiri.

| No | Nama | URL | Kategori | Ringkasan ID (masalah → hasil) | Gambar (`img/proyek/`) | Label syarat |
|---|---|---|---|---|---|---|
| 01 | JARANAN | https://naskahku.vercel.app | Instansi | Naskah kuno Kota Malang tersebar di rak → katalog digital: aksara, bahasa, ringkasan isi tiap naskah | jaranan.webp (ada) | — |
| 02 | DIGILAB | https://digilab-ku.vercel.app | Kampus | Tugas akhir dan laporan magang FV UM sulit dicari → repositori karya ilmiah digital | digilab.webp (ada) | — |
| 03 | SAKTI | https://sakti-ku.vercel.app | Kampus | Anggaran dan transaksi kegiatan dicatat terpisah → monitoring anggaran satu pintu | sakti.webp | Tampilan halaman masuk; data anggaran tidak ditampilkan |
| 04 | SARANA | https://saranaku.pages.dev | Kampus | Rekam akademik dan kegiatan mahasiswa tercecer → administrasi subbag Akademik FV UM tertata | sarana.webp | — |
| 05 | SATRIA | https://satriaku.pages.dev | Kampus | Riwayat dan arsip pegawai tercecer → administrasi kepegawaian subbag Keuangan FV UM | satria.webp | Tampilan halaman masuk; data pegawai tidak ditampilkan |
| 06 | SMART-FLIP | https://smart-flips.vercel.app | Kampus | Materi Metode Penelitian tersebar → e-modul: PDF, video, tes formatif tiap pertemuan | smart-flip.webp | — |
| 07 | Stok Opname PD | https://opname-fv.vercel.app | Kampus | Stok bahan lab Perpustakaan Digital dihitung manual → data stok terbuka diperiksa siapa saja | opname-fv.webp | — |
| 08 | ICSAET 2026 | https://icsaet.pages.dev | Acara | Konferensi internasional perlu satu rumah informasi → situs ICSAET 2026, UM | icsaet.webp | — |
| 09 | SD Negeri 1 Ardimulyo | https://sdn1ardimulyo.my.id | Sekolah | Informasi sekolah lewat grup pesan → situs resmi: pengumuman, prestasi, layanan | sdn1ardimulyo.webp | — |
| 10 | 10 Jari Komputer | https://10jari.pages.dev | UMKM | Jasa servis sulit ditemukan → situs servis laptop & printer dengan tombol langsung WhatsApp | 10jari.webp (ada) | — |
| 11 | d'Goorenginsss | https://dgoorenginsss.pages.dev | UMKM | Pesanan gorengan lewat chat tak tertata → menu, jam buka, pesan lewat WhatsApp | dgoorenginsss.webp (ada) | Demo |
| 12 | Stok Lensa KCMTKU | https://kcmtku.pages.dev | Klien | Stok lensa dicatat terpisah dari nota → nota yang langsung mengurangi stok, opname tanpa tutup toko | kcmtku.webp | Aplikasi internal; tampilan halaman depan (koreksi pemeriksa 5 Des) |
| 13 | Faiq Studio | https://faiq-studio.pages.dev | Klien | Studio desain perlu etalase → katalog template PPT dan desain | faiq-studio.webp | — |
| 14 | Iuran Warga Blok HB | https://ppg-hb.pages.dev | Komunitas | Iuran kebersihan dan keamanan dicatat manual → kas warga tercatat dan terbuka | ppg-hb.webp | Tampilan halaman masuk; data warga tidak ditampilkan |
| 15 | Dompet Rumah | https://dompetrumah.pages.dev | Pribadi | Uang keluarga tercatat di banyak tempat → satu buku kas harian dari HP | dompetrumah.webp | Tampilan publik; data keluarga tidak ditampilkan |
| 16 | RIRJ | https://rirj.pages.dev | Kesehatan | Laporan klaim INACBGs disusun manual → laporan rawat inap & rawat jalan otomatis | rirj.webp | Tampilan halaman unggah kosong; data pasien tidak ditampilkan (K2; koreksi pemeriksa 5 Des: tangkapan bukan halaman masuk) |
| 17 | PRD Sistem | https://prd-sistem.pages.dev | Alat | Menulis PRD dari nol lama → jawab beberapa pertanyaan, dapat berkas PRD siap tempel ke asisten AI | prd-sistem.webp | — |
| 18 | Race Timer | https://race-timer.pages.dev | Alat | Undian pemenang membosankan → balapan bebek: isi nama, atur waktu, tekan Mulai | racetimer.webp (ada) | — |
| 19 | Template Library | https://jiaporto.pages.dev/gallery.html (tautan relatif `gallery.html`) | Alat | Tiap proyek mulai dari kosong → 179 template HTML siap pakai | templates.webp (ada) | — |

Tag stack tidak dipasang untuk proyek yang stack-nya belum dibaca dari repo-nya; kartu cukup memuat kategori + hosting. Enam kartu lama boleh mempertahankan tag stack yang sudah tertulis di `index.html` sekarang.

### Aset gambar
- Sumber: `C:\Users\Johan\AppData\Local\Temp\claude\s\523486911880\scratchpad\proyek\*.png` (1440x900, tema terang, reduced-motion; diambil 5 Des 2026 dengan `shot.js` di folder itu). Folder scratchpad bisa terhapus; bila hilang, ambil ulang dengan skrip yang sama (daftar URL ada di dalamnya).
- Ubah jadi WebP 960x600 (rasio 16:10, sama dengan 6 gambar lama), kualitas 78, masing-masing ≤ 120 KB, nama sesuai kolom Gambar. Pakai Python PIL (§WEB-255 butir 10: PIL, bukan sharp/cairo di Windows).
- Sebelum dipakai, SESI UTAMA melihat sendiri 13 gambar baru (bukan agen): tidak boleh ada nama orang, nominal, NIK, data pasien/warga/pegawai. Gambar yang memuat data = kartu itu memakai gambar pengganti polos (nama proyek di atas warna kartu) dan dilaporkan.

## 4. Komponen dan perilaku

- **Kartu proyek** (gaya Grégory Lallé): gambar 16:10 penuh lebar kartu, nomor `01`–`19` besar di pojok kiri atas gambar (`--display`, `tabular-nums`), di bawahnya nama (h3), baris kategori · hosting, satu baris ringkasan, label syarat (teks kecil `--ink-3` dengan ikon gembok bila ada), tautan "Buka situs ↗" (`target="_blank" rel="noopener"`). Seluruh gambar tetap tautan `tabindex="-1" aria-hidden="true"` seperti pola sekarang; tautan teks satu-satunya fokus keyboard.
- **Sorot kartu** hanya di `@media (hover: hover)`: kartu naik 3 px, gambar `scale(1.03)` di dalam bingkai `overflow: hidden`, bayangan dua lapis (§WEB-258 dipakai sebagai acuan rasa, warna dari token K1, tidak menyalin krem RakPintar).
- **Status Live/Demo**: lencana lama `.st` / `.st.demo` dipertahankan (lencana = warna + teks; aturan 27 butir status meminta ikon juga: tambahkan titik bulat untuk Live dan ikon segitiga putar untuk Demo).
- **Penunjuk bagian kiri**: `<nav aria-label="Bagian">` daftar `<a href="#karya">`; `aria-current="true"` pada bagian aktif.
- **Transisi masuk**: pertahankan `.rv` (naik 24 px + pudar 0,8 dtk) untuk judul bagian; kartu proyek masuk berurutan dengan jeda per indeks `--i` (`min(i,4) × 60 ms`), §WEB-261 butir 4. `prefers-reduced-motion`: selektor reduce sama persis dengan selektor animasi (§WEB-256 butir 16).
- Bahasa: semua teks baru punya pasangan `.id` / `.en`. Tema: semua warna dari token; tidak ada heksa baru di luar blok token.

## 5. Pelajaran yang dipakai

Dibaca 5 Des 2026: `kemampuan-web-dev.md` §WEB-254 s.d. §WEB-261, `kemampuan-workflow.md` §WF-248 s.d. §WF-251, `aturan/29`. Tidak dibaca: blok Cloudflare Workers + D1 `kemampuan-stack.md` (beranda statis di Cloudflare Pages, tanpa Workers/D1).

| Bagian | Isi (satu kalimat) | Dipakai di spek ini |
|---|---|---|
| §WEB-254 butir 1 | Enumerasi jenis kendali sebelum menulis komponen; tinggi sentuh ≥ 40 px, tombol ikon ber-`aria-label`. | Ya: kendali beranda = tautan kartu, menu bagian kiri, tombol EN/tema/burger, formulir kontak lama; diukur dengan `ukur-bilah-kendali.js`. |
| §WEB-254 butir 8 | Sapuan kata teknis di teks layar untuk pengguna awam. | Ya: ringkasan kartu tanpa istilah "D1/Workers/R2"; hosting ditulis "Cloudflare Pages"/"Vercel" saja. |
| §WEB-255 butir 1 | Klaim gerak diukur dengan `requestAnimationFrame` + `getBoundingClientRect`, bukan dinilai mata. | Ya: kriteria K-gerak. |
| §WEB-255 butir 10 | Ikon/OG/gambar di Windows dibuat dengan PIL. | Ya: konversi WebP. |
| §WEB-256 butir 16 | Blok `prefers-reduced-motion` bisa kalah spesifisitas; salin selektor persis lalu ukur `animationName`. | Ya. |
| §WEB-258 | Kartu timbul: cincin 1 px + bayangan dekat + bayangan jauh ber-spread negatif; naik saat sorot hanya untuk kartu yang bisa diklik. | Ya sebagai rasa bayangan kartu proyek; palet krem dan serif TIDAK disalin (K1 bawaan A). |
| §WEB-260 | Palet kedua lewat atribut harus punya blok gelap sendiri. | Tidak berlaku: beranda hanya satu palet, terang + gelap. |
| §WEB-261 butir 4 | Animasi masuk di tiap kartu berulang, jeda per indeks `--i`; ukur posisi sesudah animasi selesai. | Ya. |
| §WEB-261 butir 6 | Sorot `:hover` + `translate` wajib di dalam `@media (hover: hover)`. | Ya. |
| §WF-248 butir 1 | Suntingan otomatis berbasis nomor baris meleset diam-diam; baca ulang hasil. | Ya: pembangun memakai Edit berbasis potongan teks unik, lalu membaca ulang bagian yang diganti. |
| §WF-248 butir 3 | Tab lama sesudah deploy memuat bundel basi. | Ya: verifikasi produksi dengan navigasi segar + `?v=n`. |
| §WF-249 butir 1 | Galeri acuan yang hanya mengganti token bukan re-imagine. | Sudah dipenuhi di langkah 3 #38 (kanvas 10 acuan berbeda struktur). |
| §WF-251 butir 3 | Verifikasi tampilan sesudah semua agen penyunting berhenti. | Ya: sesi utama memverifikasi sesudah pembangun selesai. |

Kandidat kotak masuk (belum terbukti umum) yang cocok, hasil `grep -n -i "portoweb" kotak-masuk-pelajaran.md`:
- baris 540: alat audit yang menunggu waktu tetap memberi LOLOS palsu; tunggu penanda siap. Dipakai: ukur sesudah `html[data-ready="1"]` (pasang penanda ini di akhir skrip beranda) atau sesudah `load` + gambar kartu `complete`.
- baris 556: ukur kontras juga di dialog/laci dalam keadaan terbuka di tema gelap. Dipakai: laci `mnav` telepon diukur terbuka di gelap.

## 6. Aturan global yang mengikat

| Aturan | Penerapan |
|---|---|
| 04 dua layar | Laptop `1536x960x1.25` + telepon `412x915x2.625,mobile,touch`, tab terpisah chrome-devtools. Desktop 1920 dilewati: `--max` 1240 px membuat tata letak di atas 1536 sama (sebut di laporan). |
| 05 OG/ikon | Tag OG tidak berubah kecuali `og:description` bila Johan mau menyebut jumlah proyek; `cek_og.py https://jiaporto.pages.dev/` = LOLOS sesudah push. Domain baru (#37) belum ada. |
| 07 tata letak | Ini re-layout: sketsa §2 ditunjukkan dulu (spek ini). Kriteria `ukur-bilah-kendali.js` gagal = 0, nol `rect.right > clientWidth`. |
| 08 fon angka | Nomor kartu memakai `tabular-nums`; sebelum dibangun cek nol Big Shoulders Display dan Archivo tanpa titik/garis (render "0" lalu lihat); kalau bertitik, nomor pakai fon lain yang diizinkan. |
| 22 PDF | Tidak berlaku (tidak ada PDF di beranda). |
| 25 data contoh | Tidak ada foto stok; tangkapan layar milik proyek sendiri. Dicatat di referensi: sumber = produksi masing-masing, tanggal 5 Des 2026. |
| 26 Supabase | Tidak berlaku untuk beranda statis. |
| 27 UI baku | Berlaku sebagian (beranda bukan aplikasi data): tombol sebaris `nowrap`, batang gulir bertema 3–5 px, transisi masuk dicatat di referensi bagian "Transisi", status = lencana warna + ikon + teks, tema terang bawaan. Dropdown/modal/tabel/skeleton tidak ada di beranda. |
| 28 HKI | Tidak berlaku (bukan aplikasi baru; struktur lama dibiarkan). |

## 7. Pembagian kerja

- Satu berkas utama (`index.html`) = satu pembangun; tidak ada pembagian paralel.
- Pembangun: agen `sonnet` (eksekusi dari spek, aturan 03). Brief menyebut: spek ini, §WEB-254 butir 1, §WEB-258, §WEB-261 butir 4 & 6, §WEB-256 butir 16, §WF-248 butir 1 masing-masing dengan satu kalimat isinya (salin dari tabel §5), dan kriteria §8.
- Konversi gambar + pemeriksaan isi gambar: sesi utama (butuh mata dan keputusan data pribadi).
- Pemeriksa: agen terpisah `opus` sesudah pembangun selesai (rupa + sanggahan), plus sesi utama menjalankan kriteria dua layar.
- Push ke `origin/main`: sesi utama, hanya atas kata Johan "push".

## 8. Kriteria terima (perintah)

1. `grep -c 'class="pj ' index.html` = 19 dan tiap URL kolom §3 muncul: `for u in naskahku digilab-ku sakti-ku saranaku satriaku smart-flips opname-fv icsaet sdn1ardimulyo 10jari dgoorenginsss kcmtku faiq-studio ppg-hb dompetrumah rirj prd-sistem race-timer gallery.html; do grep -q "$u" index.html || echo "hilang $u"; done` = tanpa keluaran.
2. `ls img/proyek/*.webp | wc -l` = 19; tiap berkas ≤ 120 KB (`find img/proyek -name '*.webp' -size +120k` kosong).
3. Laptop: kolom kiri `getComputedStyle(...).position === 'sticky'` dan `getBoundingClientRect().top === 0` sesudah gulir ke bagian Kontak; penunjuk aktif berpindah ke "Kontak" (`aria-current`).
4. Telepon: `document.documentElement.scrollWidth <= clientWidth`; judul "Proyek" dan gambar kartu 01 punya `rect.top < 810`.
5. `ukur-bilah-kendali.js` `gagal = 0` di kedua ukuran; nol elemen `rect.right > document.documentElement.clientWidth`.
6. Reduced-motion diemulasikan: semua `.pj` `animationName === 'none'` dan `opacity === '1'`.
7. Kontras teks kartu (nama, ringkasan, label syarat, tautan) ≥ 4,5:1 di tema terang dan gelap (skrip hitung dari `getComputedStyle`, bukan mata).
8. Mode EN: tiap kartu menampilkan ringkasan `.en` tidak kosong (`[...document.querySelectorAll('.pj .en')].every(e => e.textContent.trim())`).
9. Konsol tanpa galat; tangkapan layar laptop + telepon tema terang dilampirkan di laporan.
10. Sesudah push: `cek_og.py https://jiaporto.pages.dev/` = LOLOS, dan `curl -sL https://jiaporto.pages.dev/ | grep -c 'class="pj '` = 19.
