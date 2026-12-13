# Spek #62: landing SaaS, PaaS, IaaS dibangun ulang dengan semua komponen shadcn (13 Des 2026)

Asal: Johan, 13 Des 2026: "buat masing-masing ini 5", "langsung di timpa ... tanpa embel-embel revamp", "yang belum dibuat 5, yang sudah ada revamp", "masih ai slop, butuh di revamp dan semua komponen ada". Pilihan kotak: orkestra; efek 3D dibuang; 66 komponen di TIAP landing.

## Acuan (salin pola dari sini, jangan mengarang pola baru)
- `templates/216-suratwarga/template-suratwarga.html` dan `templates/217-lumbungperkakas/template-lumbungperkakas.html`: importmap, `K`/`P`/`AI`, pemakaian tiap komponen, wireframe (`SiteHeader` sudah memuat tombol Label/Kerangka).
- Kit: `templates/_shadcn/` (`kit.js`, `kit-plus.js`, `kit-ai.js`, `kit.css`, `wireframe.js`). DILARANG disunting. Butuh perubahan kit = tulis di laporan.
- Aturan rupa: `docs/spek-landing-ds-gabungan-52.md` bagian "Design system gabungan" dan "Isi wajib", kecuali warna (lihat bawah).
- `docs/spek-revamp-55.md` bagian "Catatan wajib dari gelombang 1": berlaku penuh.

## Keputusan
- Landing lama: TIMPA berkas aslinya. Tidak ada `-revamp`. Versi lama ada di git (`git show HEAD:<path>`), baca dari sana bila perlu.
- Pertahankan nama merek, domain usaha, warna aksi, fon judul. Buang klaim karangan (rating, "dipercaya N perusahaan", sertifikasi) dan foto orang.
- Tanpa three.js, WebGL, canvas 3D. Hero: SVG/CSS 2D yang diubah oleh kendali shadcn.
- "AI slop" = dilarang: gradien, glow, glassmorphism, bayangan tebal, emoji sebagai ikon, judul gradien, kartu tiga serangkai seragam berulang, angka/klaim tanpa isi. Tenang seperti aplikasi nyata.
- Tiap landing beda susunan: urutan section, bentuk demo utama, dan bentuk harga tidak sama dengan landing lain milik agen yang sama.
- Produk landing harus cocok jenisnya. SaaS = aplikasi siap pakai. PaaS = tempat pengembang menjalankan kode/data tanpa mengurus server. IaaS = sewa server, penyimpanan, jaringan.

## Pelajaran yang dipakai
- §WEB-254: enumerasi jenis kendali dulu; daftar melayang lewat portal, membuka ke atas bila ruang kurang.
- §WEB-255: gerak diukur dengan rAF; IntersectionObserver aman StrictMode.
- §WEB-256: pilihan 1-5 tanpa Cari, >5 searchable; sandi bermata; tabel jadi kartu di bawah 640 px; selektor reduced-motion sama persis.
- §WEB-260: blok `:root` dan `.dark` menyetel token merek yang sama.
- §WF-248, §WF-249: uji di peramban sungguhan pada dua ukuran, bukan baca kode.
- Kandidat (kotak masuk, belum terbukti umum): overlay di dalam `<dialog>` memakai kontainer dari konteks dialog; grid satu kolom `grid-cols-[minmax(0,1fr)]`; Button `link` kontras buruk di primary kuning; satu nama ikon lucide salah mematikan seluruh halaman.

## Kriteria terima per landing (keluaran ditempel di laporan)
1. `python tools/cek_komponen.py templates/<slug>/<berkas>.html` → `gagal = 0` (64 keluarga komponen).
2. `node tools/audit_shadcn.js http://127.0.0.1:<port>/templates/<slug>/<berkas>.html` → `gagal = 0`.
3. `python "C:/1-Johan/10. Pengembangan/AI Skill/00 - Dokumentasi/cek_pola_ai.py" templates/<slug>/<berkas>.html` → `gagal = 0`.
4. Playwright 1536x960 dan 412x915 (mobile, touch): kop 1 buah tinggi 64, `scrollWidth <= clientWidth`, galat konsol 0. Lihat sendiri tangkapannya.
5. `grep -cE "linear-gradient|radial-gradient|backdrop-blur|three|JetBrains|Fira Code|Roboto Mono|Claude|Anthropic"` = 0 (sebut bila ada kecocokan yang sah, mis. kata biasa).
6. Thumbnail: tangkapan 1440x900 ke `tools/.shot/<slug>.png`, lalu `python tools/buat_thumbnail.py <slug>`.

## Pembagian
| Agen (sonnet) | Landing | Port |
|---|---|---|
| 1 | 43-apidev, 86-apidevpro, 132-kodekita (PaaS) | 8801 |
| 2 | baru PaaS: `218-pasangkilat` (deploy aplikasi dari git), `219-dapurdata` (database + backend terkelola) | 8802 |
| 3 | 135-awannusa, 156-pusatdata (IaaS) | 8803 |
| 4 | baru IaaS: `220-sewamesin` (server virtual), `221-gudangobjek` (penyimpanan berkas + CDN), `222-jaringlapis` (jaringan privat + load balancer) | 8804 |
| 5 | 26-analytics, 27-security, 29-projectmgmt, 30-bizanalytics (SaaS) | 8805 |
| 6 | 31-hrtech, 36-kasir, 58-saas-landing, 63-nexadocs (SaaS) | 8806 |
| 7 | 131-rapatin, 133-kanvas, 141-catatku (SaaS) | 8807 |

Berkas baru: `templates/<slug>/template-<nama>.html`. `20-saas` sudah memenuhi, tidak dibangun ulang.

Giliran 1 = agen 1-4, lalu pemeriksa opus. Giliran 2 = agen 5-7, lalu pemeriksa opus.

## Batas agen
- Hanya folder landing sendiri, `tools/.shot/<slug>.png`, `thumbnails/<slug>.webp`. Dilarang menyunting `gallery.html`, `docs/*`, kit, landing lain.
- Server statis `npx serve -l <port> .` dari akar worktree; cek `netstat` dulu; matikan sesudah selesai, sebut PID.
- Ukur dengan Playwright (bukan chrome-devtools MCP). Skrip bantu di scratchpad bernama berawalan `a<n>-`. Tanpa commit, tanpa push.
- Kuota terbatas: jangan baca ulang berkas besar berkali-kali; selesaikan dan uji satu landing sebelum pindah ke berikutnya.

## Temuan giliran 1 (berlaku untuk agen 6, 7, dan #63)
Tiga agen memakai kode konsol, tabel, formulir, dan obrolan yang sama di tiap landingnya, sehingga bagian tengah seragam. DILARANG berbagi skrip perakit untuk bagian itu. Tiap landing: konsol, tabel (kolom dan cara buka rincian), formulir, dan blok obrolan berbeda bentuknya dan isinya mengikuti domain.

- Gerbang tambahan: `python tools/cek_kembar.py <landing seagen>` = gagal 0.

## Temuan pemeriksa SaaS (14 Des; wajib untuk semua landing)
- Tabel di 768: kolom uang, kode, tanggal, dan lencana tidak boleh terpotong elipsis (`whitespace-nowrap` + lebar minimum, atau gulir mendatar 640-1023 px). Uji 768.
- Rupa tabel, obrolan, dan kuis tidak boleh pola yang sama di tiap landing (tabel daftar berkelompok, papan baris, linimasa; di 412 satu baris utama + satu baris kecil).
- Angka antar bagian harus cocok. Tidak ada komponen tempelan (kuis, kotak ikon pengganti gambar, target klik kanan kosong) yang tidak terhubung ke alur. Tanpa panel kosong besar. Teks SVG terbaca di 412. Petunjuk "klik kanan" jadi "tekan lama" di layar sentuh.

## Temuan pemeriksa #63 (14 Des; wajib)
- Komponen `Questionnaire` tetap wajib, tetapi bentuknya jangan kartu "dua pertanyaan" berdiri sendiri: tanam di alur (langkah formulir, penyaring katalog, obrolan).
- Obrolan terisi 2-4 pesan contoh sejak awal. Pola "bilah sisi + panel geser + grafik" dan hero "penggeser + petak" jangan diulang. Status, tanggal (hari ini 14 Des), harga paket, dan KPI harus saling cocok.

## Temuan pemeriksa 229-236 (14 Des; wajib)
- DILARANG: blok "bilah sisi + panel geser + grafik" (+3 kartu KPI) sebagai ruang pengelola; gugus tempelan "Command cari + kotak berkas .txt/.json + lipatan + dua tombol outline"; tabel "tab Aktif/Arsip + cari + status + nomor + titik tiga + Menampilkan 1-5 dari N" dengan rupa bawaan; kuis kartu berdiri sendiri. `Sidebar` tetap wajib dirender, tetapi di tempat yang masuk akal (laci menu, navigasi dokumen), bukan rangka tiga kolom yang sama.
- Komponen wajib ditanam di alur nyata domain. Placeholder berwarna `muted-foreground`; kode contoh dan kalimat galat beda per landing. Obrolan 2-4 pesan. KPI, tab, status, tanggal (hari ini 14 Des) harus cocok.

## Temuan pemeriksa 259-272 (14 Des, wajib dihindari)
- Kuis tidak boleh berupa kartu dua radio + tombol; lebur ke langkah formulir atau obrolan, dan tidak boleh diam-diam menahan tombol kirim.
- Placeholder harus jelas sebagai contoh (bukan tampak terisi); galat muncul di isiannya, terlihat di layar (gulir dan fokus), ber-aria-invalid.
- Tab "Aktif" tidak memuat baris yang sudah tuntas. Kalender di 412 tetap memuat baris hari.
- Petunjuk keyboard ("Tekan Tab") tidak tampil di perangkat sentuh. Kotak teks salin tidak terpotong di 412.

## Temuan pemeriksa 273-276 (14 Des)
- Layar sentuh: tanpa "Tekan Tab"/petunjuk keyboard; "klik kanan" diganti "tekan lama".
- Dilarang gugus korsel gambar garis + blok sandi/Masuk yang tak terhubung alur.
- Kirim formulir kosong di 412: fokus + gulir ke isian pertama yang salah; langkah berikutnya terlihat sesudah lanjut.
