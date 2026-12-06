/*
 * Mode wireframe: tombol alih + pintasan W, kerangka abu-abu, garis putus-putus + label tiap komponen,
 * klik elemen (fase capture, aksi aslinya ditahan) membuka panel "Komponen ini".
 * Dimuat otomatis oleh mountPage() di kit.js; WireframeToggle dipasang landing di kop.
 */
import { React, createRoot, html, cn, Button, Badge, Tabs, TabsList, TabsTrigger, TabsContent, Toggle, FrameIcon, XIcon, ExternalLinkIcon, SLOT_NAMES } from "./kit.js";

export { SLOT_NAMES };
/** Slot yang merupakan akar komponen (nama tanpa tanda ›). */
export const rootSlots = Object.keys(SLOT_NAMES).filter((s) => !SLOT_NAMES[s].includes("›"));
/** Nama komponen dari data-slot: "dialog-content" → "Dialog". */
export const componentOf = (slot) => (SLOT_NAMES[slot] || slot).split(" › ")[0];
const docSlug = (n) => n.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
const POLA_APP = new Set(["StatusBadge", "PasswordInput", "ThemeToggle", "StatCard", "EmptyState"]);

const S = { on: false, key: "wireframe", panel: false, tab: "ini", info: null, hl: null, targets: new Map(), media: new Map(), layer: null, host: null, root: null, dirty: false };

function isClickable(el) {
  return !!el.closest("button,a[href],[role=button],[role=tab],[role=menuitem],[role=checkbox],[role=switch],[role=combobox],input,textarea");
}

function describe(t) {
  let el = t.closest?.("[data-slot]");
  if (!el && t.closest?.("[data-sonner-toast],[data-sonner-toaster]")) return { slot: "sonner", name: "Sonner", full: "Sonner", variant: "", size: "", aksi: "Tidak ada aksi", chain: ["Sonner"], comp: "Sonner", el: t };
  if (!el) return { slot: "", name: "Elemen biasa", full: "Elemen biasa (bukan komponen kit)", variant: "", size: "", aksi: isClickable(t) ? "Belum ada data-aksi" : "Tidak ada aksi", chain: [], comp: "", el: t };
  const slot = el.dataset.slot;
  const full = SLOT_NAMES[slot] || slot;
  const chain = [];
  for (let p = el; p; p = p.parentElement) {
    const s = p.dataset?.slot;
    if (s && SLOT_NAMES[s] && s !== "tooltip-provider") chain.unshift(SLOT_NAMES[s].split(" › ").pop());
  }
  const a = t.closest("[data-aksi]")?.dataset.aksi;
  return {
    slot, full, comp: componentOf(slot), name: full, el,
    variant: el.dataset.variant || "", size: el.dataset.size || "",
    aksi: a || (isClickable(t) ? "Belum ada data-aksi (pembangun perlu mengisinya)" : "Tidak ada aksi"),
    chain,
  };
}

// ---------- panel ----------
function Panel() {
  const [, force] = React.useReducer((x) => x + 1, 0);
  React.useEffect(() => { S.rerender = force; return () => { S.rerender = null; }; }, []);
  if (!S.panel) return null;
  const i = S.info;
  const phone = matchMedia("(max-width:639px)").matches;
  const counts = new Map();
  S.targets.forEach((_, el) => { const c = componentOf(el.dataset.slot); counts.set(c, (counts.get(c) || []).concat(el)); });
  const list = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const docComp = i?.comp;
  const isApp = POLA_APP.has(docComp);
  return html`<aside data-wf-panel data-wf-side=${phone ? "bottom" : "right"} role="complementary" aria-label="Komponen ini"
    className=${cn("fixed z-[2147483001] flex flex-col gap-3 overflow-y-auto border bg-white p-4 text-gray-900 shadow-lg",
    phone ? "inset-x-0 bottom-0 max-h-[60dvh] rounded-t-xl border-t" : "inset-y-0 right-0 w-[min(24rem,100%)] border-l")}
    style=${{ animation: `${phone ? "kit-slide-b-in" : "kit-slide-r-in"} .3s ease-out both` }}>
    <div className="flex items-center justify-between gap-2">
      <h2 className="text-base font-semibold">Komponen ini</h2>
      <${Button} variant="ghost" size="icon-sm" aria-label="Tutup panel" data-aksi="Menutup panel wireframe" onClick=${() => closePanel()}><${XIcon} /><//>
    </div>
    <${Tabs} value=${S.tab} onValueChange=${(v) => { S.tab = v; S.rerender?.(); }}>
      <${TabsList}>
        <${TabsTrigger} value="ini" data-aksi="Menampilkan detail komponen yang diklik">Komponen ini<//>
        <${TabsTrigger} value="daftar" data-aksi="Menampilkan daftar semua komponen di halaman">Daftar komponen<//>
      <//>
      <${TabsContent} value="ini" className="mt-2 flex flex-col gap-3 text-sm">
        ${!i ? html`<p className="text-gray-600">Klik elemen apa pun di halaman untuk melihat komponennya.</p>` : html`
          <div><p className="text-xs text-gray-600">Nama komponen</p><p data-wf-name className="text-lg font-semibold break-words">${i.full}</p></div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
            <dt className="text-gray-600">Varian</dt><dd data-wf-variant>${i.variant || "–"}</dd>
            <dt className="text-gray-600">Ukuran</dt><dd data-wf-size>${i.size || "–"}</dd>
            <dt className="text-gray-600">Aksi</dt><dd data-wf-aksi>${i.aksi}</dd>
            <dt className="text-gray-600">Jalur induk</dt><dd data-wf-chain className="break-words">${i.chain.length ? i.chain.join(" › ") : "–"}</dd>
          </dl>
          <div className="flex flex-wrap items-center gap-2">
            ${i.slot && html`<${Button} size="sm" variant=${S.hl === i.slot ? "default" : "outline"} data-aksi="Menyorot semua komponen sejenis di halaman" onClick=${() => highlight(i.slot)}>Sorot semua ${i.name.split(" › ").pop()} di halaman<//>`}
            ${docComp && !isApp && html`<a className="inline-flex items-center gap-1 text-sm underline" href=${`https://ui.shadcn.com/docs/components/${docSlug(docComp)}`} target="_blank" rel="noopener noreferrer" data-aksi="Membuka dokumentasi shadcn/ui di tab baru">Dokumentasi shadcn/ui <${ExternalLinkIcon} className="size-3.5" /></a>`}
            ${isApp && html`<${Badge} variant="outline">Pola aplikasi (gaya shadcn)<//>`}
          </div>`}
      <//>
      <${TabsContent} value="daftar" className="mt-2">
        <p className="mb-2 text-sm text-gray-600 tabular-nums">${list.length} jenis komponen, ${S.targets.size} contoh di halaman ini.</p>
        <ul className="flex flex-col gap-1">
          ${list.map(([name, els]) => html`<li key=${name}>
            <${Button} variant="ghost" size="sm" className="w-full justify-between" data-aksi=${`Menggulir ke contoh pertama ${name}`} onClick=${() => { els[0].scrollIntoView({ block: "center", behavior: "smooth" }); flash(els[0]); }}>
              <span>${name}</span><span className="tabular-nums text-gray-600">${els.length}</span>
            <//>
          </li>`)}
        </ul>
      <//>
    <//>
  </aside>`;
}

function renderPanel() {
  if (!S.host) {
    S.host = document.createElement("div");
    document.body.appendChild(S.host);
    S.root = createRoot(S.host);
  }
  S.root.render(html`<${Panel} />`);
  S.rerender?.();
}
function showPanel(info) { S.info = info; S.panel = true; S.tab = "ini"; renderPanel(); }
function closePanel() { S.panel = false; clearHl(); renderPanel(); }
function clearHl() { document.querySelectorAll("[data-wf-hl]").forEach((e) => e.removeAttribute("data-wf-hl")); S.hl = null; }
function highlight(slot) {
  const was = S.hl === slot;
  clearHl();
  if (!was) { document.querySelectorAll(`[data-slot="${slot}"]`).forEach((e) => { if (!e.closest("[data-wf-panel]")) e.setAttribute("data-wf-hl", ""); }); S.hl = slot; }
  S.rerender?.();
}
function flash(el) { el.setAttribute("data-wf-hl", ""); setTimeout(() => el.removeAttribute("data-wf-hl"), 1500); }

// ---------- lapisan label + penutup media ----------
function ensureLayer() {
  if (S.layer) return;
  S.layer = document.createElement("div");
  S.layer.className = "wf-layer";
  S.layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(S.layer);
}
function labelOf(el) {
  const slot = el.dataset.slot;
  const base = SLOT_NAMES[slot] || slot;
  return el.dataset.variant ? `${base} · ${el.dataset.variant}` : base;
}
function scan() {
  S.dirty = false;
  // Bilah tetap/lengket (kop atas, bilah bawah, tombol melayang): label komponen lain tidak boleh menimpanya.
  S.bars = [...document.body.querySelectorAll("*")].filter((e) => {
    if (e === S.layer || S.layer?.contains(e) || e.closest("[data-wf-panel],[data-wf-toggle],dialog")) return false;
    const p = getComputedStyle(e).position;
    return p === "fixed" || p === "sticky";
  });
  if (!S.on) return;
  ensureLayer();
  const found = new Set();
  document.querySelectorAll("[data-slot]").forEach((el) => {
    const slot = el.dataset.slot;
    if (!SLOT_NAMES[slot] || el.closest("[data-wf-panel],[hidden],.sr-only")) return;
    const comp = componentOf(slot);
    for (let p = el.parentElement; p; p = p.parentElement) {
      const ps = p.dataset?.slot;
      if (ps && SLOT_NAMES[ps] && componentOf(ps) === comp) return;
    }
    found.add(el);
  });
  S.targets.forEach((chip, el) => { if (!found.has(el)) { chip.remove(); S.targets.delete(el); el.removeAttribute("data-wf-root"); } });
  found.forEach((el) => {
    if (!S.targets.has(el)) {
      const c = document.createElement("div"); c.className = "wf-chip"; S.layer.appendChild(c); S.targets.set(el, c);
      el.setAttribute("data-wf-root", "");
    }
    S.targets.get(el).textContent = labelOf(el);
  });
  const media = new Set();
  document.querySelectorAll("img,video,canvas,picture,svg").forEach((el) => {
    if (el.closest("[data-wf-panel],button,[data-slot=button],[role=img][aria-hidden]")) return;
    const r = el.getBoundingClientRect();
    if (el.tagName === "svg" || el.tagName === "SVG") { if (r.width < 120 || r.height < 80 || el.closest("[data-slot]")?.dataset.slot?.match(/icon|checkbox|calendar|select|accordion|nav/)) return; el.setAttribute("data-wf-media", ""); }
    media.add(el);
  });
  S.media.forEach((box, el) => { if (!media.has(el)) { box.remove(); S.media.delete(el); el.removeAttribute("data-wf-media"); } });
  media.forEach((el) => { if (!S.media.has(el)) { const b = document.createElement("div"); b.className = "wf-media"; S.layer.insertBefore(b, S.layer.firstChild); S.media.set(el, b); } });
  place();
}
// Tepi bawah kop lengket/tetap di atas layar: label & kotak media elemen yang sudah tergulir ke balik kop
// disembunyikan, supaya tidak menimpa kop (lapisan label z-index-nya di atas semua).
function topBar() {
  let y = 0;
  document.querySelectorAll("header, [data-wf-top]").forEach((h) => {
    const cs = getComputedStyle(h);
    if (cs.position !== "sticky" && cs.position !== "fixed") return;
    const r = h.getBoundingClientRect();
    if (r.top <= 1 && r.height < innerHeight / 2 && r.width > innerWidth / 2) y = Math.max(y, r.bottom);
  });
  return y;
}
function place() {
  if (!S.on) return;
  const W = innerWidth, H = innerHeight, T = topBar();
  const inBar = (el) => !!el.closest("header, [data-wf-top]");
  const bars = (S.bars || []).map((b) => [b, b.getBoundingClientRect()]).filter(([, r]) => r.width > 0 && r.height > 0);
  const covered = (el, x, y) => bars.some(([b, r]) => !b.contains(el) && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
  S.targets.forEach((chip, el) => {
    const r = el.getBoundingClientRect();
    const top = inBar(el) ? 0 : T;
    const vis = r.width > 2 && r.height > 2 && r.bottom > top && r.right > 0 && r.top < H && r.left < W && (inBar(el) || r.top >= T - 2);
    const shown = vis && !covered(el, Math.max(r.left, 0) + 2, Math.max(r.top, 0) + 2);
    chip.style.display = shown ? "" : "none";
    if (shown) chip.style.transform = `translate(${Math.max(r.left, 0)}px,${Math.max(r.top, 0)}px)`;
  });
  S.media.forEach((box, el) => {
    const r = el.getBoundingClientRect();
    const vis = r.width > 2 && r.height > 2 && r.bottom > (inBar(el) ? 0 : T) && r.right > 0 && r.top < H && r.left < W;
    box.style.display = vis ? "" : "none";
    const y0 = inBar(el) ? r.top : Math.max(r.top, T); // dipotong di tepi bawah kop
    if (vis) { box.style.transform = `translate(${r.left}px,${y0}px)`; box.style.width = r.width + "px"; box.style.height = (r.bottom - y0) + "px"; }
  });
}
let raf = 0;
const schedule = () => { if (raf || !S.on) return; raf = requestAnimationFrame(() => { raf = 0; S.dirty ? scan() : place(); }); };

// ---------- penahan klik ----------
const BLOCK = ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend", "dblclick", "contextmenu"];
function blocker(e) {
  if (!S.on) return;
  if (e.target.closest?.("[data-wf-panel],[data-wf-toggle]")) return;
  if (!e.type.startsWith("touch")) e.preventDefault(); // preventDefault pada touchend membatalkan click sintetis
  e.stopPropagation(); e.stopImmediatePropagation();
}
function clicker(e) {
  if (!S.on) return;
  if (e.target.closest?.("[data-wf-panel],[data-wf-toggle]")) return;
  e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  showPanel(describe(e.target));
}
function keyer(e) {
  const t = e.target;
  const typing = t?.closest?.("input,textarea,select,[contenteditable=true]");
  if (e.key === "Escape" && S.on) {
    e.preventDefault(); e.stopPropagation();
    if (S.panel) closePanel(); else set(false);
    return;
  }
  if ((e.key === "w" || e.key === "W") && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); set(!S.on); }
}

export function set(on) {
  S.on = !!on;
  const root = document.documentElement;
  if (S.on) {
    root.setAttribute("data-wireframe", "");
    S.dirty = true; scan();
  } else {
    root.removeAttribute("data-wireframe");
    S.targets.forEach((chip, el) => { chip.remove(); el.removeAttribute("data-wf-root"); });
    S.media.forEach((box, el) => { box.remove(); el.removeAttribute("data-wf-media"); });
    S.targets.clear(); S.media.clear();
    S.layer?.remove(); S.layer = null;
    if (S.panel) closePanel();
    clearHl();
  }
  try { localStorage.setItem(S.key, S.on ? "1" : "0"); } catch (e) { /* mode privat */ }
  window.dispatchEvent(new CustomEvent("wf-change", { detail: S.on }));
}

let inited = false;
export function initWireframe(slug) {
  if (inited) return;
  inited = true;
  S.key = `${slug}-wireframe`;
  BLOCK.forEach((ev) => window.addEventListener(ev, blocker, true));
  window.addEventListener("click", clicker, true);
  window.addEventListener("keydown", keyer, true);
  window.addEventListener("scroll", schedule, { capture: true, passive: true });
  window.addEventListener("resize", () => { S.dirty = true; schedule(); });
  new MutationObserver(() => { S.dirty = true; schedule(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-state", "hidden", "class"] });
  setInterval(() => { if (S.on) place(); }, 250);
  window.__kitWireframe = { set, get on() { return S.on; }, S };
  let saved = null;
  try { saved = localStorage.getItem(S.key); } catch (e) { /* mode privat */ }
  if (saved === "1") set(true);
}

/** Tombol Wireframe untuk kop landing (komponen Toggle, ikon Frame). */
export function WireframeToggle({ className }) {
  const [on, setOn] = React.useState(() => document.documentElement.hasAttribute("data-wireframe"));
  React.useEffect(() => {
    const f = (e) => setOn(!!e.detail);
    window.addEventListener("wf-change", f);
    setOn(document.documentElement.hasAttribute("data-wireframe"));
    return () => window.removeEventListener("wf-change", f);
  }, []);
  return html`<${Toggle} data-wf-toggle variant="outline" size="sm" pressed=${on} onPressedChange=${(v) => set(v)}
    aria-label="Mode wireframe (tombol W)" data-aksi="Menyalakan atau mematikan mode wireframe" className=${cn("whitespace-nowrap", className)}>
    <${FrameIcon} /><span className="max-sm:sr-only">Wireframe</span>
  <//>`;
}
