# Giliran 5 landing shadcn/ui (#41) + revamp 43 (#42): bentuk ditetapkan sesi utama (7 Des 2026)

Asal: Johan, 7 Des 2026: "kerjakan sampai 90% kuota weekly yaa, kirim 3 agent buat landing baru, dan 1 agent revamp landing yang sudah ada di perbaiki dan landing baru tanpa AI Slop yaa, perbaiki dan kerjakan".

Semua bentuk di bawah belum ada di "Peta bentuk terpakai" (`docs/brief-landing-shadcn-agen.md`). Agen tidak memilih bentuk sendiri. Versi pustaka dicek per versi dari `package.json`/LICENSE di jsDelivr; bukan OSI, atau copyleft (GPL/LGPL/AGPL) = BERHENTI dan lapor. Typed.js 3.x adalah contoh pustaka yang berganti lisensi ke GPL.

| Slug | Port | Tema fiktif | Hero (layar pertama) | Kop + letak tombol mode komponen/tema | Bingkai demo data | Harga | Teknik gerak (lisensi) | Gaya | Kategori galeri |
|---|---|---|---|---|---|---|---|---|---|
| `200-roti` | 8877 | Toko roti pesan-dulu "Ragi Pagi" (pesanan, jadwal panggang, status Dipesan/Diuleni/Dipanggang/Siap/Diambil) | rak pendingin adonan berpintu kaca: Slider "jam ambil" menggeser jarum jam dinding oven, dan roti di rak mengembang sesuai lama fermentasi | papan kapur kecil berdiri miring (sandwich board) di kiri atas berisi logo + nav tulisan kapur; tombol mode komponen/tema = dua magnet bulat di papan | loyang besar berlapis kertas roti (bercak minyak), DataTable di atas kertas | timbangan dapur digital: ToggleGroup berat 250 g / 500 g / 1 kg, harga tampil di layar timbangan | Atropos 2 (MIT) untuk rak berkedalaman saat digerakkan kursor | cokelat kerak + krem tepung, serif humanis | `kuliner` |
| `201-akuarium` | 8878 | Toko ikan hias + jasa rawat akuarium "Arus Tenang" (jadwal kuras, stok ikan, status Dijadwalkan/Dikuras/Diuji air/Selesai) | akuarium panjang tampak depan: Slider suhu dan pH mengubah warna air dan gerak ikan; strip uji air menunjukkan warna sesuai pH | label harga gantung bertali di bibir akuarium berisi nav; tombol mode komponen/tema = dua gelembung udara di pipa aerator | lembar log perawatan berlaminasi yang ditempel di kaca (tetes air di sudut), DataTable di dalamnya | tiga ukuran kantong plastik ikan berisi air (S/M/L), harga di karet pengikat | Granim.js 2 (MIT) untuk gradien air | biru toska + oranye ikan, sans bulat | `petcare` |
| `202-rentalgame` | 8879 | Rental konsol per jam "Main Sejam" (bilik, jam sewa, status Kosong/Dipakai/Habis waktu/Dibersihkan) | denah bilik dari atas: tiap bilik punya lampu status; ToggleGroup jam (1/2/3 jam) menyalakan penghitung mundur di bilik terpilih | stik konsol besar di atas: tombol arah = nav, tombol A/B = tombol mode komponen/tema | kertas thermal panjang tergulung dari printer kasir (bukan struk bergerigi: gulungan utuh dengan inti kertas terlihat), DataTable di atasnya | kartu member berlubang di sisi (punch card), tiap lubang = 1 jam, harga paket tercetak di kartu | Muuri 0.9 (MIT) untuk menyusun ulang bilik | ungu gelap neon redup, display kotak tebal | `gaming` |

## Revamp 43 (agen revamp, berkas baru `templates/43-apidev/template-apidev-revamp.html`, port 8880)

| Bagian | Bentuk |
|---|---|
| Tema fiktif | Platform API "FluxAPI": kunci API, batas laju, log permintaan, status 2xx/4xx/5xx/Dibatasi |
| Hero | **osiloskop**: layar hijau menampilkan gelombang lalu lintas permintaan per detik; Slider batas laju memotong puncak gelombang secara langsung; tombol Kirim permintaan uji menambah satu denyut |
| Kop + tombol mode komponen/tema | **panel rak server 1U** di atas: nav berupa port berlabel, LED berkedip saat disorot; tombol mode komponen/tema = dua sakelar tuas kecil di ujung rak |
| Bingkai demo data | **layar terminal fosfor amber dengan garis pindai**, DataTable log permintaan di dalamnya, kalimat penghitung bertema (`countText`, mis. "baris 1–10 dari 240 permintaan") |
| Harga | **kenop putar volume** (Slider melingkar atau ToggleGroup bergaya kenop) memilih kuota permintaan per bulan; harga tampil di layar kecil VU meter |
| Teknik gerak (lisensi) | Canvas2D sendiri untuk gelombang (tanpa pustaka), plus CountUp.js 2 (MIT) untuk angka |
| Gaya | hijau fosfor + amber di atas abu panel, fon teks + `tabular-nums` |
| Kategori galeri | `["shadcn","motion","apidev"]`, entri `n:43` diarahkan ke revamp, thumbnail `thumbnails/43-apidev-revamp.webp` |

Aturan wajib semua agen: brief butir 1–12 seluruhnya (butir 12 = tanpa AI slop: teks dan rupa).

## Tambahan giliran 5 (7 Des 2026, slot agen 200 kosong)

| Slug | Port | Tema fiktif | Hero (layar pertama) | Kop + letak tombol mode komponen/tema | Bingkai demo data | Harga | Teknik gerak (lisensi) | Gaya | Kategori galeri |
|---|---|---|---|---|---|---|---|---|---|
| `203-sewatenda` | 8881 | Sewa tenda dan kursi hajatan "Teduh Hajat" (pesanan, jadwal pasang/bongkar, status Dipesan/Dimuat/Dipasang/Dibongkar/Selesai) | tenda terpal tampak samping: Slider jumlah tamu menambah barisan kursi lipat di bawah tenda, dan tenda melebar satu tiang tiap 50 tamu | tali bendera segitiga (bunting) melintang di atas, tiap bendera satu menu; tombol mode komponen/tema = dua pasak tenda di ujung tali | surat jalan karbon rangkap tiga (putih, merah muda, kuning) yang sedikit tergeser bertumpuk, DataTable di lembar paling atas | tumpukan kursi plastik dengan tinggi berbeda (50/100/200 kursi), klik tumpukan = paket, harga di stiker sandaran kursi teratas | Shifty 3.0.9 (MIT) untuk tween kursi dan tiang | hijau terpal + merah bata, sans kondensasi | `event` |

## Revamp 86 (agen revamp, berkas baru `templates/86-apidevpro/template-apidevpro-revamp.html`, port 8880)

| Bagian | Bentuk |
|---|---|
| Tema fiktif | Platform kiriman webhook "ShipAPI": endpoint tujuan, percobaan ulang, antrean kiriman, status Terkirim/Diulang/Gagal/Ditunda |
| Hero | **meja sortir pos**: kotak surat bersekat; tiap "kiriman webhook" berupa amplop yang meluncur ke sekat endpoint; Slider "percobaan ulang" menentukan berapa kali amplop gagal memantul kembali sebelum masuk sekat Gagal; Switch "jeda malam" menahan amplop di baki |
| Kop + tombol mode komponen/tema | **pita kertas telegram** melintang yang berjalan pelan (berhenti saat disorot), nav = kata berhuruf kapital di pita; tombol mode komponen/tema = dua tombol ketik besi di ujung kanan |
| Bingkai demo data | **buku resi ekspedisi bersobekan berlubang (perforasi) di sisi kiri**, tiap baris DataTable = satu resi, kalimat penghitung bertema ("resi 1–10 dari 312 kiriman") |
| Harga | **timbangan paket bertaraf** (anak timbangan 1/5/10 kg diklik ke piring = kuota kiriman per bulan), harga tampil di jarum timbangan |
| Teknik gerak (lisensi) | KUTE.js 2.2.6 (MIT) untuk lintasan amplop |
| Gaya | krem kertas pos + merah prangko, slab serif untuk judul, fon teks + `tabular-nums` |
| Kategori galeri | `["shadcn","motion","apidev"]`, entri `n:86` diarahkan ke revamp, thumbnail `thumbnails/86-apidevpro-revamp.webp` |
| `204-duplikatkunci` | 8879 | Jasa duplikat kunci dan servis gembok "Gerigi Pas" (pesanan, antre gerinda, status Diterima/Dipotong/Dicoba/Siap/Diambil) | mesin duplikat kunci tampak depan: ToggleGroup bentuk kunci (pintu/gembok/lemari) mengganti kunci master, Slider kedalaman memotong gerigi kunci kosong sambil mata gerinda bergerak di sepanjang kunci | ring gantungan kunci besar di kiri atas; tag-tag logam di ring = menu; tombol mode komponen/tema = dua kunci kecil di ring yang sama | papan berlubang (pegboard) penuh kait dengan kartu label bernomor; DataTable di kartu pesanan besar yang digantung di tengah | deretan kunci kosong (blank) beda ukuran yang digantung; klik satu = paket, harga terukir di kepala kunci | rough-notation (MIT, cek versi) untuk menandai gerigi yang dipotong | kuningan + abu baja + hijau zaitun, sans teknis lebar | `bisnis` |
| `205-fotokopi` | 8878 | Fotokopi dan jilid "Lembar Cepat" (pesanan cetak, antre mesin, status Diterima/Dicetak/Dijilid/Siap/Diambil) | mesin fotokopi tampak atas dengan tutup kaca terangkat: Slider jumlah lembar membuat kertas keluar dan menumpuk di baki, ToggleGroup Hitam-putih/Warna mengubah hasil cetak, Switch "bolak-balik" membalik lembar | tumpukan rim kertas bertali di kiri atas; label rim = menu; tombol mode komponen/tema = dua tombol bulat mesin (Mulai hijau, Atur ulang oranye) | amplop cokelat besar dengan jendela plastik; DataTable terlihat lewat jendela | tiga jenis jilid (spiral, lakban, hard cover) berupa buku kecil yang dijilid saat dipilih; harga di sampul buku | Rellax (cek versi dan lisensi; bukan MIT = pakai CSS scroll-driven) untuk lapisan kertas | biru tinta + kuning kertas HVS, sans kondensasi | `bisnis` |

## Revamp 42 (agen revamp, berkas baru `templates/42-erp/template-erp-revamp.html`, port 8880)

| Bagian | Bentuk |
|---|---|
| Tema fiktif | ERP pabrik kecil "NexaERP": pesanan produksi, stok bahan, pembelian, status Rencana/Diproduksi/QC/Dikirim/Tertunda |
| Hero | **papan kanban kartu jam (time card rack) di dinding pabrik**: slot kartu berbaris per stasiun (Potong, Rakit, QC, Kemas); ToggleGroup memilih pesanan, kartunya berpindah slot; Slider "kapasitas lini" mengubah jumlah slot aktif; Switch "lembur" menyalakan lampu slot malam |
| Kop + tombol mode komponen/tema | **panel sakelar listrik pabrik (MCB) di atas**: tiap sakelar berlabel = menu; tombol mode komponen/tema = dua sakelar putar besar di ujung |
| Bingkai demo data | **lembar kerja produksi di papan dada logam (bukan clipboard kayu)** dengan cap "QC LULUS" dan sobekan kertas karbon; DataTable pesanan produksi di lembar itu, kalimat penghitung bertema ("order 1–10 dari 86") |
| Harga | **gauge tekanan tiga ukuran** (Tim/Pabrik/Grup): klik gauge = paket, jarum naik dan harga tampil di pelat bawah gauge |
| Teknik gerak (lisensi) | Web Animations API sendiri untuk perpindahan kartu (tanpa pustaka) |
| Gaya | abu baja + kuning peringatan + biru seragam kerja, sans industri lebar |
| Kategori galeri | `["shadcn","motion","erp"]`, entri `n:42` diarahkan ke revamp, thumbnail `thumbnails/42-erp-revamp.webp` |
| `206-servisjam` | 8879 | Servis jam tangan dan jam dinding "Detik Tepat" (tiket servis, ganti baterai, status Diterima/Dibongkar/Diganti/Diuji 24 jam/Siap) | jam tangan dengan tutup belakang terbuka di bawah lup: roda gigi terlihat; ToggleGroup jenis kerusakan (baterai/kaca/tali) menyorot bagian yang dikerjakan, Slider jam menggeser jarum dengan menyeret mahkota, Switch "uji 24 jam" memutar roda gigi | strip tali jam kulit melintang di atas dengan lubang-lubang; lubang = menu; tombol mode komponen/tema = gesper dan lidah tali | baki servis beludru hijau berlekuk berisi komponen kecil; DataTable tiket di kartu tiket bernomor di atas baki | tiga kotak jam (kardus, kayu, kulit) dibuka tutupnya saat dipilih; harga di bantal jam di dalam kotak | Fabric.js (cek versi + lisensi MIT) untuk menyeret mahkota dan jarum di kanvas | hijau beludru + emas pucat + krem, serif klasik untuk judul | `bisnis` |
