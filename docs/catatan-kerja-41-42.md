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
