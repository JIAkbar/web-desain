#!/usr/bin/env node
/**
 * Sapuan audit semua landing shadcn di gallery.html (antrean #48).
 * Pakai: node tools/audit_semua_shadcn.js <origin> [--paralel 3]
 *   mis. node tools/audit_semua_shadcn.js http://127.0.0.1:8881
 * - Mencetak jumlah halaman lebih dulu: daftar kosong = keluar 2, bukan "lolos".
 * - Audit paralel kadang gagal palsu (batas waktu muat). Landing yang gagal diulang SEKALI,
 *   satu per satu tanpa paralel; hasil ulangan itulah yang dihitung, dan keduanya dicetak.
 */
const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");

const origin = (process.argv[2] || "").replace(/\/$/, "");
const iP = process.argv.indexOf("--paralel");
const paralel = Math.max(1, Number(iP > 0 ? process.argv[iP + 1] : 3) || 3);
if (!origin) { console.error("Pakai: node tools/audit_semua_shadcn.js <origin> [--paralel 3]"); process.exit(2); }

const root = path.join(__dirname, "..");
const audit = path.join(__dirname, "audit_shadcn.js");
const galeri = fs.readFileSync(path.join(root, "gallery.html"), "utf8");
const paths = galeri.split("\n").filter((l) => l.includes('cats:["shadcn"')).map((l) => (l.match(/path:"([^"]+)"/) || [])[1]).filter(Boolean);
console.log(`halaman ditemukan: ${paths.length}`);
if (!paths.length) { console.log("gagal = daftar kosong"); process.exit(2); }

const run = (p) => new Promise((res) => {
  execFile(process.execPath, [audit, `${origin}/${p}`], { cwd: root, maxBuffer: 16 << 20, env: process.env }, (err, out) => {
    const m = String(out).match(/^gagal = (\d+)/m);
    const baris = String(out).split("\n").filter((l) => /^\[GAGAL\]/.test(l)).slice(0, 5);
    res({ p, gagal: m ? Number(m[1]) : 1, baris });
  });
});

(async () => {
  const hasil = new Map();
  const antre = [...paths];
  await Promise.all(Array.from({ length: Math.min(paralel, antre.length) }, async () => {
    while (antre.length) { const p = antre.shift(); hasil.set(p, await run(p)); }
  }));
  const ulang = [...hasil.values()].filter((h) => h.gagal > 0);
  for (const h of ulang) {
    const u = await run(h.p);
    console.log(`ulang sendiri ${h.p}: gagal ${h.gagal} (paralel) -> ${u.gagal}`);
    hasil.set(h.p, { ...u, paralel: h.gagal });
  }
  let total = 0, diproses = 0;
  for (const p of paths) {
    const h = hasil.get(p); diproses++; total += h.gagal > 0 ? 1 : 0;
    console.log(`${p.split("/")[1]}: gagal = ${h.gagal}${h.paralel ? ` (paralel ${h.paralel}, diulang)` : ""}`);
    for (const b of h.gagal ? h.baris : []) console.log("   " + b.trim().slice(0, 200));
  }
  console.log(`halaman diproses: ${diproses}/${paths.length}`);
  console.log(`landing gagal = ${total}`);
  process.exit(total || diproses !== paths.length ? 1 : 0);
})();
