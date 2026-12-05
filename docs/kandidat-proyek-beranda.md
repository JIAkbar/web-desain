# Kandidat proyek untuk beranda (antrean #38 A)

Disusun 5 Des 2026 dari folder `C:\1-Johan\10. Pengembangan\` (URL dicari di CLAUDE.md, README, wrangler, docs/referensi_*, berkas .md/.json/.html) lalu diuji `curl -sL -m 15` (status + `<title>` + jumlah `og:image`).
Johan mencentang mana yang tampil.

**Keputusan Johan (5 Des 2026):** "yang kita buat saja kecuali SMKN 8 dan Rakpintar yaaa" → tampil 19 proyek: semua nomor kecuali 8 (Perpustakaan SMKN 8) dan 11 (RakPintar). Tangkapan layar diambil dari halaman publik/masuk saja, tanpa data nyata (berlaku terutama 4, 9, 12, 14, 18, 20). Kolom "Catatan" menandai yang perlu keputusan (data pribadi/internal, instansi, klien).

Sekarang tampil di `#karya` (6): JARANAN, 10 Jari Komputer, DIGILAB, Template Library, d'Goorenginsss, Race Timer.

| No | Proyek (folder) | URL | Status | Judul halaman | og:image | Catatan |
|---|---|---|---|---|---|---|
| 1 | 10 Jari Komputer | https://10jari.pages.dev | 200 | Servis Laptop, Komputer & Printer Malang | ada | sudah tampil |
| 2 | Conference FV | https://icsaet.pages.dev | 200 | ICSAET 2026 — International Conference on Sustainable Advance… | ada | acara instansi (FV UM): izin tampil? |
| 3 | DIGILAB-Repository | https://digilab-ku.vercel.app | 200 | DIGILAB Repository — Fakultas Vokasi UM | ada | sudah tampil |
| 4 | Dompet Rumah | https://dompetrumah.pages.dev | 200 | Dompet Rumah — Catatan Keuangan Harian Keluarga | ada | aplikasi pribadi; pastikan tampilan publik tanpa data keluarga |
| 5 | Faiq Studio - Personal Branding | https://faiq-studio.pages.dev | 200 | Faiq Studio: template PPT dan desain | ada | milik orang lain? izin |
| 6 | Naskah Kuno | https://naskahku.vercel.app | 200 | JARANAN — Repositori Naskah Kuno Dispussipda Kota Malang | ada | sudah tampil |
| 7 | PRD Sistem | https://prd-sistem.pages.dev | 200 | PRD Sistem | ada | |
| 8 | Perpustakaan SMKN 8 | https://perpustakaan-smkn8.my.id | 200 | Perpustakaan SMK Negeri 8 Malang | ada | sekolah: izin tampil? |
| 9 | Perumahan Blok HB | https://ppg-hb.pages.dev | 200 | Iuran Warga · Perumahan Panorama Garden Blok HB | ada | data iuran warga: hanya tangkapan halaman publik/login |
| 10 | Race Timer | https://race-timer.pages.dev | 200 | Race Timer — undian balapan bebek | ada | sudah tampil |
| 11 | RakPintar | https://prototipe-v1.vercel.app | 200 | RakPintar — Panduan Lokasi Rak Berbasis QR Code | UPT Perpust… | tidak ada | prototipe; og:image belum ada |
| 12 | SAKTI - Tracing Keuangan | https://sakti-ku.vercel.app | 200 | SAKTI — Monitoring Anggaran | ada | data anggaran internal: hanya halaman masuk/data contoh |
| 13 | SARANA - Akademik dan Kemahasiswaan | https://saranaku.pages.dev | 200 | SARANA — Langkah akademik, tertata rapi | ada | |
| 14 | SATRIA - Kepegawaian | https://satriaku.pages.dev | 200 | SATRIA — Catatan tenaga, dijaga rapi | ada | data pegawai: hanya halaman masuk/data contoh |
| 15 | SD Negeri 1 Ardimulyo | https://sdn1ardimulyo.my.id | 200 | SD Negeri 1 Ardimulyo — Situs Resmi | ada | sekolah: izin tampil? |
| 16 | Smart Flipbook | https://smart-flips.vercel.app | 200 | SMART-FLIP 5.0 | ada | |
| 17 | Stock Opname Lensa | https://kcmtku.pages.dev | 200 | Stok Lensa Royal · KCMTKU Royal Plaza | ada | toko klien: izin? |
| 18 | Stock Opname PD | https://opname-fv.vercel.app | 200 | Stok Opname · Perpustakaan Digital FV UM | ada | internal FV |
| 19 | dGoorenginsss | https://dgoorenginsss.pages.dev | 200 | d'Goo-Renginsss — Enak Gurih Praktis Segar… | ada | sudah tampil |
| 20 | rirj | https://rirj.pages.dev | 200 | RIRJ — Laporan INACBGs | tidak ada | laporan klaim rumah sakit: risiko data pasien, sarankan JANGAN tampil |
| 21 | Portoweb (galeri template) | https://jiaporto.pages.dev/gallery.html | 200 | JIA Templates | ada | sudah tampil (Template Library) |

Tidak menjawab (curl status 000, batas 15 dtk): `https://arung-parfumary.pages.dev` (Arung Perfumery), `https://sdn1ardimulyo.pages.dev` (diganti domain `.my.id`).
Tanpa URL produksi yang ditemukan: AI Lokal, Dairy Meruno, Jurnalism, Parfumary, Replika Nadi Isometrik, Web 3D, Video Exhibition PDFV, Web Perpusdig FV (situs resmi `perpusdig-fv.um.ac.id` milik instansi), IDX Statistik, ARPUS Magetan (prototipe), Slims 9 (perangkat pihak lain).

Langkah sesudah Johan mencentang: spek `docs/spek-revamp-beranda.md` ("Pelajaran yang dipakai", aturan 29) + galeri 8–10 acuan portofolio bersumber (re-imagine, aturan 07) ditunjukkan sebelum kode; tangkapan layar tiap proyek diambil dari produksi (halaman publik/masuk saja, tanpa data nyata).

## Acuan terpilih (5 Des 2026)

Johan: "pakai acuan rekomendasimu". Kanvas: https://claude.ai/artifact/DmfNqcaGZGaAmH4W7pCE7Y

- 5 Brittany Chiang (https://brittanychiang.com): split lengket, kolom kiri tetap (nama, peran, menu, kontak), kanan bergulir; telepon satu kolom.
- 9 Grégory Lallé (https://gregorylalle.com): grid tangkapan layar proyek bernomor.
- 3 Andy Clarke (https://stuffandnonsense.co.uk): satu baris masalah → hasil per proyek.
- Dasar `#karya`: grid kartu papan "Proyek dipajang" (gambar, nama, tautan, label syarat). Design system JIA (Inter, aksen #2f5596) sudah terpasang di kanvas; beranda sekarang punya gaya sendiri, keputusan memakai token JIA di beranda masuk spek.
- Tidak dipakai: Bruno Simon, Rauno (berat interaksi, tujuan beranda memajang proyek).
