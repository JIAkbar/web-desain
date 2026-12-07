# Lisensi paket kit shadcn/ui

Versi dikunci persis di importmap `demo.html`. Lisensi dibaca dari berkas LICENSE tiap paket (jsDelivr) dan dari bidang `license` di package.json; tanggal cek 6 Des 2026. Semua paket dimuat dari esm.sh (satu salinan React lewat `?external=react,react-dom` + importmap).

| Paket | Versi | Lisensi | Sumber berkas LICENSE |
|---|---|---|---|
| react | 19.2.9 | MIT | jsDelivr `react@19.2.9/LICENSE` |
| react-dom | 19.2.9 | MIT | jsDelivr `react-dom@19.2.9/LICENSE` |
| htm | 3.1.1 | Apache-2.0 | jsDelivr `htm@3.1.1/LICENSE` |
| radix-ui | 1.8.2 | MIT | jsDelivr `radix-ui@1.8.2/LICENSE` |
| class-variance-authority | 0.7.1 | Apache-2.0 | jsDelivr `class-variance-authority@0.7.1/LICENSE` |
| clsx | 2.1.1 | MIT | jsDelivr `clsx@2.1.1/license` |
| tailwind-merge | 3.7.3 | MIT | jsDelivr `tailwind-merge@3.7.3/LICENSE.md` |
| @tailwindcss/browser | 4.3.5 | MIT | jsDelivr `@tailwindcss/browser@4.3.5/LICENSE` |
| lucide-react | 1.88.0 | ISC | jsDelivr `lucide-react@1.88.0/LICENSE` |
| sonner | 2.0.8 | MIT | jsDelivr `sonner@2.0.8/LICENSE.md` |
| cmdk | 1.1.1 | MIT | jsDelivr `cmdk@1.1.1/LICENSE.md` |
| react-day-picker | 9.14.0 | MIT | jsDelivr `react-day-picker@9.14.0/LICENSE` |
| embla-carousel-react | 8.6.0 | MIT | tidak ada di paket npm; bidang `license` package.json = MIT, berkas LICENSE di repo asal `davidjerleke/embla-carousel` = MIT |
| recharts (kit-plus.js, #54) | 3.8.0 | MIT | berkas `LICENSE` di paket npm |
| vaul (kit-plus.js, #54) | 1.1.2 | MIT | tidak ada LICENSE di paket npm; bidang `license` package.json = MIT; repo asal belum dicek |
| input-otp (kit-plus.js, #54) | 1.4.2 | MIT | tidak ada LICENSE di paket npm; bidang `license` package.json = MIT; repo asal belum dicek |
| react-resizable-panels (kit-plus.js, #54) | 4.27.1 | MIT | tidak ada LICENSE di paket npm; bidang `license` package.json = MIT; repo asal belum dicek |
| @shadcn/react (kit-ai.js, #54) | 0.3.1 | MIT | `package.json` + `npm view` |
| Kode komponen shadcn/ui (new-york v4) | `main`, diambil 6 Des 2026 | MIT, hak cipta shadcn | `github.com/shadcn-ui/ui` `LICENSE.md` |
| Fon Inter (Google Fonts) | 400..700 | SIL OFL 1.1 | halaman fon di fonts.google.com |

Catatan:
- `tw-animate-css` (MIT) TIDAK dipakai: peramban Tailwind tidak mendukung `@import` URL, jadi utilitas `animate-in`, `fade-*`, `zoom-*`, `slide-*` ditulis ulang sendiri di blok Tailwind dalam `kit.js`.
- lucide-react 1.88.0: ikon dimuat lewat `?exports=` (hanya nama yang dipakai); ikon tambahan lewat `loadIcons([...])` dari `kit.js`.
- react-day-picker dikunci di 9.x (latest 10.x memakai API berbeda).
- Tidak ada GSAP, three.js, atau p5 di kit ini.
