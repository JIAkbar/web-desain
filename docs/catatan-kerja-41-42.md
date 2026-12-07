# Catatan kerja #41 / #42 (untuk lanjut sesudah konteks diringkas)

Diperbarui: 6 Des 2026. Mode Johan: "lanjut terus" sampai kuota mingguan 88% (agen yang sedang jalan diselesaikan walau 89–90%).

## Keadaan
- Spek `docs/spek-landing-shadcn.md`, brief agen `docs/brief-landing-shadcn-agen.md` (+ "Pelajaran giliran 1").
- Kit `templates/_shadcn/` (commit c47e189; perbaikan `overlayHost()` di c4f406f). Audit `tools/audit_shadcn.js`.
- Selesai + di galeri: 180–184 (c4f406f), revamp 58 (c4f406f), 15 (fec0eec), 57 (917fafc). Papan #58, #59.
- Berjalan (6 Des): pembangun 185 Lumbung (Konva, port 8841), 186 Kos Rukun (mo.js, 8842), 187 Rumah Nada (Paper.js, 8843), 188 Pasar Kreatif (D3, 8844), 189 Surat Desa (Canvas+WAAPI, 8845); pemeriksa opus giliran 1 (port 8850); revamp #42 putaran 4 = No. 40 apotek (port 8830).
- Urutan revamp #42: kategori sidebar atas ke bawah (`gallery.html` data-cat): ecommerce ✓15, konsultan ✓57, saas-landing ✓58, bisnis, apotek (berjalan 40), instansi (32), klinik, koperasi, portaldesa, pendidikan, …
- Teknik gerak sudah dipakai: motion, WAAPI+SVG, CSS scroll-driven + View Transitions, AutoAnimate, Two.js, Vivus, Konva(2x), mo.js, Paper.js, D3, Canvas2D+WAAPI, Rough.js.
- Kuota mingguan: 71% awal → 74% (sesudah 10 landing + kit). Konteks sesi utama 61%.
- Server tampilan devtools: `python -m http.server 8790 --bind 127.0.0.1` (latar). Tab devtools 1 = laptop 1536x960x1.25, tab 3 = telepon 412x915x2.625. Matikan di akhir sesi.

## Langkah per landing selesai
1. Tempel entri galeri (sesi utama), revamp = ganti entri n lama ke path `-revamp.html`.
2. Buka di devtools tab 1/3, tangkap, kirim ke Johan.
3. Commit lokal. Papan + antrean diperbarui. Push hanya atas kata Johan.
4. `get_usage` sebelum kiriman baru; ≥88% = berhenti kirim.

## Pembaruan (6 Des, konteks sesi utama 73%, kuota 75%)
- Pemeriksa opus giliran 1: 2 bug kit tinggi (Select di Dialog; menu di AlertDialog tertutup) → diperbaiki `OverlayHostCtx` (d617474). Bagian tengah seragam → aturan "Anti-seragam" butir 1–6 di brief.
- Perapian anti-seragam selesai + commit: 182 (1685016), 184 (bb4ddf7), 185 (60c6760), 183 (58cc79d), 181 (187e238). 189 baru (de77cd6).
- Masih berjalan: 180 putaran ke-2 (kop buku tabungan + tabel banding), 186, 187 (perapian), 188 (bangun), revamp 32 instansi.
- Sisa seragam yang belum diputuskan: harga kalkulator+nota di 182/184/185/189; bingkai buku berjilid 180/183/184/185 → minta pemeriksa giliran 2 menilai.
- Berikutnya: pemeriksa opus giliran 2 (180–189 + revamp 57/40/32), lalu revamp agen merapikan 58/15/57/40 menurut anti-seragam; giliran 3 (190–194) bila kuota < 88%.

## Pembaruan 2 (6 Des, konteks 80%, kuota 75%)
- Pemeriksa g2: bug kit tuntas 11/11; label wireframe menembus kop → diperbaiki `topBar()` (d88ad32); thumbnail 183/185/186/189 diambil ulang (skrip scratchpad/thumb/shot.js).
- Putaran 3 berjalan (resume agen lama): 187 (menu layar penuh, map tab alat, kupon), 185 (kop transparan, papan kapur, tarif per rak), 180 (layar teller, langganan bertingkat), 183 (bilah bawah laptop, label gantung).
- Revamp #42: 58/15/57/40 dirapikan (26ce444), 32 (80e7b17); agen revamp BARU sedang 14 klinik (port 8830).
- Sesudah putaran 3: giliran 3 (190–194) dengan "Peta bentuk terpakai" di brief; pemeriksa g3.

## Pembaruan 3 (6 Des, konteks sesi utama 84% — sebelum diringkas)
- Putaran 3 selesai + commit: 180 (4c89e70), 187 (ea52efc), 183 (7893bc6). 185 putaran 3 MASIH BERJALAN (agen 185, port 8841: kop transparan, papan kapur, tarif per rak) — commit sesudah lapor.
- Revamp #42: 14 klinik selesai (9f3ee28). Berjalan: 39 koperasi (agen revamp kedua, port 8830). Urutan sesudahnya: portaldesa (41), pendidikan (33), lalu kategori sidebar berikutnya.
- Catatan untuk pemeriksa g3: 187 map bertab mirip 57; 187 kop tanpa logo, tombol Menu melayang bisa menutup judul di telepon; 180 teller mirip layar kasir 15; 183 uji peta + dialog belum diulang; 40 struk bergerigi mirip 184.
- Berikutnya: commit 185 → pemeriksa opus g3 (180, 183, 185, 187, 14, 39) → giliran 3 (190–194) dari "Peta bentuk terpakai". Kuota 75% (get_usage), batas 88%.
- Mode Johan: "lanjut terus"; hasil tiap agen ditampilkan di devtools (tab 1 laptop, tab 3 telepon, server 8790).

## Pembaruan 4 (6 Des, konteks 89%, kuota 76%)
- Pemeriksa g3 selesai; wireframe semua bilah fixed/sticky (1a66f9c); 185 sentuh (4aee466); 187 putaran 4 (0a1f4b5).
- Giliran 3 DIKIRIM: 190–194, bentuk ditetapkan di `docs/giliran3-shadcn.md` (port 8861–8865). Tunggu lapor → galeri (cats ["shadcn","motion",<domain>]) → devtools → commit.
- Revamp #42 agen kedua: 39 ganti bingkai kapur → 14 kop → 41 portaldesa (port 8830).
- Sesudah giliran 3: pemeriksa opus g4 (190–194 + 39, 14, 41).

## Pembaruan 5 (6 Des, sesudah ringkasan konteks, kuota 76%)
- 33 + 41 commit 4930340; 194 commit aa734e1 (perbaikan urutan hero telepon dikirim balik ke agen a94443ce, belum commit).
- Agen revamp = a922c501 (resume lewat SendMessage). Sedang: No. 6 dokumen (kategori database) → `template-dokumen-revamp.html`, port 8830.
- 190–193 masih membangun. Sesudahnya pemeriksa opus g4 (190–194 + 39, 14, 41, 33).

## Pembaruan 6 (7 Des, kuota 77%, konteks sesi 59%)
- Giliran 3 (190–194) selesai + perbaikan pemeriksa g4: 190/33 ad2d9f9, 191 8297e4a, 192 c70aa4f, 193 be196cd, 194 1535bae. Kit Slider aria-label + brief butir 9 d1e6e50. Papan #62.
- Berjalan: 33 sisa (ToggleGroup pecah, nama sekolah telepon, panel kosong) di agen 190; revamp agen (a922c501): 06 perbaikan telepon → 37 database.
- Giliran 4 DIKIRIM (5 sonnet): 195–199, spek `docs/giliran4-shadcn.md` (kolom Hero + letak Wireframe/tema), port 8871–8875.
- Antre untuk revamp agen: ruang kosong 39 dan 41, label skala 39 ditutup biji (sanggahan g4 no. 7–8).

## Pembaruan 7 (7 Des, kuota 78%, konteks sesi 78%)
- Giliran 4 masuk galeri: 195 (4c8cb74, 92d084a), 196 (b667763), 198 (4eed44b), 199 (9e4aaaa). 197 masih membangun (port 8873).
- 196 perbaikan berjalan (kop laptop jangan gugus tombol kanan; judul telepon menindih kamera). Berkas sedang diubah agen, belum commit.
- Revamp: 33 selesai (141d18d, 1f5e653); 37 + 06 (aa09c93). Agen revamp sonnet BARU sedang: 39 → 41 → revamp 64 trackbase → perbaikan hero/kop telepon 37. Berkas 37/39/41 sedang diubah, jangan commit sebelum lapor.
- Brief: butir 9 (pemeriksa g4), 10 (nama merek telepon, ToggleGroup, hero di layar pertama), catatan ikon size-4/`!h-auto`.
- Berikutnya: terima 196/197 + revamp → pemeriksa opus giliran 5 (195–199 + 06, 37, 64 + sapuan butir 9–10 atas landing shadcn lama) → giliran 5 bila kuota < 88%.

## Pembaruan 8 (7 Des, kuota 78%, konteks sesi 84%: akan diringkas)
- Giliran 4 tuntas + di galeri: 195 (4c8cb74, 92d084a), 196 (b667763, 624066a), 197 (7b247f9), 198 (4eed44b), 199 (9e4aaaa).
- Revamp: 64 TrackBase baru + 37 hero kueri + 39/41 butir 9–10 (e56ce95). Entri galeri n:64 kini menunjuk `-revamp.html`.
- BERJALAN: pemeriksa opus giliran 5 (195–199, 06, 37, 64, 39 + sapuan butir 9–10 atas 180–189, 58, 15, 57, 40, 32, 14 + panel wireframe telepon tembus pandang). Port 8852. Tunggu lapor → perbaiki sanggahan (resume agen pembangun masing-masing; revamp = agen sonnet revamp terakhir).
- Antrean revamp berikutnya: kategori `database` sisa No. 65 SchemaHub, lalu kategori `apidev` (43, 86).
- Giliran 5 landing baru (200–204) bila kuota < 88%: tulis `docs/giliran5-shadcn.md` dengan kolom Hero + letak Wireframe/tema (wajib terlihat saat diam, karena audit mengklik).

## Pembaruan 9 (7 Des, pemeriksa g5 lapor; konteks sesi ±88%)
- Kit diperbaiki dan di-commit: panel wireframe opak (`kit.css`, selektor `html[data-wireframe] [data-wf-panel]`), DataTable prop `countText` (kit.js). Diuji: panel bg rgb(255,255,255) di 195/182; audit 197 `gagal = 0`. Brief butir 11.
- SISA SANGGAHAN g5 (belum dikerjakan, kirim ke agen berikutnya):
  1. TINGGI 06: hero breadcrumb + judul + 2 tombol; badge di atas judul bagian; bingkai kayu hanya di tepi → agen revamp sonnet (a1c8fcd6…).
  2. TINGGI kop 198 kembar dengan 195 → agen 198 (ae014130…): kop bentuk baru di luar Peta.
  3. SEDANG kop butir 7 di 199 (stiker FRAGILE kanan) dan 64 (Wireframe+tema+Tambah tugas kanan); 37 dan 196 mendekati.
  4. SEDANG retrofit landing lama: 181 (breadcrumb, ToggleGroup pecah), 182/183/189 (merek telepon), 183/185/187 (StatCard pasangan), 188 (breadcrumb, ToggleGroup pecah, merek "PKN"), 58/57/14/40/32 (breadcrumb hero), 57/14 (StatCard pasangan).
  5. RENDAH: 196 judul menimpa rol film + "ISI PAKET" pecah di 768; 64 label Gantt tertimpa garis; ruang kosong Harga 196/198; penghitung 197 tidak konsisten; klik overlay menutup Dialog formulir tanpa konfirmasi (195, 199).
- Kuota 78% (get_usage terakhir).
- (7 Des, sesudah Pembaruan 9) Sanggahan g5 no. 1–3 + 199 selesai: 198 d667adb, 199 af419ac, 06/37/64 (commit berikut). Sisa: retrofit landing lama (daftar di Pembaruan 9 butir 4) + RENDAH 196/197.
- (7 Des) Johan: "nnt saja wes", jadi kerja DITUNDA sebelum batch berikutnya dikirim. Tidak ada agen yang sedang jalan. Saat dilanjutkan: kirim batch tanpa berhenti sampai get_usage 88% (memori feedback_jalan-terus-sampai-kuota). Urutan: retrofit butir 9–10 (Pembaruan 9 butir 4), giliran 5 (200–204, tulis docs/giliran5-shadcn.md), revamp 65 SchemaHub lalu apidev 43/86. Total di galeri: 32 landing shadcn (20 baru 180–199, 12 revamp).

## Pembaruan 10 (7 Des 2026, keadaan kerja untuk dilanjutkan)
- Johan: "kerjakan sampai 90% kuota weekly yaa, kirim 3 agent buat landing baru, dan 1 agent revamp ... tanpa AI Slop". Mode "lanjut terus" aktif. Kuota 83% terakhir dibaca.
- Selesai + commit lokal (belum push sejak baf3b8f): #43/#44/#47/#48 sudah push; sesudahnya revamp 65 (d183bce), 200 (a5bc782), revamp 43 (47e43d9), 202 (865aa52), 201 (c276f8a).
- Agen jalan: 203-sewatenda (port 8881), 204-duplikatkunci (8879), 205-fotokopi (8878), revamp 86 (8880). Spek: `docs/giliran5-shadcn.md`.
- Pola berulang: agen melaporkan perbaikan kalimat yang belum diterapkan (200, 43, 202, 201); sesi utama menerapkan sendiri lalu cek_pola_ai. Brief butir 12 sudah diperkuat.
- Alur tiap laporan agen: lihat tangkapan devtools (tab 1 laptop, tab 2 telepon, server sesi utama port 8882), terapkan kalimat, tambah entri galeri sesudah n:199..n:205 + baris peta di brief, commit, kirim agen berikutnya.
- Sisa yang belum: retrofit butir 9-10 landing lama, aturan 27 retrofit belum dicek, push menunggu kata Johan.

## Pembaruan 11 (7 Des 2026)
- Johan: "kerjakan #49 A ... navbar seperti smkn8 atau rakpintar saja, kombinasi juga boleh jangan aneh2". Bentuk: kirim agen banyak (pilihan kotak).
- Tahap 1 jalan: agen sonnet buat `SiteHeader` di kit + ganti brief kop (spek `docs/spek-kop-bersama-49.md`, port 8883).
- Tahap 2 (sesudah tahap 1): 4 agen sonnet sapu kop ±41 landing shadcn (180-206 + revamp 06,14,15,32,33,37,39,40,41,43,57,58,64,65,86,42), dibagi tanpa berkas bersama; gallery tidak disentuh.
- Masih jalan dengan brief lama: 203, 206, revamp 42; kopnya ikut disapu tahap 2. Commit terakhir 205 (9df5a2f). Push menunggu kata Johan.

## Pembaruan 12 (7 Des 2026, keadaan kerja)
- #49 SELESAI (Papan #68): 43 landing shadcn pakai SiteHeader; audit gagal = 0; ukur 1380/412 43/43.
- Giliran 6 SELESAI (Papan #69): 207, 208, 209, revamp 90. Commit 42d9627 a2e76a8 663692c 0e743aa.
- Giliran 7: 210 (0f9f113), 212 (d75f388), revamp 91 (423135e) sudah commit; 211 sedang diperbaiki agen (angka Odometer tak terbaca saat berputar). Papan baris giliran 7 belum ditulis.
- Giliran 8 berjalan (spek docs/giliran8-shadcn.md): 213 kurirlokal 8898, 214 terjemah 8899, 215 sewaperahu 8900, revamp 94 taskgrid 8901.
- Alat baru: tools/tambah_galeri.py (sisip entri galeri urut n, tolak n ganda).
- Kuota mingguan 87% (get_usage 7 Des); target berhenti 90%. Push terakhir baf3b8f; belum push sejak itu.
- Antrean terbuka: #41/#42 DIKERJAKAN, #50 MASUK (retrofit UI baku landing lama). Belum dicatat: kop SiteHeader belum menerima item nav berupa aksi (onClick).
- Pelajaran spek: grep pustaka di templates dan cocokkan harga dengan brief butir 9/11 sebelum menulis spek (giliran 6 mengulang Two.js, tween.js, pola harga klik objek).

## Pembaruan 13 (7 Des 2026, keadaan kerja)
- Giliran 7 SELESAI (Papan #70): 210, 211 (114e0bf), 212, revamp 91.
- Giliran 8 SELESAI (Papan #71): 213 (fa36cff), 214 (753ee3f), 215 (5415fc6), revamp 94 (d943324).
- Kuota mingguan 88% (get_usage, reset 7 Des 18:00 UTC). Konteks sesi 77%; giliran 9 belum dimulai.
- Langkah berikutnya bila lanjut: giliran 9 = 3 landing baru (216-218) + revamp sidebar berikutnya sesudah pmtool: hrops, lalu kasir, nocode, saas, aiagent. Spek ditulis dulu (docs/giliran9-shadcn.md) dengan cek grep pustaka dan pola harga brief butir 9/11. Agen sonnet, port 8902-8905, gallery via tools/tambah_galeri.py.
- Belum push sejak baf3b8f. Antrean terbuka: #41/#42 DIKERJAKAN, #50 MASUK.

## Keadaan kerja 7 Des 2026 malam (konteks sesi 81%)
- Selesai + tayang: #51 kop (22d3a59), #52 landing 216/217, #54 25 komponen kit (ef9016a, 7cd7b5d). Papan #72-#74.
- Terbuka: #53 cacat kit, #55 revamp semua landing (usulan `docs/usulan-revamp-55.md`, menunggu palet + bentuk kerja), #56 sisa kecil 216/217, #50, #37, #41/#42 (calon ditutup oleh #55).
- Kuota mingguan 93% (get_usage), reset 01:00 WIB 8 Des; aturan 88%: tidak ada kiriman agen baru sebelum reset.
- Server lokal: http.server 8781 (tab devtools 6/7 untuk review) dan 8790 (katalog DS) masih menyala.
