# Giliran 8 landing shadcn/ui (#41) + revamp 94 (#42): bentuk ditetapkan sesi utama (7 Des 2026)

Asal: Johan, 7 Des 2026: "kerjakan sampai 90% kuota weekly yaa, kirim 3 agent buat landing baru, dan 1 agent revamp landing yang sudah ada di perbaiki dan landing baru tanpa AI Slop yaa, perbaiki dan kerjakan".

Kop SEMUA landing = `SiteHeader` dari kit (brief butir 1). Kreativitas hanya di hero, bingkai data, dan harga.
Cek sebelum spek ini ditulis:
- `grep -ilF <pustaka> templates/*/*.html` = 0 berkas untuk leaflet, signature_pad, planck, scrollama;
- harga dicocokkan dengan brief butir 9 dan 11 (tanpa "kendali kiri + total kanan", tanpa "klik objek, harga di label objek", tanpa papan kapur, struk, kertas thermal);
- hero tanpa "judul + panggung + kartu kendali": panggung penuh lebar dengan kendali di dalam gambar.

Versi pustaka tetap dicek agen per versi dari `package.json`/LICENSE di jsDelivr; bukan OSI atau copyleft = BERHENTI dan lapor. Tiap kendali hero mengubah ≥5% area gambar di 1536/1380/412, termasuk reduced-motion.

| Slug | Port | Tema fiktif | Hero (layar pertama) | Bingkai demo data | Harga | Teknik gerak (lisensi) | Gaya | Kategori galeri |
|---|---|---|---|---|---|---|---|---|
| `213-kurirlokal` | 8898 | Kurir dalam kota "Antar Sore" (paket, rute, kurir, status Dijemput/Di jalan/Diantar/Gagal antar) | peta kota fiktif penuh lebar yang digambar sendiri sebagai SVG (tanpa ubin peta dari server luar), bisa digeser dan diperbesar; ToggleGroup tujuan (Utara/Pasar/Pelabuhan) menggambar rute dan memindah penanda motor; Switch "jam sibuk" mewarnai jalan macet | tas kurir kanvas dengan saku plastik bening berisi manifest, DataTable di saku | timbangan gantung berjarum di gudang: Slider berat memutar jarum, tabel tarif per zona di samping jarum menyorot baris yang berlaku | Leaflet 1.9 (BSD-2-Clause) dengan `CRS.Simple` + `imageOverlay` SVG lokal | oranye senja + biru aspal, sans kondensasi | `bisnis` |
| `214-terjemah` | 8899 | Jasa terjemah dokumen "Dua Bahasa" (dokumen, bahasa, penerjemah, status Diterima/Diterjemahkan/Diperiksa/Dikirim); fiktif, tanpa klaim resmi atau tersumpah | lembar dokumen dua kolom penuh lebar (asli di kiri, terjemahan di kanan); ToggleGroup bahasa (Inggris/Arab/Mandarin) mengganti kolom kanan; pengunjung bisa membubuhkan paraf dengan mouse/jari di kotak paraf; tombol "Bandingkan" menyorot pasangan kalimat | ordner (map besar berlubang dua) terbuka, lembar berlubang berisi DataTable | baki surat: Slider jumlah halaman menumpuk lembar kertas di baki, tabel tarif per bahasa di dinding baki menyorot baris | signature_pad 5 (MIT) untuk paraf | hitam tinta + biru stempel di kertas putih tulang, serif buku | `bisnis` |
| `215-sewaperahu` | 8900 | Sewa kano dan perahu dayung di danau "Dayung Teduh" (perahu, jam sewa, status Tersedia/Disewa/Kembali/Diperiksa) | danau tampak atas penuh lebar: kano mengapung dan bergerak dengan fisika sederhana; klik/ketuk air membuat riak yang mendorong kano; ToggleGroup angin (Tenang/Sedang/Kencang) mengubah arah dan kekuatan dorongan | papan dermaga kayu berpaku dengan tali tambat, DataTable di papan | jam matahari di dermaga: Slider lama sewa menggeser bayangan jarum, tabel tarif per jenis perahu di alasnya menyorot baris | Planck.js 1.x (MIT) | biru danau + kuning pelampung, sans bulat | `travel` |

## Revamp 94 Taskgrid (agen revamp, berkas baru `templates/94-taskgrid/template-taskgrid-revamp.html`, port 8901)

| Bagian | Bentuk |
|---|---|
| Tema fiktif | Peta jalan produk "Taskgrid": tonggak, kuartal, tim, status Rencana/Berjalan/Terlambat/Rampung |
| Hero | **tali jemuran lini masa** penuh lebar: kartu tonggak dijepit jepitan kayu di tali melintang; Slider kuartal menggeser garis "hari ini" dan kartu yang sudah lewat berganti warna; ToggleGroup tim menyembunyikan kartu tim lain (dipudarkan padat, bukan transparan) |
| Bagian sesudah hero | rencana per kuartal yang maju saat halaman digulir (langkah demi langkah), dengan Scrollama |
| Bingkai demo data | **gulungan kertas milimeter blok** yang terbentang, DataTable tonggak di atasnya, kalimat penghitung bertema (`countText`, mis. "tonggak 1–10 dari 52") |
| Harga | **rak arsip bertingkat**: Slider jumlah proyek mengisi laci rak satu per satu; paket berganti sesuai jumlah laci terisi, total tertulis di plakat atas rak |
| Teknik gerak (lisensi) | Scrollama 3 (MIT) |
| Gaya | krem kertas + hijau milimeter + merah jepitan, fon teks + `tabular-nums` |
| Kategori galeri | `["shadcn","motion","pmtool"]`, entri `n:94` diarahkan ke revamp, thumbnail `thumbnails/94-taskgrid-revamp.webp` |

Aturan wajib semua agen: brief butir 1–12 seluruhnya.
