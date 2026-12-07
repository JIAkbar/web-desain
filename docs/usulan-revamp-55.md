# Usulan #55: revamp semua landing seperti 216 dan 217 (7 Des 2026)

Asal: Johan: "saya masih butuh update itu dlu saya review, jika cocok maka web-web yang sudah ada wajib di revamp seperti 216 dan 217" lalu "menurut saya sudah bagus" (7 Des 2026). Status: DIUSULKAN, belum ada landing lama yang diubah.

## Inventaris (dihitung dari `gallery.html` + isi berkas, 7 Des 2026)
| Kelompok | Jumlah | Pekerjaan per landing |
|---|---|---|
| Sudah 216/217 (kit + 25 komponen) | 2 | tidak ada |
| Kit shadcn 44 komponen (180-215 + revamp #42) | 55 | tambah 25 komponen + rupa tenang (kop/bingkai gimik dibuang) |
| Non-shadcn lama | 110 | revamp penuh ke kit + 25 komponen + rupa tenang |
| Folder `templates/` di luar galeri | ±51 | tidak termasuk usulan ini (butuh keputusan Johan) |

Total di galeri: 165 landing.

## Angka dasar (dari #52/#54, bukan janji)
- Satu landing oleh satu agen sonnet: 335-384 ribu token, 25-30 menit (tahap 2 #54: 216 25 menit 335 rb, 217 30 menit 384 rb).
- Pemeriksa opus: 190-200 ribu token, 10-20 menit per giliran.
- TAKSIRAN total 165 landing: ±58 juta token sonnet + ±8 juta opus; giliran 4 landing: ±42 giliran x 45-60 menit = ±30-40 jam kerja.
- Kuota mingguan saat usulan ditulis: 93% (`get_usage`), reset 01:00 WIB 8 Des. Aturan kuota spek (`docs/spek-landing-shadcn.md` "Batas kuota") melarang kiriman baru di atas 88%. Usulan ini baru bisa mulai sesudah reset dan butuh beberapa minggu kuota (TAKSIRAN).

## Urutan yang disarankan
1. Perbaiki kit dulu: #53 (6 cacat kit: radius, lebar kop, bayangan Card, StatusBadge, Carousel, WireframeToggle data-slot) dan cek audit tambahan (posisi Context Menu di 412, formulir bergalat). Tanpa ini tiap agen menimpa CSS yang sama 165 kali.
2. Contoh per kelompok dulu: 2 landing shadcn + 2 landing lama, dinilai Johan, baru lanjut massal.
3. 55 landing shadcn (lebih murah: struktur kit sudah ada).
4. 110 landing lama, per kategori sidebar galeri.

## Keputusan yang dibutuhkan
- Palet: A (disarankan) pertahankan warna/fon merek tiap landing, pola UI dan komponen seperti 216/217; B semua memakai design system "Teduh Layanan" persis 216/217 (galeri jadi seragam warna).
- Bentuk kerja: lihat tabel di balasan sesi (orkestra per giliran 4 sonnet + 1 opus disarankan).
- #42 (revamp landing lama) dan bagian revamp #41 tercakup #55 bila disetujui: ditutup dengan rujukan ke #55.
