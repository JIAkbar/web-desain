# Giliran 7 landing shadcn/ui (#41) + revamp 91 (#42): bentuk ditetapkan sesi utama (7 Des 2026)

Asal: Johan, 7 Des 2026: "kerjakan sampai 90% kuota weekly yaa, kirim 3 agent buat landing baru, dan 1 agent revamp landing yang sudah ada di perbaiki dan landing baru tanpa AI Slop yaa, perbaiki dan kerjakan".

Kop SEMUA landing = `SiteHeader` dari kit (brief butir 1). Kreativitas hanya di hero, bingkai data, dan harga.
Cek sebelum spek ini ditulis (pelajaran giliran 6: Two.js, tween.js, dan pola harga "klik objek" lolos ke spek):
- pustaka di bawah dicari dengan `grep -ilE "perfect-freehand|odometer|interact\.js|@panzoom" templates/*/*.html` = 0 berkas;
- pola harga dicocokkan dengan brief butir 9 dan 11: tidak ada "kendali kiri + total kanan", dan tidak ada "klik objek, harga di label objek";
- hero tidak memakai "judul + panggung + kartu kendali".

Versi pustaka tetap dicek agen per versi dari `package.json`/LICENSE di jsDelivr; bukan OSI atau copyleft = BERHENTI dan lapor.

| Slug | Port | Tema fiktif | Hero (layar pertama) | Bingkai demo data | Harga | Teknik gerak (lisensi) | Gaya | Kategori galeri |
|---|---|---|---|---|---|---|---|---|
| `210-lesprivat` | 8894 | Les privat SD–SMP datang ke rumah "Pena Sabar" (jadwal, murid, guru, status Dijadwalkan/Hadir/Ditunda/Selesai) | halaman buku tulis bergaris penuh lebar dengan satu soal tulisan tangan; pengunjung bisa mencoret jawaban dengan mouse/jari di halaman itu; ToggleGroup mapel (Matematika/IPA/B. Inggris) mengganti soal; tombol "Cek jawaban" menulis koreksi guru berwarna merah | map plastik bening berkancing berisi lembar rapor sementara, DataTable sesi di lembar itu | kalender mingguan (Sen–Sab × pagi/sore): centang slot sesi, total per bulan tertulis tangan di baris kaki kalender | perfect-freehand 1.x (MIT) untuk goresan | biru tinta + merah koreksi di kertas krem, fon tulisan tangan untuk soal, sans untuk teks | `pendidikan` |
| `211-lelangikan` | 8895 | Tempat lelang ikan subuh "Lelang Subuh" (lot ikan, berat, pembeli, status Ditimbang/Dilelang/Terjual/Dikirim) | papan lelang penuh lebar: harga per kg berputar turun (lelang menurun) dengan angka gulung; ToggleGroup jenis ikan (Tongkol/Kakap/Cumi) mengganti lot dan harga awal; tombol "Tawar" menghentikan angka dan memberi lot ke pengunjung | peti styrofoam berisi pecahan es, DataTable lot di tutup peti | papan tulis basah berisi tabel biaya keanggotaan per bulan; Slider "lot per minggu" menggeser penanda kapur ke baris tarif yang berlaku | Odometer 0.4.x (MIT) untuk angka gulung | biru subuh + oranye pelampung, display kondensasi | `bisnis` |
| `212-tamanrumah` | 8896 | Jasa rawat taman rumah "Rumput Rata" (jadwal potong, luas, status Dijadwalkan/Dipotong/Dirapikan/Selesai) | pekarangan tampak atas penuh lebar: pengunjung menyeret mesin potong rumput di atas rumput tinggi, jalur yang dilewati jadi pendek dan m² terpotong dihitung; Switch "rapikan tepi" menggambar garis tepi bedeng | terpal hijau terbentang dengan patok di empat sudut, DataTable jadwal di atasnya | papan triplek berisi tabel tarif per m² (tiga baris paket); Slider luas pekarangan menyorot baris yang berlaku dan menulis total di bawah tabel | interact.js 1.10 (MIT) untuk menyeret mesin | hijau rumput + kuning mesin, sans tebal | `bisnis` |

## Revamp 91 Sprintly (agen revamp, berkas baru `templates/91-sprintly/template-sprintly-revamp.html`, port 8897)

| Bagian | Bentuk |
|---|---|
| Tema fiktif | Alat kelola proyek "Sprintly": cerita pengguna, sprint, anggota, status Antre/Dikerjakan/Ditinjau/Rampung |
| Hero | **peta cerita pengguna (story map)** besar di dinding: deretan kartu indeks per tahap pengguna, bisa digeser dan diperbesar (pan + zoom) dengan mouse, jari, dan tombol +/−; ToggleGroup sprint (S1/S2/S3) menarik garis benang merah melintasi kartu yang masuk sprint itu |
| Bingkai demo data | **buku besar bergaris hijau** (ledger) terbuka, DataTable cerita di halamannya, kalimat penghitung bertema (`countText`, mis. "baris 1–10 dari 64 cerita") |
| Harga | **meja rapat tampak atas**: Slider jumlah anggota tim mengisi kursi di sekeliling meja; paket berganti sesuai jumlah kursi, total tertulis di papan nama di ujung meja. Kendali di bawah meja, bukan kiri-kanan |
| Teknik gerak (lisensi) | @panzoom/panzoom 4.x (MIT) |
| Gaya | gabus hangat + merah benang, fon teks + `tabular-nums` |
| Kategori galeri | `["shadcn","motion","pmtool"]`, entri `n:91` diarahkan ke revamp, thumbnail `thumbnails/91-sprintly-revamp.webp` |

Aturan wajib semua agen: brief butir 1–12 seluruhnya. Butir 1 = kop `SiteHeader`. Butir 12 = tanpa AI slop, bukti grep kalimat lama = 0. Tiap kendali hero wajib mengubah ≥5% area gambar di 1536/1380/412, termasuk reduced-motion (pelajaran 207/208: sorotan kecil di panggung besar gagal; pudarkan yang lain atau ubah bidang besar).
