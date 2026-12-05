# Brief v2: landing animasi × design system (Portoweb) — giliran 9+

Repo: C:\1-Johan\10. Pengembangan\Portoweb\.claude\worktrees\baca-hemat-ffa433 (git worktree). Do NOT commit, push, or edit any file other than your own template file + its thumbnail. Reply in Indonesian.

Why this brief changed (Johan, 5 Des 2026): the 46 previous landings all share one pattern (fixed three.js canvas behind, hero panel left, control panel with tabs/slider/switch, booking dialog). New landings must differ in animation technique, layout anatomy and components.

## 1. Animation technique — exactly the one assigned to you
Pinned exact version from jsDelivr/esm.sh, license in a top comment. Read the actual license: if npm says `SEE LICENSE...`, open that file; if it is not OSI (MIT/Apache-2.0/BSD/ISC/Unlicense), STOP and report instead of building (lesson 179: Calcite is Esri MLA). The technique must be the page's main visual idea, not decoration. Do NOT use three.js. Do NOT use GSAP (not OSI-licensed) or p5 (LGPL).

## 2. Layout anatomy — the one assigned to you
FORBIDDEN: full-viewport fixed canvas behind content + floating hero panel on the left + floating controls panel. Build the assigned anatomy instead (examples: bento grid, sticky split screen, horizontal scroll track, magazine columns, vertical timeline, dashboard-like). On phones re-stack to one column deliberately (not just shrink).

## 3. Components
EVERYTHING the design system offers must come from the design system (Johan, 5 Des 2026: "komponen, navbar, dan lain segainya gunakan juga design system"): navbar/header (DS Navbar/AppBar/Header/Nav), footer, buttons, links, cards, tags/badges, forms and inputs, dialogs/drawers, tabs, menus, tooltips, icons (DS icon set if it ships one), grid/layout primitives if the DS has them. Hand-made HTML/CSS is allowed only for what the DS does not provide (the animation stage, decorative shapes); list those exceptions in the report. Theme the DS through its own tokens/theme API, not by overriding its classes.
Use ≥6 component types from the assigned design system, real DS components (not restyled divs). At least 2 of these, rarely used so far: data table, calendar/date picker, carousel, drawer/sheet, toast/notification, pagination, rating, tooltip, timeline, progress steps, avatar group, breadcrumb, badge-with-count, empty state. At least one DS control visibly drives the animation.

## 4. Standard working rules (same for every page)
- Readiness marker: when fonts, DS and the animation are ready set `document.documentElement.dataset.ready = "1"`. Every test waits for `html[data-ready="1"]`.
- "Control changes the visual": screenshot the animated element (Playwright `locator.screenshot`) before/after or getImageData inside the page; > 5% of pixels differ, measured with `reducedMotion:'reduce'` (static, noise-free) at 390 and 1440. Under reduced motion, controls must still change the static frame.
- Brand colour: set the DS primary colour to the page's brand colour through the DS theme API/tokens in BOTH themes (lesson 172: RSuite buttons stayed default blue; its `--rs-*` vars must be set on `:root`, because button vars are computed there). Contrast check by script (WCAG from computed colours) ≥4.5:1 for button text, tags, messages/alerts, inactive tabs, muted labels — light and dark.
- DS completeness: before drawing an icon, heading, list, form label or flex row by hand, check the DS exports (icon package too, e.g. `@rsuite/icons`, `grommet-icons`). Translate DS built-in aria labels/messages to Indonesian via its i18n/messages API.
- Interactive state: no setState loop from animation callbacks; test 65 rapid key presses on every slider → 0 pageerrors. A trigger button must stay the same element while its dialog/drawer is open (no conditional re-render), so focus can return.
- Theme: light default, dark stored in localStorage key `<slug>-theme`, never follow prefers-color-scheme; toggle wired to the DS dark mechanism.
- Reduced motion: no autoplay/scroll animation; DS dialog/drawer/toast animations also off (check `getComputedStyle(el).animationName`).
- If the DS or animation library fails to load: visible message "Komponen halaman gagal dimuat dari jaringan. Muat ulang halaman." Only say "WebGL" when WebGL itself is missing.
- Thumbnail: 1440x900 shot into `tools/.shot/<slug>.png` AFTER `html[data-ready="1"]` + 2.5 s, then `python tools/buat_thumbnail.py <slug>`, then LOOK at the webp: the animation subject must be visible.
- All names, prices, numbers fictional; meta description + footer say "contoh"/"fiktif". Bahasa Indonesia.

## 5. Hard rules (unchanged)
- No font whose zero is dotted/slashed (JetBrains Mono, Fira Code, IBM Plex Mono, Source Code Pro, Roboto Mono, Consolas, Geist Mono). Override DS default fonts if needed. Aligned numbers: `font-variant-numeric: tabular-nums`. `code,kbd,pre,button,input{font-family:inherit}`.
- No horizontal overflow at 320, 390, 1440 (scrollWidth == clientWidth, no rect.right > clientWidth outside a scroll wrapper). Grid/flex children `min-width:0`. A horizontal-scroll layout scrolls inside its own track, never the page.
- Dialogs/drawers: Esc closes, focus returns to the exact trigger (test every trigger); fits without page scroll at 390x844 and 320x568.
- Zero console errors. Buttons/chips one line.
- No native `<select>`, no native date inputs, no `window.alert/confirm/prompt`. Dropdowns with >5 options searchable.
- Themed scrollbar 3–5px. Page entrance animation.
- Writing: no "Unlock", "Elevate", "seamless", "revolusioner", "tak tertandingi", emoji headings, em-dash spam.
- React DS via esm.sh: copy importmap pattern from `templates/169-sawah/template-sawah.html` (react 19.2.9 + alias `"https://esm.sh/react-dom?external=react&target=es2022"`, `?bundle&external=react,react-dom`); verify one React copy. Vue DS: global builds like `templates/171-kereta/template-kereta.html`.

## 6. Verify before reporting (paste outputs)
1. `python -m http.server <PORT>` in repo root (background). Stop it at the end.
2. Playwright node: `NODE_PATH=C:\Users\Johan\.claude\skills\gstack\node_modules`. Script in a temp folder outside repo; wait for `html[data-ready="1"]`; print sw/cw at 320/390/1440, console errors, pixel-diff table.
3. `python "C:\1-Johan\10. Pengembangan\AI Skill\00 - Dokumentasi\cek_pola_ai.py" templates/<slug>/<file>` → `gagal = 0`.
4. Dialog test (Esc + focus) per trigger; reduced-motion animationName check; CDN-blocked message check (route abort).
5. Thumbnail made and looked at.

## Report (≤25 lines)
File + line count; technique + library version; anatomy; DS components (mark the 2 rare ones); control→visual pixel table; outputs of steps 2–4; remaining issues honestly; files created.
