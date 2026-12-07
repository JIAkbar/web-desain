# Brief agen pembangun landing shadcn/ui (#41, #42)

Repo: `C:\1-Johan\10. Pengembangan\Portoweb\.claude\worktrees\baca-hemat-ffa433` (git worktree). JANGAN commit/push. Hanya buat/sunting berkas landing milikmu + `tools/.shot/<slug>.png` + `thumbnails/<slug>.webp`. JANGAN sunting `gallery.html`, `templates/_shadcn/*`, atau landing lain. Bila kit punya cacat, laporkan (berkas:baris + usul), jangan ubah kit. Laporan berbahasa Indonesia, ≤25 baris.

## Baca dulu
1. `docs/spek-landing-shadcn.md` seluruhnya (terutama "Isi wajib tiap landing", "Kriteria terima", "Batas kuota dan pola kerja").
2. `templates/_shadcn/demo.html` — salin pola `<head>` (importmap, skrip Tailwind, `kit.css`, `<style id="merek">`) dan cara `mountPage`. Lalu lihat ekspor `templates/_shadcn/kit.js` (cari `export`) dan `wireframe.js`.
3. `docs/brief-landing-motion.md` §4–§5 (aturan kerja dan aturan keras yang tetap berlaku).

## Aturan landing
- SEMUA komponen dari kit shadcn (`kit.js`). Buatan tangan hanya panggung animasi dan bentuk hiasan; sebut di laporan.
- Palet merek lewat token di `<style id="merek">`: blok `:root` DAN `.dark` menyetel token yang sama (§WEB-260). Jangan menimpa kelas komponen.
- Isi dan susunan harus BERBEDA dari landing lain (anatomi, gaya, teknik gerak yang ditugaskan). Jangan menyalin susunan `demo.html` mentah; demo hanya kamus komponen.
- Tiap Button/tautan punya efek nyata dan `data-aksi` berkalimat Indonesia ("Membuka dialog Pesan Rantang"). Elemen yang tidak bisa diklik tidak diberi `data-aksi`.
- Teknik gerak yang ditugaskan adalah ide visual utama, punya minimal satu kendali shadcn yang mengubah gambarnya, mati saat reduced-motion (gambar diam tetap berubah oleh kendali). Pustaka gerak dimuat esm.sh/jsDelivr dengan versi dikunci; baca LICENSE-nya; bukan OSI = BERHENTI dan lapor. Tanpa three.js/WebGL 3D/GSAP/p5.
- Nama, harga, angka fiktif; meta description + kaki menyebut "contoh"/"fiktif". Tanpa foto orang; avatar = inisial. Tanpa kata Claude/Anthropic/AI-asisten di isi halaman.
- `<title>`, meta description, favicon (`/favicon.svg`) seperti landing lain di repo.

## Verifikasi (tempel keluarannya)
1. Port milikmu (lihat tugas). `netstat -ano | findstr :<port>` dulu; `python -m http.server <port> --bind 127.0.0.1` dari akar repo (latar belakang); matikan di akhir, sebut PID.
2. `node tools/audit_shadcn.js http://127.0.0.1:<port>/templates/<slug>/<berkas>.html` → `gagal = 0` (NODE_PATH=`C:\Users\Johan\.claude\skills\gstack\node_modules`). Jenis komponen ≥ 28.
3. `python "C:\1-Johan\10. Pengembangan\AI Skill\00 - Dokumentasi\cek_pola_ai.py" templates/<slug>/<berkas>.html` → `gagal = 0`.
4. Uji kendali → gambar gerak berubah (selisih piksel >5%, reduced-motion) di 390 dan 1440.
5. Thumbnail: tangkap 1440x900 ke `tools/.shot/<slug>.png` sesudah `html[data-ready="1"]` + 2,5 dtk, `python tools/buat_thumbnail.py <slug>`, lalu LIHAT webp-nya.
6. Lihat sendiri tangkapan laptop 1536 dan telepon 412 dalam mode Label (rupa asli + nama komponen + hitungan section) dan mode Kerangka (abu-abu), dengan panel 'Komponen ini' terbuka; jelaskan 2 baris. Tombol mode komponen (`WireframeToggle`: Mati → Label → Kerangka, teksnya mengikuti mode berikutnya) tetap disebut "Wireframe" di tabel lama di bawah; artinya tombol mode komponen (#43, 7 Des 2026).

## Laporan
Berkas + jumlah baris; teknik + versi + lisensi; anatomi; jumlah jenis komponen; keluaran langkah 2–4; yang dibuat tangan; masalah tersisa jujur; cacat kit (bila ada); entri galeri siap tempel:
`{n:<n>, slug:"<slug>", title:"<judul> · shadcn/ui", cats:["shadcn","motion","<kategori domain>"], path:"templates/<slug>/<berkas>.html", tags:[...]}`

## Pelajaran giliran 1 (6 Des 2026)
- Overlay kit (Popover, Select, DropdownMenu, HoverCard, Tooltip, DatePicker, Combobox) kini dirender ke `<dialog>` yang terbuka (`overlayHost()` di `kit.js`), jadi boleh dipakai di dalam Dialog/Sheet. Uji klik satu tanggal DatePicker di dalam Dialog formulir (`elementFromPoint` mengenai tombol hari).
- Uji "kendali mengubah gambar": ukur hanya area panggung gerak, dan gambar perubahan sebagai AREA terisi, bukan garis tipis saja. Panggung yang tingginya berubah atau halaman yang menggulir saat fokus: potong area TETAP dalam koordinat dokumen (tangkapan halaman penuh), bukan `locator.screenshot` (koreksi 6 Des, revamp 06).
- Kategori di entri galeri (`cats` ketiga) wajib salah satu `data-cat` yang sudah ada di sidebar `gallery.html` (mis. `grocery`, `iot`, `bisnis`); jangan mengarang kategori baru.
- Pemicu Sheet/aksi yang hanya tampil di telepon perlu padanan terlihat di laptop supaya terjangkau audit.
- Ruang kosong besar di bawah petak grid (bento/majalah) = cacat rupa; isi atau rapatkan.
- `Combobox`/`DatePicker` di formulir: beri `className="w-full"`.

## Anti-seragam (temuan pemeriksa giliran 1, 6 Des 2026) — WAJIB
Pemeriksa menemukan 7 landing pertama punya bagian tengah yang sama: kop (logo+nav kiri, Wireframe+tema+tombol kanan), blok "Coba aplikasi" (3 stat-card + tab Aktif/Arsip + bilah saring + "Menampilkan 1–5 dari N"), dan harga 3 kartu dengan "Paling laris" di tengah + Switch tahunan. Itu dilarang mulai sekarang:
1. **Kop (WAJIB `SiteHeader`, 7 Des 2026, #49 A)**: kop SELALU komponen kit `SiteHeader` (`kit.js`; pola RakPintar/SMKN 8: tinggi 64 px, logo + merek, nav teks, Wireframe + tema + CTA, Sheet di telepon, sembunyi saat gulir turun). Kop buatan sendiri dan kop berbentuk benda tema (tali, ring, rim, tag, kartu, bilah sisi, kop bawah, kop transparan di panggung) DILARANG. Pakai: <${SiteHeader} brand sub logo nav=${[{label,href,items?}]} cta=${{label,href,aksi}} themeKey="<slug>-theme" /> di dalam templat `html`; beda antar landing hanya lewat token `<style id="merek">`. Kreativitas pindah ke hero, bingkai demo data, dan harga. (7 Des 2026, #49 A)
2. **Demo data**: DataTable tetap ada (fiturnya wajib), tetapi BINGKAINYA khas tema: mis. buku kas, papan antrean, kartu struk, panel samping peta, layar kasir, lembar absen. Stat-card tidak wajib berjumlah 3 dan tidak wajib di atas tabel. Teks penghitung boleh dalam kalimat tema.
3. **Harga**: bukan 3 kartu sejajar dengan "Paling laris" di tengah. Pilih yang cocok tema: tabel banding, kalkulator Slider, struk/nota, paket tunggal + tambahan Checkbox, tarif per kg/per jam, kupon. Switch tahunan opsional.
4. Bandingkan dengan landing lain di `templates/18x-*` dan revamp sebelum lapor; sebut di laporan apa yang membuat hero, demo data, dan harga landing ini berbeda (kop wajib `SiteHeader`, sama untuk semua).
5. (6 Des, sesudah perapian) Pola yang SUDAH terpakai dan jangan diulang lagi: harga "kalkulator Slider + nota/struk" (182, 184, 185, 189). Pilih bentuk lain: tabel banding fitur, kupon/tiket, paket tunggal + tambahan, harga per item di katalog, langganan bertingkat dalam daftar.
6. Bingkai demo data "buku bergaris dengan lubang jilid + garis margin merah" sudah dipakai 180, 183, 184, 185 — jangan diulang. Bentuk lain: layar kasir/terminal, papan tulis kapur, kartu indeks berkotak, papan pengumuman, layar ponsel di dalam bingkai perangkat, map berlabel tab, peta dengan panel samping.

## Peta bentuk terpakai (6 Des 2026) — baca sebelum memilih
| Landing | Kop | Bingkai demo data | Harga | Teknik |
|---|---|---|---|---|
| 180 | bilah sisi sampul buku tabungan | buku kas berjilid | tabel banding hak anggota | motion |
| 181 | dua tingkat + bilah bawah telepon | papan antrean plat | tarif per item + Checkbox | WAAPI+SVG |
| 182 | strip + logo tengah nav terbelah | lembar pesanan dapur | kalkulator + nota | CSS scroll-driven |
| 183 | dua tingkat + bilah bawah telepon | buku pinjam berjilid | paket tunggal + tambahan | AutoAnimate |
| 184 | masthead majalah | buku nota bergaris | tarif per kg + struk | Two.js |
| 185 | dua tingkat logo tengah | lembar timbang + buku gudang | kalkulator sewa + nota | Konva |
| 186 | bilah samping vertikal | buku tagihan + kuitansi | tabel banding tipe kamar | mo.js |
| 187 | dua tingkat lengket | buku absensi paranada | tabel banding paket | Paper.js |
| 188 | pita hitam + logo besar | buku daftar stan | tarif zona per m² + kupon | D3 |
| 189 | bilah sisi ciut | buku agenda | kalkulator desa + nota | Canvas2D+WAAPI |
| 32 | bilah sisi + bilah bawah | papan antrean loket | tabel banding jalur | Chart.js |
| 58 | Sheet menu layar penuh | jendela aplikasi | tabel paket | Vivus |
| 15 | transparan di atas panggung | layar kasir | tiket bertumpuk | Konva |
| 57 | kapsul melayang | map berlabel tab | katalog tarif per item | Rough.js |
| 40 | dua tingkat strip hijau | struk bergerigi | Accordion bertingkat | flubber |
| 14 | pita penunjuk arah bernomor | papan jepit (clipboard) | daftar Radio + kartu anggota | Popmotion |
| 180* | (diperbarui) | terminal teller + struk | tangga simpanan | motion |
| 183* | bilah bawah semua ukuran | rak label gantung | paket tunggal | AutoAnimate |
| 187* | tombol Menu layar penuh | map bertab per alat | kupon sobek | Paper.js |
| 185* | transparan di atas denah | papan tulis kapur | label tarif per rak (HoverCard) | Konva |
| 39 | pencarian dulu (Ctrl K), logo tengah | karung goni + label stensil | Tabs komoditas × harga per grade | Matter.js |
| 14* | rambu bernomor tengah, Wireframe/tema di baki melayang | papan jepit | daftar Radio + kartu anggota | Popmotion |
| 41 | tanpa bilah: tag logo + gugus tombol melayang | papan pengumuman gabus berpaku | daftar periksa persyaratan | Lenis + parallax |
| 33 | penggaris cm/mm: penghapus (Wireframe/tema) kiri, nav bernomor cm, logo kanan | lembar jawaban ujian | batang bertumpuk biaya | anime.js |
| 190 | vertikal tipis kanan, dock bawah telepon | kalkir di meja tukang + penggaris siku | plakat gravir per meter + bahan | CSS @property + motion-path |
| 191 | tab bar keranjang di bawah (semua ukuran) | kardus berselotip + lembar belanja bercap | harga per item di katalog + ongkir zona | @formkit/drag-and-drop |
| 192 | papan nama gantung: Wireframe/tema & Pesan tergantung di rantai, baris ikon tengah | monitor pantau REC | rak telur 10/30/60 + tag gantung | Canvas2D partikel (rAF) |
| 06 | jendela penjelajah berkas; hero laci katalog dengan kendali di dalam gambar | laci kartu katalog kayu + kartu indeks | pohon folder paket (Radio + Checkbox) | Shuffle.js |
| 193 | kapsul kaca setengah lebar kiri atas, melebar saat gulir; Wireframe/tema ikon di dalam kapsul | layar ponsel teknisi (device frame) | batang termometer per layanan | Lenis + offset-path + animation-timeline |
| 37 | tab editor kode; Wireframe/tema di bilah status bawah | lembar sel + bilah rumus fx | hasil kueri SQL tarif (Radio per baris) | Cytoscape.js |
| 199 | stiker FRAGILE (Wireframe/tema) di ujung kiri, lalu lakban + nav spidol | manifes kraft di balik pintu gulung bak truk | siluet truk dipilih, harga di pelat nomor | tween.js |
| 196 | layar LCD kamera (nav angka) + dua tombol bulat fisik | koper kamera berbusa potong | roda mode P/A/S/M + LCD harga | Splitting.js + CSS custom prop |
| 195 | hang tag bertali kanan atas; Wireframe/tema di ekor tag | kertas pola cokelat + kapur | kartu kancing (Checkbox) | Zdog |
| 198 | ember seng + nav berupa tangkai bunga di rak (Wireframe/tema tangkai ujung kanan) | koran pembungkus bunga | tiga pot terakota bertumpuk + label gantung | Snap.svg |
| 197 | dasbor mobil: busur spedometer berangka; Wireframe/tema lampu indikator | kalender dinding sobek harian | tuas persneling H, harga di kenop | SVG.js |
| 64 | jalur stasiun, Wireframe/tema = dua stasiun ujung | papan keberangkatan flap | label "Fakta Paket" (Tabs + Table) | Frappe Gantt |
| 37* | (hero jendela kueri mengetik SELECT) | lembar sel | hasil kueri SQL | Cytoscape.js |
| 39* | (hero tanpa breadcrumb; layar timbangan) | karung goni | Tabs komoditas | Matter.js |
| 194 | pita kain miring, nav label jahitan | lembar film sablon bertumpuk | tangga jumlah kaos S→XXL | WAAPI + SVG turbulensi |
| 65 | tab indeks huruf A-Z di tepi kanan (strip atas di telepon); Wireframe/tema = dua tab berwarna di ujung deret | kertas cetak biru + cap REV B, fon gambar teknik | rak stempel karet, harga di cap tercetak | Typed.js 2.1.0 + lensa kaca pembesar |
| 200 | papan kapur miring berkaki kiri atas; mode komponen/tema = dua magnet bundar | loyang berlapis kertas roti bercak minyak | timbangan dapur digital, harga di layar LCD (ToggleGroup berat) | Atropos 2.0.2 |
| 43 | panel rak server 1U: port berlabel ber-LED, mode komponen/tema = dua sakelar tuas di ujung rak | layar terminal fosfor amber bergaris pindai | kenop putar 5 titik, harga di layar VU meter | Canvas2D + CountUp.js 2.10.1 |
| 202 | badan stik besar di atas: tombol arah = nav, A/B = mode komponen/tema | kertas thermal dari printer kasir, gulungan berinti | kartu jam berlubang, harga tercetak | Muuri 0.9.5 |
| 201 | label harga bertali di bibir akuarium berisi nav; mode komponen/tema = dua gelembung di pipa aerator | lembar log laminasi berselotip di kaca | tiga kantong ikan S/M/L, harga di karet leher | Granim 2.0.0 |
| 86 | pita kertas telegram berjalan; mode komponen/tema = dua tombol ketik besi bulat | buku resi ekspedisi berperforasi | timbangan paket bertaraf, harga di jendela bawah jarum | KUTE.js 2.2.6 |
| 204 | ring gantungan kuningan kiri atas, tag logam = menu, dua kunci kecil = mode komponen/tema | papan berlubang + kartu pesanan digantung | kunci kosong gantung beda ukuran, harga terukir di kepala | rough-notation 0.5.1 |
| 205 | tumpukan rim kertas bertali kiri atas, label rim = menu; mode/tema = dua tombol bulat mesin | amplop cokelat berjendela plastik | tiga buku jilid, harga di sampul | Rellax 1.12.1 |
| 203 | bunting segitiga di tali (diganti SiteHeader di #49) | surat jalan karbon rangkap tiga | tumpukan kursi 50/100/200 (ToggleGroup), harga di stiker | Shifty 3.0.9 |
Kop "dua tingkat" dan bingkai "buku" sudah terlalu sering: hindari. Teknik di kolom terakhir tidak boleh diulang.
7. (pemeriksa giliran 2) Harga "tabel banding 3 kolom + tombol Pilih per kolom" sudah dipakai 180, 186, 187, 32 — jangan diulang. (Larangan kop "logo+nav kiri…" lama diganti butir 1: kop justru WAJIB `SiteHeader`.)
8. (pemeriksa giliran 3) Jangan diulang: struk bergerigi (40, 180, 184), tiket/kupon bertumpuk bersobekan (15, 187), map berlabel tab (57, 187), papan tulis kapur (185, 39). Tombol/pil melayang tidak boleh menutupi teks atau tombol lain saat digulir, di telepon DAN laptop (pola: sembunyi saat gulir turun, muncul saat gulir naik atau fokus).
9. (pemeriksa giliran 4, 6 Des) Jangan diulang:
   - **Hero:** "breadcrumb Beranda > X, judul raksasa, paragraf, tombol utama + tombol garis berpanah" (39, 14, 41, 33).
   - **Judul bagian:** badge kecil di atas judul raksasa di tiap bagian.
   - **StatCard:** sepasang StatCard di sebelah panggung (190, 191, 192, 39, 14, 33).
   - **Harga:** "kendali di kiri, kartu total + tombol di kanan" (194, 33, 14, 192).
   - **Wireframe/tema:** tombolnya sudah ada di `SiteHeader`; baki melayang di kiri bawah (14, 33, 39) dilarang.
   - **Isi bingkai demo data:** ikut tema, termasuk latar, fon, dan kalimat penghitung bertema ("7 dari 24 kandang tercatat"). Jangan hanya tepinya yang bertekstur sementara isinya kartu putih yang sama.
   - **Bilah tetap (atas/bawah):** tidak boleh menutupi kendali atau teks. Sembunyikan bilah saat gulir turun, atau beri `padding` setinggi bilah. Ukur dengan tangkapan layar, karena bilah `pointer-events-none` lolos dari uji `elementFromPoint`.
10. (devtools 6–7 Des, temuan 06/33/193) Berlaku juga untuk revamp:
   - **Nama merek:** tampil di kop telepon 412. Versi pendek boleh, ikon saja tidak.
   - **ToggleGroup atau pilihan lebih dari 5 item:** grid rata (`spacing=1`, `w-full` per item) atau satu baris yang bisa digulir mendatar. Jangan `flex-wrap` yang meninggalkan satu item sendirian dengan tepi terputus.
   - **Gambar gerak hero:** terlihat di layar pertama telepon 412.
   - **Kendali yang harus diklik:** tidak berada di dalam elemen beranimasi (Playwright menolak klik "element is not stable").
   - **Ikon besar di dalam Button atau ToggleGroupItem:** kit memaksa SVG ke `size-4`. Beri SVG besar kelas yang mengandung `size-` (mis. `size-auto`, `size-12`). Untuk `TabsList` yang tingginya bebas, pakai `!h-auto` (temuan 196, 198, 199).
11. (pemeriksa giliran 5, 7 Des) Jangan diulang:
   - **Harga:** "klik objek ilustrasi, harga muncul di label objek itu" (196, 197, 198, 199).
   - **Kop:** tidak ada pilihan bentuk lagi, wajib `SiteHeader` (butir 1).
   - **Nav:** nav bernomor (33, 64, 196, 197).
   - **Kaki tabel:** "Batalkan pesanan terakhir" + "Cara membaca …" (195, 198, 199).
   - **Hero:** "judul + panggung + kartu kendali" sudah dipakai 8 kali. Cari susunan lain, misalnya panggung penuh lebar dengan kendali di dalam gambar, atau kendali sebagai bagian ilustrasi.
   - **Kalimat penghitung DataTable:** sekarang bisa ikut tema lewat prop `countText={({from,to,total,tab}) => "…"}` (kit.js). Jangan lagi menimpa teks lewat MutationObserver atau `font-size:0`.


12. (Johan, 7 Des 2026: "landing baru tanpa AI Slop") **Tanpa AI slop, teks dan rupa.**
   - Teks (§CORE-221 AI Kemampuan). Pola keras wajib nol: tanda pisah panjang (—) dan tanda pisah sedang berspasi ( – ) di kalimat (rentang angka "08.00–17.00" sah); "bukan sekadar/semata X (melainkan Y)"; "bukan hanya X, melainkan Y"; "tidak hanya X, tetapi juga Y"; atribusi kabur ("banyak orang bilang", "para ahli"); pembuka manis ("Di era digital", "Di dunia yang serba cepat"); kata pujian kosong ("revolusioner", "mulus", "tanpa batas", "solusi terdepan"). Pola lunak dibaca satu per satu: deret tiga "A, B, dan C" berulang, kalimat tanya beruntun, penghubung pembuka ("Selain itu", "Dengan demikian"). Kalimat isi menyebut hal konkret dari tema fiktif (angka, nama barang, langkah kerja), bukan klaim umum. Kriteria: `python "C:/1-Johan/10. Pengembangan/AI Skill/00 - Dokumentasi/cek_pola_ai.py" <berkas>.html` → `gagal = 0` (tempel keluarannya), lalu baca sendiri semua judul dan paragraf, TERAPKAN perbaikan untuk kalimat yang terasa mesin, dan tulis 3 contoh sebelum → sesudah di laporan. Hero di laptop menampilkan minimal 3 jenis komponen kit yang bisa diklik (mis. Slider, Switch, Button), karena audit mengklik 3 elemen acak di mode komponen.
   - Rupa. Dilarang: gradien ungu-biru generik, kartu fitur 3 kolom berikon seragam, angka statistik besar berjajar ("10K+ pengguna"), testimoni berfoto, lencana "Baru!" berkilau, emoji sebagai ikon, bayangan lembut di semua kartu. Tiap bagian halaman punya bentuk sendiri yang berasal dari benda di tema fiktif.
