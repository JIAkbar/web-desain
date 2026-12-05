# Referensi Sumber — Portoweb

Dibuat: 2026-08-23 · sesi: lucid-elbakyan-abb009 (Portoweb — portofolio web) · aturan: `~/.claude/CLAUDE.md` section "Papan Pekerjaan, Referensi Sumber, Kejujuran Inventaris" · alasan & cara kerja: `kemampuan-workflow.md` §WF-206
Bangun HTML (tiap berkas ini berubah): `python "C:\1-Johan\10. Pengembangan\AI Skill\00 - Dokumentasi\build_html.py" --proyek "docs\referensi_portoweb.md"`

## Ringkasan

Proyek ini **tidak punya sumber data luar** (tidak ada API, tidak ada dataset unduhan, tidak ada scrape situs). Setiap template (`templates/<n>-<slug>/template-<slug>.html`) adalah halaman statis single-file (HTML/CSS/vanilla JS) dengan konten dummy/fiktif buatan sendiri — bukan diambil dari perusahaan/produk nyata. Diperiksa: `grep -rliE "refero|unsplash|picsum|placeholder\.com|cdn\.jsdelivr|unpkg|fontawesome"` di seluruh `templates/*.html` dan `*.html` root → 0 hasil. `grep -rhoE 'src="https?://[^"]*"'` (gambar eksternal) → 0 hasil (semua ikon inline SVG/emoji, tidak ada `<img>` remote). Satu-satunya sumber luar terverifikasi: Google Fonts (CSS + font file), dipakai di 66 dari ~125 file template.

| Sumber | Jenis | Akses | Diambil / tersedia | Berkas lokal | Dipakai untuk | Diverifikasi |
|---|---|---|---|---|---|---|
| Google Fonts | dokumen (CSS+font, via `<link>`) | bebas, tanpa auth, tanpa kunci | seluruh famili yang dipanggil per-template (lihat inventaris) | tidak ada — dimuat live via `<link>`, tidak diunduh ke repo | typografi tiap template (`<link href="https://fonts.googleapis.com/css2?family=...">` di `<head>`) | 2026-08-23, `grep` atas `templates/**/*.html` |

## Peta halaman → sumber

Tidak berlaku untuk proyek ini — tidak ada halaman yang membaca berkas data (`.json`/`.csv`/API) dari sumber luar. Setiap template/halaman hanya membaca dirinya sendiri (HTML/CSS/JS inline, satu file). `gallery.html` dan `index.html` membaca array JS statis yang ditulis langsung di file itu sendiri (daftar template, kategori, jumlah) — bukan sumber luar, jadi tidak dipetakan di sini.

| Halaman / fitur | Berkas data yang dibaca | Sumber asal | Jahitan? | Diverifikasi |
|---|---|---|---|---|
| N/A | tidak ada | tidak ada | tidak | 2026-08-23 |

## Google Fonts

- **URL / endpoint:** `https://fonts.googleapis.com/css2?family=<Nama+Font>:...&display=swap`, plus `<link rel="preconnect" href="https://fonts.gstatic.com">` untuk file font aktual
- **Jenis:** dokumen (layanan CSS/font hosting publik Google, bukan API data)
- **Akses & batasan:** bebas, tanpa API key, tanpa rate-limit yang pernah ditemui selama build 125 template
- **Berkas lokal:** tidak ada — selalu live-load dari CDN Google, tidak pernah di-vendor/self-host
- **Dipakai untuk:** typografi (heading/body font) tiap template individual, dipilih beda-beda per template supaya tiap kategori bisnis punya identitas visual sendiri
- **Bukti di kode:** `<link href="https://fonts.googleapis.com/css2?family=...">` di `<head>` tiap `templates/<n>-<slug>/template-<slug>.html` yang pakai Google Fonts (66 dari ~125 file, verifikasi `grep -rl "fonts.googleapis" templates`)

| Tersedia (inventaris lengkap) | Diambil? | Alasan / bukti | Keputusan |
|---|---|---|---|
| Famili font Google Fonts yang dipanggil per-template (Sora, Inter, Fraunces, Cormorant Garamond, DM Sans, Barlow, Bebas Neue, JetBrains Mono, dll — daftar lengkap unik ada di riwayat sesi, ~40 famili berbeda dipakai lintas 125 template) | ✅ diambil (live-load) | dipilih manual per-template sesuai vibe kategori bisnis (mis. serif editorial utk wedding/Bridalku, mono utk fintech/Nirawa) | Johan — implisit lewat instruksi "buat template" tiap batch, tidak per-font eksplisit |
| Font sistem/lokal (fallback `sans-serif`, `serif` di tiap `font-family` CSS) | ✅ diambil | fallback standar CSS, bukan sumber luar | tidak perlu keputusan |
| Gambar/foto stok (Unsplash dll) | ❌ tidak diambil | semua template pakai ikon SVG inline/emoji, tidak ada foto produk nyata — mockup murni | terbukti tidak dipakai (grep 0 hasil), bukan keputusan skip |

> Tidak ada baris ❌ yang butuh keputusan Johan — semua "tidak diambil" di atas terbukti dari grep (0 hasil), bukan dilewatkan begitu saja.

## Polaris web components (Shopify) — pilot antrean #23

- **URL:** `https://cdn.shopify.com/shopifycloud/polaris-2.0.js` (dipin ke 2.0; `polaris-2.js` ikut berubah). Dicek 26 Okt 2026 oleh sesi AI Skill: 200, 919.721 byte, `text/javascript`.
- **Dokumentasi:** https://shopify.dev/docs/api/app-home/web-components — 50 komponen dalam 7 kelompok (Actions 6, Feedback 5, Forms 17, Layout 10, Media 4, Overlay 2, Tipografi 6).
- **Akses & batas:** bebas, tanpa kunci. Dokumentasi resmi meminta `app-bridge.js` + meta `shopify-api-key`. Uji 26 Okt 2026 (sesi ini): tanpa keduanya komponen tetap tergambar dan konsol kosong.
- **Atribut:** paket tipe `@shopify/polaris-types@2.0.0` (`npm pack`, `dist/custom-elements.json` + `dist/polaris.d.ts`), diekstrak di folder sementara, tidak disalin ke repo. Komponen tambahan di paket itu yang bukan bagian dari 50: `s-press-button`, `s-scroll-box` (tidak dipakai).
- **Lisensi:** TIDAK disebut di dokumentasi web components; `package.json` paket tipe juga tanpa ruas `license`. Katalog AI Skill mencatat "boleh disalin: tidak tahu". Halaman hanya memuat skrip dari CDN Shopify, tidak menyalin kodenya. **Keputusan Johan diperlukan sebelum push/tayang**; sampai itu halaman bertanda `noindex` dan tidak dipush.
- **Berkas lokal:** TIDAK di repo ini. Landing pilot dipindah ke `AI Skill/04 - Referensi/Referensi Design Systems/landing/polaris/` (keputusan Johan 26 Okt 2026: "AI Skill, lokal saja"); `design-systems/` dibuang dari riwayat cabang 28 Okt 2026 (antrean #25). Bukti tangkapan versi 1 tetap di `docs/bukti-23/`.
- **Fon:** komponen memakai `ShopifyInter` (nol polos); halaman memakai Fraunces (Google Fonts) untuk judul dan Inter/Segoe UI untuk isi.

| Tersedia (inventaris) | Diambil? | Alasan / bukti | Keputusan |
|---|---|---|---|
| 50 komponen web components | ✅ semua | dihitung skrip di halaman: 50/50 terdaftar dan terpakai | Johan, "kerjakan #23" (26 Okt 2026) |
| `app-bridge.js` + meta `shopify-api-key` | ❌ | tidak dibutuhkan untuk menggambar di halaman lepas (uji 26 Okt 2026) | sesi ini, dengan bukti uji; bisa dibalik Johan |
| Paket React lama `Shopify/polaris` (MIT, diarsipkan) | ❌ | cadangan, tidak dibutuhkan karena web components jalan | sesi ini |

## Pustaka CDN landing & galeri 3D — antrean #28, #30, #31, #32 (27–28 Okt 2026)

Semua dimuat live dari CDN dengan versi dikunci; tidak ada kode pustaka yang disalin ke repo. Dicek `curl` = 200 saat dibangun.

| Pustaka | Versi | Lisensi | URL | Dipakai di |
|---|---|---|---|---|
| three.js (+ addons `examples/jsm`) | 0.170.0 | MIT | `https://cdn.jsdelivr.net/npm/three@0.170.0/` | `index.html`, template 126–131 |
| Material Web (`@material/web`) | 2.2.0 | Apache-2.0 | `https://cdn.jsdelivr.net/npm/@material/web@2.2.0/all.js/+esm` | 126-orbita |
| Bootstrap | 5.3.3 | MIT | `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/` | 127-sonara |
| IBM Carbon web components | 2.60.0 | Apache-2.0 | `https://1.www.s81c.com/common/carbon/web-components/version/v2.60.0/` (token tema white/g100 disalin ke halaman karena berkas tema IBM hanya ada di jalur `latest`) | 128-lintas |
| Tailwind CSS browser | 4.1.13 | MIT | `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1.13` (token gaya shadcn/ui ditulis sendiri) | 129-nalar |
| Shoelace | 2.20.1 | MIT | `https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/` | 130-ruang |
| Fluent UI web components | 3.1.3 (+ `@fluentui/tokens` 1.0.0-alpha.24) | MIT | `https://cdn.jsdelivr.net/npm/@fluentui/web-components@3.1.3/dist/web-components-all.min.js` | 131-rapatin |
| GitHub Primer CSS | 21.5.1 | MIT | `https://cdn.jsdelivr.net/npm/@primer/css@21.5.1/dist/primer.min.css` | 132-kodekita |
| Adobe Spectrum Web Components (bundle) | 1.12.4 | Apache-2.0 | `https://esm.sh/@spectrum-web-components/bundle@1.12.4` | 133-kanvas |
| Ionic (`@ionic/core`) | 8.8.19 | MIT | `https://cdn.jsdelivr.net/npm/@ionic/core@8.8.19/` | 134-jalanin |
| PatternFly | 6.6.1 | MIT | `https://cdn.jsdelivr.net/npm/@patternfly/patternfly@6.6.1/patternfly.min.css` (6.7.0 baru 13 hari, sengaja tidak dipakai) | 135-awannusa |
| daisyUI (+ Tailwind browser 4.1.11) | 5.0.43 | MIT | `https://cdn.jsdelivr.net/npm/daisyui@5.0.43/` | 136-kopiloka |
| Bulma | 1.0.4 | MIT | `https://cdn.jsdelivr.net/npm/bulma@1.0.4/css/bulma.min.css` | 137-sekolahku |
| GOV.UK Frontend | 5.14.0 | MIT (mahkota, wordmark GOV.UK, dan font GDS Transport TIDAK termasuk lisensi → tidak dipakai) | `https://cdn.jsdelivr.net/npm/govuk-frontend@5.14.0/dist/govuk/` | 138-laporwarga |
| U.S. Web Design System | 3.14.0 | CC0/MIT (banner situs resmi & bendera tidak dipakai) | `https://cdn.jsdelivr.net/npm/@uswds/uswds@3.14.0/dist/` | 139-sigap |
| UIkit | 3.25.26 | MIT | `https://cdn.jsdelivr.net/npm/uikit@3.25.26/dist/` | 140-lensa |
| Pico CSS | 2.1.1 | MIT | `https://cdn.jsdelivr.net/npm/@picocss/pico@2.1.1/css/` | 141-catatku |
| Ant Design (+ React/ReactDOM 18.3.1 UMD, dayjs 1.11.13) | 5.29.3 | MIT | `https://cdn.jsdelivr.net/npm/antd@5.29.3/dist/antd.min.js` | 142-gudangku |
| SAP UI5 Web Components (+ fiori) | 2.27.2 | Apache-2.0 | `https://cdn.jsdelivr.net/npm/@ui5/webcomponents@2.27.2/` (modul ES lewat importmap) | 143-pabrikita |
| Vaadin web components (+ Lumo, lit 3.3.3) | 25.3.3 | Apache-2.0 | `https://cdn.jsdelivr.net/npm/@vaadin/*@25.3.3/` (modul ES lewat importmap) | 144-klinikita |
| Fomantic-UI (+ jQuery 3.7.1) | 2.9.4 | MIT | `https://cdn.jsdelivr.net/npm/fomantic-ui@2.9.4/dist/` | 145-pasarrakyat |
| Foundation for Sites (+ jQuery 3.7.1) | 6.9.0 | MIT | `https://cdn.jsdelivr.net/npm/foundation-sites@6.9.0/dist/` | 146-wisatadesa |
| Tabler (+ Tabler Icons 3.49.0) | 1.6.1 | MIT | `https://cdn.jsdelivr.net/npm/@tabler/core@1.6.1/dist/` | 147-armada |
| Clarity Core (+ Clarity City 1.1.0, OFL-1.1) | 6.17.0 | MIT | `https://cdn.jsdelivr.net/npm/@cds/core@6.17.0/` (`+esm`) | 148-tenaga |
| Materialize | 2.4.0 | MIT | `https://cdn.jsdelivr.net/npm/@materializecss/materialize@2.4.0/dist/` | 149-kotaku |
| Flowbite (+ Tailwind browser 4.1.13) | 4.0.2 | MIT | `https://cdn.jsdelivr.net/npm/flowbite@4.0.2/dist/` | 150-rumahku |
| Basecoat UI (+ Tailwind browser 4.1.13) | 1.0.2 | MIT | `https://cdn.jsdelivr.net/npm/basecoat-css@1.0.2/dist/` | 151-kerjain |
| Web Awesome (inti gratis) | 3.14.0 | MIT | `https://cdn.jsdelivr.net/npm/@awesome.me/webawesome@3.14.0/dist-cdn/` | 152-nada |
| NES.css | 2.3.0 | MIT | `https://cdn.jsdelivr.net/npm/nes.css@2.3.0/css/nes.min.css` (Press Start 2P hanya untuk teks tanpa angka; angka memakai Pixelify Sans) | 153-pixelara |
| Wired Elements | 3.0.0-rc.6 | MIT | `https://cdn.jsdelivr.net/npm/wired-elements@3.0.0-rc.6/+esm` | 154-coretan |
| Pure.css | 3.0.0 | BSD-3-Clause | `https://cdn.jsdelivr.net/npm/purecss@3.0.0/build/` | 155-hijau |
| Red Hat Design System `@rhds/elements` (+ `@rhds/tokens` 3.2.0, `@rhds/icons` 2.3.1, `@patternfly/pfe-core` 6.0.0, lit 3.3.3) | 5.0.0 (rilis 8 Okt 2026) | MIT (logo/merek Red Hat tidak dipakai; fon Red Hat Display/Text OFL) | `https://cdn.jsdelivr.net/npm/@rhds/elements@5.0.0/` (importmap) | 156-pusatdata |
| Siemens iX `@siemens/ix` (+ `@siemens/ix-icons` 4.0.1 MIT) | 6.0.0 (rilis 24 Nov 2026) | MIT; tema `community` terbuka, tanpa tema/fon/logo merek Siemens (fon diganti Archivo) | `https://cdn.jsdelivr.net/npm/@siemens/ix@6.0.0/` | 157-bayu |
| Beer CSS `beercss` | 5.0.3 | MIT; Material Design 3, palet diganti nila/soga lewat variabel CSS; `material-dynamic-colors` tidak dipakai | `https://cdn.jsdelivr.net/npm/beercss@5.0.3/dist/cdn/` (`beer.min.css`, `beer.min.js` modul) | 158-tenun |
| Franken UI `franken-ui` | 2.1.2 | MIT; `core.min.css` + `core.iife.js`, tema `uk-theme-zinc` + `.dark`; fon Geist bawaan (nol bergaris) diganti Figtree/Sora | `https://cdn.jsdelivr.net/npm/franken-ui@2.1.2/dist/` | 159-cakrawala |
| Vuetify `vuetify` (+ Vue 3.5.47, `@mdi/font` 7.4.47) | 4.3.6 | MIT; build global CDN tanpa langkah build; tema lewat `theme.change()` | `https://cdn.jsdelivr.net/npm/vuetify@4.3.6/dist/` | 160-gamelan |
| Element Plus `element-plus` (+ Vue 3.5.47, `@element-plus/icons-vue` 2.3.2) | 2.14.9 | MIT; `index.full.min.js` + `theme-chalk/dark/css-vars.css`; fon DM Sans menimpa `--el-font-family` | `https://cdn.jsdelivr.net/npm/element-plus@2.14.9/dist/` | 161-dermaga |
| Blueprint `@blueprintjs/core` (+ `@blueprintjs/icons` 6.17.0, React 19.2.9, htm 3.1.1) | 6.24.0 | Apache-2.0; esm.sh `?bundle&external=react,react-dom` + importmap React (tanpa itu esm.sh meminta ribuan berkas ikon); CSS jsDelivr; kelas gelap `bp6-dark` | `https://esm.sh/@blueprintjs/core@6.24.0`, `https://cdn.jsdelivr.net/npm/@blueprintjs/core@6.24.0/lib/css/` | 162-sungai |
| Mantine `@mantine/core` + `@mantine/hooks` (React 19.2.9, htm 3.1.1) | 9.9.0 | MIT; esm.sh `?bundle&external=…` + importmap React, termasuk alias untuk `https://esm.sh/react-dom?external=react&target=es2022` yang diimpor `@mantine/hooks` (tanpa alias itu react-dom 19.3.1 ikut termuat = dua salinan React); CSS `styles.css` jsDelivr | `https://esm.sh/@mantine/core@9.9.0` | 163-kopi |
| Lion `@lion/ui` (+ `@webcomponents/scoped-custom-element-registry` 0.0.10) | 0.28.0 | MIT (ING, white-label tanpa gaya; gaya ditulis sendiri, tanpa merek ING); esm.sh per berkas `define/*.js`, polyfill registri wajib dipasang dulu (tanpa itu galat re-register) | `https://esm.sh/@lion/ui@0.28.0/` | 164-perpus |
| TDesign Vue Next `tdesign-vue-next` (+ Vue 3.5.47) | 1.21.0 | MIT (Tencent); `dist/tdesign.min.js` + `tdesign.min.css`, gelap lewat `theme-mode="dark"`; fon Figtree via `--td-font-family` | `https://cdn.jsdelivr.net/npm/tdesign-vue-next@1.21.0/dist/` | 165-batik |
| Naive UI `naive-ui` (+ Vue 3.5.47) | 2.45.3 | MIT; UMD `dist/index.prod.js` (global `naive`, CSS-in-JS tanpa berkas CSS); gelap lewat `n-config-provider :theme=darkTheme`; fon DM Sans lewat `themeOverrides` | `https://cdn.jsdelivr.net/npm/naive-ui@2.45.3/dist/` | 166-rempah |
| Quasar `quasar` (+ Vue 3.5.47, `@quasar/extras` 1.17.0) | 2.36.0 | MIT; UMD `quasar.umd.prod.js` + `quasar.prod.css` + `lang/id`; gelap `Quasar.Dark.set`; fon Figtree; awas kelas umum `.row/.col` bentrok dengan Quasar | `https://cdn.jsdelivr.net/npm/quasar@2.36.0/dist/` | 167-surya |
| Semi Design `@douyinfe/semi-ui` (+ React 19.2.9) | 2.105.2 | MIT; ESM esm.sh `?bundle&external=react,react-dom` + importmap React; CSS `dist/css/semi.min.css`; gelap `body[theme-mode=dark]`; warna merek lewat variabel `--semi-blue-*`; fon Inter/Barlow Condensed | `https://esm.sh/@douyinfe/semi-ui@2.105.2`, `https://cdn.jsdelivr.net/npm/@douyinfe/semi-ui@2.105.2/dist/css/` | 168-bengkel |
| Chakra UI `@chakra-ui/react` v3 (+ React 19.2.9, `@emotion/react` 11.14.0) | 3.38.0 | MIT; ESM esm.sh `?bundle&external=react,react-dom` + importmap React; gelap kelas `.dark` di `html`; animasi Dialog bawaan (`fade-in`/`scale-in`) dimatikan manual saat reduced-motion; fon Plus Jakarta Sans/Bricolage Grotesque | `https://esm.sh/@chakra-ui/react@3.38.0` | 169-sawah |
| MUI `@mui/material` (+ React 19.2.9, `@emotion/react` 11.14.0, `@emotion/styled` 11.14.1) | 9.6.0 | MIT; ESM esm.sh `?bundle&external=react,react-dom` + `deps=` emotion + importmap React; gelap `createTheme({palette:{mode}})` + CssBaseline; fon Roboto bawaan diganti Manrope/Fraunces lewat `typography.fontFamily`; prop sistem MUI 9 di Typography/Stack tidak berlaku (pakai `sx`) | `https://esm.sh/@mui/material@9.6.0` | 170-tenda |
| Vant `vant` (+ Vue 3.5.47) | 4.10.2 | MIT; build global `lib/vant.min.js` + `lib/index.css`; gelap `van-config-provider theme="dark"`; fon lewat `--van-base-font`; `van-popup` tanpa jebakan fokus dan tanpa `aria-label` stepper/slider (dipasang sendiri) | `https://cdn.jsdelivr.net/npm/vant@4.10.2/lib/` | 171-kereta |
| RSuite `rsuite` (+ React 19.2.9, `@rsuite/icons` 1.4.1) | 6.2.5 | MIT; ESM esm.sh `?bundle&external=react,react-dom` + importmap React; CSS `dist/rsuite.min.css`; gelap `CustomProvider theme="dark"`; warna merek lewat `--rs-primary-*` di `:root` (variabel tombol dihitung di sana; tombol gelap memakai `primary-700`); tanpa locale `id_ID` (dirakit dari `en_US` + date-fns `id`); Steps tanpa `onChange` | `https://esm.sh/rsuite@6.2.5`, `https://cdn.jsdelivr.net/npm/rsuite@6.2.5/dist/` | 172-keramik |
| Motion `motion` (motion.dev, vanilla) | 15.0.1 | MIT; ESM jsDelivr `+esm`; `animate`, `scroll`, `inView`, spring; animasi utama landing bento (bukan three.js) | `https://cdn.jsdelivr.net/npm/motion@15.0.1/+esm` | 172-keramik |
| Grommet `grommet` (+ React 19.2.9, `styled-components` 6.1.19, `grommet-icons` 4.14.0) | 2.59.0 | Apache-2.0; ESM esm.sh + importmap React; tema lewat `deepMerge` (named export tidak ada di esm.sh, pakai `default`); gelap `themeMode="dark"` — `control` bawaan teal di gelap, disetel ke `brand`; label Indonesia lewat `messages` + tambalan aria Pagination/Calendar; Layer tanpa `role=dialog` (dipasang sendiri) | `https://esm.sh/grommet@2.59.0` | 173-layang |
| PixiJS `pixi.js` | 8.23.0 | MIT; ESM `dist/pixi.min.mjs` jsDelivr; adegan 2D WebGL dalam panggung terbatas (bukan latar penuh) | `https://cdn.jsdelivr.net/npm/pixi.js@8.23.0/dist/` | 173-layang |
| Framework7 `framework7` (bundle, tema `md`) + Framework7 Icons | 9.4.0 | MIT; `framework7-bundle.min.js/.css` jsDelivr; gelap `app.setDarkMode`; warna merek `colors.primary`; tanpa `box-sizing:border-box` global (pasang sendiri); smart select + reduced-motion: parameter `animate:false` wajib, kalau tidak `modal-out` menempel; slider tanpa keyboard bawaan; teks kosong cari lewat `appendSearchbarNotFound` | `https://cdn.jsdelivr.net/npm/framework7@9.4.0/` | 174-herbal |
| anime.js `animejs` | 5.0.0 | MIT; ESM jsDelivr; `svg.createDrawable`, `svg.morphTo`, timeline di-`seek` mengikuti gulir | `https://cdn.jsdelivr.net/npm/animejs@5.0.0/` | 174-herbal |
| Oruga `@oruga-ui/oruga-next` + `@oruga-ui/theme-oruga` (+ Vue 3.5.47 ESM, `@mdi/font` 7.4.47) | 0.14.7 / 0.10.0 | MIT; hanya ESM (tanpa build global) → importmap Vue; daftar komponen `use(...OrugaComponentPlugins)`; tanpa Navbar/Footer; tanpa tema gelap (token `--oruga-*` ditimpa sendiri); Datepicker memakai `<select>` bulan/tahun (diganti kepala `o-button`), `dayNames` dibaca mulai Minggu; Table mode ponsel menyisipkan `<select>` (`:mobile-cards=false`) | `https://cdn.jsdelivr.net/npm/@oruga-ui/oruga-next@0.14.7/` | 175-daurulang |
| Matter.js `matter-js` | 0.20.0 | MIT; jsDelivr; fisika 2D digambar sendiri di Canvas 2D; reduced-motion = mesin dijalankan N langkah sinkron lalu satu bingkai diam | `https://cdn.jsdelivr.net/npm/matter-js@0.20.0/` | 175-daurulang |
| Arco Design React `@arco-design/web-react` + ikon `@arco-design/web-react/icon` (+ React 19.2.9, htm 3.1.1, dayjs 1.11.13 via esm.sh) | 2.66.19 | MIT; esm.sh `?bundle&external=react,react-dom,dayjs` + importmap tiap subpath dayjs (locale/plugin), kalau dayjs ikut di-bundle bahasa tanggal tetap Inggris; locale Indonesia tidak ada (turunan en-US); gelap `body[arco-theme=dark]`; warna merek lewat `--arcoblue-*` di `body`; tombol primer `#fff` tertulis langsung, jadi `--primary-6` gelap tetap gelap; Slider tidak menanggapi tombol End | `https://esm.sh/@arco-design/web-react@2.66.19`, CSS `https://cdn.jsdelivr.net/npm/@arco-design/web-react@2.66.19/dist/css/arco.css` | 176-mainan |
| Zdog `zdog` | 1.1.3 | MIT; `zdog.dist.min.js` jsDelivr; ilustrasi pseudo-3D datar di `<canvas>`; reduced-motion = satu bingkai diam, kendali tetap mengubahnya | `https://cdn.jsdelivr.net/npm/zdog@1.1.3/` | 176-mainan |
| PrimeVue `primevue` UMD + `@primeuix/themes` Aura UMD + PrimeIcons (+ Vue 3.5.47 global) | 4.5.5 / 3.1.1 / 7.0.0 | MIT; `definePreset` untuk warna utama terang+gelap, `darkModeSelector '.app-dark'`; token komponen yang hanya diisi di `colorScheme.light` ikut terpakai di gelap (togglebutton 2,57:1 sebelum diisi pasangan gelap); lencana danger bawaan 3,76:1 → `{red.700}`; locale Indonesia diisi sendiri lewat `locale` | `https://cdn.jsdelivr.net/npm/primevue@4.5.5/umd/primevue.min.js`, `https://cdn.jsdelivr.net/npm/@primeuix/themes@3.1.1/umd/aura.js` | 177-udara |
| OGL `ogl` | 1.0.11 | Unlicense; esm.sh; shader fragmen medan angin + partikel di ubin dasbor (bukan latar penuh); pesan "WebGL" hanya bila WebGL tidak ada | `https://esm.sh/ogl@1.0.11` | 177-udara |
| Evergreen `evergreen-ui` (+ React 18.3.1, htm 3.1.1 via esm.sh) | 7.1.9 | MIT; peerDeps React maksimal 18 (esm.sh membalas 500 dengan React 19); tanpa tema gelap bawaan (palet gelap lewat `mergeTheme`); banyak komponen menulis `white` sebagai teks tetap (Button, Input, Select, MenuItem, TableRow, SideSheet) sehingga tema gelap perlu timpa `components`, dan wadah SideSheet hanya bisa ditimpa CSS; toaster di root React terpisah (tetap terang); tanpa API terjemahan (aria Pagination diterjemahkan lewat MutationObserver) | `https://esm.sh/evergreen-ui@7.1.9` | 178-roti |
| Web Animations API (bawaan peramban) | — | standar W3C, tanpa pustaka; `element.animate` + `commitStyles`; reduced-motion = `currentTime` ke bingkai akhir | — | 178-roti |
| Radix Themes `@radix-ui/themes` + `@radix-ui/react-icons` (+ React 19.2.9 via esm.sh) | 3.3.0 / 1.3.2 | MIT; CSS `styles.css` jsDelivr; tanpa Navbar/Footer (dirakit dari Flex/Box/Container/Link/DropdownMenu); Select tidak bisa dicari; prop `color` pada Badge menimpa token `--accent-9` akar; Avatar teks kurang kontras di tema terang tanpa `highContrast` | `https://esm.sh/@radix-ui/themes@3.3.0`, CSS `https://cdn.jsdelivr.net/npm/@radix-ui/themes@3.3.0/styles.css` | 179-mangrove |
| CSS scroll-driven animations + View Transitions API (bawaan peramban) | — | `animation-timeline: view()` dijaga `@supports` (cabang statis diuji pemeriksa di salinan tanpa dukungan); `document.startViewTransition` + `flushSync`, dilewati saat reduced-motion | — | 179-mangrove |
| ~~Esri Calcite `@esri/calcite-components`~~ | 5.2.2 | TIDAK DIPAKAI: `license: "SEE LICENSE.md"` = Esri Master License Agreement (bukan OSI); diganti Radix Themes untuk 179 (keputusan sesi, 5 Des 2026) | `https://cdn.jsdelivr.net/npm/@esri/calcite-components@5.2.2/LICENSE.md` | — |
| GSAP + ScrollTrigger | 3.12.5 | lisensi standar GreenSock (gratis untuk situs) | `https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/` | 130-ruang, 131-rapatin |
| Google Fonts tambahan | — | OFL | Space Grotesk (pengganti fon mono di 48 template), Roboto, Manrope, IBM Plex Sans, Geist, dan fon isi landing 3D | template |

Fon angka: semua fon di atas bernol polos; Space Grotesk diuji raster 27 Okt 2026 (piksel gelap di tengah nol = 0, JetBrains Mono sebagai kontrol = 504).

### Ditolak: Esri Calcite Design System (28 Okt 2026)
`@esri/calcite-components@5.2.0` → `"license": "SEE LICENSE.md"`; isinya "All rights reserved… licensed for use under the Esri Master License Agreement (MLA)". Bukan lisensi terbuka untuk template publik → Kotaku memakai Materialize (MIT).

### Ditolak: Preline UI (28 Okt 2026)
`preline@5.0.0`: "Licensed under MIT and Preline UI Fair Use License"; berkas LICENSE menambah larangan produk pesaing, atribusi wajib, dan hak cabut oleh penulis. Bukan lisensi terbuka murni → Kerjain memakai Basecoat (MIT).

## Tangkapan layar proyek di beranda (antrean #38, 5 Des 2026)

| Sumber | Jenis | Akses | Diambil | Berkas lokal | Dipakai untuk | Diverifikasi |
|---|---|---|---|---|---|---|
| 19 situs produksi milik proyek Johan (daftar URL: `docs/spek-revamp-beranda.md` §3) | tangkapan layar halaman publik/halaman masuk | publik, tanpa login | 1440x900, tema terang, reduced-motion, Playwright (`shot.js`) | `img/proyek/*.webp` 960x600 q78 (PIL) | kartu grid Proyek `index.html#karya` | 5 Des 2026: dilihat satu per satu oleh sesi utama; tidak ada nama orang, nominal pribadi, NIK, data pasien/warga/pegawai. Foto guru di hero SD Negeri 1 Ardimulyo diburamkan (Gaussian 16) karena foto orang nyata (aturan 25). Akun contoh `demo@sarana.id` / `demo@satria.id` yang tertulis di halaman masuk publik dibiarkan (memang dipajang situsnya). Nama penulis modul (Smart Flip) dan nama pemilik studio (Faiq Studio) diburamkan atas keputusan Johan #40 A; tarif iuran Blok HB dibiarkan (dipajang publik). |

Bukan data contoh stok: semua tangkapan milik proyek sendiri. Ringkasan kartu diambil dari `og:description`/`description` tiap situs (curl, 5 Des 2026).

## Transisi

- Beranda (`index.html`, revamp #38, 5 Des 2026): judul bagian `.rv` naik 24 px + pudar 0,8 dtk (`IntersectionObserver`); kartu proyek masuk berurutan dengan jeda `min(i,4) × 60 ms`; sorot kartu (naik 3 px, gambar `scale(1.03)`) hanya di `@media (hover: hover)`; `prefers-reduced-motion` mematikan semuanya. Penilaian sesudah dipakai: belum ada (diisi sesudah Johan melihat produksi).

## Keputusan "tidak diambil" / ganti sumber / jahit

Tidak berlaku — belum pernah ada penggantian sumber, jahitan data, atau ruas yang sengaja dilewatkan di proyek ini. Proyek murni template statis, tidak ada angka/data sensitif yang berasal dari sumber luar.

## Riwayat

- 2026-12-05 — tambah sumber tangkapan layar 19 proyek beranda + bagian Transisi (#38).

- 2026-10-28 — tambah 6 pustaka untuk landing 3D 150–155 (#32 gelombang 5); Preline ditolak (Fair Use License).

- 2026-10-28 — tambah 6 pustaka design system untuk landing 3D 144–149 (#32 gelombang 4); Esri Calcite ditolak (lisensi tertutup).

- 2026-10-28 — tambah 6 pustaka design system untuk landing 3D 138–143 (#32).

- 2026-10-28 — tambah 6 pustaka design system untuk landing 3D 132–137 (#31).

- 2026-10-28 — tambah pustaka CDN landing baru (#28) dan 6 landing 3D × design system (#30); fon mono template diganti Space Grotesk (#29).

- 2026-10-28 — landing Polaris keluar dari repo, pindah ke AI Skill (#25).
- 2026-10-26 — tambah sumber Polaris web components (pilot #23); lisensi belum diputuskan Johan.
- 2026-08-23 — dibuat (perintah lintas-sesi dari sesi "AI Skill", instruksi Johan 2026-08-23); sumber: 1 (Google Fonts); halaman dipetakan: 0 (tidak ada halaman berbasis data luar); yang belum diputuskan: 0.
