/*!
 * Kit-plus (#54): 18 komponen resmi shadcn/ui tambahan untuk kit Portoweb. Tanpa build: React 19 lewat importmap.
 * Sumber: https://github.com/shadcn-ui/ui (MIT) apps/v4/registry/new-york-v4/ui/*.tsx; Code Block dari apps/v4/registry/bases/radix/ui/code-block.tsx
 * (kelas gaya `cn-code-block-*` dari registry/styles/style-nova.css diuraikan jadi kelas Tailwind langsung); Typography dari contoh
 * apps/v4/registry/new-york-v4/examples/typography-*.tsx (halaman dokumen, bukan berkas ui). Kelas Tailwind dan data-slot dipertahankan.
 *
 * Tambahan importmap (di samping importmap demo.html; versi dikunci, satu salinan React lewat ?external):
 *   "recharts": "https://esm.sh/recharts@3.8.0?external=react,react-dom",
 *   "vaul": "https://esm.sh/vaul@1.1.2?external=react,react-dom",
 *   "input-otp": "https://esm.sh/input-otp@1.4.2?external=react,react-dom",
 *   "react-resizable-panels": "https://esm.sh/react-resizable-panels@4.27.1?external=react,react-dom"
 * Lisensi keempatnya MIT (bidang license package.json; recharts punya berkas LICENSE di paket).
 *
 * Penyimpangan sengaja dari sumber:
 *  - Ikon: SVG sebaris + ikon yang sudah diekspor kit.js (tanpa impor lucide baru). Kata Inggris diganti Indonesia.
 *  - Native Select digambar dengan Select/Combobox (bukan <select> bawaan), API lama dipertahankan (keputusan Johan 14 Des 2026).
 *  - Sidebar: cookie `sidebar_state` dibuang (landing tanpa spanduk cookie); mode telepon memakai Sheet dari kit (<dialog> asli).
 *  - Drawer memakai vaul (sesuai sumber), bukan <dialog>: tampil di <body>, bukan di dalam <dialog> modal lain.
 *  - Context Menu/Menubar: portal ke <body>; kit.js belum mengekspor useOverlayHost, jadi di dalam <dialog> modal menunya tertutup (lihat shortcut di bawah).
 *  - SidebarMenuButton: Tooltip dipaksa open=false saat panel tidak diciutkan (kalau tidak, Esc tidak menutup Sheet di telepon).
 *  - font-mono diganti font-sans + tabular-nums (aturan 08: nol tanpa titik/garis) di Code Block, inline code, dan nilai tooltip Chart.
 *  - data-slot ditambah di bagian yang sumbernya tidak punya: button-group-text, input-group-text, spinner, typography-*.
 *  - Utilitas animate-caret-blink ditulis sendiri (blok Tailwind kecil di bawah), scroll-fade/scrollbar-thin milik registry diganti [scrollbar-width:thin].
 */
import * as React from "react";
import * as RechartsPrimitive from "recharts";
import { Drawer as DrawerPrimitive } from "vaul";
import { OTPInput, OTPInputContext } from "input-otp";
import * as ResizablePrimitive from "react-resizable-panels";
import { AspectRatio as AspectRatioPrimitive, ContextMenu as ContextMenuPrimitive, Menubar as MenubarPrimitive, Direction } from "radix-ui";
import {
  cn, cva, Slot, Button, Input, Textarea, Label, Separator, Skeleton,
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
  CheckIcon, ChevronRightIcon, ChevronDownIcon, CircleIcon, MinusIcon, Loader2Icon,
  useOverlayHost, OverlayHostCtx,
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue, Combobox,
} from "./kit.js";

const h = React.createElement;
export { REGEXP_ONLY_DIGITS, REGEXP_ONLY_CHARS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
export const Recharts = RechartsPrimitive;

if (typeof document !== "undefined" && !document.querySelector("style[data-kit-plus-tw]")) {
  const st = document.createElement("style");
  st.type = "text/tailwindcss";
  st.setAttribute("data-kit-plus-tw", "");
  st.textContent = `
@keyframes caret-blink { 0%,70%,100% { opacity: 1; } 20%,50% { opacity: 0; } }
@utility animate-caret-blink { animation: caret-blink 1.25s ease-out infinite; }
`;
  document.head.prepend(st);
}

// ---------- ikon sebaris (pola SiteHeader) ----------
const svg = (kids) => (props) => h("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, ...props }, ...kids);
const PanelLeftIcon = svg([h("rect", { key: 1, width: 18, height: 18, x: 3, y: 3, rx: 2 }), h("path", { key: 2, d: "M9 3v18" })]);
const GripVerticalIcon = svg([[9, 12], [9, 5], [9, 19], [15, 12], [15, 5], [15, 19]].map(([cx, cy]) => h("circle", { key: cx + "-" + cy, cx, cy, r: 1 })));
const CopyIcon = svg([h("rect", { key: 1, width: 14, height: 14, x: 8, y: 8, rx: 2, ry: 2 }), h("path", { key: 2, d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })]);

// =====================================================================
// 1. Aspect Ratio
// =====================================================================
function AspectRatio({ ...props }) {
  return h(AspectRatioPrimitive.Root, { "data-slot": "aspect-ratio", ...props });
}

// =====================================================================
// 2. Button Group
// =====================================================================
const buttonGroupVariants = cva(
  "flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:focus-visible:relative [&>*]:focus-visible:z-10 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal: "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none",
        vertical: "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none",
      },
    },
    defaultVariants: { orientation: "horizontal" },
  }
);
function ButtonGroup({ className, orientation, ...props }) {
  return h("div", { role: "group", "data-slot": "button-group", "data-orientation": orientation, className: cn(buttonGroupVariants({ orientation }), className), ...props });
}
function ButtonGroupText({ className, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "div";
  return h(Comp, { "data-slot": "button-group-text", className: cn("flex items-center gap-2 rounded-md border bg-muted px-4 text-sm font-medium shadow-xs [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", className), ...props });
}
function ButtonGroupSeparator({ className, orientation = "vertical", ...props }) {
  return h(Separator, { "data-slot": "button-group-separator", orientation, className: cn("relative m-0! self-stretch bg-input data-[orientation=vertical]:h-auto", className), ...props });
}

// =====================================================================
// 3. Chart (recharts 3.8.0)
// =====================================================================
const THEMES = { light: "", dark: ".dark" };
const INITIAL_DIMENSION = { width: 320, height: 200 };
const ChartContext = React.createContext(null);
function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) throw new Error("useChart harus dipakai di dalam <ChartContainer />");
  return context;
}
function ChartContainer({ id, className, children, config, initialDimension = INITIAL_DIMENSION, ...props }) {
  const uniqueId = React.useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`;
  return h(ChartContext.Provider, { value: { config } },
    h("div", {
      "data-slot": "chart", "data-chart": chartId,
      className: cn("flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden", className),
      ...props,
    },
      h(ChartStyle, { id: chartId, config }),
      h(RechartsPrimitive.ResponsiveContainer, { initialDimension }, children)));
}
const ChartStyle = ({ id, config }) => {
  const colorConfig = Object.entries(config).filter(([, c]) => c.theme ?? c.color);
  if (!colorConfig.length) return null;
  return h("style", {
    dangerouslySetInnerHTML: {
      __html: Object.entries(THEMES).map(([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig.map(([key, itemConfig]) => {
  const color = itemConfig.theme?.[theme] ?? itemConfig.color;
  return color ? `  --color-${key}: ${color};` : null;
}).join("\n")}
}
`).join("\n"),
    },
  });
};
const ChartTooltip = RechartsPrimitive.Tooltip;
function ChartTooltipContent({ active, payload, className, indicator = "dot", hideLabel = false, hideIndicator = false, label, labelFormatter, labelClassName, formatter, color, nameKey, labelKey }) {
  const { config } = useChart();
  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) return null;
    const [item] = payload;
    const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);
    const value = !labelKey && typeof label === "string" ? (config[label]?.label ?? label) : itemConfig?.label;
    if (labelFormatter) return h("div", { className: cn("font-medium", labelClassName) }, labelFormatter(value, payload));
    if (!value) return null;
    return h("div", { className: cn("font-medium", labelClassName) }, value);
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);
  if (!active || !payload?.length) return null;
  const nestLabel = payload.length === 1 && indicator !== "dot";
  return h("div", { className: cn("grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl", className) },
    !nestLabel ? tooltipLabel : null,
    h("div", { className: "grid gap-1.5" }, payload.filter((item) => item.type !== "none").map((item, index) => {
      const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`;
      const itemConfig = getPayloadConfigFromPayload(config, item, key);
      const indicatorColor = color ?? item.payload?.fill ?? item.color;
      return h("div", { key: index, className: cn("flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground", indicator === "dot" && "items-center") },
        formatter && item?.value !== undefined && item.name
          ? formatter(item.value, item.name, item, index, item.payload)
          : [
              itemConfig?.icon
                ? h(itemConfig.icon, { key: "i" })
                : !hideIndicator && h("div", {
                    key: "i",
                    className: cn("shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)", {
                      "h-2.5 w-2.5": indicator === "dot",
                      "w-1": indicator === "line",
                      "w-0 border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
                      "my-0.5": nestLabel && indicator === "dashed",
                    }),
                    style: { "--color-bg": indicatorColor, "--color-border": indicatorColor },
                  }),
              h("div", { key: "v", className: cn("flex flex-1 justify-between leading-none", nestLabel ? "items-end" : "items-center") },
                h("div", { className: "grid gap-1.5" }, nestLabel ? tooltipLabel : null, h("span", { className: "text-muted-foreground" }, itemConfig?.label ?? item.name)),
                item.value != null && h("span", { className: "font-sans font-medium text-foreground tabular-nums" }, typeof item.value === "number" ? item.value.toLocaleString("id-ID") : String(item.value))),
            ]);
    })));
}
const ChartLegend = RechartsPrimitive.Legend;
function ChartLegendContent({ className, hideIcon = false, payload, verticalAlign = "bottom", nameKey }) {
  const { config } = useChart();
  if (!payload?.length) return null;
  return h("div", { className: cn("flex items-center justify-center gap-4", verticalAlign === "top" ? "pb-3" : "pt-3", className) },
    payload.filter((item) => item.type !== "none").map((item, index) => {
      const key = `${nameKey ?? item.dataKey ?? "value"}`;
      const itemConfig = getPayloadConfigFromPayload(config, item, key);
      return h("div", { key: index, className: "flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground" },
        itemConfig?.icon && !hideIcon ? h(itemConfig.icon) : h("div", { className: "h-2 w-2 shrink-0 rounded-[2px]", style: { backgroundColor: item.color } }),
        itemConfig?.label);
    }));
}
function getPayloadConfigFromPayload(config, payload, key) {
  if (typeof payload !== "object" || payload === null) return undefined;
  const payloadPayload = "payload" in payload && typeof payload.payload === "object" && payload.payload !== null ? payload.payload : undefined;
  let configLabelKey = key;
  if (key in payload && typeof payload[key] === "string") configLabelKey = payload[key];
  else if (payloadPayload && key in payloadPayload && typeof payloadPayload[key] === "string") configLabelKey = payloadPayload[key];
  return configLabelKey in config ? config[configLabelKey] : config[key];
}

// =====================================================================
// 4. Code Block (registry/bases/radix; kelas cn-code-block-* diuraikan dari style-nova.css)
// =====================================================================
const codeBlockVariants = cva(
  "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-lg text-sm data-[size=sm]:text-xs has-[>[data-slot=code-block-content]:focus-visible]:ring-3 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring/50",
  {
    variants: {
      variant: {
        default: "border border-input text-foreground dark:bg-input/30 has-[>[data-slot=code-block-content]:focus-visible]:border-ring",
        destructive: "border border-destructive/30 text-destructive dark:border-destructive/40 dark:text-red-400",
      },
    },
    defaultVariants: { variant: "default" },
  }
);
function CodeBlock({ className, variant = "default", size = "default", ...props }) {
  return h("div", { "data-slot": "code-block", "data-variant": variant, "data-size": size, className: cn(codeBlockVariants({ variant }), className), ...props });
}
function CodeBlockHeader({ className, ...props }) {
  return h("div", { "data-slot": "code-block-header", className: cn("flex min-w-0 shrink-0 items-center *:has-[>[data-slot=code-block-title]]:min-w-0 gap-2 px-3 pt-3 text-muted-foreground group-data-[variant=destructive]/code-block:text-destructive dark:group-data-[variant=destructive]/code-block:text-red-400 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:pt-2.5", className), ...props });
}
function CodeBlockTitle({ className, ...props }) {
  return h("div", { "data-slot": "code-block-title", className: cn("min-w-0 truncate [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle font-sans text-sm font-medium text-foreground group-data-[variant=destructive]/code-block:text-destructive dark:group-data-[variant=destructive]/code-block:text-red-400 *:[svg]:me-1.5 [&_svg:not([class*='size-'])]:size-3.5 group-data-[size=sm]/code-block:text-xs", className), ...props });
}
function CodeBlockActions({ className, ...props }) {
  return h("div", { "data-slot": "code-block-actions", className: cn("ms-auto flex shrink-0 items-center [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 -my-1 -me-1.5 gap-1 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:end-2 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1.5 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1.5 [[data-slot=code-block]>&]:*:[button]:bg-background [[data-slot=code-block]>&]:*:[button]:ring-1 [[data-slot=code-block]>&]:*:[button]:ring-foreground/10", className), ...props });
}
function CodeBlockCopyButton({ value, variant = "ghost", size = "icon-xs", className, onClick, ...props }) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  return h(React.Fragment, null,
    h(Button, {
      "data-slot": "code-block-copy-button", "data-copied": copied || undefined, variant, size,
      "aria-label": copied ? "Disalin" : "Salin", "data-aksi": "Menyalin isi blok kode ke papan klip",
      className: cn(className),
      onClick: (event) => {
        onClick?.(event);
        navigator.clipboard.writeText(value).then(() => setCopied(true)).catch(() => {});
      },
      ...props,
    }, copied ? h(CheckIcon, null) : h(CopyIcon, null)),
    h("span", { "aria-live": "polite", className: "sr-only" }, copied ? "Disalin" : ""));
}
function CodeBlockContent({ className, children, style, wrap = false, lineNumbers = false, startLine = 1, ...props }) {
  return h("pre", {
    "data-slot": "code-block-content", "data-wrap": wrap || undefined, "data-numbered": lineNumbers || undefined, dir: "ltr", tabIndex: 0,
    style: { counterReset: `line ${startLine - 1}`, ...style },
    className: cn("min-h-0 min-w-0 [scrollbar-width:thin] overflow-auto text-start font-sans tabular-nums outline-none data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap px-3 py-3 leading-relaxed group-has-data-[slot=code-block-header]/code-block:pt-2 group-has-data-[slot=code-block-footer]/code-block:pb-2 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:py-2.5 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5", className),
    ...props,
  }, h("code", { "data-slot": "code-block-code", className: "grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0" },
    lineNumbers && typeof children === "string"
      ? children.replace(/\n$/, "").split("\n").map((line, index) => h(CodeBlockLine, { key: index }, line))
      : children));
}
const codeBlockLineVariants = cva(
  "relative block min-h-lh after:absolute after:top-0 after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_''] -mx-3 px-3 in-data-numbered:gap-x-3 before:min-w-6 before:text-end before:text-muted-foreground after:start-1 after:text-muted-foreground group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5",
  {
    variants: {
      variant: {
        default: "",
        added: "bg-muted after:content-['+']",
        removed: "bg-destructive/10 after:text-destructive dark:after:text-red-400 after:content-['−']",
        highlighted: "bg-muted",
      },
    },
    defaultVariants: { variant: "default" },
  }
);
function CodeBlockLine({ className, variant = "default", children, ...props }) {
  // Baris kosong memuat newline supaya salinan tetap menyimpan baris kosong.
  const empty = children === undefined || children === null || children === "" || (Array.isArray(children) && children.length === 0);
  return h("span", { "data-slot": "code-block-line", "data-variant": variant, className: cn(codeBlockLineVariants({ variant }), className), ...props },
    h("span", { "data-slot": "code-block-line-content", className: "min-w-0" }, empty ? "\n" : children));
}
function CodeBlockFooter({ className, ...props }) {
  return h("div", { "data-slot": "code-block-footer", className: cn("flex min-w-0 shrink-0 items-center gap-2 px-3 pb-3 text-muted-foreground group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:pb-2.5", className), ...props });
}

// =====================================================================
// 5. Context Menu
// =====================================================================
const MENU_ITEM = "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive dark:data-[variant=destructive]:text-red-400 data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!";
const MENU_CHECK = "relative flex cursor-default items-center gap-2 py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";
const MENU_ANIM = "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95";
const MENU_SUBTRIGGER = "flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm select-none focus:bg-accent focus:text-accent-foreground data-[inset]:pl-8 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground";
// Portal Context Menu/Menubar ke <dialog> pembungkus lewat useOverlayHost dari kit.js (#54, digabung sesi utama).
const wrapSlot = (Prim, slot) => ({ ...props }) => h(Prim, { "data-slot": slot, ...props });
const indicator = (Prim, kids) => h("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center" }, h(Prim.ItemIndicator, null, kids));

const ContextMenu = wrapSlot(ContextMenuPrimitive.Root, "context-menu");
const ContextMenuTrigger = wrapSlot(ContextMenuPrimitive.Trigger, "context-menu-trigger");
const ContextMenuGroup = wrapSlot(ContextMenuPrimitive.Group, "context-menu-group");
const ContextMenuPortal = wrapSlot(ContextMenuPrimitive.Portal, "context-menu-portal");
const ContextMenuSub = wrapSlot(ContextMenuPrimitive.Sub, "context-menu-sub");
const ContextMenuRadioGroup = wrapSlot(ContextMenuPrimitive.RadioGroup, "context-menu-radio-group");
function ContextMenuSubTrigger({ className, inset, children, ...props }) {
  return h(ContextMenuPrimitive.SubTrigger, { "data-slot": "context-menu-sub-trigger", "data-inset": inset, className: cn(MENU_SUBTRIGGER + " outline-hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground", className), ...props },
    children, h(ChevronRightIcon, { className: "ml-auto" }));
}
function ContextMenuSubContent({ className, ...props }) {
  return h(ContextMenuPrimitive.SubContent, { "data-slot": "context-menu-sub-content", className: cn("z-50 min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg", MENU_ANIM, className), ...props });
}
function ContextMenuContent({ className, ...props }) {
  return h(ContextMenuPrimitive.Portal, { container: useOverlayHost() }, h(ContextMenuPrimitive.Content, { "data-slot": "context-menu-content", collisionPadding: 8, className: cn("z-50 max-h-(--radix-context-menu-content-available-height) max-w-(--radix-context-menu-content-available-width) min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md", MENU_ANIM, className), ...props }));
}
function ContextMenuItem({ className, inset, variant = "default", ...props }) {
  return h(ContextMenuPrimitive.Item, { "data-slot": "context-menu-item", "data-inset": inset, "data-variant": variant, className: cn(MENU_ITEM, className), ...props });
}
function ContextMenuCheckboxItem({ className, children, checked, ...props }) {
  return h(ContextMenuPrimitive.CheckboxItem, { "data-slot": "context-menu-checkbox-item", className: cn(MENU_CHECK, "rounded-sm", className), checked, ...props },
    indicator(ContextMenuPrimitive, h(CheckIcon, { className: "size-4" })), children);
}
function ContextMenuRadioItem({ className, children, ...props }) {
  return h(ContextMenuPrimitive.RadioItem, { "data-slot": "context-menu-radio-item", className: cn(MENU_CHECK, "rounded-sm", className), ...props },
    indicator(ContextMenuPrimitive, h(CircleIcon, { className: "size-2 fill-current" })), children);
}
function ContextMenuLabel({ className, inset, ...props }) {
  return h(ContextMenuPrimitive.Label, { "data-slot": "context-menu-label", "data-inset": inset, className: cn("px-2 py-1.5 text-sm font-medium text-foreground data-[inset]:pl-8", className), ...props });
}
function ContextMenuSeparator({ className, ...props }) {
  return h(ContextMenuPrimitive.Separator, { "data-slot": "context-menu-separator", className: cn("-mx-1 my-1 h-px bg-border", className), ...props });
}
function ContextMenuShortcut({ className, ...props }) {
  return h("span", { "data-slot": "context-menu-shortcut", className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className), ...props });
}

// =====================================================================
// 6. Direction
// =====================================================================
function DirectionProvider({ dir, direction, children }) {
  return h(Direction.DirectionProvider, { dir: direction ?? dir }, children);
}
const useDirection = Direction.useDirection;

// =====================================================================
// 7. Drawer (vaul 1.1.2)
// =====================================================================
function Drawer({ ...props }) { return h(DrawerPrimitive.Root, { "data-slot": "drawer", ...props }); }
function DrawerTrigger({ ...props }) { return h(DrawerPrimitive.Trigger, { "data-slot": "drawer-trigger", ...props }); }
function DrawerPortal({ ...props }) { return h(DrawerPrimitive.Portal, { "data-slot": "drawer-portal", ...props }); }
function DrawerClose({ ...props }) { return h(DrawerPrimitive.Close, { "data-slot": "drawer-close", ...props }); }
function DrawerOverlay({ className, ...props }) {
  return h(DrawerPrimitive.Overlay, { "data-slot": "drawer-overlay", className: cn("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", className), ...props });
}
function DrawerContent({ className, children, ...props }) {
  const [isi, setIsi] = React.useState(); // menu Select/Popover harus di dalam laci: vaul mematikan klik di luarnya
  return h(DrawerPortal, { "data-slot": "drawer-portal" },
    h(DrawerOverlay, null),
    h(DrawerPrimitive.Content, {
      "data-slot": "drawer-content", ref: setIsi,
      className: cn(
        "group/drawer-content fixed z-50 flex h-auto flex-col bg-background text-foreground",
        "data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-lg data-[vaul-drawer-direction=top]:border-b",
        "data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t",
        "data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=right]:sm:max-w-sm",
        "data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=left]:sm:max-w-sm",
        className),
      ...props,
    },
      h("div", { className: "mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full bg-muted group-data-[vaul-drawer-direction=bottom]/drawer-content:block" }),
      h(OverlayHostCtx.Provider, { value: isi }, children)));
}
function DrawerHeader({ className, ...props }) {
  return h("div", { "data-slot": "drawer-header", className: cn("flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left", className), ...props });
}
function DrawerFooter({ className, ...props }) {
  return h("div", { "data-slot": "drawer-footer", className: cn("mt-auto flex flex-col gap-2 p-4", className), ...props });
}
function DrawerTitle({ className, ...props }) {
  return h(DrawerPrimitive.Title, { "data-slot": "drawer-title", className: cn("font-semibold text-foreground", className), ...props });
}
function DrawerDescription({ className, ...props }) {
  return h(DrawerPrimitive.Description, { "data-slot": "drawer-description", className: cn("text-sm text-muted-foreground", className), ...props });
}

// =====================================================================
// 8. Field
// =====================================================================
function FieldSet({ className, ...props }) {
  return h("fieldset", { "data-slot": "field-set", className: cn("flex flex-col gap-6", "has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3", className), ...props });
}
function FieldLegend({ className, variant = "legend", ...props }) {
  return h("legend", { "data-slot": "field-legend", "data-variant": variant, className: cn("mb-3 font-medium", "data-[variant=legend]:text-base", "data-[variant=label]:text-sm", className), ...props });
}
function FieldGroup({ className, ...props }) {
  return h("div", { "data-slot": "field-group", className: cn("group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4", className), ...props });
}
const fieldVariants = cva("group/field flex w-full gap-3 data-[invalid=true]:text-destructive dark:data-[invalid=true]:text-red-400", {
  variants: {
    orientation: {
      vertical: ["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],
      horizontal: [
        "flex-row items-center",
        "[&>[data-slot=field-label]]:flex-auto",
        "has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      ],
      responsive: [
        "flex-col @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto [&>.sr-only]:w-auto",
        "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
        "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      ],
    },
  },
  defaultVariants: { orientation: "vertical" },
});
function Field({ className, orientation = "vertical", ...props }) {
  return h("div", { role: "group", "data-slot": "field", "data-orientation": orientation, className: cn(fieldVariants({ orientation }), className), ...props });
}
function FieldContent({ className, ...props }) {
  return h("div", { "data-slot": "field-content", className: cn("group/field-content flex flex-1 flex-col gap-1.5 leading-snug", className), ...props });
}
function FieldLabel({ className, ...props }) {
  return h(Label, { "data-slot": "field-label", className: cn("group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50", "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4", "has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10", className), ...props });
}
function FieldTitle({ className, ...props }) {
  return h("div", { "data-slot": "field-label", className: cn("flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50", className), ...props });
}
function FieldDescription({ className, ...props }) {
  return h("p", { "data-slot": "field-description", className: cn("text-sm leading-normal font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance", "last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5", "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className), ...props });
}
function FieldSeparator({ children, className, ...props }) {
  return h("div", { "data-slot": "field-separator", "data-content": !!children, className: cn("relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2", className), ...props },
    h(Separator, { className: "absolute inset-0 top-1/2" }),
    children && h("span", { className: "relative mx-auto block w-fit bg-background px-2 text-muted-foreground", "data-slot": "field-separator-content" }, children));
}
function FieldError({ className, children, errors, ...props }) {
  const content = React.useMemo(() => {
    if (children) return children;
    if (!errors?.length) return null;
    const uniqueErrors = [...new Map(errors.map((error) => [error?.message, error])).values()];
    if (uniqueErrors.length == 1) return uniqueErrors[0]?.message;
    return h("ul", { className: "ml-4 flex list-disc flex-col gap-1" }, uniqueErrors.map((error, index) => error?.message && h("li", { key: index }, error.message)));
  }, [children, errors]);
  if (!content) return null;
  return h("div", { role: "alert", "data-slot": "field-error", className: cn("text-sm font-normal text-destructive dark:text-red-400", className), ...props }, content);
}

// =====================================================================
// 9. Input Group
// =====================================================================
function InputGroup({ className, ...props }) {
  return h("div", {
    "data-slot": "input-group", role: "group",
    className: cn(
      "group/input-group relative flex w-full items-center rounded-md border border-input shadow-xs transition-[color,box-shadow] outline-none dark:bg-input/30",
      "h-9 min-w-0 has-[>textarea]:h-auto",
      "has-[>[data-align=inline-start]]:[&>input]:pl-2",
      "has-[>[data-align=inline-end]]:[&>input]:pr-2",
      "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3",
      "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3",
      "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-[3px] has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50",
      "has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40",
      className),
    ...props,
  });
}
const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start": "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
        "inline-end": "order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]",
        "block-start": "order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3",
        "block-end": "order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3",
      },
    },
    defaultVariants: { align: "inline-start" },
  }
);
function InputGroupAddon({ className, align = "inline-start", ...props }) {
  return h("div", {
    role: "group", "data-slot": "input-group-addon", "data-align": align,
    className: cn(inputGroupAddonVariants({ align }), className),
    onClick: (e) => {
      if (e.target.closest("button")) return;
      e.currentTarget.parentElement?.querySelector("input")?.focus();
    },
    ...props,
  });
}
const inputGroupButtonVariants = cva("flex items-center gap-2 text-sm shadow-none", {
  variants: {
    size: {
      xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
      sm: "h-8 gap-1.5 rounded-md px-2.5 has-[>svg]:px-2.5",
      "icon-xs": "size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0",
      "icon-sm": "size-8 p-0 has-[>svg]:p-0",
    },
  },
  defaultVariants: { size: "xs" },
});
function InputGroupButton({ className, type = "button", variant = "ghost", size = "xs", ...props }) {
  return h(Button, { type, "data-size": size, variant, className: cn(inputGroupButtonVariants({ size }), className), ...props });
}
function InputGroupText({ className, ...props }) {
  return h("span", { "data-slot": "input-group-text", className: cn("flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", className), ...props });
}
function InputGroupInput({ className, ...props }) {
  return h(Input, { "data-slot": "input-group-control", className: cn("flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent", className), ...props });
}
function InputGroupTextarea({ className, ...props }) {
  return h(Textarea, { "data-slot": "input-group-control", className: cn("flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent", className), ...props });
}

// =====================================================================
// 10. Input OTP (input-otp 1.4.2)
// =====================================================================
function InputOTP({ className, containerClassName, ...props }) {
  return h(OTPInput, { "data-slot": "input-otp", containerClassName: cn("flex items-center gap-2 has-disabled:opacity-50", containerClassName), className: cn("disabled:cursor-not-allowed", className), ...props });
}
function InputOTPGroup({ className, ...props }) {
  return h("div", { "data-slot": "input-otp-group", className: cn("flex items-center", className), ...props });
}
function InputOTPSlot({ index, className, ...props }) {
  const ctx = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = ctx?.slots[index] ?? {};
  return h("div", {
    "data-slot": "input-otp-slot", "data-active": isActive,
    className: cn("relative flex h-9 w-9 items-center justify-center border-y border-r border-input text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-[3px] data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40", className),
    ...props,
  }, char, hasFakeCaret && h("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center" }, h("div", { className: "h-4 w-px animate-caret-blink bg-foreground duration-1000" })));
}
function InputOTPSeparator({ ...props }) {
  return h("div", { "data-slot": "input-otp-separator", role: "separator", ...props }, h(MinusIcon, null));
}

// =====================================================================
// 11. Item
// =====================================================================
function ItemGroup({ className, ...props }) {
  return h("div", { role: "list", "data-slot": "item-group", className: cn("group/item-group flex flex-col", className), ...props });
}
function ItemSeparator({ className, ...props }) {
  return h(Separator, { "data-slot": "item-separator", orientation: "horizontal", className: cn("my-0", className), ...props });
}
const itemVariants = cva(
  "group/item flex flex-wrap items-center rounded-md border border-transparent text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-accent/50",
  {
    variants: {
      variant: { default: "bg-transparent", outline: "border-border", muted: "bg-muted/50" },
      size: { default: "gap-4 p-4", sm: "gap-2.5 px-4 py-3" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);
function Item({ className, variant = "default", size = "default", asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "div";
  return h(Comp, { "data-slot": "item", "data-variant": variant, "data-size": size, className: cn(itemVariants({ variant, size, className })), ...props });
}
const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:translate-y-0.5 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "size-8 rounded-sm border bg-muted [&_svg:not([class*='size-'])]:size-4",
        image: "size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: { variant: "default" },
  }
);
function ItemMedia({ className, variant = "default", ...props }) {
  return h("div", { "data-slot": "item-media", "data-variant": variant, className: cn(itemMediaVariants({ variant, className })), ...props });
}
function ItemContent({ className, ...props }) {
  return h("div", { "data-slot": "item-content", className: cn("flex flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none", className), ...props });
}
function ItemTitle({ className, ...props }) {
  return h("div", { "data-slot": "item-title", className: cn("flex w-fit items-center gap-2 text-sm leading-snug font-medium", className), ...props });
}
function ItemDescription({ className, ...props }) {
  return h("p", { "data-slot": "item-description", className: cn("line-clamp-2 text-sm leading-normal font-normal text-balance text-muted-foreground", "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className), ...props });
}
function ItemActions({ className, ...props }) {
  return h("div", { "data-slot": "item-actions", className: cn("flex items-center gap-2", className), ...props });
}
function ItemHeader({ className, ...props }) {
  return h("div", { "data-slot": "item-header", className: cn("flex basis-full items-center justify-between gap-2", className), ...props });
}
function ItemFooter({ className, ...props }) {
  return h("div", { "data-slot": "item-footer", className: cn("flex basis-full items-center justify-between gap-2", className), ...props });
}

// =====================================================================
// 12. Kbd
// =====================================================================
function Kbd({ className, ...props }) {
  return h("kbd", { "data-slot": "kbd", className: cn("pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none", "[&_svg:not([class*='size-'])]:size-3", "[[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background dark:[[data-slot=tooltip-content]_&]:bg-background/10", className), ...props });
}
function KbdGroup({ className, ...props }) {
  return h("kbd", { "data-slot": "kbd-group", className: cn("inline-flex items-center gap-1", className), ...props });
}

// =====================================================================
// 13. Menubar
// =====================================================================
function Menubar({ className, ...props }) {
  return h(MenubarPrimitive.Root, { "data-slot": "menubar", className: cn("flex h-9 items-center gap-1 rounded-md border bg-background p-1 shadow-xs", className), ...props });
}
const MenubarMenu = wrapSlot(MenubarPrimitive.Menu, "menubar-menu");
const MenubarGroup = wrapSlot(MenubarPrimitive.Group, "menubar-group");
const MenubarPortal = ({ ...props }) => h(MenubarPrimitive.Portal, { "data-slot": "menubar-portal", container: useOverlayHost(), ...props });
const MenubarRadioGroup = wrapSlot(MenubarPrimitive.RadioGroup, "menubar-radio-group");
const MenubarSub = wrapSlot(MenubarPrimitive.Sub, "menubar-sub");
function MenubarTrigger({ className, ...props }) {
  return h(MenubarPrimitive.Trigger, { "data-slot": "menubar-trigger", className: cn("flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground", className), ...props });
}
function MenubarContent({ className, align = "start", alignOffset = -4, sideOffset = 8, ...props }) {
  return h(MenubarPortal, null, h(MenubarPrimitive.Content, {
    "data-slot": "menubar-content", align, alignOffset, sideOffset, collisionPadding: 8,
    className: cn("z-50 min-w-[12rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", className),
    ...props,
  }));
}
function MenubarItem({ className, inset, variant = "default", ...props }) {
  return h(MenubarPrimitive.Item, { "data-slot": "menubar-item", "data-inset": inset, "data-variant": variant, className: cn(MENU_ITEM, className), ...props });
}
function MenubarCheckboxItem({ className, children, checked, ...props }) {
  return h(MenubarPrimitive.CheckboxItem, { "data-slot": "menubar-checkbox-item", className: cn(MENU_CHECK, "rounded-xs", className), checked, ...props },
    indicator(MenubarPrimitive, h(CheckIcon, { className: "size-4" })), children);
}
function MenubarRadioItem({ className, children, ...props }) {
  return h(MenubarPrimitive.RadioItem, { "data-slot": "menubar-radio-item", className: cn(MENU_CHECK, "rounded-xs", className), ...props },
    indicator(MenubarPrimitive, h(CircleIcon, { className: "size-2 fill-current" })), children);
}
function MenubarLabel({ className, inset, ...props }) {
  return h(MenubarPrimitive.Label, { "data-slot": "menubar-label", "data-inset": inset, className: cn("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8", className), ...props });
}
function MenubarSeparator({ className, ...props }) {
  return h(MenubarPrimitive.Separator, { "data-slot": "menubar-separator", className: cn("-mx-1 my-1 h-px bg-border", className), ...props });
}
function MenubarShortcut({ className, ...props }) {
  return h("span", { "data-slot": "menubar-shortcut", className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className), ...props });
}
function MenubarSubTrigger({ className, inset, children, ...props }) {
  return h(MenubarPrimitive.SubTrigger, { "data-slot": "menubar-sub-trigger", "data-inset": inset, className: cn(MENU_SUBTRIGGER + " outline-none", className), ...props },
    children, h(ChevronRightIcon, { className: "ml-auto h-4 w-4" }));
}
function MenubarSubContent({ className, ...props }) {
  return h(MenubarPrimitive.SubContent, { "data-slot": "menubar-sub-content", className: cn("z-50 min-w-[8rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg", MENU_ANIM, className), ...props });
}

// =====================================================================
// 14. Native Select
// =====================================================================
// NativeSelect: nama dan API lama dipertahankan (value, defaultValue, onChange(e.target.value), children <option>),
// rupanya Select shadcn (aturan 27: tanpa menu bawaan peramban). Lebih dari 5 pilihan = Combobox ber-Cari.
const KOSONG = "__kosong"; // Radix menolak item bernilai ""
const teksAnak = (c) => React.Children.toArray(c).map((x) => (typeof x === "object" ? teksAnak(x.props.children) : String(x))).join("");
function uraiOpsi(children) {
  return React.Children.toArray(children).filter(React.isValidElement).flatMap((el) =>
    el.type === NativeSelectOptGroup
      ? [{ grup: el.props.label, isi: uraiOpsi(el.props.children) }]
      : [{ value: String(el.props.value ?? teksAnak(el.props.children)) || KOSONG, label: teksAnak(el.props.children), disabled: el.props.disabled }]);
}
function NativeSelect({ className, size = "default", children, value, defaultValue, onChange, disabled, name, ...props }) {
  const opsi = uraiOpsi(children);
  const rata = opsi.flatMap((o) => o.isi || [o]);
  const awal = defaultValue ?? (rata.find((o) => !o.disabled) || rata[0])?.value;
  const [dalam, setDalam] = React.useState(awal);
  const akar = React.useRef(null);
  React.useEffect(() => { // <select> ikut form.reset(), tiruannya harus juga
    const form = akar.current?.closest("form");
    const ulang = () => setDalam(awal);
    form?.addEventListener("reset", ulang);
    return () => form?.removeEventListener("reset", ulang);
  }, [awal]);
  const kini = String(value ?? dalam ?? "") || KOSONG;
  const pilih = (v) => {
    if (!v) return; // Combobox mengirim "" saat pilihan yang sama diketuk lagi
    const asli = v === KOSONG ? "" : v;
    setDalam(asli);
    const t = { value: asli, name, id: props.id, selectedOptions: rata.filter((o) => o.value === v).map((o) => ({ value: asli, text: o.label })) };
    onChange?.({ target: t, currentTarget: t });
  };
  const item = (o) => h(SelectItem, { key: o.value, value: o.value, disabled: o.disabled }, o.label);
  const kelas = cn("w-full", className);
  return h("div", { ref: akar, className: "w-fit", "data-slot": "native-select-wrapper" },
    rata.length > 5
      ? h(React.Fragment, null,
          h(Combobox, { ...props, options: rata, value: kini, onValueChange: pilih, disabled, className: cn(kelas, "sm:w-full"), "data-slot": "native-select" }),
          name && h("input", { type: "hidden", name, value: kini === KOSONG ? "" : kini }))
      : h(Select, { value: kini, onValueChange: pilih, disabled, name },
          h(SelectTrigger, { size, ...props, className: kelas, "data-slot": "native-select" }, h(SelectValue, null)),
          h(SelectContent, { position: "popper" },
            opsi.map((o) => (o.isi ? h(SelectGroup, { key: o.grup }, h(SelectLabel, null, o.grup), o.isi.map(item)) : item(o))))));
}
// Keduanya hanya pembawa data; NativeSelect membaca props-nya.
function NativeSelectOption() { return null; }
function NativeSelectOptGroup() { return null; }

// =====================================================================
// 15. Resizable (react-resizable-panels 4.x: Group / Panel / Separator)
// =====================================================================
function ResizablePanelGroup({ className, ...props }) {
  return h(ResizablePrimitive.Group, { "data-slot": "resizable-panel-group", className: cn("flex h-full w-full aria-[orientation=vertical]:flex-col", className), ...props });
}
function ResizablePanel({ ...props }) {
  return h(ResizablePrimitive.Panel, { "data-slot": "resizable-panel", ...props });
}
function ResizableHandle({ withHandle, className, ...props }) {
  return h(ResizablePrimitive.Separator, {
    "data-slot": "resizable-handle",
    className: cn("relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90", className),
    ...props,
  }, withHandle && h("div", { className: "z-10 flex h-4 w-3 items-center justify-center rounded-xs border bg-border" }, h(GripVerticalIcon, { className: "size-2.5" })));
}

// =====================================================================
// 16. Sidebar
// =====================================================================
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";
const SidebarContext = React.createContext(null);
function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) throw new Error("useSidebar harus dipakai di dalam SidebarProvider.");
  return context;
}
function useIsMobile() {
  const [mobile, setMobile] = React.useState(undefined);
  React.useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const on = () => setMobile(window.innerWidth < 768);
    mql.addEventListener("change", on);
    on();
    return () => mql.removeEventListener("change", on);
  }, []);
  return !!mobile;
}
function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback((value) => {
    const openState = typeof value === "function" ? value(open) : value;
    if (setOpenProp) setOpenProp(openState); else _setOpen(openState);
  }, [setOpenProp, open]);
  const toggleSidebar = React.useCallback(() => (isMobile ? setOpenMobile((o) => !o) : setOpen((o) => !o)), [isMobile, setOpen, setOpenMobile]);
  React.useEffect(() => {
    const onKey = (event) => {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) { event.preventDefault(); toggleSidebar(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleSidebar]);
  const state = open ? "expanded" : "collapsed";
  const contextValue = React.useMemo(() => ({ state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar }), [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]);
  return h(SidebarContext.Provider, { value: contextValue },
    h(TooltipProvider, { delayDuration: 0 },
      h("div", {
        "data-slot": "sidebar-wrapper",
        style: { "--sidebar-width": SIDEBAR_WIDTH, "--sidebar-width-icon": SIDEBAR_WIDTH_ICON, ...style },
        className: cn("group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar", className),
        ...props,
      }, children)));
}
function Sidebar({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
  if (collapsible === "none") {
    return h("div", { "data-slot": "sidebar", className: cn("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground", className), ...props }, children);
  }
  if (isMobile) {
    return h(Sheet, { open: openMobile, onOpenChange: setOpenMobile, ...props },
      h(SheetContent, {
        "data-sidebar": "sidebar", "data-slot": "sidebar", "data-mobile": "true", showCloseButton: false,
        className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
        style: { "--sidebar-width": SIDEBAR_WIDTH_MOBILE }, side,
      },
        h(SheetHeader, { className: "sr-only" }, h(SheetTitle, null, "Panel samping"), h(SheetDescription, null, "Menampilkan panel samping di layar kecil.")),
        h("div", { className: "flex h-full w-full flex-col" }, children)));
  }
  return h("div", { className: "group peer hidden text-sidebar-foreground md:block", "data-state": state, "data-collapsible": state === "collapsed" ? collapsible : "", "data-variant": variant, "data-side": side, "data-slot": "sidebar" },
    h("div", {
      "data-slot": "sidebar-gap",
      className: cn("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180",
        variant === "floating" || variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"),
    }),
    h("div", {
      "data-slot": "sidebar-container",
      className: cn("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex",
        side === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
        variant === "floating" || variant === "inset"
          ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
          : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
        className),
      ...props,
    },
      h("div", { "data-sidebar": "sidebar", "data-slot": "sidebar-inner", className: "flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow-sm" }, children)));
}
function SidebarTrigger({ className, onClick, ...props }) {
  const { toggleSidebar } = useSidebar();
  return h(Button, {
    "data-sidebar": "trigger", "data-slot": "sidebar-trigger", variant: "ghost", size: "icon", className: cn("size-7", className),
    "data-aksi": "Membuka atau menutup panel samping",
    onClick: (event) => { onClick?.(event); toggleSidebar(); }, ...props,
  }, h(PanelLeftIcon, null), h("span", { className: "sr-only" }, "Buka/tutup panel samping"));
}
function SidebarRail({ className, ...props }) {
  const { toggleSidebar } = useSidebar();
  return h("button", {
    "data-sidebar": "rail", "data-slot": "sidebar-rail", "aria-label": "Buka/tutup panel samping", tabIndex: -1, onClick: toggleSidebar, title: "Buka/tutup panel samping",
    "data-aksi": "Membuka atau menutup panel samping",
    className: cn("absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex",
      "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
      "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
      "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar",
      "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2", "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2", className),
    ...props,
  });
}
function SidebarInset({ className, ...props }) {
  return h("div", { "data-slot": "sidebar-inset", className: cn("relative flex w-full flex-1 flex-col bg-background", "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2", className), ...props });
}
function SidebarInput({ className, ...props }) {
  return h(Input, { "data-slot": "sidebar-input", "data-sidebar": "input", className: cn("h-8 w-full bg-background shadow-none", className), ...props });
}
function SidebarHeader({ className, ...props }) {
  return h("div", { "data-slot": "sidebar-header", "data-sidebar": "header", className: cn("flex flex-col gap-2 p-2", className), ...props });
}
function SidebarFooter({ className, ...props }) {
  return h("div", { "data-slot": "sidebar-footer", "data-sidebar": "footer", className: cn("flex flex-col gap-2 p-2", className), ...props });
}
function SidebarSeparator({ className, ...props }) {
  return h(Separator, { "data-slot": "sidebar-separator", "data-sidebar": "separator", className: cn("mx-2 w-auto bg-sidebar-border", className), ...props });
}
function SidebarContent({ className, ...props }) {
  return h("div", { "data-slot": "sidebar-content", "data-sidebar": "content", className: cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", className), ...props });
}
function SidebarGroup({ className, ...props }) {
  return h("div", { "data-slot": "sidebar-group", "data-sidebar": "group", className: cn("relative flex w-full min-w-0 flex-col p-2", className), ...props });
}
function SidebarGroupLabel({ className, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "div";
  return h(Comp, { "data-slot": "sidebar-group-label", "data-sidebar": "group-label", className: cn("flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", className), ...props });
}
function SidebarGroupAction({ className, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "button";
  return h(Comp, { "data-slot": "sidebar-group-action", "data-sidebar": "group-action", className: cn("absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 md:after:hidden", "group-data-[collapsible=icon]:hidden", className), ...props });
}
function SidebarGroupContent({ className, ...props }) {
  return h("div", { "data-slot": "sidebar-group-content", "data-sidebar": "group-content", className: cn("w-full text-sm", className), ...props });
}
function SidebarMenu({ className, ...props }) {
  return h("ul", { "data-slot": "sidebar-menu", "data-sidebar": "menu", className: cn("flex w-full min-w-0 flex-col gap-1", className), ...props });
}
function SidebarMenuItem({ className, ...props }) {
  return h("li", { "data-slot": "sidebar-menu-item", "data-sidebar": "menu-item", className: cn("group/menu-item relative", className), ...props });
}
const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline: "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]",
      },
      size: { default: "h-8 text-sm", sm: "h-7 text-xs", lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);
function SidebarMenuButton({ asChild = false, isActive = false, variant = "default", size = "default", tooltip, className, ...props }) {
  const Comp = asChild ? Slot.Root : "button";
  const { isMobile, state } = useSidebar();
  const button = h(Comp, { "data-slot": "sidebar-menu-button", "data-sidebar": "menu-button", "data-size": size, "data-active": isActive, className: cn(sidebarMenuButtonVariants({ variant, size }), className), ...props });
  if (!tooltip) return button;
  if (typeof tooltip === "string") tooltip = { children: tooltip };
  // Penyimpangan: open={false} saat tidak diciutkan. Tooltip terbuka (walau hidden) memakai Escape dan membuat <dialog> Sheet di telepon tidak bisa ditutup dengan Esc.
  const sembunyi = state !== "collapsed" || isMobile;
  return h(Tooltip, sembunyi ? { open: false } : null,
    h(TooltipTrigger, { asChild: true }, button),
    h(TooltipContent, { side: "right", align: "center", hidden: sembunyi, ...tooltip }));
}
function SidebarMenuAction({ className, asChild = false, showOnHover = false, ...props }) {
  const Comp = asChild ? Slot.Root : "button";
  return h(Comp, {
    "data-slot": "sidebar-menu-action", "data-sidebar": "menu-action",
    className: cn("absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform peer-hover/menu-button:text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
      "after:absolute after:-inset-2 md:after:hidden", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden",
      showOnHover && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground data-[state=open]:opacity-100 md:opacity-0", className),
    ...props,
  });
}
function SidebarMenuBadge({ className, ...props }) {
  return h("div", { "data-slot": "sidebar-menu-badge", "data-sidebar": "menu-badge", className: cn("pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium text-sidebar-foreground tabular-nums select-none", "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", className), ...props });
}
function SidebarMenuSkeleton({ className, showIcon = false, ...props }) {
  const width = React.useMemo(() => `${Math.floor(Math.random() * 40) + 50}%`, []);
  return h("div", { "data-slot": "sidebar-menu-skeleton", "data-sidebar": "menu-skeleton", className: cn("flex h-8 items-center gap-2 rounded-md px-2", className), ...props },
    showIcon && h(Skeleton, { className: "size-4 rounded-md", "data-sidebar": "menu-skeleton-icon" }),
    h(Skeleton, { className: "h-4 max-w-(--skeleton-width) flex-1", "data-sidebar": "menu-skeleton-text", style: { "--skeleton-width": width } }));
}
function SidebarMenuSub({ className, ...props }) {
  return h("ul", { "data-slot": "sidebar-menu-sub", "data-sidebar": "menu-sub", className: cn("mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5", "group-data-[collapsible=icon]:hidden", className), ...props });
}
function SidebarMenuSubItem({ className, ...props }) {
  return h("li", { "data-slot": "sidebar-menu-sub-item", "data-sidebar": "menu-sub-item", className: cn("group/menu-sub-item relative", className), ...props });
}
function SidebarMenuSubButton({ asChild = false, size = "md", isActive = false, className, ...props }) {
  const Comp = asChild ? Slot.Root : "a";
  return h(Comp, {
    "data-slot": "sidebar-menu-sub-button", "data-sidebar": "menu-sub-button", "data-size": size, "data-active": isActive,
    className: cn("flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground ring-sidebar-ring outline-hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
      "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground", size === "sm" && "text-xs", size === "md" && "text-sm", "group-data-[collapsible=icon]:hidden", className),
    ...props,
  });
}

// =====================================================================
// 17. Spinner
// =====================================================================
function Spinner({ className, ...props }) {
  return h(Loader2Icon, { role: "status", "aria-label": "Memuat", "data-slot": "spinner", className: cn("size-4 animate-spin", className), ...props });
}

// =====================================================================
// 18. Typography (contoh dokumen shadcn; data-slot typography-* ditambah)
// =====================================================================
function Typography({ className, ...props }) {
  return h("div", { "data-slot": "typography", className: cn(className), ...props });
}
const tp = (slot, tag, base) => ({ className, ...props }) => h(tag, { "data-slot": slot, className: cn(base, className), ...props });
const TypographyH1 = tp("typography-h1", "h1", "scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance");
const TypographyH2 = tp("typography-h2", "h2", "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0");
const TypographyH3 = tp("typography-h3", "h3", "scroll-m-20 text-2xl font-semibold tracking-tight");
const TypographyH4 = tp("typography-h4", "h4", "scroll-m-20 text-xl font-semibold tracking-tight");
const TypographyP = tp("typography-p", "p", "leading-7 [&:not(:first-child)]:mt-6");
const TypographyBlockquote = tp("typography-blockquote", "blockquote", "mt-6 border-l-2 pl-6 italic");
const TypographyList = tp("typography-list", "ul", "my-6 ml-6 list-disc [&>li]:mt-2");
const TypographyInlineCode = tp("typography-inline-code", "code", "relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-sans tabular-nums text-sm font-semibold");
const TypographyLead = tp("typography-lead", "p", "text-xl text-muted-foreground");
const TypographyLarge = tp("typography-large", "div", "text-lg font-semibold");
const TypographySmall = tp("typography-small", "small", "text-sm leading-none font-medium");
const TypographyMuted = tp("typography-muted", "p", "text-sm text-muted-foreground");
/** head = ["Kolom A", ...]; rows = [["a", "b"], ...] */
function TypographyTable({ head = [], rows = [], className, ...props }) {
  const cell = "border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right";
  return h("div", { "data-slot": "typography-table", className: cn("my-6 w-full overflow-y-auto", className), ...props },
    h("table", { className: "w-full" },
      h("thead", null, h("tr", { className: "m-0 border-t p-0 even:bg-muted" }, head.map((t, i) => h("th", { key: i, className: cn(cell, "font-bold") }, t)))),
      h("tbody", null, rows.map((r, i) => h("tr", { key: i, className: "m-0 border-t p-0 even:bg-muted" }, r.map((c, j) => h("td", { key: j, className: cell }, c)))))));
}

// =====================================================================
// Peta data-slot -> nama tampilan (format sama dengan SLOT_NAMES di kit.js)
// =====================================================================
const part = (root, names) => Object.fromEntries(names.map(([slot, n]) => [slot, `${root} › ${n}`]));
export const SLOT_NAMES_PLUS = {
  "aspect-ratio": "AspectRatio",
  "button-group": "ButtonGroup",
  ...part("ButtonGroup", [["button-group-text", "ButtonGroupText"], ["button-group-separator", "ButtonGroupSeparator"]]),
  "chart": "Chart",
  "code-block": "CodeBlock",
  ...part("CodeBlock", [["code-block-header", "CodeBlockHeader"], ["code-block-title", "CodeBlockTitle"], ["code-block-actions", "CodeBlockActions"], ["code-block-copy-button", "CodeBlockCopyButton"], ["code-block-content", "CodeBlockContent"], ["code-block-code", "CodeBlockCode"], ["code-block-line", "CodeBlockLine"], ["code-block-line-content", "CodeBlockLineContent"], ["code-block-footer", "CodeBlockFooter"]]),
  "context-menu": "ContextMenu",
  ...part("ContextMenu", [["context-menu-trigger", "ContextMenuTrigger"], ["context-menu-group", "ContextMenuGroup"], ["context-menu-portal", "ContextMenuPortal"], ["context-menu-sub", "ContextMenuSub"], ["context-menu-radio-group", "ContextMenuRadioGroup"], ["context-menu-sub-trigger", "ContextMenuSubTrigger"], ["context-menu-sub-content", "ContextMenuSubContent"], ["context-menu-content", "ContextMenuContent"], ["context-menu-item", "ContextMenuItem"], ["context-menu-checkbox-item", "ContextMenuCheckboxItem"], ["context-menu-radio-item", "ContextMenuRadioItem"], ["context-menu-label", "ContextMenuLabel"], ["context-menu-separator", "ContextMenuSeparator"], ["context-menu-shortcut", "ContextMenuShortcut"]]),
  "drawer": "Drawer",
  ...part("Drawer", [["drawer-trigger", "DrawerTrigger"], ["drawer-portal", "DrawerPortal"], ["drawer-close", "DrawerClose"], ["drawer-overlay", "DrawerOverlay"], ["drawer-content", "DrawerContent"], ["drawer-header", "DrawerHeader"], ["drawer-footer", "DrawerFooter"], ["drawer-title", "DrawerTitle"], ["drawer-description", "DrawerDescription"]]),
  "field": "Field",
  ...part("Field", [["field-set", "FieldSet"], ["field-legend", "FieldLegend"], ["field-group", "FieldGroup"], ["field-content", "FieldContent"], ["field-label", "FieldLabel"], ["field-description", "FieldDescription"], ["field-separator", "FieldSeparator"], ["field-separator-content", "FieldSeparatorContent"], ["field-error", "FieldError"]]),
  "input-group": "InputGroup",
  ...part("InputGroup", [["input-group-addon", "InputGroupAddon"], ["input-group-text", "InputGroupText"], ["input-group-control", "InputGroupInput/InputGroupTextarea"]]),
  "input-otp": "InputOTP",
  ...part("InputOTP", [["input-otp-group", "InputOTPGroup"], ["input-otp-slot", "InputOTPSlot"], ["input-otp-separator", "InputOTPSeparator"]]),
  "item": "Item",
  ...part("Item", [["item-group", "ItemGroup"], ["item-separator", "ItemSeparator"], ["item-media", "ItemMedia"], ["item-content", "ItemContent"], ["item-title", "ItemTitle"], ["item-description", "ItemDescription"], ["item-actions", "ItemActions"], ["item-header", "ItemHeader"], ["item-footer", "ItemFooter"]]),
  "kbd": "Kbd",
  "kbd-group": "Kbd › KbdGroup",
  "menubar": "Menubar",
  ...part("Menubar", [["menubar-menu", "MenubarMenu"], ["menubar-group", "MenubarGroup"], ["menubar-portal", "MenubarPortal"], ["menubar-radio-group", "MenubarRadioGroup"], ["menubar-sub", "MenubarSub"], ["menubar-trigger", "MenubarTrigger"], ["menubar-content", "MenubarContent"], ["menubar-item", "MenubarItem"], ["menubar-checkbox-item", "MenubarCheckboxItem"], ["menubar-radio-item", "MenubarRadioItem"], ["menubar-label", "MenubarLabel"], ["menubar-separator", "MenubarSeparator"], ["menubar-shortcut", "MenubarShortcut"], ["menubar-sub-trigger", "MenubarSubTrigger"], ["menubar-sub-content", "MenubarSubContent"]]),
  "native-select": "NativeSelect",
  ...part("NativeSelect", [["native-select-wrapper", "NativeSelectWrapper"], ["native-select-icon", "NativeSelectIcon"], ["native-select-option", "NativeSelectOption"], ["native-select-optgroup", "NativeSelectOptGroup"]]),
  "resizable-panel-group": "Resizable",
  ...part("Resizable", [["resizable-panel", "ResizablePanel"], ["resizable-handle", "ResizableHandle"]]),
  "sidebar": "Sidebar",
  ...part("Sidebar", [["sidebar-wrapper", "SidebarProvider"], ["sidebar-gap", "SidebarGap"], ["sidebar-container", "SidebarContainer"], ["sidebar-inner", "SidebarInner"], ["sidebar-trigger", "SidebarTrigger"], ["sidebar-rail", "SidebarRail"], ["sidebar-inset", "SidebarInset"], ["sidebar-input", "SidebarInput"], ["sidebar-header", "SidebarHeader"], ["sidebar-footer", "SidebarFooter"], ["sidebar-separator", "SidebarSeparator"], ["sidebar-content", "SidebarContent"], ["sidebar-group", "SidebarGroup"], ["sidebar-group-label", "SidebarGroupLabel"], ["sidebar-group-action", "SidebarGroupAction"], ["sidebar-group-content", "SidebarGroupContent"], ["sidebar-menu", "SidebarMenu"], ["sidebar-menu-item", "SidebarMenuItem"], ["sidebar-menu-button", "SidebarMenuButton"], ["sidebar-menu-action", "SidebarMenuAction"], ["sidebar-menu-badge", "SidebarMenuBadge"], ["sidebar-menu-skeleton", "SidebarMenuSkeleton"], ["sidebar-menu-sub", "SidebarMenuSub"], ["sidebar-menu-sub-item", "SidebarMenuSubItem"], ["sidebar-menu-sub-button", "SidebarMenuSubButton"]]),
  "spinner": "Spinner",
  "typography": "Typography",
  ...part("Typography", [["typography-h1", "TypographyH1"], ["typography-h2", "TypographyH2"], ["typography-h3", "TypographyH3"], ["typography-h4", "TypographyH4"], ["typography-p", "TypographyP"], ["typography-blockquote", "TypographyBlockquote"], ["typography-list", "TypographyList"], ["typography-inline-code", "TypographyInlineCode"], ["typography-lead", "TypographyLead"], ["typography-large", "TypographyLarge"], ["typography-small", "TypographySmall"], ["typography-muted", "TypographyMuted"], ["typography-table", "TypographyTable"]]),
};

export {
  AspectRatio,
  ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants,
  ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle,
  CodeBlock, CodeBlockHeader, CodeBlockTitle, CodeBlockActions, CodeBlockCopyButton, CodeBlockContent, CodeBlockLine, CodeBlockFooter,
  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuGroup, ContextMenuPortal, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuRadioGroup,
  DirectionProvider, useDirection,
  Drawer, DrawerPortal, DrawerOverlay, DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription,
  Field, FieldLabel, FieldDescription, FieldError, FieldGroup, FieldLegend, FieldSeparator, FieldSet, FieldContent, FieldTitle,
  InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea,
  InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator,
  Item, ItemMedia, ItemContent, ItemActions, ItemGroup, ItemSeparator, ItemTitle, ItemDescription, ItemHeader, ItemFooter,
  Kbd, KbdGroup,
  Menubar, MenubarPortal, MenubarMenu, MenubarTrigger, MenubarContent, MenubarGroup, MenubarSeparator, MenubarLabel, MenubarItem, MenubarShortcut, MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarSub, MenubarSubTrigger, MenubarSubContent,
  NativeSelect, NativeSelectOptGroup, NativeSelectOption,
  ResizableHandle, ResizablePanel, ResizablePanelGroup,
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useSidebar,
  Spinner,
  Typography, TypographyH1, TypographyH2, TypographyH3, TypographyH4, TypographyP, TypographyBlockquote, TypographyList, TypographyInlineCode, TypographyLead, TypographyLarge, TypographySmall, TypographyMuted, TypographyTable,
  PanelLeftIcon, GripVerticalIcon, CopyIcon,
};
