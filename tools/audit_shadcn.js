#!/usr/bin/env node
/*
 * Audit landing shadcn/ui (antrean #41 A). Pakai:
 *   NODE_PATH=C:\Users\Johan\.claude\skills\gstack\node_modules node tools/audit_shadcn.js <url> [--json]
 * Menunggu html[data-ready="1"], lalu memeriksa: jenis komponen, 12 komponen wajib, tombol tanpa data-aksi,
 * tombol tanpa efek, mode komponen (Label + Kerangka), luap horizontal di 5 lebar, galat konsol, select/input tanggal bawaan,
 * window.confirm/alert/prompt, reduced-motion, kontras terang+gelap, fon terlarang. Berakhir dengan "gagal = N".
 * Keluar dengan kode 1 bila N > 0.
 */
let pw;
try { pw = require("playwright"); } catch (e) { pw = require("C:/Users/Johan/.claude/skills/gstack/node_modules/playwright"); }
const { chromium } = pw;

const url = process.argv.find((a, i) => i >= 2 && !a.startsWith("--"));
const asJson = process.argv.includes("--json");
if (!url) { console.error("Pakai: node tools/audit_shadcn.js <url> [--json]"); process.exit(2); }

const WAJIB = ["Dialog", "AlertDialog", "Sheet", "DropdownMenu", "Popover", "Tooltip", "Sonner", "Combobox", "DatePicker", "DataTable", "StatusBadge", "Skeleton"];
const BUTTON_SEL = "button[data-slot=button], button[data-slot$=-trigger]:not([data-slot=tabs-trigger]):not([data-slot=accordion-trigger]), button[data-slot=theme-toggle], button[data-slot=combobox], button[data-slot=date-picker], button[data-slot=password-input-toggle], button[data-slot=dialog-close], button[data-slot=sheet-close], button[data-slot=toggle], button[data-slot=toggle-group-item], button[data-slot=alert-dialog-action], button[data-slot=alert-dialog-cancel]";
const results = [];
let gagal = 0;
function cek(nama, ok, detail) {
  results.push({ nama, ok, detail: detail || "" });
  if (!ok) gagal++;
  if (!asJson) console.log(`[${ok ? "OK" : "GAGAL"}] ${nama}${detail ? " — " + detail : ""}`);
}
function info(t) { if (!asJson) console.log(`       ${t}`); }

// Dipasang sebelum halaman jalan: catat semua data-slot yang pernah muncul, skeleton, galat.
const INIT = () => {
  window.__seen = new Set(); window.__skeleton = false; window.__selectSeen = 0;
  const note = (root) => {
    if (!root.querySelectorAll) return;
    const list = root.matches?.("[data-slot]") ? [root, ...root.querySelectorAll("[data-slot]")] : root.querySelectorAll("[data-slot]");
    list.forEach((el) => { if (el.closest("[data-wf-panel]")) return; window.__seen.add(el.dataset.slot); if (el.dataset.slot === "skeleton") window.__skeleton = true; });
    if (root.matches?.("select:not([aria-hidden=true]):not([data-slot=native-select])") || root.querySelector?.("select:not([aria-hidden=true]):not([data-slot=native-select])")) window.__selectSeen++;
  };
  new MutationObserver((recs) => recs.forEach((r) => r.addedNodes.forEach((n) => n.nodeType === 1 && note(n)))).observe(document, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => note(document.documentElement));
};

async function abrir(browser, { w = 1536, h = 960, reduced = false, collect } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduced ? "reduce" : "no-preference", deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.addInitScript(INIT);
  if (collect) {
    page.on("console", (m) => { if (m.type() === "error" && !/favicon/i.test(m.text() + (m.location()?.url || ""))) collect.push(`console: ${m.text().slice(0, 200)}`); });
    page.on("pageerror", (e) => collect.push(`pageerror: ${String(e.message).slice(0, 200)}`));
  }
  await page.goto(url, { waitUntil: "load" });
  await page.waitForSelector('html[data-ready="1"]', { timeout: 45000 });
  await page.waitForTimeout(400);
  return { ctx, page };
}

const hashFn = () => {
  const s = document.body.innerHTML; let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return { h, len: s.length, y: Math.round(scrollY), href: location.href, dlg: document.querySelectorAll("dialog[open]").length, t: document.querySelectorAll("[data-sonner-toast]").length };
};

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  let ctxMain, page;
  try {
    ({ ctx: ctxMain, page } = await abrir(browser, { collect: errors }));
  } catch (e) {
    cek("halaman siap (html[data-ready=1])", false, String(e.message).slice(0, 160));
    console.log(`gagal = ${gagal}`);
    await browser.close();
    process.exit(1);
  }
  cek("halaman siap (html[data-ready=1])", true);

  // ---- nama slot dari kit ----
  const names = await page.evaluate(async (u) => (await import(u)).SLOT_NAMES, new URL("/templates/_shadcn/kit.js", url).href).catch(() => null);
  if (!names) { cek("memuat SLOT_NAMES dari kit.js", false, "tidak bisa mengimpor /templates/_shadcn/kit.js"); }
  const compOf = (s) => ((names && names[s]) || s).split(" › ")[0];

  // ---- jenis komponen ----
  const restSlots = await page.evaluate(() => [...new Set([...document.querySelectorAll("[data-slot]")].filter((e) => !e.closest("[data-wf-panel]")).map((e) => e.dataset.slot))]);
  const restTypes = new Set(restSlots.filter((s) => names && names[s]).map(compOf));
  info(`jenis komponen saat diam: ${restTypes.size}`);

  // ---- tombol tanpa data-aksi (saat diam) ----
  const sweepAksi = (sel) => {
    const out = [];
    document.querySelectorAll(sel).forEach((el) => {
      if (el.closest("[data-wf-panel],[data-slot=calendar]")) return;
      if (el.hasAttribute("data-aksi")) return;
      const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return;
      out.push((el.getAttribute("aria-label") || el.textContent || el.dataset.slot).trim().slice(0, 40));
    });
    return out;
  };
  const tanpaAksi = new Set(await page.evaluate(sweepAksi, BUTTON_SEL));

  // ---- klik tiap tombol yang terlihat ----
  const ids = await page.evaluate((sel) => {
    let n = 0; const out = [];
    document.querySelectorAll(sel).forEach((el) => {
      if (el.closest("[data-wf-panel],[data-slot=calendar]") || el.hasAttribute("data-wf-toggle")) return;
      if (el.disabled || el.getAttribute("aria-disabled") === "true") return;
      const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return;
      if (getComputedStyle(el).visibility === "hidden") return;
      el.setAttribute("data-audit-id", String(++n)); out.push({ id: n, label: (el.getAttribute("aria-label") || el.textContent || el.dataset.slot).trim().slice(0, 40) });
    });
    return out;
  }, BUTTON_SEL);
  const mati = [];
  const popups = [];
  ctxMain.on("page", (p) => popups.push(p));
  for (const b of ids) {
    const sel = `[data-audit-id="${b.id}"]`;
    const loc = page.locator(sel);
    if (!(await loc.count())) continue;
    try { await loc.scrollIntoViewIfNeeded({ timeout: 1500 }); } catch (e) { /* lanjut */ }
    const before = await page.evaluate(hashFn);
    const pops = popups.length;
    let diklik = true;
    try { await loc.click({ timeout: 2500 }); } catch (e) {
      try { await loc.evaluate((el) => el.click()); } catch (e2) { diklik = false; }
    }
    await page.waitForTimeout(380);
    const after = await page.evaluate(hashFn);
    const efek = after.h !== before.h || after.y !== before.y || after.href !== before.href || popups.length > pops;
    if (!diklik || !efek) mati.push(`${b.label || "(tanpa label)"}${diklik ? "" : " [tidak bisa diklik]"}`);
    (await page.evaluate(sweepAksi, BUTTON_SEL)).forEach((x) => tanpaAksi.add(x));
    if (after.href !== before.href) { await page.goBack().catch(() => {}); await page.waitForSelector('html[data-ready="1"]', { timeout: 30000 }).catch(() => {}); }
    for (let k = 0; k < 2; k++) { await page.keyboard.press("Escape"); await page.waitForTimeout(120); }
    await page.waitForTimeout(260);
    for (const p of popups.splice(pops)) await p.close().catch(() => {});
  }
  info(`tombol yang diklik: ${ids.length}`);
  cek("tombol tanpa data-aksi = 0", tanpaAksi.size === 0, tanpaAksi.size ? [...tanpaAksi].slice(0, 10).join(" | ") : "");
  cek("tombol tanpa efek = 0", mati.length === 0, mati.length ? mati.slice(0, 10).join(" | ") : "");

  // ---- komponen yang pernah muncul ----
  const seen = await page.evaluate(() => [...window.__seen]);
  const sawSkeleton = await page.evaluate(() => window.__skeleton);
  const seenTypes = new Set(seen.filter((s) => names && names[s]).map(compOf));
  const unknown = seen.filter((s) => names && !names[s]);
  info(`jenis komponen (pernah muncul): ${seenTypes.size}`);
  if (unknown.length) info(`data-slot tak dikenal SLOT_NAMES: ${unknown.join(", ")}`);
  cek("jenis komponen akar berbeda >= 28", seenTypes.size >= 28, `${seenTypes.size} jenis`);
  const hilang = WAJIB.filter((n) => !(n === "Skeleton" ? (seenTypes.has("Skeleton") || sawSkeleton) : seenTypes.has(n)));
  cek("12 komponen wajib ada", hilang.length === 0, hilang.length ? "tidak ada: " + hilang.join(", ") : "");

  // ---- select / input tanggal bawaan ----
  const sel = await page.evaluate(() => ({ sel: document.querySelectorAll("select:not([aria-hidden=true]):not([data-slot=native-select])").length, selSeen: window.__selectSeen, date: document.querySelectorAll("input[type=date],input[type=datetime-local],input[type=time],input[type=month],input[type=week]").length, hiddenSel: document.querySelectorAll("select[aria-hidden=true]").length }));
  cek("<select> bawaan terlihat = 0 dan input[type=date] = 0", sel.sel === 0 && sel.selSeen === 0 && sel.date === 0, `select=${sel.sel}, pernah=${sel.selSeen}, tanggal=${sel.date}${sel.hiddenSel ? `, ${sel.hiddenSel} select tersembunyi milik Radix di dalam <form> (tidak terlihat)` : ""}`);

  // ---- confirm/alert/prompt dan fon terlarang di sumber ----
  let src = "";
  try {
    const html = await (await fetch(url)).text();
    src += html;
    const refs = [...html.matchAll(/(?:src|href)=["']([^"']+\.(?:js|css|mjs))["']/g)].map((m) => m[1]).filter((u) => !/^https?:/.test(u) || u.startsWith(new URL(url).origin));
    for (const r of refs) { try { src += "\n" + (await (await fetch(new URL(r, url))).text()); } catch (e) { /* lewati */ } }
  } catch (e) { /* lewati */ }
  const dlgCalls = (src.match(/(?<![\w.$])(?:window\.)?(?:confirm|alert|prompt)\s*\(/g) || []);
  cek("window.confirm/alert/prompt = 0 (grep sumber)", dlgCalls.length === 0, dlgCalls.length ? `${dlgCalls.length} pemanggilan` : "");
  const fonBad = (src.match(/JetBrains\s*Mono|Fira\s*Code|IBM\s*Plex\s*Mono|Source\s*Code\s*Pro|Roboto\s*Mono|Cascadia|Consolas|Geist\s*Mono/gi) || []);
  const fams = await page.evaluate(() => [...new Set([...document.body.querySelectorAll("*")].map((e) => getComputedStyle(e).fontFamily))]);
  const famBad = fams.filter((f) => /JetBrains|Fira Code|IBM Plex Mono|Source Code Pro|Roboto Mono|Cascadia|Consolas|Geist Mono/i.test(f));
  cek("fon terlarang (nol bertitik/bergaris) = 0", fonBad.length === 0 && famBad.length === 0, fonBad.length || famBad.length ? `grep=${fonBad.length}, terhitung=${famBad.join(" ; ")}` : "");

  // ---- kontras terang + gelap ----
  const contrastFn = () => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 1; const cx = cv.getContext("2d", { willReadFrequently: true });
    const rgba = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const over = (top, bot) => { const a = top[3] + bot[3] * (1 - top[3]); if (!a) return [0, 0, 0, 0]; return [0, 1, 2].map((i) => (top[i] * top[3] + bot[i] * bot[3] * (1 - top[3])) / a).concat([a]); };
    const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
    const bgOf = (el) => {
      const chain = []; for (let e = el; e; e = e.parentElement) { const bg = rgba(getComputedStyle(e).backgroundColor); chain.push(bg); if (bg[3] >= 0.999) break; }
      let c = [255, 255, 255, 1]; if (document.documentElement.classList.contains("dark")) c = rgba(getComputedStyle(document.body).backgroundColor); if (c[3] < 1) c = [255, 255, 255, 1];
      for (let i = chain.length - 1; i >= 0; i--) c = over(chain[i], c);
      return c;
    };
    const bad = []; let n = 0;
    const seenEl = new Set();
    document.querySelectorAll("[data-slot=button],[data-slot=badge],[data-slot=status-badge],[data-slot=theme-toggle],[data-slot=combobox],[data-slot=date-picker],.text-muted-foreground,[data-slot=card-description],[data-slot=label]").forEach((el) => {
      if (el.closest("[data-wf-panel]") || el.disabled || el.getAttribute("aria-disabled") === "true" || seenEl.has(el)) return;
      const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return;
      const own = [...el.childNodes].some((x) => x.nodeType === 3 && x.textContent.trim()) || el.matches("[data-slot=button],[data-slot=badge],[data-slot=status-badge]") && el.textContent.trim();
      if (!own) return;
      seenEl.add(el); n++;
      const cs = getComputedStyle(el); const bg = bgOf(el); let fg = rgba(cs.color); if (fg[3] < 1) fg = over(fg, bg);
      const L1 = lum(fg), L2 = lum(bg); const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      if (ratio < 4.5) bad.push(`${el.dataset.slot || el.className.toString().slice(0, 30)} "${el.textContent.trim().slice(0, 18)}" ${ratio.toFixed(2)}`);
    });
    return { n, bad };
  };
  for (const tema of ["light", "dark"]) {
    await page.evaluate((t) => { const c = document.documentElement.classList; c.remove("light", "dark"); c.add(t); }, tema);
    await page.waitForTimeout(450);
    const r = await page.evaluate(contrastFn);
    cek(`kontras >= 4,5:1 (${tema === "light" ? "terang" : "gelap"}, ${r.n} elemen)`, r.bad.length === 0, r.bad.slice(0, 6).join(" | "));
  }
  await page.evaluate(() => { const c = document.documentElement.classList; c.remove("dark"); c.add("light"); });

  await ctxMain.close();

  // ---- mode komponen: Label lalu Kerangka (halaman segar) ----
  // klik 3 elemen acak (panel menyebut nama benar) + Esc menutup panel, Esc kedua mematikan mode; mengembalikan keadaan latar panel.
  async function klik3(p, atribut, nama) {
    const cands = await p.evaluate(() => {
      const out = []; const seenC = new Set();
      document.querySelectorAll("[data-wf-root]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width < 24 || r.height < 12 || r.top < 2 || r.bottom > innerHeight - 4 || r.left < 0 || r.right > innerWidth - 420) return; // panel kanan ±384 px menutup zona ini sesudah klik pertama; kop SiteHeader ikut dihitung (#49), klik di mode komponen ditahan wireframe.js jadi tautan tidak berpindah
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        const hit = document.elementFromPoint(x, y);
        if (!hit || hit.closest("[data-wf-toggle],[data-wf-panel]") || !el.contains(hit)) return;
        const slot = hit.closest("[data-slot]")?.dataset.slot; if (!slot || seenC.has(slot)) return;
        seenC.add(slot); out.push({ x, y, slot });
      });
      return out;
    });
    const pick = cands.sort(() => Math.random() - 0.5).slice(0, 3);
    let ok3 = pick.length >= 3; const rep = []; let opak = null;
    for (const c of pick) {
      await p.mouse.click(c.x, c.y);
      await p.waitForTimeout(450);
      const got = await p.evaluate(() => document.querySelector("[data-wf-name]")?.textContent?.trim() || "");
      if (opak === null) opak = await p.evaluate(() => { const el = document.querySelector("[data-wf-panel]"); const bg = el ? getComputedStyle(el).backgroundColor : ""; return { bg, ok: !!el && bg !== "transparent" && !/rgba\(.*,\s*0\)$/.test(bg) }; });
      const want = names ? names[c.slot] || c.slot : c.slot;
      rep.push(`${c.slot}→"${got}"`); if (got !== want) { ok3 = false; rep.push(`(seharusnya "${want}")`); }
    }
    cek(`${nama}: klik 3 elemen acak, panel menyebut nama komponen benar`, ok3, rep.join(", ") + (pick.length < 3 ? ` (hanya ${pick.length} kandidat)` : ""));
    await p.keyboard.press("Escape"); await p.waitForTimeout(250);
    const panelGone = await p.evaluate(() => !document.querySelector("[data-wf-panel]"));
    await p.keyboard.press("Escape"); await p.waitForTimeout(250);
    const offAfter = await p.evaluate((a) => !document.documentElement.hasAttribute(a), atribut);
    cek(`${nama}: Esc menutup panel, Esc kedua mematikan mode`, panelGone && offAfter, `panel tertutup=${panelGone}, mode mati=${offAfter}`);
    return opak;
  }
  {
    const { ctx, page: p } = await abrir(browser, { collect: errors });
    const tog = p.locator("[data-wf-toggle]");
    if ((await tog.count()) === 0) cek("tombol mode komponen ada di kop", false, "[data-wf-toggle] tidak ditemukan");
    else {
      // -- mode Label --
      const bgBefore = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
      await tog.first().click();
      await p.waitForTimeout(600);
      const st = await p.evaluate(() => ({
        label: document.documentElement.hasAttribute("data-komponen-label"), wire: document.documentElement.hasAttribute("data-wireframe"),
        chips: document.querySelectorAll(".wf-layer .wf-chip:not(.wf-sec)").length, secs: document.querySelectorAll(".wf-layer .wf-sec").length,
        secTxt: document.querySelector(".wf-sec")?.textContent || "", bg: getComputedStyle(document.body).backgroundColor,
        imgHidden: [...document.querySelectorAll("img")].filter((e) => getComputedStyle(e).visibility === "hidden").length,
      }));
      cek("label: tombol menyalakan html[data-komponen-label] (bukan data-wireframe)", st.label && !st.wire, `label=${st.label}, wireframe=${st.wire}`);
      cek("label: label komponen muncul >= 10", st.chips >= 10, `${st.chips} label`);
      cek("label: hitungan komponen per section >= 3", st.secs >= 3 && /\d/.test(st.secTxt), `${st.secs} section, contoh "${st.secTxt}"`);
      cek("label: rupa asli tetap (warna latar body sama, gambar tidak disembunyikan)", st.bg === bgBefore && st.imgHidden === 0, `body ${bgBefore} → ${st.bg}, gambar tersembunyi=${st.imgHidden}`);
      const opak = await klik3(p, "data-komponen-label", "label");
      cek("label: panel 'Komponen ini' opak (latar bukan transparan)", !!opak?.ok, opak ? opak.bg : "panel tidak muncul");
      // -- mode Kerangka: dua klik dari Mati --
      await tog.first().click(); await p.waitForTimeout(300); await tog.first().click();
      await p.waitForTimeout(500);
      const on = await p.evaluate(() => document.documentElement.hasAttribute("data-wireframe") && !document.documentElement.hasAttribute("data-komponen-label"));
      cek("wireframe: tombol (klik ke-2 dari Mati) menyalakan html[data-wireframe]", on);
      await klik3(p, "data-wireframe", "wireframe");
    }
    await ctx.close();
  }
  // telepon 412: mode Label tidak boleh membuat luap horizontal
  {
    const { ctx, page: p } = await abrir(browser, { w: 412, h: 915, collect: errors });
    {
      // tombol bisa tersembunyi di telepon (di dalam menu): nyalakan lewat API yang sama dengan tombol
      await p.evaluate(() => window.__kitWireframe.setMode("label")); await p.waitForTimeout(600);
      await p.evaluate(() => scrollTo(0, document.body.scrollHeight / 3)); await p.waitForTimeout(400);
      const r = await p.evaluate(() => {
        const cw = document.documentElement.clientWidth;
        const bad = [...document.querySelectorAll(".wf-chip")].filter((c) => c.style.display !== "none" && c.getBoundingClientRect().right > cw + 0.5).length;
        return { sw: document.documentElement.scrollWidth, cw, bad, chips: document.querySelectorAll(".wf-chip").length };
      });
      cek("label: telepon 412 tanpa luap horizontal", r.sw <= r.cw && r.bad === 0, `scrollWidth ${r.sw} vs ${r.cw}, label melewati tepi=${r.bad}, ${r.chips} label`);
    }
    await ctx.close();
  }

  // ---- reduced motion ----
  {
    const { ctx, page: p } = await abrir(browser, { reduced: true, collect: errors });
    const trig = p.locator("[data-slot=dialog-trigger]:visible, [data-slot=sheet-trigger]:visible").first();
    if (await trig.count()) { await trig.click().catch(() => {}); await p.waitForTimeout(300); }
    const anim = await p.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => !e.closest("[data-wf-panel]") && getComputedStyle(e).animationName !== "none").slice(0, 8).map((e) => `${e.dataset.slot || e.tagName}:${getComputedStyle(e).animationName}`));
    cek("reduced-motion: animationName = none di semua elemen", anim.length === 0, anim.join(" | "));
    await ctx.close();
  }

  // ---- luap horizontal ----
  const luapFn = () => {
    const cw = document.documentElement.clientWidth; const bad = [];
    if (document.documentElement.scrollWidth > cw) bad.push(`scrollWidth ${document.documentElement.scrollWidth} > ${cw}`);
    document.body.querySelectorAll("*").forEach((el) => {
      if (el.closest("[data-wf-panel],.sr-only,[data-sonner-toaster]") || el.closest("svg") && el.tagName !== "svg") return;
      const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1 || r.right <= cw + 0.5) return;
      const cs = getComputedStyle(el); if (cs.visibility === "hidden" || cs.display === "none") return;
      for (let a = el; a && a !== document.body; a = a.parentElement) {
        const o = getComputedStyle(a); if (a !== el || true) { if (/(auto|scroll|hidden|clip)/.test(o.overflowX) && a.getBoundingClientRect().right <= cw + 0.5) return; }
      }
      bad.push(`${el.tagName.toLowerCase()}${el.dataset.slot ? "[" + el.dataset.slot + "]" : ""} right=${Math.round(r.right)}`);
    });
    return bad.slice(0, 6);
  };
  for (const w of [320, 390, 412, 1440, 1536]) {
    const { ctx, page: p } = await abrir(browser, { w, h: w < 600 ? 900 : 960, collect: errors });
    await p.waitForTimeout(1200);
    const bad = await p.evaluate(luapFn);
    cek(`luap horizontal = 0 di ${w}px`, bad.length === 0, bad.join(" | "));
    await ctx.close();
  }

  // ---- skeleton / galat konsol ----
  cek("galat konsol = 0", errors.length === 0, [...new Set(errors)].slice(0, 5).join(" | "));
  await browser.close();

  if (asJson) console.log(JSON.stringify({ url, gagal, results }, null, 1));
  console.log(`gagal = ${gagal}`);
  process.exit(gagal > 0 ? 1 : 0);
})().catch((e) => { console.error("audit rusak:", e); console.log("gagal = 1"); process.exit(1); });
