# Giliran 6 landing shadcn/ui (#41) + revamp 90 (#42): bentuk ditetapkan sesi utama (7 Des 2026)

Asal: Johan, 7 Des 2026: "kerjakan sampai 90% kuota weekly yaa, kirim 3 agent buat landing baru, dan 1 agent revamp landing yang sudah ada di perbaiki dan landing baru tanpa AI Slop yaa, perbaiki dan kerjakan". Kop: "navbar seperti smkn8 atau rakpintar saja" (#49).

Kop SEMUA landing = `SiteHeader` dari kit (brief butir 1). Tidak ada kop bertema, bilah samping, dock, atau baki melayang. Kreativitas hanya di hero, bingkai data, dan harga. Semua bentuk di bawah belum ada di "Peta bentuk terpakai" (`docs/brief-landing-shadcn-agen.md`). Agen tidak memilih bentuk sendiri. Versi pustaka dicek per versi dari `package.json`/LICENSE di jsDelivr; bukan OSI atau copyleft (GPL/LGPL/AGPL) = BERHENTI dan lapor.

| Slug | Port | Tema fiktif | Hero (layar pertama) | Bingkai demo data | Harga | Teknik gerak (lisensi) | Gaya | Kategori galeri |
|---|---|---|---|---|---|---|---|---|
| `207-pangkasrambut` | 8890 | Barbershop antre online "Sisir Lurus" (antrean kursi, tukang cukur, status Menunggu/Dicukur/Dikeramas/Selesai) | cermin barbershop besar berbingkai lampu bulat; ToggleGroup gaya potong (Cepak/Undercut/Belah samping) menggambar ulang garis potongan pada siluet kepala tanpa wajah di cermin; Slider panjang atas mengubah tinggi rambut | papan antrean bernomor besi berengsel (nomor ditarik dari kait), DataTable di bawahnya | sisir panjang dengan gigi bertingkat: tiap tingkat = paket (Cukur / Cukur + keramas / Lengkap), harga terukir di punggung sisir | Vivus 0.4 (MIT) untuk menggambar garis potongan | hitam lampu pijar + merah tiang barber, serif slab | `bisnis` |
| `208-bengkelsepeda` | 8891 | Bengkel dan setel sepeda "Rantai Rapi" (servis, suku cadang, status Diterima/Disetel/Uji jalan/Siap) | sepeda tampak samping di dudukan servis: ToggleGroup bagian (Rem/Gir/Roda) menyorot bagian itu dan membuka keterangan; Slider tekanan ban mengubah bentuk ban kempis sampai keras | papan peg berlubang dengan alat tergantung (kunci, obeng) mengelilingi DataTable | tiga lembar kartu servis bergantung di jari-jari roda (setel ringan / sedang / bongkar total) | Two.js 0.8 (MIT) untuk gambar sepeda | hijau kabel + perak krom, sans kondensasi | `bisnis` |
| `209-kebunbibit` | 8892 | Kebun bibit tanaman "Tunas Lima" (stok bibit, umur semai, status Disemai/Tumbuh/Siap pindah/Terjual) | rak semai bertingkat dengan baki sel: Slider "minggu" menumbuhkan bibit dari biji sampai berdaun empat, ToggleGroup jenis (Cabai/Tomat/Terong) mengganti bentuk daun | buku catatan tahan air bersampul kanvas yang terbuka di atas baki, DataTable di halamannya | polybag tiga ukuran (kecil/sedang/besar) berdiri di tanah, harga di label tusuk | @tweenjs/tween.js 25 (MIT) untuk pertumbuhan | hijau daun muda + cokelat tanah, sans humanis | `bisnis` |

## Revamp 90 Deskflow (agen revamp, berkas baru `templates/90-deskflow/template-deskflow-revamp.html`, port 8893)

| Bagian | Bentuk |
|---|---|
| Tema fiktif | Helpdesk "Deskflow": tiket, agen, SLA, status Baru/Dibalas/Menunggu pelanggan/Selesai |
| Hero | **mesin nomor antrean** (dispenser karcis): tombol Ambil tiket mengeluarkan karcis bernomor yang meluncur ke papan tiket; ToggleGroup prioritas (Rendah/Normal/Darurat) mengubah warna karcis dan jam SLA di karcis |
| Bingkai demo data | **laci arsip gantung** (hanging folder) terbuka dari atas, tab folder = status; DataTable tiket di dalamnya, kalimat penghitung bertema (`countText`, mis. "map 1–10 dari 86 tiket") |
| Harga | **jam pasir SLA** tiga ukuran (8 jam / 4 jam / 1 jam): klik jam = pasir mulai turun dan harga paket tampil di alasnya |
| Teknik gerak (lisensi) | SortableJS 1.15 (MIT) untuk menyeret karcis antar kolom papan |
| Gaya | biru tinta + kuning karcis, fon teks + `tabular-nums` |
| Kategori galeri | `["shadcn","motion","helpdesk"]`, entri `n:90` diarahkan ke revamp, thumbnail `thumbnails/90-deskflow-revamp.webp` |

Aturan wajib semua agen: brief butir 1–12 seluruhnya. Butir 1 = kop `SiteHeader` (contoh `templates/_shadcn/demo.html`). Butir 12 = tanpa AI slop pada teks dan rupa, bukti grep kalimat lama = 0.
