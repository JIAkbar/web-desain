# Revamp 65 SchemaHub (#42): bentuk ditetapkan sesi utama (7 Des 2026)

Asal: Johan, "lanjut terus" (7 Des 2026), lanjutan #42 urutan sidebar (database: 65, lalu apidev: 43, 86).
Berkas baru `templates/65-schemahub/template-schemahub-revamp.html`. Berkas lama tidak ditimpa. Semua bentuk di bawah belum ada di "Peta bentuk terpakai" (`docs/brief-landing-shadcn-agen.md`).

| Bagian | Bentuk |
|---|---|
| Tema fiktif | Kamus data "SchemaHub" untuk tim data: daftar tabel, kolom, tipe, pemilik, status Draf/Ditinjau/Disetujui/Usang |
| Hero (layar pertama) | Lembar skema besar dengan **kaca pembesar** bulat. Input "cari kolom" (Combobox searchable) menggeser lensa ke kolom itu. Lensa memperbesar baris dan menampilkan tipe, nullable, dan contoh nilai, dengan definisi yang diketik per huruf. Judul kecil di samping, tanpa breadcrumb dan tanpa dua tombol. |
| Kop + Wireframe/tema | **Tab indeks huruf A–Z di tepi kanan** layar (thumb index), berisi nav sebagai huruf berlabel. Logo di kiri atas tanpa bilah. Tombol mode komponen (`WireframeToggle`) dan tema berupa dua tab indeks berwarna di ujung bawah deret huruf. Di telepon, deret huruf menjadi strip horizontal yang bisa digulir di atas, dan nama merek tetap tampil. |
| Bingkai demo data | **Kertas cetak biru (blueprint)** biru dengan garis kisi putih dan cap revisi "REV B". DataTable kolom kamus (Aktif/Arsip, centang + aksi massal, Dialog edit) di atasnya. Fon dan kalimat penghitung bertema (`countText`, mis. "Lembar 1–10 dari 48 kolom"). |
| Harga | **Rak stempel karet**: tiga stempel (Tim kecil / Divisi / Organisasi). Klik stempel = cap tercetak ke lembar, dan harga tampil di cap. Tanpa tabel banding 3 kolom. |
| Teknik gerak (lisensi) | Typed.js 2.1.0 (MIT) untuk definisi di lensa; 3.0.0 sudah GPL-3.0, jangan dipakai. Cek versi terbaru di jsDelivr dan baca LICENSE-nya; bukan OSI = BERHENTI dan lapor. |
| Gaya | biru cetak biru + kuning stabilo, serif kondensasi untuk judul, fon teks + `tabular-nums` untuk angka |

Aturan wajib: brief butir 1–11 seluruhnya, termasuk nama merek di kop telepon, ToggleGroup tidak pecah, gambar gerak hero terlihat di layar pertama telepon, kendali tidak berada di dalam elemen beranimasi. Kategori galeri tetap `["shadcn","motion","database"]`. Entri galeri n:65 diarahkan ke berkas revamp, plus thumbnail `thumbnails/65-schemahub-revamp.webp`.
