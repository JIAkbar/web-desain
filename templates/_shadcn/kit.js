/*!
 * Kit shadcn/ui (gaya new-york v4) untuk landing Portoweb. Tanpa build: React 19 + htm lewat importmap.
 * Sumber komponen: https://github.com/shadcn-ui/ui (MIT) apps/v4/registry/new-york-v4/ui, diterjemahkan ke JS (kelas Tailwind dan data-slot dipertahankan).
 * Penyimpangan sengaja (aturan 27): Dialog, AlertDialog, Sheet = <dialog> asli; Combobox dan DatePicker ditambah; kata Inggris diganti Indonesia;
 * Carousel: bantalan tepi 48 px dan tombol di dalamnya, jadi tombol tidak menimpa slide (#53); Popover/Dropdown/Select/Tooltip/HoverCard diberi collisionPadding 8. Versi dan lisensi paket: LISENSI.md.
 * Dibangun oleh skrip penerjemah dari berkas sumber; sunting langsung di sini bila perlu.
 */
import * as React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import htm from "htm";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { cva } from "class-variance-authority";
import { Accordion as AccordionPrimitive, Avatar as AvatarPrimitive, Slot, Checkbox as CheckboxPrimitive, Collapsible as CollapsiblePrimitive, DropdownMenu as DropdownMenuPrimitive, HoverCard as HoverCardPrimitive, Label as LabelPrimitive, NavigationMenu as NavigationMenuPrimitive, Popover as PopoverPrimitive, Progress as ProgressPrimitive, RadioGroup as RadioGroupPrimitive, ScrollArea as ScrollAreaPrimitive, Select as SelectPrimitive, Separator as SeparatorPrimitive, Slider as SliderPrimitive, Switch as SwitchPrimitive, Tabs as TabsPrimitive, Toggle as TogglePrimitive, ToggleGroup as ToggleGroupPrimitive, Tooltip as TooltipPrimitive } from "radix-ui";
import { ChevronDownIcon, ChevronRight, MoreHorizontal, ChevronLeftIcon, ChevronRightIcon, ArrowLeft, ArrowRight, CheckIcon, SearchIcon, CircleIcon, MoreHorizontalIcon, ChevronUpIcon, XIcon, CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, ChevronsUpDownIcon, CalendarIcon, EyeIcon, EyeOffIcon, SunIcon, MoonIcon, InboxIcon, ArchiveIcon, ArchiveRestoreIcon, Trash2Icon, DownloadIcon, FrameIcon, ExternalLinkIcon, PlusIcon, MinusIcon } from "lucide-react";
import { Toaster as Sonner, toast } from "sonner";
import { Command as CommandPrimitive } from "cmdk";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import { id as idLocale } from "react-day-picker/locale";
import useEmblaCarousel from "embla-carousel-react";


const h = React.createElement;
const Fragment = React.Fragment;
export function cn(...inputs) { return twMerge(clsx(inputs)); }

export const TAILWIND_BLOCK = `
@custom-variant dark (&:is(.dark *));
/* Peran radius (#53): kartu = --radius-xl (Card, StatCard), kontrol = --radius-md (Button, Input, Toggle, Select).
   Landing menyetelnya terpisah lewat @theme inline { --radius-md: 8px; --radius-xl: 12px; }, bukan menimpa kelas kit. */
/* Warna StatusBadge (#53): token --status-<nada>-bg/-fg/-border; bawaan dibungkus :where() agar :root/.dark landing selalu menang; setel :root DAN .dark bersama, karena :root landing juga mengalahkan :where(.dark). */
:where(:root) {
  --status-success-bg: var(--color-emerald-50); --status-success-fg: var(--color-emerald-800); --status-success-border: var(--color-emerald-300);
  --status-warning-bg: var(--color-amber-50); --status-warning-fg: var(--color-amber-900); --status-warning-border: var(--color-amber-300);
  --status-danger-bg: var(--color-red-50); --status-danger-fg: var(--color-red-800); --status-danger-border: var(--color-red-300);
  --status-info-bg: var(--color-sky-50); --status-info-fg: var(--color-sky-900); --status-info-border: var(--color-sky-300);
  --status-accent-bg: var(--color-violet-50); --status-accent-fg: var(--color-violet-800); --status-accent-border: var(--color-violet-300);
}
:where(.dark) {
  --status-success-bg: color-mix(in oklab, var(--color-emerald-500) 15%, transparent); --status-success-fg: var(--color-emerald-300); --status-success-border: color-mix(in oklab, var(--color-emerald-500) 40%, transparent);
  --status-warning-bg: color-mix(in oklab, var(--color-amber-500) 15%, transparent); --status-warning-fg: var(--color-amber-300); --status-warning-border: color-mix(in oklab, var(--color-amber-500) 40%, transparent);
  --status-danger-bg: color-mix(in oklab, var(--color-red-500) 15%, transparent); --status-danger-fg: var(--color-red-300); --status-danger-border: color-mix(in oklab, var(--color-red-500) 40%, transparent);
  --status-info-bg: color-mix(in oklab, var(--color-sky-500) 15%, transparent); --status-info-fg: var(--color-sky-300); --status-info-border: color-mix(in oklab, var(--color-sky-500) 40%, transparent);
  --status-accent-bg: color-mix(in oklab, var(--color-violet-500) 15%, transparent); --status-accent-fg: var(--color-violet-300); --status-accent-border: color-mix(in oklab, var(--color-violet-500) 40%, transparent);
}
@theme inline {
  --font-sans: "Inter", ui-sans-serif, system-ui, "Segoe UI", Roboto, Arial, sans-serif;
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
  --animate-accordion-down: accordion-down .2s ease-out;
  --animate-accordion-up: accordion-up .2s ease-out;
}
@utility animate-in { animation: kit-in var(--tw-duration, .15s) ease; }
@utility animate-out { animation: kit-out var(--tw-duration, .15s) ease; }
@utility fade-in-0 { --kit-in-o: 0; }
@utility fade-out-0 { --kit-out-o: 0; }
@utility zoom-in-95 { --kit-in-s: .95; }
@utility zoom-in-90 { --kit-in-s: .9; }
@utility zoom-out-95 { --kit-out-s: .95; }
@utility slide-in-from-top-2 { --kit-in-y: -.5rem; }
@utility slide-in-from-bottom-2 { --kit-in-y: .5rem; }
@utility slide-in-from-left-2 { --kit-in-x: -.5rem; }
@utility slide-in-from-right-2 { --kit-in-x: .5rem; }
@utility slide-in-from-left-52 { --kit-in-x: -13rem; }
@utility slide-in-from-right-52 { --kit-in-x: 13rem; }
@utility slide-out-to-left-52 { --kit-out-x: -13rem; }
@utility slide-out-to-right-52 { --kit-out-x: 13rem; }
@layer base {
  * { border-color: var(--border); outline-color: color-mix(in oklab, var(--ring) 50%, transparent); }
  html { scroll-behavior: smooth; overflow-y: scroll; -webkit-text-size-adjust: 100%; scrollbar-width: thin; scrollbar-color: var(--muted-foreground) transparent; }
  body { background-color: var(--background); color: var(--foreground); font-family: var(--font-sans); -webkit-font-smoothing: antialiased; margin: 0; overflow-x: clip; }
  /* WEB-255: reset global di layer base supaya utilitas komponen menang. Aturan 08: tombol/isian ikut fon halaman. */
  code, kbd, pre, samp, button, input, select, textarea { font-family: inherit; }
  :where(button, [role=button], a[href]) { cursor: pointer; }
  :where(button:disabled) { cursor: not-allowed; }
  /* Angka rata kolom lewat fon teks biasa; tanpa fitur zero. */
  [data-slot=data-table] table, [data-slot=stat-card] { font-variant-numeric: tabular-nums; }
  input[type=search]::-webkit-search-cancel-button { display: none; }
  input::-ms-reveal { display: none; }
}
`;
if (typeof document !== "undefined" && !document.querySelector("style[data-kit-tw]")) {
  const st = document.createElement("style");
  st.type = "text/tailwindcss";
  st.setAttribute("data-kit-tw", "");
  st.textContent = TAILWIND_BLOCK;
  document.head.prepend(st);
}


// ---- accordion ----
function Accordion({
  ...props
}) {
  return h(AccordionPrimitive.Root, { "data-slot": "accordion", ...props });
}
function AccordionItem({
  className,
  ...props
}) {
  return h(
    AccordionPrimitive.Item,
    {
      "data-slot": "accordion-item",
      className: cn("border-b last:border-b-0", className),
      ...props
    }
  );
}
function AccordionTrigger({
  className,
  children,
  ...props
}) {
  return h(AccordionPrimitive.Header, { className: "flex" }, h(
    AccordionPrimitive.Trigger,
    {
      "data-slot": "accordion-trigger",
      className: cn(
        "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        className
      ),
      ...props
    },
    children,
    h(ChevronDownIcon, { className: "pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200" })
  ));
}
function AccordionContent({
  className,
  children,
  ...props
}) {
  return h(
    AccordionPrimitive.Content,
    {
      "data-slot": "accordion-content",
      className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      ...props
    },
    h("div", { className: cn("pt-0 pb-4", className) }, children)
  );
}

// ---- alert ----
const alertVariants = cva(
  "relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 [&>svg]:text-current"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Alert({
  className,
  variant,
  ...props
}) {
  return h(
    "div",
    {
      "data-slot": "alert",
      role: "alert",
      className: cn(alertVariants({ variant }), className),
      ...props
    }
  );
}
function AlertTitle({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "alert-title",
      className: cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className
      ),
      ...props
    }
  );
}
function AlertDescription({
  className,
  ...props
}) {
  return h(
    "div",
    {
      "data-slot": "alert-description",
      className: cn(
        "col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed",
        className
      ),
      ...props
    }
  );
}

// ---- avatar ----
function Avatar({
  className,
  size = "default",
  ...props
}) {
  return h(
    AvatarPrimitive.Root,
    {
      "data-slot": "avatar",
      "data-size": size,
      className: cn(
        "group/avatar relative flex size-8 shrink-0 overflow-hidden rounded-full select-none data-[size=lg]:size-10 data-[size=sm]:size-6",
        className
      ),
      ...props
    }
  );
}
function AvatarImage({
  className,
  ...props
}) {
  return h(
    AvatarPrimitive.Image,
    {
      "data-slot": "avatar-image",
      className: cn("aspect-square size-full", className),
      ...props
    }
  );
}
function AvatarFallback({
  className,
  ...props
}) {
  return h(
    AvatarPrimitive.Fallback,
    {
      "data-slot": "avatar-fallback",
      className: cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",
        className
      ),
      ...props
    }
  );
}
function AvatarBadge({ className, ...props }) {
  return h(
    "span",
    {
      "data-slot": "avatar-badge",
      className: cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      ),
      ...props
    }
  );
}
function AvatarGroup({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "avatar-group",
      className: cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      ),
      ...props
    }
  );
}
function AvatarGroupCount({
  className,
  ...props
}) {
  return h(
    "div",
    {
      "data-slot": "avatar-group-count",
      className: cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      ),
      ...props
    }
  );
}

// ---- badge ----
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",
        outline: "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        ghost: "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        link: "text-primary underline-offset-4 [a&]:hover:underline"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot.Root : "span";
  return h(
    Comp,
    {
      "data-slot": "badge",
      "data-variant": variant,
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}

// ---- breadcrumb ----
function Breadcrumb({ ...props }) {
  return h("nav", { "aria-label": "breadcrumb", "data-slot": "breadcrumb", ...props });
}
function BreadcrumbList({ className, ...props }) {
  return h(
    "ol",
    {
      "data-slot": "breadcrumb-list",
      className: cn(
        "flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground sm:gap-2.5",
        className
      ),
      ...props
    }
  );
}
function BreadcrumbItem({ className, ...props }) {
  return h(
    "li",
    {
      "data-slot": "breadcrumb-item",
      className: cn("inline-flex items-center gap-1.5", className),
      ...props
    }
  );
}
function BreadcrumbLink({
  asChild,
  className,
  ...props
}) {
  const Comp = asChild ? Slot.Root : "a";
  return h(
    Comp,
    {
      "data-slot": "breadcrumb-link",
      className: cn("transition-colors hover:text-foreground", className),
      ...props
    }
  );
}
function BreadcrumbPage({ className, ...props }) {
  return h(
    "span",
    {
      "data-slot": "breadcrumb-page",
      role: "link",
      "aria-disabled": "true",
      "aria-current": "page",
      className: cn("font-normal text-foreground", className),
      ...props
    }
  );
}
function BreadcrumbSeparator({
  children,
  className,
  ...props
}) {
  return h(
    "li",
    {
      "data-slot": "breadcrumb-separator",
      role: "presentation",
      "aria-hidden": "true",
      className: cn("[&>svg]:size-3.5", className),
      ...props
    },
    children ?? h(ChevronRight, null)
  );
}
function BreadcrumbEllipsis({
  className,
  ...props
}) {
  return h(
    "span",
    {
      "data-slot": "breadcrumb-ellipsis",
      role: "presentation",
      "aria-hidden": "true",
      className: cn("flex size-9 items-center justify-center", className),
      ...props
    },
    h(MoreHorizontal, { className: "size-4" }),
    h("span", { className: "sr-only" }, "Lainnya")
  );
}

// ---- button ----
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot.Root : "button";
  return h(
    Comp,
    {
      "data-slot": "button",
      "data-variant": variant,
      "data-size": size,
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}

// ---- calendar ----
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  formatters,
  locale = idLocale,
  components,
  ...props
}) {
  const defaultClassNames = getDefaultClassNames();
  return h(
    DayPicker,
    {
      showOutsideDays,
      locale,
      className: cn(
        "group/calendar bg-background p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      ),
      captionLayout,
      formatters: {
        formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
        ...formatters
      },
      classNames: {
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-md border border-input shadow-xs has-focus:border-ring has-focus:ring-[3px] has-focus:ring-ring/50",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 bg-popover opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "font-medium select-none",
          captionLayout === "label" ? "text-sm" : "flex h-8 items-center gap-1 rounded-md pr-1 pl-2 text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-md text-[0.8rem] font-normal text-muted-foreground select-none",
          defaultClassNames.weekday
        ),
        week: cn("mt-2 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-[0.8rem] text-muted-foreground select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-md",
          props.showWeekNumber ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-md" : "[&:first-child[data-selected=true]_button]:rounded-l-md",
          defaultClassNames.day
        ),
        range_start: cn(
          "rounded-l-md bg-accent",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn("rounded-r-md bg-accent", defaultClassNames.range_end),
        today: cn(
          "rounded-md bg-accent text-accent-foreground data-[selected=true]:rounded-none",
          defaultClassNames.today
        ),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-muted-foreground opacity-50",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames
      },
      components: {
        Root: ({ className: className2, rootRef, ...props2 }) => {
          return h(
            "div",
            {
              "data-slot": "calendar",
              ref: rootRef,
              className: cn(className2),
              ...props2
            }
          );
        },
        Chevron: ({ className: className2, orientation, ...props2 }) => {
          if (orientation === "left") {
            return h(ChevronLeftIcon, { className: cn("size-4", className2), ...props2 });
          }
          if (orientation === "right") {
            return h(
              ChevronRightIcon,
              {
                className: cn("size-4", className2),
                ...props2
              }
            );
          }
          return h(ChevronDownIcon, { className: cn("size-4", className2), ...props2 });
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...props2 }) => {
          return h("td", { ...props2 }, h("div", { className: "flex size-(--cell-size) items-center justify-center text-center" }, children));
        },
        ...components
      },
      ...props
    }
  );
}
function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}) {
  const defaultClassNames = getDefaultClassNames();
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (modifiers.focused) { const r = ref.current; if (r && (r.closest("[data-slot=popover-content]") || r.closest("[data-slot=calendar]")?.contains(document.activeElement))) r.focus({ preventScroll: true }); }
  }, [modifiers.focused]);
  return h(
    Button,
    {
      ref,
      variant: "ghost",
      size: "icon",
      "data-aksi": "Memilih tanggal ini",
      "data-day": day.date.toLocaleDateString(),
      "data-selected-single": modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle,
      "data-range-start": modifiers.range_start,
      "data-range-end": modifiers.range_end,
      "data-range-middle": modifiers.range_middle,
      className: cn(
        "flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50 data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground dark:hover:text-accent-foreground [&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      ),
      ...props
    }
  );
}

// ---- card ----
function Card({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground",
        className
      ),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardTitle({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "card-title",
      className: cn("leading-none font-semibold", className),
      ...props
    }
  );
}
function CardDescription({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "card-description",
      className: cn("text-sm text-muted-foreground", className),
      ...props
    }
  );
}
function CardAction({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "card-action",
      className: cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
function CardFooter({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "card-footer",
      className: cn("flex items-center px-6 [.border-t]:pt-6", className),
      ...props
    }
  );
}

// ---- carousel ----
const CarouselContext = React.createContext(null);
function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}
function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y"
    },
    plugins
  );
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);
  const onSelect = React.useCallback((api2) => {
    if (!api2) return;
    setCanScrollPrev(api2.canScrollPrev());
    setCanScrollNext(api2.canScrollNext());
  }, []);
  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);
  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);
  const handleKeyDown = React.useCallback(
    (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );
  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);
  React.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("reInit", onSelect);
    api.on("select", onSelect);
    return () => {
      api?.off("select", onSelect);
    };
  }, [api, onSelect]);
  return h(
    CarouselContext.Provider,
    {
      value: {
        carouselRef,
        api,
        opts,
        orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext
      }
    },
    h(
      "div",
      {
        onKeyDownCapture: handleKeyDown,
        className: cn("relative", (orientation || "horizontal") === "horizontal" && "px-12", className),
        role: "region",
        "aria-roledescription": "carousel",
        "data-slot": "carousel",
        ...props
      },
      children
    )
  );
}
function CarouselContent({ className, ...props }) {
  const { carouselRef, orientation } = useCarousel();
  return h(
    "div",
    {
      ref: carouselRef,
      className: "overflow-hidden",
      "data-slot": "carousel-content"
    },
    h(
      "div",
      {
        className: cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className
        ),
        ...props
      }
    )
  );
}
function CarouselItem({ className, ...props }) {
  const { orientation } = useCarousel();
  return h(
    "div",
    {
      role: "group",
      "aria-roledescription": "slide",
      "data-slot": "carousel-item",
      className: cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      ),
      ...props
    }
  );
}
function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();
  return h(
    Button,
    {
      "data-slot": "carousel-previous",
      "data-aksi": "Menampilkan slide sebelumnya",
      variant,
      size,
      className: cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal" ? "top-1/2 left-1 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      ),
      disabled: !canScrollPrev,
      onClick: scrollPrev,
      ...props
    },
    h(ArrowLeft, null),
    h("span", { className: "sr-only" }, "Slide sebelumnya")
  );
}
function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();
  return h(
    Button,
    {
      "data-slot": "carousel-next",
      "data-aksi": "Menampilkan slide berikutnya",
      variant,
      size,
      className: cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal" ? "top-1/2 right-1 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      ),
      disabled: !canScrollNext,
      onClick: scrollNext,
      ...props
    },
    h(ArrowRight, null),
    h("span", { className: "sr-only" }, "Slide berikutnya")
  );
}

// ---- checkbox ----
function Checkbox({
  className,
  ...props
}) {
  return h(
    CheckboxPrimitive.Root,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer size-4 shrink-0 rounded-[4px] border border-input shadow-xs transition-shadow outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[state=checked]:bg-primary",
        className
      ),
      ...props
    },
    h(
      CheckboxPrimitive.Indicator,
      {
        "data-slot": "checkbox-indicator",
        className: "grid place-content-center text-current transition-none"
      },
      props.checked === "indeterminate" ? h(MinusIcon, { className: "size-3.5" }) : h(CheckIcon, { className: "size-3.5" })
    )
  );
}

// ---- collapsible ----
function Collapsible({
  ...props
}) {
  return h(CollapsiblePrimitive.Root, { "data-slot": "collapsible", ...props });
}
function CollapsibleTrigger({
  ...props
}) {
  return h(
    CollapsiblePrimitive.CollapsibleTrigger,
    {
      "data-slot": "collapsible-trigger",
      ...props
    }
  );
}
function CollapsibleContent({
  ...props
}) {
  return h(
    CollapsiblePrimitive.CollapsibleContent,
    {
      "data-slot": "collapsible-content",
      ...props
    }
  );
}

// ---- command ----
function Command({
  className,
  ...props
}) {
  return h(
    CommandPrimitive,
    {
      "data-slot": "command",
      className: cn(
        "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
        className
      ),
      ...props
    }
  );
}
function CommandDialog({
  title = "Palet perintah",
  description = "Cari perintah untuk dijalankan…",
  children,
  className,
  showCloseButton = true,
  ...props
}) {
  return h(Dialog, { ...props }, h(DialogHeader, { className: "sr-only" }, h(DialogTitle, null, title), h(DialogDescription, null, description)), h(
    DialogContent,
    {
      className: cn("overflow-hidden p-0", className),
      showCloseButton
    },
    h(Command, { className: "**:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5" }, children)
  ));
}
function CommandInput({
  className,
  ...props
}) {
  return h(
    "div",
    {
      "data-slot": "command-input-wrapper",
      className: "flex h-9 items-center gap-2 border-b px-3"
    },
    h(SearchIcon, { className: "size-4 shrink-0 opacity-50" }),
    h(
      CommandPrimitive.Input,
      {
        "data-slot": "command-input",
        className: cn(
          "flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className
        ),
        ...props
      }
    )
  );
}
function CommandList({
  className,
  ...props
}) {
  return h(
    CommandPrimitive.List,
    {
      "data-slot": "command-list",
      className: cn(
        "max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto",
        className
      ),
      ...props
    }
  );
}
function CommandEmpty({
  ...props
}) {
  return h(
    CommandPrimitive.Empty,
    {
      "data-slot": "command-empty",
      className: "py-6 text-center text-sm",
      ...props
    }
  );
}
function CommandGroup({
  className,
  ...props
}) {
  return h(
    CommandPrimitive.Group,
    {
      "data-slot": "command-group",
      className: cn(
        "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function CommandSeparator({
  className,
  ...props
}) {
  return h(
    CommandPrimitive.Separator,
    {
      "data-slot": "command-separator",
      className: cn("-mx-1 h-px bg-border", className),
      ...props
    }
  );
}
function CommandItem({
  className,
  ...props
}) {
  return h(
    CommandPrimitive.Item,
    {
      "data-slot": "command-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function CommandShortcut({
  className,
  ...props
}) {
  return h(
    "span",
    {
      "data-slot": "command-shortcut",
      className: cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      ),
      ...props
    }
  );
}

// ---- dropdown-menu ----
function DropdownMenu({
  ...props
}) {
  return h(DropdownMenuPrimitive.Root, { "data-slot": "dropdown-menu", ...props });
}
// Overlay (Popover, Select, DropdownMenu, HoverCard, Tooltip) dirender ke <dialog> modal yang MEMBUNGKUSNYA
// (konteks dari ModalPanel); kalau ke <body>, ia berada di bawah top layer showModal() dan tidak bisa diklik.
// Overlay di luar dialog mendapat undefined (= <body>), jadi tidak ikut dialog lain yang kebetulan terbuka.
const OverlayHostCtx = React.createContext(undefined);
function useOverlayHost() { return React.useContext(OverlayHostCtx); }
function DropdownMenuPortal({
  ...props
}) {
  return h(DropdownMenuPrimitive.Portal, { "data-slot": "dropdown-menu-portal", container: useOverlayHost(), ...props });
}
function DropdownMenuTrigger({
  ...props
}) {
  return h(
    DropdownMenuPrimitive.Trigger,
    {
      "data-slot": "dropdown-menu-trigger",
      ...props
    }
  );
}
function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...props
}) {
  return h(DropdownMenuPrimitive.Portal, { container: useOverlayHost() }, h(
    DropdownMenuPrimitive.Content,
    {
      "data-slot": "dropdown-menu-content",
      collisionPadding: 8,
      sideOffset,
      className: cn(
        "z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  ));
}
function DropdownMenuGroup({
  ...props
}) {
  return h(DropdownMenuPrimitive.Group, { "data-slot": "dropdown-menu-group", ...props });
}
function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}) {
  return h(
    DropdownMenuPrimitive.Item,
    {
      "data-slot": "dropdown-menu-item",
      "data-inset": inset,
      "data-variant": variant,
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!",
        className
      ),
      ...props
    }
  );
}
function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}) {
  return h(
    DropdownMenuPrimitive.CheckboxItem,
    {
      "data-slot": "dropdown-menu-checkbox-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      checked,
      ...props
    },
    h("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center" }, h(DropdownMenuPrimitive.ItemIndicator, null, h(CheckIcon, { className: "size-4" }))),
    children
  );
}
function DropdownMenuRadioGroup({
  ...props
}) {
  return h(
    DropdownMenuPrimitive.RadioGroup,
    {
      "data-slot": "dropdown-menu-radio-group",
      ...props
    }
  );
}
function DropdownMenuRadioItem({
  className,
  children,
  ...props
}) {
  return h(
    DropdownMenuPrimitive.RadioItem,
    {
      "data-slot": "dropdown-menu-radio-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props
    },
    h("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center" }, h(DropdownMenuPrimitive.ItemIndicator, null, h(CircleIcon, { className: "size-2 fill-current" }))),
    children
  );
}
function DropdownMenuLabel({
  className,
  inset,
  ...props
}) {
  return h(
    DropdownMenuPrimitive.Label,
    {
      "data-slot": "dropdown-menu-label",
      "data-inset": inset,
      className: cn(
        "px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
        className
      ),
      ...props
    }
  );
}
function DropdownMenuSeparator({
  className,
  ...props
}) {
  return h(
    DropdownMenuPrimitive.Separator,
    {
      "data-slot": "dropdown-menu-separator",
      className: cn("-mx-1 my-1 h-px bg-border", className),
      ...props
    }
  );
}
function DropdownMenuShortcut({
  className,
  ...props
}) {
  return h(
    "span",
    {
      "data-slot": "dropdown-menu-shortcut",
      className: cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function DropdownMenuSub({
  ...props
}) {
  return h(DropdownMenuPrimitive.Sub, { "data-slot": "dropdown-menu-sub", ...props });
}
function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}) {
  return h(
    DropdownMenuPrimitive.SubTrigger,
    {
      "data-slot": "dropdown-menu-sub-trigger",
      "data-inset": inset,
      className: cn(
        "flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[inset]:pl-8 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props
    },
    children,
    h(ChevronRightIcon, { className: "ml-auto size-4" })
  );
}
function DropdownMenuSubContent({
  className,
  ...props
}) {
  return h(
    DropdownMenuPrimitive.SubContent,
    {
      "data-slot": "dropdown-menu-sub-content",
      collisionPadding: 8,
      className: cn(
        "z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  );
}

// ---- hover-card ----
function HoverCard({
  ...props
}) {
  return h(HoverCardPrimitive.Root, { "data-slot": "hover-card", ...props });
}
function HoverCardTrigger({
  ...props
}) {
  return h(HoverCardPrimitive.Trigger, { "data-slot": "hover-card-trigger", ...props });
}
function HoverCardContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}) {
  return h(HoverCardPrimitive.Portal, { "data-slot": "hover-card-portal", container: useOverlayHost() }, h(
    HoverCardPrimitive.Content,
    {
      "data-slot": "hover-card-content",
      collisionPadding: 8,
      align,
      sideOffset,
      className: cn(
        "z-50 w-64 origin-(--radix-hover-card-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  ));
}

// ---- input ----
function Input({ className, type, ...props }) {
  return h(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className
      ),
      ...props
    }
  );
}

// ---- label ----
function Label({
  className,
  ...props
}) {
  return h(
    LabelPrimitive.Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}

// ---- navigation-menu ----
function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}) {
  return h(
    NavigationMenuPrimitive.Root,
    {
      "data-slot": "navigation-menu",
      "data-viewport": viewport,
      className: cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      ),
      ...props
    },
    children,
    viewport && h(NavigationMenuViewport, null)
  );
}
function NavigationMenuList({
  className,
  ...props
}) {
  return h(
    NavigationMenuPrimitive.List,
    {
      "data-slot": "navigation-menu-list",
      className: cn(
        "group flex flex-1 list-none items-center justify-center gap-1",
        className
      ),
      ...props
    }
  );
}
function NavigationMenuItem({
  className,
  ...props
}) {
  return h(
    NavigationMenuPrimitive.Item,
    {
      "data-slot": "navigation-menu-item",
      className: cn("relative", className),
      ...props
    }
  );
}
const navigationMenuTriggerStyle = cva(
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-[color,box-shadow] outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground data-[state=open]:hover:bg-accent data-[state=open]:focus:bg-accent"
);
function NavigationMenuTrigger({
  className,
  children,
  ...props
}) {
  return h(
    NavigationMenuPrimitive.Trigger,
    {
      "data-slot": "navigation-menu-trigger",
      className: cn(navigationMenuTriggerStyle(), "group", className),
      ...props
    },
    children,
    " ",
    h(
      ChevronDownIcon,
      {
        className: "relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180",
        "aria-hidden": "true"
      }
    )
  );
}
function NavigationMenuContent({
  className,
  ...props
}) {
  return h(
    NavigationMenuPrimitive.Content,
    {
      "data-slot": "navigation-menu-content",
      className: cn(
        "top-0 left-0 w-full p-2 pr-2.5 data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out md:absolute md:w-auto",
        "group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-md group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:duration-200 **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-out group-data-[viewport=false]/navigation-menu:data-[state=closed]:fade-out-0 group-data-[viewport=false]/navigation-menu:data-[state=closed]:zoom-out-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-in group-data-[viewport=false]/navigation-menu:data-[state=open]:fade-in-0 group-data-[viewport=false]/navigation-menu:data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  );
}
function NavigationMenuViewport({
  className,
  ...props
}) {
  return h(
    "div",
    {
      className: cn(
        "absolute top-full left-0 isolate z-50 flex justify-center"
      )
    },
    h(
      NavigationMenuPrimitive.Viewport,
      {
        "data-slot": "navigation-menu-viewport",
        className: cn(
          "origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:zoom-in-90 md:w-[var(--radix-navigation-menu-viewport-width)]",
          className
        ),
        ...props
      }
    )
  );
}
function NavigationMenuLink({
  className,
  ...props
}) {
  return h(
    NavigationMenuPrimitive.Link,
    {
      "data-slot": "navigation-menu-link",
      className: cn(
        "flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 data-[active=true]:bg-accent/50 data-[active=true]:text-accent-foreground data-[active=true]:hover:bg-accent data-[active=true]:focus:bg-accent [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function NavigationMenuIndicator({
  className,
  ...props
}) {
  return h(
    NavigationMenuPrimitive.Indicator,
    {
      "data-slot": "navigation-menu-indicator",
      className: cn(
        "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in",
        className
      ),
      ...props
    },
    h("div", { className: "relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" })
  );
}

// ---- pagination ----
function Pagination({ className, ...props }) {
  return h(
    "nav",
    {
      role: "navigation",
      "aria-label": "pagination",
      "data-slot": "pagination",
      className: cn("mx-auto flex w-full justify-center", className),
      ...props
    }
  );
}
function PaginationContent({
  className,
  ...props
}) {
  return h(
    "ul",
    {
      "data-slot": "pagination-content",
      className: cn("flex flex-row items-center gap-1", className),
      ...props
    }
  );
}
function PaginationItem({ ...props }) {
  return h("li", { "data-slot": "pagination-item", ...props });
}
function PaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}) {
  return h(
    "a",
    {
      "aria-current": isActive ? "page" : void 0,
      "data-slot": "pagination-link",
      "data-active": isActive,
      className: cn(
        buttonVariants({
          variant: isActive ? "outline" : "ghost",
          size
        }),
        className
      ),
      ...props
    }
  );
}
function PaginationPrevious({
  className,
  ...props
}) {
  return h(
    PaginationLink,
    {
      "aria-label": "Ke halaman sebelumnya",
      size: "default",
      className: cn("gap-1 px-2.5 sm:pl-2.5", className),
      ...props
    },
    h(ChevronLeftIcon, null),
    h("span", { className: "hidden sm:block" }, "Sebelumnya")
  );
}
function PaginationNext({
  className,
  ...props
}) {
  return h(
    PaginationLink,
    {
      "aria-label": "Ke halaman berikutnya",
      size: "default",
      className: cn("gap-1 px-2.5 sm:pr-2.5", className),
      ...props
    },
    h("span", { className: "hidden sm:block" }, "Berikutnya"),
    h(ChevronRightIcon, null)
  );
}
function PaginationEllipsis({
  className,
  ...props
}) {
  return h(
    "span",
    {
      "aria-hidden": true,
      "data-slot": "pagination-ellipsis",
      className: cn("flex size-9 items-center justify-center", className),
      ...props
    },
    h(MoreHorizontalIcon, { className: "size-4" }),
    h("span", { className: "sr-only" }, "Halaman lainnya")
  );
}

// ---- popover ----
function Popover({
  ...props
}) {
  return h(PopoverPrimitive.Root, { "data-slot": "popover", ...props });
}
function PopoverTrigger({
  ...props
}) {
  return h(PopoverPrimitive.Trigger, { "data-slot": "popover-trigger", ...props });
}
function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}) {
  return h(PopoverPrimitive.Portal, { container: useOverlayHost() }, h(
    PopoverPrimitive.Content,
    {
      "data-slot": "popover-content",
      collisionPadding: 8,
      align,
      sideOffset,
      className: cn(
        "z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  ));
}
function PopoverAnchor({
  ...props
}) {
  return h(PopoverPrimitive.Anchor, { "data-slot": "popover-anchor", ...props });
}
function PopoverHeader({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "popover-header",
      className: cn("flex flex-col gap-1 text-sm", className),
      ...props
    }
  );
}
function PopoverTitle({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "popover-title",
      className: cn("font-medium", className),
      ...props
    }
  );
}
function PopoverDescription({
  className,
  ...props
}) {
  return h(
    "p",
    {
      "data-slot": "popover-description",
      className: cn("text-muted-foreground", className),
      ...props
    }
  );
}

// ---- progress ----
function Progress({
  className,
  value,
  ...props
}) {
  return h(
    ProgressPrimitive.Root,
    {
      "data-slot": "progress",
      className: cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
        className
      ),
      ...props
    },
    h(
      ProgressPrimitive.Indicator,
      {
        "data-slot": "progress-indicator",
        className: "h-full w-full flex-1 bg-primary transition-all",
        style: { transform: `translateX(-${100 - (value || 0)}%)` }
      }
    )
  );
}

// ---- radio-group ----
function RadioGroup({
  className,
  ...props
}) {
  return h(
    RadioGroupPrimitive.Root,
    {
      "data-slot": "radio-group",
      className: cn("grid gap-3", className),
      ...props
    }
  );
}
function RadioGroupItem({
  className,
  ...props
}) {
  return h(
    RadioGroupPrimitive.Item,
    {
      "data-slot": "radio-group-item",
      className: cn(
        "aspect-square size-4 shrink-0 rounded-full border border-input text-primary shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className
      ),
      ...props
    },
    h(
      RadioGroupPrimitive.Indicator,
      {
        "data-slot": "radio-group-indicator",
        className: "relative flex items-center justify-center"
      },
      h(CircleIcon, { className: "absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 fill-primary" })
    )
  );
}

// ---- scroll-area ----
function ScrollArea({
  className,
  children,
  ...props
}) {
  return h(
    ScrollAreaPrimitive.Root,
    {
      "data-slot": "scroll-area",
      className: cn("relative", className),
      ...props
    },
    h(
      ScrollAreaPrimitive.Viewport,
      {
        "data-slot": "scroll-area-viewport",
        className: "size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1"
      },
      children
    ),
    h(ScrollBar, null),
    h(ScrollAreaPrimitive.Corner, null)
  );
}
function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}) {
  return h(
    ScrollAreaPrimitive.ScrollAreaScrollbar,
    {
      "data-slot": "scroll-area-scrollbar",
      orientation,
      className: cn(
        "flex touch-none p-px transition-colors select-none",
        orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent",
        orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent",
        className
      ),
      ...props
    },
    h(
      ScrollAreaPrimitive.ScrollAreaThumb,
      {
        "data-slot": "scroll-area-thumb",
        className: "relative flex-1 rounded-full bg-border"
      }
    )
  );
}

// ---- select ----
function Select({
  ...props
}) {
  return h(SelectPrimitive.Root, { "data-slot": "select", ...props });
}
function SelectGroup({
  ...props
}) {
  return h(SelectPrimitive.Group, { "data-slot": "select-group", ...props });
}
function SelectValue({
  ...props
}) {
  return h(SelectPrimitive.Value, { "data-slot": "select-value", ...props });
}
function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}) {
  return h(
    SelectPrimitive.Trigger,
    {
      "data-slot": "select-trigger",
      "data-size": size,
      className: cn(
        "flex w-fit items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props
    },
    children,
    h(SelectPrimitive.Icon, { asChild: true }, h(ChevronDownIcon, { className: "size-4 opacity-50" }))
  );
}
function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}) {
  return h(SelectPrimitive.Portal, { container: useOverlayHost() }, h(
    SelectPrimitive.Content,
    {
      "data-slot": "select-content",
      collisionPadding: 8,
      className: cn(
        "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      ),
      position,
      align,
      ...props
    },
    h(SelectScrollUpButton, null),
    h(
      SelectPrimitive.Viewport,
      {
        className: cn(
          "p-1",
          position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
        )
      },
      children
    ),
    h(SelectScrollDownButton, null)
  ));
}
function SelectLabel({
  className,
  ...props
}) {
  return h(
    SelectPrimitive.Label,
    {
      "data-slot": "select-label",
      className: cn("px-2 py-1.5 text-xs text-muted-foreground", className),
      ...props
    }
  );
}
function SelectItem({
  className,
  children,
  ...props
}) {
  return h(
    SelectPrimitive.Item,
    {
      "data-slot": "select-item",
      className: cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      ),
      ...props
    },
    h(
      "span",
      {
        "data-slot": "select-item-indicator",
        className: "absolute right-2 flex size-3.5 items-center justify-center"
      },
      h(SelectPrimitive.ItemIndicator, null, h(CheckIcon, { className: "size-4" }))
    ),
    h(SelectPrimitive.ItemText, null, children)
  );
}
function SelectSeparator({
  className,
  ...props
}) {
  return h(
    SelectPrimitive.Separator,
    {
      "data-slot": "select-separator",
      className: cn("pointer-events-none -mx-1 my-1 h-px bg-border", className),
      ...props
    }
  );
}
function SelectScrollUpButton({
  className,
  ...props
}) {
  return h(
    SelectPrimitive.ScrollUpButton,
    {
      "data-slot": "select-scroll-up-button",
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      ),
      ...props
    },
    h(ChevronUpIcon, { className: "size-4" })
  );
}
function SelectScrollDownButton({
  className,
  ...props
}) {
  return h(
    SelectPrimitive.ScrollDownButton,
    {
      "data-slot": "select-scroll-down-button",
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      ),
      ...props
    },
    h(ChevronDownIcon, { className: "size-4" })
  );
}

// ---- separator ----
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return h(
    SeparatorPrimitive.Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}

// ---- skeleton ----
function Skeleton({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("animate-pulse rounded-md bg-accent", className),
      ...props
    }
  );
}

// ---- slider ----
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}) {
  // nama aksesibel milik Thumb (role=slider), bukan Root
  const _values = React.useMemo(
    () => Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max],
    [value, defaultValue, min, max]
  );
  return h(
    SliderPrimitive.Root,
    {
      "data-slot": "slider",
      defaultValue,
      value,
      min,
      max,
      className: cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      ),
      ...props
    },
    h(
      SliderPrimitive.Track,
      {
        "data-slot": "slider-track",
        className: cn(
          "relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
        )
      },
      h(
        SliderPrimitive.Range,
        {
          "data-slot": "slider-range",
          className: cn(
            "absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          )
        }
      )
    ),
    Array.from({ length: _values.length }, (_, index) => h(
      SliderPrimitive.Thumb,
      {
        "data-slot": "slider-thumb",
        key: index,
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledby,
        className: "block size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
      }
    ))
  );
}

// ---- switch ----
function Switch({
  className,
  size = "default",
  ...props
}) {
  return h(
    SwitchPrimitive.Root,
    {
      "data-slot": "switch",
      "data-size": size,
      className: cn(
        "peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",
        className
      ),
      ...props
    },
    h(
      SwitchPrimitive.Thumb,
      {
        "data-slot": "switch-thumb",
        className: cn(
          "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground"
        )
      }
    )
  );
}

// ---- table ----
function Table({ className, ...props }) {
  return h(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto"
    },
    h(
      "table",
      {
        "data-slot": "table",
        className: cn("w-full caption-bottom text-sm", className),
        ...props
      }
    )
  );
}
function TableHeader({ className, ...props }) {
  return h(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return h(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableFooter({ className, ...props }) {
  return h(
    "tfoot",
    {
      "data-slot": "table-footer",
      className: cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      ),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return h(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return h(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return h(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCaption({
  className,
  ...props
}) {
  return h(
    "caption",
    {
      "data-slot": "table-caption",
      className: cn("mt-4 text-sm text-muted-foreground", className),
      ...props
    }
  );
}

// ---- tabs ----
function Tabs({
  className,
  orientation = "horizontal",
  ...props
}) {
  return h(
    TabsPrimitive.Root,
    {
      "data-slot": "tabs",
      "data-orientation": orientation,
      orientation,
      className: cn(
        "group/tabs flex gap-2 data-[orientation=horizontal]:flex-col",
        className
      ),
      ...props
    }
  );
}
const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function TabsList({
  className,
  variant = "default",
  ...props
}) {
  return h(
    TabsPrimitive.List,
    {
      "data-slot": "tabs-list",
      "data-variant": variant,
      className: cn(tabsListVariants({ variant }), className),
      ...props
    }
  );
}
function TabsTrigger({
  className,
  ...props
}) {
  return h(
    TabsPrimitive.Trigger,
    {
      "data-slot": "tabs-trigger",
      className: cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent",
        "data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",
        className
      ),
      ...props
    }
  );
}
function TabsContent({
  className,
  ...props
}) {
  return h(
    TabsPrimitive.Content,
    {
      "data-slot": "tabs-content",
      className: cn("flex-1 outline-none", className),
      ...props
    }
  );
}

// ---- textarea ----
function Textarea({ className, ...props }) {
  return h(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className
      ),
      ...props
    }
  );
}

// ---- toggle ----
const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none hover:bg-muted hover:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground"
      },
      size: {
        default: "h-9 min-w-9 px-2",
        sm: "h-8 min-w-8 px-1.5",
        lg: "h-10 min-w-10 px-2.5"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Toggle({
  className,
  variant,
  size,
  ...props
}) {
  return h(
    TogglePrimitive.Root,
    {
      "data-slot": "toggle",
      className: cn(toggleVariants({ variant, size, className })),
      ...props
    }
  );
}

// ---- toggle-group ----
const ToggleGroupContext = React.createContext({
  size: "default",
  variant: "default",
  spacing: 0
});
function ToggleGroup({
  className,
  variant,
  size,
  spacing = 0,
  children,
  ...props
}) {
  return h(
    ToggleGroupPrimitive.Root,
    {
      "data-slot": "toggle-group",
      "data-variant": variant,
      "data-size": size,
      "data-spacing": spacing,
      style: { "--gap": spacing },
      className: cn(
        "group/toggle-group flex w-fit items-center gap-[--spacing(var(--gap))] rounded-md data-[spacing=default]:data-[variant=outline]:shadow-xs",
        className
      ),
      ...props
    },
    h(ToggleGroupContext.Provider, { value: { variant, size, spacing } }, children)
  );
}
function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}) {
  const context = React.useContext(ToggleGroupContext);
  return h(
    ToggleGroupPrimitive.Item,
    {
      "data-slot": "toggle-group-item",
      "data-variant": context.variant || variant,
      "data-size": context.size || size,
      "data-spacing": context.spacing,
      className: cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size
        }),
        "w-auto min-w-0 shrink-0 px-3 focus:z-10 focus-visible:z-10",
        "data-[spacing=0]:rounded-none data-[spacing=0]:shadow-none data-[spacing=0]:first:rounded-l-md data-[spacing=0]:last:rounded-r-md data-[spacing=0]:data-[variant=outline]:border-l-0 data-[spacing=0]:data-[variant=outline]:first:border-l",
        className
      ),
      ...props
    },
    children
  );
}

// ---- tooltip ----
function TooltipProvider({
  delayDuration = 0,
  ...props
}) {
  return h(
    TooltipPrimitive.Provider,
    {
      "data-slot": "tooltip-provider",
      delayDuration,
      ...props
    }
  );
}
function Tooltip({
  ...props
}) {
  return h(TooltipPrimitive.Root, { "data-slot": "tooltip", ...props });
}
function TooltipTrigger({
  ...props
}) {
  return h(TooltipPrimitive.Trigger, { "data-slot": "tooltip-trigger", ...props });
}
function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}) {
  return h(TooltipPrimitive.Portal, { container: useOverlayHost() }, h(
    TooltipPrimitive.Content,
    {
      "data-slot": "tooltip-content",
      collisionPadding: 8,
      sideOffset,
      className: cn(
        "z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        className
      ),
      ...props
    },
    children,
    h(TooltipPrimitive.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" })
  ));
}


// =====================================================================
// Bagian tulisan tangan (bukan salinan shadcn): modal <dialog> asli,
// Sonner, Combobox, DatePicker, dan pola aplikasi.
// =====================================================================
export const html = htm.bind(h);
export { React, createRoot, flushSync, cva, toast, DayPicker, Slot };

/** Muat ikon lucide tambahan (satu permintaan, hanya nama yang diminta). Pakai: const {Heart} = await loadIcons(["Heart"]). */
export const loadIcons = (names) =>
  import(`https://esm.sh/lucide-react@1.88.0?external=react&exports=${[...new Set(names)].sort().join(",")}`);


// cmdk memanggil scrollIntoView saat item pertama dipasang; di halaman itu menggulir seluruh halaman. Gulir hanya daftarnya.
if (typeof Element !== "undefined" && !Element.prototype.__kitSiv) {
  const siv = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (a) {
    const list = this.closest?.("[cmdk-list]");
    if (!list) return siv.call(this, a);
    const r = this.getBoundingClientRect(), l = list.getBoundingClientRect();
    if (r.top < l.top) list.scrollTop -= l.top - r.top; else if (r.bottom > l.bottom) list.scrollTop += r.bottom - l.bottom;
  };
  Element.prototype.__kitSiv = true;
}

// ---------- pelacak pemicu terakhir (untuk fokus kembali) ----------
let lastTrigger = null;
if (typeof document !== "undefined") {
  const SKIP = "[role^=menu],[role=option],[role=listbox],[data-radix-popper-content-wrapper],[cmdk-root],[data-wf-panel]";
  const note = (e) => {
    const el = e.target?.closest?.("button,a[href],[role=button],input,textarea,[tabindex]");
    if (el && !el.closest(SKIP)) lastTrigger = el;
  };
  document.addEventListener("pointerdown", note, true);
  document.addEventListener("focusin", note, true);
}

// ---------- modal asli: Dialog / AlertDialog / Sheet ----------
const ModalCtx = React.createContext(null);
const EXIT_MS = { dialog: 200, sheet: 300 };

function ModalRoot({ open: openProp, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = React.useState(defaultOpen);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : inner;
  const triggerRef = React.useRef(null);
  const id = React.useId();
  const setOpen = React.useCallback((v) => {
    if (!controlled) setInner(v);
    onOpenChange?.(v);
  }, [controlled, onOpenChange]);
  return h(ModalCtx.Provider, { value: { open, setOpen, triggerRef, id } }, children);
}
const Dialog = ModalRoot;
const Sheet = ModalRoot;
const AlertDialog = ModalRoot;

function useModal() {
  const m = React.useContext(ModalCtx);
  if (!m) throw new Error("Komponen modal dipakai di luar Dialog/Sheet/AlertDialog");
  return m;
}

function ModalTrigger({ slot, asChild, onClick, ...props }) {
  const m = useModal();
  const Comp = asChild ? Slot.Root : "button";
  return h(Comp, {
    type: asChild ? undefined : "button",
    "data-slot": slot,
    "aria-haspopup": "dialog",
    "aria-expanded": m.open,
    "data-state": m.open ? "open" : "closed",
    ...props,
    onClick: (e) => {
      onClick?.(e);
      if (!e.defaultPrevented) { m.triggerRef.current = e.currentTarget; m.setOpen(true); }
    },
  });
}

function ModalClose({ slot, asChild, onClick, ...props }) {
  const m = useModal();
  const Comp = asChild ? Slot.Root : "button";
  return h(Comp, {
    type: asChild ? undefined : "button",
    "data-slot": slot,
    ...props,
    onClick: (e) => { onClick?.(e); if (!e.defaultPrevented) m.setOpen(false); },
  });
}

/** Panel <dialog>: showModal(), Esc, klik latar, animasi keluar, fokus kembali ke pemicu persis. */
function ModalPanel({ slot, kind, role, dismissOnBackdrop = true, className, children, ...props }) {
  const m = useModal();
  const ref = React.useRef(null);
  const [host, setHost] = React.useState(undefined);
  const returnRef = React.useRef(null);
  const [mounted, setMounted] = React.useState(m.open);
  const exitMs = EXIT_MS[kind === "sheet" ? "sheet" : "dialog"];

  React.useEffect(() => {
    if (m.open) {
      const t = m.triggerRef.current;
      returnRef.current = (t && t.isConnected && t) || (lastTrigger && lastTrigger.isConnected && lastTrigger) || document.activeElement;
      setMounted(true);
      return;
    }
    if (!mounted) return;
    const timer = setTimeout(() => {
      const d = ref.current;
      if (d?.open) d.close();
      setMounted(false);
      const r = returnRef.current;
      if (r && r.isConnected) r.focus({ preventScroll: true });
      m.triggerRef.current = null;
    }, exitMs);
    return () => clearTimeout(timer);
  }, [m.open, mounted]);

  React.useLayoutEffect(() => {
    const d = ref.current;
    if (m.open && mounted && d && !d.open) { d.showModal(); raiseToaster(); }
  }, [m.open, mounted]);

  if (!mounted) return null;
  const state = m.open ? "open" : "closed";
  return h("dialog", {
    ref: (el) => { ref.current = el; if (el && el !== host) setHost(el); },
    role,
    "data-slot": slot,
    "data-state": state,
    "aria-labelledby": `${m.id}-title`,
    "aria-describedby": `${m.id}-desc`,
    className: cn("kit-modal text-foreground", className),
    onCancel: (e) => { e.preventDefault(); m.setOpen(false); },
    onClose: () => { if (m.open) m.setOpen(false); },
    onClick: (e) => {
      if (!dismissOnBackdrop || e.target !== ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const out = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (out) m.setOpen(false);
    },
    ...props,
  }, h(OverlayHostCtx.Provider, { value: host }, children));
}

const CLOSE_X = "absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

// Dialog
const DialogTrigger = (p) => h(ModalTrigger, { slot: "dialog-trigger", ...p });
const DialogClose = (p) => h(ModalClose, { slot: "dialog-close", ...p });
function DialogContent({ className, children, showCloseButton = true, ...props }) {
  return h(ModalPanel, {
    slot: "dialog-content", kind: "dialog",
    className: cn("m-auto h-fit max-h-[94dvh] w-full max-w-[calc(100%-2rem)] gap-4 overflow-y-auto overscroll-contain rounded-lg border bg-background p-6 shadow-lg open:grid sm:max-w-lg", className),
    ...props,
  }, children, showCloseButton && h(ModalClose, { slot: "dialog-close", className: CLOSE_X, "data-aksi": "Menutup dialog" }, h(XIcon, null), h("span", { className: "sr-only" }, "Tutup")));
}
function DialogHeader({ className, ...props }) {
  return h("div", { "data-slot": "dialog-header", className: cn("flex flex-col gap-2 text-center sm:text-left", className), ...props });
}
function DialogFooter({ className, showCloseButton = false, children, ...props }) {
  return h("div", { "data-slot": "dialog-footer", className: cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className), ...props },
    children,
    showCloseButton && h(ModalClose, { slot: "dialog-close", asChild: true }, h(Button, { variant: "outline", "data-aksi": "Menutup dialog" }, "Tutup")));
}
function DialogTitle({ className, ...props }) {
  const m = useModal();
  return h("h2", { id: `${m.id}-title`, "data-slot": "dialog-title", className: cn("text-lg leading-none font-semibold", className), ...props });
}
function DialogDescription({ className, ...props }) {
  const m = useModal();
  return h("p", { id: `${m.id}-desc`, "data-slot": "dialog-description", className: cn("text-sm text-muted-foreground", className), ...props });
}

// AlertDialog
const AlertDialogTrigger = (p) => h(ModalTrigger, { slot: "alert-dialog-trigger", ...p });
function AlertDialogContent({ className, children, ...props }) {
  return h(ModalPanel, {
    slot: "alert-dialog-content", kind: "dialog", role: "alertdialog", dismissOnBackdrop: false,
    className: cn("m-auto h-fit max-h-[94dvh] w-full max-w-[calc(100%-2rem)] gap-4 overflow-y-auto overscroll-contain rounded-lg border bg-background p-6 shadow-lg open:grid sm:max-w-lg", className),
    ...props,
  }, children);
}
function AlertDialogHeader({ className, ...props }) {
  return h("div", { "data-slot": "alert-dialog-header", className: cn("flex flex-col gap-2 text-center sm:text-left", className), ...props });
}
function AlertDialogFooter({ className, ...props }) {
  return h("div", { "data-slot": "alert-dialog-footer", className: cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className), ...props });
}
function AlertDialogTitle({ className, ...props }) {
  const m = useModal();
  return h("h2", { id: `${m.id}-title`, "data-slot": "alert-dialog-title", className: cn("text-lg font-semibold", className), ...props });
}
function AlertDialogDescription({ className, ...props }) {
  const m = useModal();
  return h("p", { id: `${m.id}-desc`, "data-slot": "alert-dialog-description", className: cn("text-sm text-muted-foreground", className), ...props });
}
function AlertDialogAction({ className, variant, size, ...props }) {
  return h(ModalClose, { asChild: true, slot: "alert-dialog-action" },
    h(Button, { variant, size, className, "data-slot": "alert-dialog-action", ...props }));
}
function AlertDialogCancel({ className, variant = "outline", size, ...props }) {
  return h(ModalClose, { asChild: true, slot: "alert-dialog-cancel" },
    h(Button, { variant, size, className, "data-slot": "alert-dialog-cancel", ...props }));
}

// Sheet
const SHEET_SIDES = {
  right: "inset-y-0 right-0 left-auto m-0 ml-auto h-full max-h-none w-3/4 max-w-none border-l sm:max-w-sm",
  left: "inset-y-0 left-0 right-auto m-0 mr-auto h-full max-h-none w-3/4 max-w-none border-r sm:max-w-sm",
  top: "inset-x-0 top-0 bottom-auto m-0 mb-auto h-auto max-h-[94dvh] w-full max-w-none border-b",
  bottom: "inset-x-0 bottom-0 top-auto m-0 mt-auto h-auto max-h-[94dvh] w-full max-w-none rounded-t-xl border-t",
};
const SheetTrigger = (p) => h(ModalTrigger, { slot: "sheet-trigger", ...p });
const SheetClose = (p) => h(ModalClose, { slot: "sheet-close", ...p });
function SheetContent({ className, children, side = "right", showCloseButton = true, ...props }) {
  return h(ModalPanel, {
    slot: "sheet-content", kind: "sheet", "data-side": side,
    className: cn("fixed flex-col gap-4 overflow-y-auto overscroll-contain border-border bg-background p-0 shadow-lg open:flex", SHEET_SIDES[side], className),
    ...props,
  }, children, showCloseButton && h(ModalClose, { slot: "sheet-close", className: cn(CLOSE_X, "top-3 right-3"), "data-aksi": "Menutup panel samping" }, h(XIcon, null), h("span", { className: "sr-only" }, "Tutup")));
}
function SheetHeader({ className, ...props }) {
  return h("div", { "data-slot": "sheet-header", className: cn("flex flex-col gap-1.5 p-4", className), ...props });
}
function SheetFooter({ className, ...props }) {
  return h("div", { "data-slot": "sheet-footer", className: cn("mt-auto flex flex-col gap-2 p-4", className), ...props });
}
function SheetTitle({ className, ...props }) {
  const m = useModal();
  return h("h2", { id: `${m.id}-title`, "data-slot": "sheet-title", className: cn("font-semibold text-foreground", className), ...props });
}
function SheetDescription({ className, ...props }) {
  const m = useModal();
  return h("p", { id: `${m.id}-desc`, "data-slot": "sheet-description", className: cn("text-sm text-muted-foreground", className), ...props });
}

// ---------- Sonner ----------
/** Naikkan wadah toast ke top layer (popover) supaya tampil di atas modal <dialog>. */
export function raiseToaster() {
  const sec = document.querySelector("section[aria-label^=Notifikasi]");
  if (!sec || !sec.showPopover) return;
  try {
    sec.setAttribute("popover", "manual");
    if (sec.matches(":popover-open")) sec.hidePopover();
    sec.showPopover();
  } catch (e) { /* peramban lama */ }
}
function Toaster({ ...props }) {
  const readTheme = () => (document.documentElement.classList.contains("dark") ? "dark" : "light");
  const [theme, setTheme] = React.useState(readTheme);
  React.useEffect(() => {
    const mo = new MutationObserver(() => setTheme(readTheme()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  React.useEffect(() => { raiseToaster(); }, []);
  return h(React.Fragment, null,
    h("span", { "data-slot": "sonner", hidden: true }),
    h(Sonner, {
      theme,
      containerAriaLabel: "Notifikasi",
      className: "toaster group",
      icons: {
        success: h(CircleCheckIcon, { className: "size-4" }),
        info: h(InfoIcon, { className: "size-4" }),
        warning: h(TriangleAlertIcon, { className: "size-4" }),
        error: h(OctagonXIcon, { className: "size-4" }),
        loading: h(Loader2Icon, { className: "size-4 animate-spin" }),
      },
      style: { "--normal-bg": "var(--popover)", "--normal-text": "var(--popover-foreground)", "--normal-border": "var(--border)", "--border-radius": "var(--radius)" },
      ...props,
    }));
}

// ---------- Combobox (Popover + Command), untuk > 5 pilihan ----------
function Combobox({ options, value, onValueChange, placeholder = "Pilih…", searchPlaceholder = "Cari…", emptyText = "Tidak ada yang cocok", className, contentClassName, disabled, "aria-label": ariaLabel, id, ...rest }) {
  const [open, setOpen] = React.useState(false);
  const cur = options.find((o) => o.value === value);
  const label = ariaLabel || placeholder;
  return html`<${Popover} open=${open} onOpenChange=${setOpen}>
    <${PopoverTrigger} asChild>
      <${Button} id=${id} data-slot="combobox" variant="outline" role="combobox" aria-expanded=${open} aria-label=${ariaLabel || (id ? undefined : placeholder)} ...${rest} disabled=${disabled}
        data-aksi=${`Membuka daftar pilihan ${label}`}
        className=${cn("w-full justify-between font-normal sm:w-[200px]", !cur && "text-muted-foreground", className)}>
        <span className="truncate">${cur ? cur.label : placeholder}</span>
        <${ChevronsUpDownIcon} className="opacity-50" />
      <//>
    <//>
    <${PopoverContent} data-slot="combobox-content" align="start" className=${cn("w-(--radix-popover-trigger-width) min-w-[200px] p-0", contentClassName)}>
      <${Command}>
        <${CommandInput} placeholder=${searchPlaceholder} autoFocus />
        <${CommandList} className="max-h-[min(300px,var(--radix-popover-content-available-height,300px))]">
          <${CommandEmpty}>${emptyText}<//>
          <${CommandGroup}>
            ${options.map((o) => html`<${CommandItem} key=${o.value} value=${o.label} disabled=${o.disabled} onSelect=${() => { onValueChange?.(o.value === value ? "" : o.value); setOpen(false); }} data-aksi=${`Memilih ${o.label}`}>
              ${o.label}
              <${CheckIcon} className=${cn("ml-auto", value === o.value ? "opacity-100" : "opacity-0")} />
            <//>`)}
          <//>
        <//>
      <//>
    <//>
  <//>`;
}

// ---------- DatePicker (Popover + Calendar), satu tanggal atau rentang ----------
const fmtTanggal = (d) => d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
function DatePicker({ value, onChange, mode = "single", placeholder = "Pilih tanggal", className, "aria-label": ariaLabel, disabled, ...rest }) {
  const [open, setOpen] = React.useState(false);
  const range = mode === "range";
  const text = range
    ? (value?.from ? (value.to ? `${fmtTanggal(value.from)} – ${fmtTanggal(value.to)}` : fmtTanggal(value.from)) : "")
    : (value ? fmtTanggal(value) : "");
  const wide = typeof matchMedia === "function" && matchMedia("(min-width:768px)").matches;
  return html`<${Popover} open=${open} onOpenChange=${setOpen}>
    <${PopoverTrigger} asChild>
      <${Button} ...${rest} data-slot="date-picker" variant="outline" disabled=${disabled} aria-label=${ariaLabel || placeholder}
        data-aksi=${`Membuka kalender ${ariaLabel || placeholder}`}
        className=${cn("w-full justify-start font-normal sm:w-auto sm:min-w-[200px]", !text && "text-muted-foreground", className)}>
        <${CalendarIcon} />
        <span className="truncate">${text || placeholder}</span>
      <//>
    <//>
    <${PopoverContent} data-slot="date-picker-content" align="start" className="w-auto p-0">
      <${Calendar} mode=${mode} selected=${value} onSelect=${(v) => { onChange?.(v); if (!range && v) setOpen(false); }}
        locale=${idLocale} numberOfMonths=${range && wide ? 2 : 1} />
      <div className="flex justify-end border-t p-2">
        <${Button} variant="ghost" size="sm" data-aksi="Menghapus pilihan tanggal" onClick=${() => { onChange?.(undefined); }}>Hapus pilihan<//>
      </div>
    <//>
  <//>`;
}

// ---------- StatusBadge: warna + ikon + teks dari satu peta ----------
const TONES = Object.fromEntries(["success", "warning", "danger", "info", "accent"].map((k) => [k,
  `border-[var(--status-${k}-border)] bg-[var(--status-${k}-bg)] text-[var(--status-${k}-fg)]`]));
TONES.neutral = "border-border bg-secondary text-secondary-foreground";
/** map: { kunci: { label, tone, Icon } }. Status berbeda di satu halaman wajib beda ikon. */
function StatusBadge({ status, map, className, ...props }) {
  const s = map?.[status] || { label: String(status), tone: "neutral", Icon: CircleIcon };
  const I = s.Icon || CircleIcon;
  return h("span", {
    "data-slot": "status-badge", "data-variant": s.tone || "neutral", "data-status": status,
    className: cn("inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap [&>svg]:size-3", TONES[s.tone] || TONES.neutral, className),
    ...props,
  }, h(I, { "aria-hidden": true }), s.label);
}

// ---------- PasswordInput ----------
function PasswordInput({ className, id, ...props }) {
  const auto = React.useId();
  const inputId = id || `pw-${auto}`;
  const [show, setShow] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const f = ref.current?.form;
    if (!f) return;
    const hide = () => setShow(false);
    f.addEventListener("submit", hide);
    return () => f.removeEventListener("submit", hide);
  }, []);
  return h("div", { "data-slot": "password-input", className: "relative" },
    h(Input, { ref, id: inputId, type: show ? "text" : "password", className: cn("pr-11 [&::-ms-reveal]:hidden", className), ...props }),
    h("button", {
      type: "button", "data-slot": "password-input-toggle", "aria-controls": inputId,
      "aria-label": show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi",
      "data-aksi": "Menampilkan atau menyembunyikan isi kata sandi",
      className: "absolute top-1/2 right-0 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
      onClick: () => setShow((v) => !v),
    }, show ? h(EyeOffIcon, { className: "size-4" }) : h(EyeIcon, { className: "size-4" })));
}

// ---------- ThemeToggle ----------
function ThemeToggle({ storageKey = "theme", className }) {
  const [dark, setDark] = React.useState(() => document.documentElement.classList.contains("dark"));
  const busy = React.useRef(false);
  const toggle = () => {
    if (busy.current) return;
    busy.current = true;
    const next = !document.documentElement.classList.contains("dark");
    let done = false;
    const apply = () => {
      if (done) return;
      done = true;
      const c = document.documentElement.classList;
      c.toggle("dark", next); c.toggle("light", !next);
      try { localStorage.setItem(storageKey, next ? "dark" : "light"); } catch (e) { /* mode privat */ }
      setDark(next);
    };
    const root = document.documentElement;
    root.classList.add("theme-switching");
    const finish = () => { busy.current = false; setTimeout(() => root.classList.remove("theme-switching"), 50); };
    if (document.startViewTransition) {
      try { const vt = document.startViewTransition(apply); vt.finished.then(finish, finish); } catch (e) { apply(); finish(); }
      setTimeout(() => { apply(); finish(); }, 400); // cadangan bila transisi macet
    } else { apply(); setTimeout(finish, 300); }
  };
  return h(Button, { "data-slot": "theme-toggle", variant: "ghost", size: "icon", className, "aria-label": dark ? "Ganti ke tema terang" : "Ganti ke tema gelap", "data-aksi": "Mengganti tema terang atau gelap", onClick: toggle },
    dark ? h(SunIcon, null) : h(MoonIcon, null));
}

// ---------- SiteHeader (#49 A, 7 Des 2026) ----------
// Kop baku semua landing: pola RakPintar/SMKN 8. Beda antar landing hanya lewat token tema, bukan bentuk.
// shortcut: WireframeToggle dimuat lazy (wireframe.js mengimpor kit.js, jadi tidak bisa diimpor statis); sampai terpasang tombolnya belum ada.
function SiteHeader({ brand, sub, logo, nav = [], cta, extra, themeKey = "theme", width = "max-w-6xl", className }) {
  const [hidden, setHidden] = React.useState(false);
  const [WF, setWF] = React.useState(null);
  const [hash, setHash] = React.useState(() => location.hash);
  React.useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => { const y = window.scrollY; if (y > last && y > 80) setHidden(true); else if (y < last) setHidden(false); last = y; };
    const onHash = () => setHash(location.hash);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHash);
    import("./wireframe.js").then((m) => setWF(() => m.WireframeToggle));
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("hashchange", onHash); };
  }, []);
  const cur = (href) => (href && href === hash ? "page" : undefined);
  const ctaBtn = (extraCls, wrap) => {
    if (!cta) return null;
    const kids = [cta.icon && h(cta.icon, { key: "i", "aria-hidden": true }), cta.label];
    const props = { className: extraCls, "data-aksi": cta.aksi || `Membuka ${cta.label}` };
    const btn = cta.href
      ? h(Button, { asChild: true, ...props }, h("a", { href: cta.href }, ...kids))
      : h(Button, { ...props, onClick: cta.onClick }, ...kids);
    return wrap ? h(SheetClose, { asChild: true }, btn) : btn;
  };
  const link = "rounded-md px-3 py-2 text-sm hover:bg-accent aria-[current=page]:bg-accent aria-[current=page]:font-medium";
  return h("header", {
    "data-slot": "site-header",
    className: cn("sticky top-0 z-40 h-16 border-b bg-background/90 backdrop-blur transition-transform duration-200", hidden && "-translate-y-full", className),
    onFocusCapture: () => setHidden(false),
  },
    h("div", { className: cn("mx-auto flex h-16 items-center gap-4 px-4", width) },
      h("a", { href: "#", className: "flex min-w-0 items-center gap-2 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50", "data-aksi": "Menggulir ke bagian atas halaman" },
        logo && h("span", { className: "flex shrink-0 items-center text-primary [&>svg]:size-7" }, logo),
        h("span", { className: "flex min-w-0 flex-col leading-tight" },
          h("span", { className: "truncate font-semibold" }, brand),
          sub && h("span", { className: "hidden truncate text-xs text-muted-foreground lg:block" }, sub))),
      h(NavigationMenu, { className: "max-md:hidden", "aria-label": "Menu utama" },
        h(NavigationMenuList, null, nav.map((n) => h(NavigationMenuItem, { key: n.label },
          n.items
            ? [h(NavigationMenuTrigger, { key: "t", "data-aksi": `Membuka submenu ${n.label}` }, n.label),
               h(NavigationMenuContent, { key: "c" }, h("ul", { className: "grid w-[260px] gap-1 p-1" }, n.items.map((s) => h("li", { key: s.label },
                 h(NavigationMenuLink, { href: s.href, "aria-current": cur(s.href), "data-aksi": `Menuju ${s.label}` }, s.label)))))]
            : h(NavigationMenuLink, { href: n.href, className: navigationMenuTriggerStyle(), "aria-current": cur(n.href), "data-aksi": `Menuju ${n.label}` }, n.label))))),
      h("div", { className: "ml-auto flex items-center gap-2" },
        extra,
        WF && h(WF, { className: "h-9 w-9 min-w-9 px-0 [&>span]:sr-only" }),
        h(ThemeToggle, { storageKey: themeKey }),
        ctaBtn("max-md:hidden"),
        h(Sheet, null,
          h(SheetTrigger, { asChild: true }, h(Button, { variant: "outline", size: "icon", className: "md:hidden", "aria-label": "Buka menu", "data-aksi": "Membuka menu samping" },
            h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", "aria-hidden": true }, h("path", { d: "M4 6h16M4 12h16M4 18h16" })))),
          h(SheetContent, { side: "right" },
            h(SheetHeader, null, h(SheetTitle, null, brand), h(SheetDescription, null, sub || "Menu utama")),
            h("nav", { "aria-label": "Menu utama", className: "flex flex-col gap-1 px-4" }, nav.map((n) => n.items
              ? h("div", { key: n.label, className: "flex flex-col gap-1" }, h("span", { className: "px-3 pt-2 text-xs font-medium text-muted-foreground" }, n.label),
                  n.items.map((s) => h(SheetClose, { key: s.label, asChild: true }, h("a", { href: s.href, className: link, "aria-current": cur(s.href), "data-aksi": `Menuju ${s.label}` }, s.label))))
              : h(SheetClose, { key: n.label, asChild: true }, h("a", { href: n.href, className: link, "aria-current": cur(n.href), "data-aksi": `Menuju ${n.label}` }, n.label)))),
            cta && h(SheetFooter, null, ctaBtn("w-full", true)))))));
}

// ---------- EmptyState & StatCard ----------
function EmptyState({ Icon = InboxIcon, title, description, action, className }) {
  return h("div", { "data-slot": "empty-state", className: cn("flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-8 text-center", className) },
    h("div", { className: "flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground" }, h(Icon, { className: "size-5", "aria-hidden": true })),
    h("p", { className: "font-medium" }, title),
    description && h("p", { className: "max-w-sm text-sm text-muted-foreground" }, description),
    action);
}
function StatCard({ label, value, delta, Icon, tone = "neutral", className }) {
  return h("div", { "data-slot": "stat-card", "data-variant": tone, className: cn("flex flex-col gap-2 rounded-xl border bg-card p-4 text-card-foreground", className) },
    h("div", { className: "flex items-center justify-between gap-2 text-sm text-muted-foreground" }, h("span", null, label), Icon && h(Icon, { className: "size-4", "aria-hidden": true })),
    h("div", { className: "text-2xl font-semibold tabular-nums" }, value),
    delta && h("div", { className: "text-xs text-muted-foreground" }, delta));
}

// ---------- DataTable ----------
export function useDataRows(initial) {
  const [rows, setRows] = React.useState(initial);
  return {
    rows,
    add: (r) => setRows((p) => [r, ...p]),
    archive: (ids) => setRows((p) => p.map((r) => (ids.includes(r.id) ? { ...r, archived: true } : r))),
    restore: (ids) => setRows((p) => p.map((r) => (ids.includes(r.id) ? { ...r, archived: false } : r))),
    remove: (ids) => setRows((p) => p.filter((r) => !ids.includes(r.id))),
  };
}

function pageList(cur, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const s = new Set([1, total, cur, cur - 1, cur + 1]);
  const a = [...s].filter((n) => n >= 1 && n <= total).sort((x, y) => x - y);
  const out = [];
  a.forEach((n, i) => { if (i && n - a[i - 1] > 1) out.push("…" + n); out.push(n); });
  return out;
}

/**
 * columns: [{ key, header, width: "30%", cell?: (row)=>node, className? }]
 * rows: [{ id, archived?, ... }]  (pakai useDataRows)
 * statusMap + statusKey: peta untuk StatusBadge dan filter status.
 */
function DataTable({ columns, rows, statusMap, statusKey = "status", rowLabel = (r) => String(r.id), pageSize = 5, loadMs = 800, searchKeys, searchPlaceholder = "Cari…", extraFilter, toolbar, onArchive, onRestore, onDelete, onExport, onOpenRow, itemName = "data", countText, className }) {
  const [tab, setTab] = React.useState("aktif");
  const [q, setQ] = React.useState("");
  const [st, setSt] = React.useState("semua");
  const [page, setPage] = React.useState(1);
  const [sel, setSel] = React.useState(() => new Set());
  const [loading, setLoading] = React.useState(loadMs > 0);
  const [confirm, setConfirm] = React.useState(null);
  React.useEffect(() => { if (!loadMs) return; const t = setTimeout(() => setLoading(false), loadMs); return () => clearTimeout(t); }, []);

  const keys = searchKeys || columns.map((c) => c.key);
  const visible = React.useMemo(() => rows
    .filter((r) => (tab === "arsip") === !!r.archived)
    .filter((r) => st === "semua" || r[statusKey] === st)
    .filter((r) => !q || keys.some((k) => String(r[k] ?? "").toLowerCase().includes(q.toLowerCase())))
    .filter((r) => !extraFilter || extraFilter(r)), [rows, tab, st, q, extraFilter]);
  const pages = Math.max(1, Math.ceil(visible.length / pageSize));
  const cur = Math.min(page, pages);
  const slice = visible.slice((cur - 1) * pageSize, cur * pageSize);
  const selIds = visible.filter((r) => sel.has(r.id)).map((r) => r.id);
  const allOnPage = slice.length > 0 && slice.every((r) => sel.has(r.id));
  const someOnPage = slice.some((r) => sel.has(r.id));
  const nAktif = rows.filter((r) => !r.archived).length;
  const nArsip = rows.length - nAktif;

  const toggleRow = (id, v) => setSel((p) => { const n = new Set(p); v ? n.add(id) : n.delete(id); return n; });
  const toggleAll = (v) => setSel((p) => { const n = new Set(p); slice.forEach((r) => (v ? n.add(r.id) : n.delete(r.id))); return n; });
  const clearSel = () => setSel(new Set());
  const doArchive = (ids) => { onArchive?.(ids); clearSel(); toast.success(`${ids.length} ${itemName} dipindah ke Arsip`); };
  const doRestore = (ids) => { onRestore?.(ids); clearSel(); toast.success(`${ids.length} ${itemName} dipulihkan`); };
  const doExport = (ids) => { onExport ? onExport(ids) : toast.success(`${ids.length} ${itemName} diekspor (contoh, tanpa berkas)`); };
  const doDelete = () => { const ids = confirm; setConfirm(null); onDelete?.(ids); clearSel(); toast.success(`${ids.length} ${itemName} dihapus permanen`); };
  const reset = () => { setQ(""); setSt("semua"); setPage(1); };

  const statusOptions = statusMap ? [{ value: "semua", label: "Semua status" }, ...Object.entries(statusMap).map(([value, s]) => ({ value, label: s.label }))] : null;
  const statusFilter = statusOptions && (statusOptions.length > 5
    ? h(Combobox, { options: statusOptions, value: st, onValueChange: (v) => { setSt(v || "semua"); setPage(1); }, placeholder: "Semua status", "aria-label": "Filter status", searchPlaceholder: "Cari status…" })
    : h(Select, { value: st, onValueChange: (v) => { setSt(v); setPage(1); } },
      h(SelectTrigger, { className: "w-full sm:w-[170px]", "aria-label": "Filter status", "data-aksi": "Membuka pilihan filter status" }, h(SelectValue, null)),
      h(SelectContent, null, statusOptions.map((o) => h(SelectItem, { key: o.value, value: o.value }, o.label)))));

  const colSpan = columns.length + 2;
  const startNo = (cur - 1) * pageSize;
  return html`<div data-slot="data-table" className=${cn("flex flex-col gap-3", className)} aria-busy=${loading}>
    <${Tabs} value=${tab} onValueChange=${(v) => { setTab(v); setPage(1); clearSel(); }}>
      <${TabsList}>
        <${TabsTrigger} value="aktif" data-aksi="Menampilkan data aktif">Aktif <span className="tabular-nums">(${nAktif})</span><//>
        <${TabsTrigger} value="arsip" data-aksi="Menampilkan data yang diarsipkan">Arsip <span className="tabular-nums">(${nArsip})</span><//>
      <//>
    <//>
    <div data-slot="data-table-toolbar" className="flex flex-wrap items-center gap-2">
      <div className="relative min-w-0 flex-1 basis-48">
        <${SearchIcon} className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <${Input} type="search" value=${q} onChange=${(e) => { setQ(e.target.value); setPage(1); }} placeholder=${searchPlaceholder} aria-label="Cari" className="pl-8" />
      </div>
      ${statusFilter}
      ${toolbar}
    </div>
    ${selIds.length > 0 && html`<div data-slot="data-table-bulkbar" role="region" aria-label="Aksi massal" className="flex flex-wrap items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm">
      <span className="font-medium tabular-nums">${selIds.length} dipilih</span>
      <div className="ml-auto flex flex-wrap gap-2">
        ${tab === "aktif" ? html`<${Button} size="sm" variant="outline" data-aksi="Memindahkan baris terpilih ke Arsip" onClick=${() => doArchive(selIds)}><${ArchiveIcon} />Arsipkan<//>`
      : html`<${Button} size="sm" variant="outline" data-aksi="Memulihkan baris terpilih dari Arsip" onClick=${() => doRestore(selIds)}><${ArchiveRestoreIcon} />Pulihkan<//>
          <${Button} size="sm" variant="destructive" data-aksi="Meminta konfirmasi hapus permanen baris terpilih" onClick=${() => setConfirm(selIds)}><${Trash2Icon} />Hapus permanen<//>`}
        <${Button} size="sm" variant="outline" data-aksi="Mengekspor baris terpilih" onClick=${() => doExport(selIds)}><${DownloadIcon} />Ekspor<//>
        <${Button} size="sm" variant="ghost" data-aksi="Membatalkan pilihan baris" onClick=${clearSel}>Batal pilih<//>
      </div>
    </div>`}
    <${Table} className="table-fixed">
      <colgroup>
        <col style=${{ width: "52px" }} />
        ${columns.map((c) => html`<col key=${c.key} style=${{ width: c.width }} />`)}
        <col style=${{ width: "56px" }} />
      </colgroup>
      <${TableHeader}>
        <${TableRow}>
          <${TableHead} className="w-[52px]">
            <div className="rowsel flex items-center justify-center"><${Checkbox} aria-label="Pilih semua baris di halaman ini" checked=${allOnPage ? true : someOnPage ? "indeterminate" : false} onCheckedChange=${(v) => toggleAll(v === true)} disabled=${loading || !slice.length} data-aksi="Memilih semua baris di halaman ini" /></div>
          <//>
          ${columns.map((c) => html`<${TableHead} key=${c.key}>${c.header}<//>`)}
          <${TableHead} className="text-right"><span className="sr-only">Aksi</span><//>
        <//>
      <//>
      <${TableBody}>
        ${loading
      ? Array.from({ length: Math.min(pageSize, 5) }, (_, i) => html`<${TableRow} key=${i} data-skeleton><${TableCell} colSpan=${colSpan}><${Skeleton} className="h-6 w-full" /><//><//>`)
      : slice.length === 0
        ? html`<${TableRow}><${TableCell} colSpan=${colSpan}>
              <${EmptyState} title=${tab === "arsip" ? "Arsip masih kosong" : `Tidak ada ${itemName} yang cocok`} description=${tab === "arsip" ? `${itemName} yang diarsipkan muncul di sini.` : "Coba kata kunci atau filter lain."}
                action=${(q || st !== "semua") && html`<${Button} size="sm" variant="outline" data-aksi="Mengatur ulang pencarian dan filter" onClick=${reset}>Atur ulang filter<//>`} />
            <//><//>`
        : slice.map((r, i) => html`<${TableRow} key=${r.id} data-selected=${sel.has(r.id) ? "" : undefined} data-state=${sel.has(r.id) ? "selected" : undefined}>
              <${TableCell} data-judul="Pilih">
                <div className="rowsel flex items-center justify-center gap-2">
                  <span className="nomor text-sm text-muted-foreground tabular-nums">${startNo + i + 1}</span>
                  <${Checkbox} aria-label=${`Pilih ${rowLabel(r)}`} checked=${sel.has(r.id)} onCheckedChange=${(v) => toggleRow(r.id, v === true)} data-aksi="Memilih baris ini" />
                </div>
              <//>
              ${columns.map((c) => html`<${TableCell} key=${c.key} data-judul=${c.header} className=${cn("truncate", c.className)}>
                ${c.cell ? c.cell(r) : c.key === statusKey && statusMap ? h(StatusBadge, { status: r[c.key], map: statusMap }) : r[c.key]}
              <//>`)}
              <${TableCell} data-judul="Aksi" className="text-right">
                <${DropdownMenu}>
                  <${DropdownMenuTrigger} asChild>
                    <${Button} variant="ghost" size="icon-sm" aria-label=${`Aksi untuk ${rowLabel(r)}`} data-aksi="Membuka menu aksi baris"><${MoreHorizontalIcon} /><//>
                  <//>
                  <${DropdownMenuContent} align="end">
                    <${DropdownMenuItem} data-aksi="Membuka laci detail baris" onSelect=${() => onOpenRow?.(r)}>Lihat detail<//>
                    <${DropdownMenuSeparator} />
                    ${r.archived
          ? html`<${DropdownMenuItem} data-aksi="Memulihkan baris dari Arsip" onSelect=${() => doRestore([r.id])}>Pulihkan<//>
                         <${DropdownMenuItem} variant="destructive" data-aksi="Meminta konfirmasi hapus permanen baris" onSelect=${() => setConfirm([r.id])}>Hapus permanen<//>`
          : html`<${DropdownMenuItem} data-aksi="Memindahkan baris ke Arsip" onSelect=${() => doArchive([r.id])}>Arsipkan<//>`}
                  <//>
                <//>
              <//>
            <//>`)}
      <//>
    <//>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="text-sm text-muted-foreground tabular-nums">${countText ? countText({ from: visible.length ? startNo + 1 : 0, to: startNo + slice.length, total: visible.length, tab }) : visible.length ? `Menampilkan ${startNo + 1}–${startNo + slice.length} dari ${visible.length}` : "0 data"}</p>
      <${Pagination} className="mx-0 w-auto">
        <${PaginationContent}>
          <${PaginationItem}><${PaginationPrevious} href="#" aria-disabled=${cur <= 1} data-aksi="Ke halaman sebelumnya" onClick=${(e) => { e.preventDefault(); setPage(Math.max(1, cur - 1)); }} /><//>
          ${pageList(cur, pages).map((n) => typeof n === "string"
        ? html`<${PaginationItem} key=${n}><${PaginationEllipsis} /><//>`
        : html`<${PaginationItem} key=${n}><${PaginationLink} href="#" isActive=${n === cur} data-aksi=${`Ke halaman ${n}`} onClick=${(e) => { e.preventDefault(); setPage(n); }}>${n}<//><//>`)}
          <${PaginationItem}><${PaginationNext} href="#" aria-disabled=${cur >= pages} data-aksi="Ke halaman berikutnya" onClick=${(e) => { e.preventDefault(); setPage(Math.min(pages, cur + 1)); }} /><//>
        <//>
      <//>
    </div>
    <${AlertDialog} open=${!!confirm} onOpenChange=${(v) => { if (!v) setConfirm(null); }}>
      <${AlertDialogContent}>
        <${AlertDialogHeader}>
          <${AlertDialogTitle}>Hapus permanen ${confirm?.length || 0} ${itemName}?<//>
          <${AlertDialogDescription}>Tindakan ini tidak bisa dibatalkan. Data hanya bisa dihapus permanen dari Arsip.<//>
        <//>
        <${AlertDialogFooter}>
          <${AlertDialogCancel} data-aksi="Membatalkan hapus permanen">Batal<//>
          <${AlertDialogAction} variant="destructive" data-aksi="Menghapus permanen data terpilih" onClick=${doDelete}>Hapus permanen<//>
        <//>
      <//>
    <//>
  </div>`;
}

// ---------- mountPage ----------
const GAGAL_MUAT = "Komponen halaman gagal dimuat dari jaringan. Muat ulang halaman.";
export function showLoadFailure() {
  if (document.querySelector("[data-kit-gagal]")) return;
  const p = document.createElement("p");
  p.setAttribute("role", "alert"); p.setAttribute("data-kit-gagal", "");
  p.textContent = GAGAL_MUAT;
  p.style.cssText = "position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:24px;text-align:center;background:#fff;color:#111;font:16px/1.5 system-ui,sans-serif";
  document.body.appendChild(p);
}

/** Render App, pasang wireframe, tandai html[data-ready="1"] sesudah fon + render pertama. */
export async function mountPage(slug, App, opts = {}) {
  const root = document.querySelector(opts.root || "#root");
  try {
    const wf = await import("./wireframe.js");
    createRoot(root).render(h(TooltipProvider, { delayDuration: 200 }, h(App), h(Toaster)));
    wf.initWireframe(slug);
    if (document.fonts?.ready) await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    document.documentElement.dataset.ready = "1";
  } catch (e) {
    showLoadFailure();
    throw e;
  }
}

export { OverlayHostCtx, useOverlayHost, Accordion, AccordionContent, AccordionItem, AccordionTrigger, Alert, AlertDescription, AlertTitle, Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage, Badge, badgeVariants, Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Button, buttonVariants, Calendar, CalendarDayButton, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, Checkbox, Collapsible, CollapsibleContent, CollapsibleTrigger, Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, HoverCard, HoverCardContent, HoverCardTrigger, Input, Label, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport, navigationMenuTriggerStyle, Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, Popover, PopoverAnchor, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger, Progress, RadioGroup, RadioGroupItem, ScrollArea, ScrollBar, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, Separator, Skeleton, Slider, Switch, Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, tabsListVariants, Textarea, Toggle, toggleVariants, ToggleGroup, ToggleGroupItem, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Dialog, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription, AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel, Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, Toaster, Combobox, DatePicker, StatusBadge, PasswordInput, ThemeToggle, SiteHeader, EmptyState, StatCard, DataTable, ChevronDownIcon, ChevronRight, MoreHorizontal, ChevronLeftIcon, ChevronRightIcon, ArrowLeft, ArrowRight, CheckIcon, SearchIcon, CircleIcon, MoreHorizontalIcon, ChevronUpIcon, XIcon, CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon, ChevronsUpDownIcon, CalendarIcon, EyeIcon, EyeOffIcon, SunIcon, MoonIcon, InboxIcon, ArchiveIcon, ArchiveRestoreIcon, Trash2Icon, DownloadIcon, FrameIcon, ExternalLinkIcon, PlusIcon, MinusIcon };

export const SLOT_NAMES = {
 "accordion": "Accordion",
 "accordion-item": "Accordion › AccordionItem",
 "accordion-trigger": "Accordion › AccordionTrigger",
 "accordion-content": "Accordion › AccordionContent",
 "alert": "Alert",
 "alert-title": "Alert › AlertTitle",
 "alert-description": "Alert › AlertDescription",
 "avatar": "Avatar",
 "avatar-image": "Avatar › AvatarImage",
 "avatar-fallback": "Avatar › AvatarFallback",
 "avatar-badge": "Avatar › AvatarBadge",
 "avatar-group": "Avatar › AvatarGroup",
 "avatar-group-count": "Avatar › AvatarGroupCount",
 "badge": "Badge",
 "breadcrumb": "Breadcrumb",
 "breadcrumb-list": "Breadcrumb › BreadcrumbList",
 "breadcrumb-item": "Breadcrumb › BreadcrumbItem",
 "breadcrumb-link": "Breadcrumb › BreadcrumbLink",
 "breadcrumb-page": "Breadcrumb › BreadcrumbPage",
 "breadcrumb-separator": "Breadcrumb › BreadcrumbSeparator",
 "breadcrumb-ellipsis": "Breadcrumb › BreadcrumbEllipsis",
 "button": "Button",
 "calendar": "Calendar",
 "card": "Card",
 "card-header": "Card › CardHeader",
 "card-title": "Card › CardTitle",
 "card-description": "Card › CardDescription",
 "card-action": "Card › CardAction",
 "card-content": "Card › CardContent",
 "card-footer": "Card › CardFooter",
 "carousel": "Carousel",
 "carousel-content": "Carousel › CarouselContent",
 "carousel-item": "Carousel › CarouselItem",
 "carousel-previous": "Carousel › CarouselPrevious",
 "carousel-next": "Carousel › CarouselNext",
 "checkbox": "Checkbox",
 "checkbox-indicator": "Checkbox › CheckboxIndicator",
 "collapsible": "Collapsible",
 "collapsible-trigger": "Collapsible › CollapsibleTrigger",
 "collapsible-content": "Collapsible › CollapsibleContent",
 "command": "Command",
 "command-input-wrapper": "Command › CommandInputWrapper",
 "command-input": "Command › CommandInput",
 "command-list": "Command › CommandList",
 "command-empty": "Command › CommandEmpty",
 "command-group": "Command › CommandGroup",
 "command-separator": "Command › CommandSeparator",
 "command-item": "Command › CommandItem",
 "command-shortcut": "Command › CommandShortcut",
 "dropdown-menu": "DropdownMenu",
 "dropdown-menu-portal": "DropdownMenu › DropdownMenuPortal",
 "dropdown-menu-trigger": "DropdownMenu › DropdownMenuTrigger",
 "dropdown-menu-content": "DropdownMenu › DropdownMenuContent",
 "dropdown-menu-group": "DropdownMenu › DropdownMenuGroup",
 "dropdown-menu-item": "DropdownMenu › DropdownMenuItem",
 "dropdown-menu-checkbox-item": "DropdownMenu › DropdownMenuCheckboxItem",
 "dropdown-menu-radio-group": "DropdownMenu › DropdownMenuRadioGroup",
 "dropdown-menu-radio-item": "DropdownMenu › DropdownMenuRadioItem",
 "dropdown-menu-label": "DropdownMenu › DropdownMenuLabel",
 "dropdown-menu-separator": "DropdownMenu › DropdownMenuSeparator",
 "dropdown-menu-shortcut": "DropdownMenu › DropdownMenuShortcut",
 "dropdown-menu-sub": "DropdownMenu › DropdownMenuSub",
 "dropdown-menu-sub-trigger": "DropdownMenu › DropdownMenuSubTrigger",
 "dropdown-menu-sub-content": "DropdownMenu › DropdownMenuSubContent",
 "hover-card": "HoverCard",
 "hover-card-trigger": "HoverCard › HoverCardTrigger",
 "hover-card-portal": "HoverCard › HoverCardPortal",
 "hover-card-content": "HoverCard › HoverCardContent",
 "input": "Input",
 "label": "Label",
 "navigation-menu": "NavigationMenu",
 "navigation-menu-list": "NavigationMenu › NavigationMenuList",
 "navigation-menu-item": "NavigationMenu › NavigationMenuItem",
 "navigation-menu-trigger": "NavigationMenu › NavigationMenuTrigger",
 "navigation-menu-content": "NavigationMenu › NavigationMenuContent",
 "navigation-menu-viewport": "NavigationMenu › NavigationMenuViewport",
 "navigation-menu-link": "NavigationMenu › NavigationMenuLink",
 "navigation-menu-indicator": "NavigationMenu › NavigationMenuIndicator",
 "pagination": "Pagination",
 "pagination-content": "Pagination › PaginationContent",
 "pagination-item": "Pagination › PaginationItem",
 "pagination-link": "Pagination › PaginationLink",
 "pagination-ellipsis": "Pagination › PaginationEllipsis",
 "popover": "Popover",
 "popover-trigger": "Popover › PopoverTrigger",
 "popover-content": "Popover › PopoverContent",
 "popover-anchor": "Popover › PopoverAnchor",
 "popover-header": "Popover › PopoverHeader",
 "popover-title": "Popover › PopoverTitle",
 "popover-description": "Popover › PopoverDescription",
 "progress": "Progress",
 "progress-indicator": "Progress › ProgressIndicator",
 "radio-group": "RadioGroup",
 "radio-group-item": "RadioGroup › RadioGroupItem",
 "radio-group-indicator": "RadioGroup › RadioGroupIndicator",
 "scroll-area": "ScrollArea",
 "scroll-area-viewport": "ScrollArea › ScrollAreaViewport",
 "scroll-area-scrollbar": "ScrollArea › ScrollAreaScrollbar",
 "scroll-area-thumb": "ScrollArea › ScrollAreaThumb",
 "select": "Select",
 "select-group": "Select › SelectGroup",
 "select-value": "Select › SelectValue",
 "select-trigger": "Select › SelectTrigger",
 "select-content": "Select › SelectContent",
 "select-label": "Select › SelectLabel",
 "select-item": "Select › SelectItem",
 "select-item-indicator": "Select › SelectItemIndicator",
 "select-separator": "Select › SelectSeparator",
 "select-scroll-up-button": "Select › SelectScrollUpButton",
 "select-scroll-down-button": "Select › SelectScrollDownButton",
 "separator": "Separator",
 "skeleton": "Skeleton",
 "slider": "Slider",
 "slider-track": "Slider › SliderTrack",
 "slider-range": "Slider › SliderRange",
 "slider-thumb": "Slider › SliderThumb",
 "switch": "Switch",
 "switch-thumb": "Switch › SwitchThumb",
 "table-container": "Table › TableContainer",
 "table": "Table",
 "table-header": "Table › TableHeader",
 "table-body": "Table › TableBody",
 "table-footer": "Table › TableFooter",
 "table-row": "Table › TableRow",
 "table-head": "Table › TableHead",
 "table-cell": "Table › TableCell",
 "table-caption": "Table › TableCaption",
 "tabs": "Tabs",
 "tabs-list": "Tabs › TabsList",
 "tabs-trigger": "Tabs › TabsTrigger",
 "tabs-content": "Tabs › TabsContent",
 "textarea": "Textarea",
 "toggle": "Toggle",
 "toggle-group": "ToggleGroup",
 "toggle-group-item": "ToggleGroup › ToggleGroupItem",
 "tooltip-provider": "Tooltip › TooltipProvider",
 "tooltip": "Tooltip",
 "tooltip-trigger": "Tooltip › TooltipTrigger",
 "tooltip-content": "Tooltip › TooltipContent",
 "dialog-trigger": "Dialog › DialogTrigger",
 "dialog-close": "Dialog › DialogClose",
 "dialog-content": "Dialog › DialogContent",
 "dialog-header": "Dialog › DialogHeader",
 "dialog-footer": "Dialog › DialogFooter",
 "dialog-title": "Dialog › DialogTitle",
 "dialog-description": "Dialog › DialogDescription",
 "alert-dialog-trigger": "AlertDialog › AlertDialogTrigger",
 "alert-dialog-content": "AlertDialog › AlertDialogContent",
 "alert-dialog-header": "AlertDialog › AlertDialogHeader",
 "alert-dialog-footer": "AlertDialog › AlertDialogFooter",
 "alert-dialog-title": "AlertDialog › AlertDialogTitle",
 "alert-dialog-description": "AlertDialog › AlertDialogDescription",
 "alert-dialog-action": "AlertDialog › AlertDialogAction",
 "alert-dialog-cancel": "AlertDialog › AlertDialogCancel",
 "sheet-trigger": "Sheet › SheetTrigger",
 "sheet-close": "Sheet › SheetClose",
 "sheet-content": "Sheet › SheetContent",
 "sheet-header": "Sheet › SheetHeader",
 "sheet-footer": "Sheet › SheetFooter",
 "sheet-title": "Sheet › SheetTitle",
 "sheet-description": "Sheet › SheetDescription",
 "sonner": "Sonner",
 "combobox": "Combobox",
 "combobox-content": "Combobox › ComboboxContent",
 "date-picker": "DatePicker",
 "date-picker-content": "DatePicker › DatePickerContent",
 "status-badge": "StatusBadge",
 "password-input": "PasswordInput",
 "password-input-toggle": "PasswordInput › PasswordInputToggle",
 "data-table": "DataTable",
 "data-table-toolbar": "DataTable › DataTableToolbar",
 "data-table-bulkbar": "DataTable › DataTableBulkbar",
 "theme-toggle": "ThemeToggle",
 "site-header": "SiteHeader",
 "empty-state": "EmptyState",
 "stat-card": "StatCard",
 "wireframe-toggle": "WireframeToggle",
  // #54 (7 Des 2026): kit-plus.js + kit-ai.js
  "aspect-ratio": "AspectRatio",
  "button-group": "ButtonGroup",
  "button-group-text": "ButtonGroup › ButtonGroupText",
  "button-group-separator": "ButtonGroup › ButtonGroupSeparator",
  "chart": "Chart",
  "code-block": "CodeBlock",
  "code-block-header": "CodeBlock › CodeBlockHeader",
  "code-block-title": "CodeBlock › CodeBlockTitle",
  "code-block-actions": "CodeBlock › CodeBlockActions",
  "code-block-copy-button": "CodeBlock › CodeBlockCopyButton",
  "code-block-content": "CodeBlock › CodeBlockContent",
  "code-block-code": "CodeBlock › CodeBlockCode",
  "code-block-line": "CodeBlock › CodeBlockLine",
  "code-block-line-content": "CodeBlock › CodeBlockLineContent",
  "code-block-footer": "CodeBlock › CodeBlockFooter",
  "context-menu": "ContextMenu",
  "context-menu-trigger": "ContextMenu › ContextMenuTrigger",
  "context-menu-group": "ContextMenu › ContextMenuGroup",
  "context-menu-portal": "ContextMenu › ContextMenuPortal",
  "context-menu-sub": "ContextMenu › ContextMenuSub",
  "context-menu-radio-group": "ContextMenu › ContextMenuRadioGroup",
  "context-menu-sub-trigger": "ContextMenu › ContextMenuSubTrigger",
  "context-menu-sub-content": "ContextMenu › ContextMenuSubContent",
  "context-menu-content": "ContextMenu › ContextMenuContent",
  "context-menu-item": "ContextMenu › ContextMenuItem",
  "context-menu-checkbox-item": "ContextMenu › ContextMenuCheckboxItem",
  "context-menu-radio-item": "ContextMenu › ContextMenuRadioItem",
  "context-menu-label": "ContextMenu › ContextMenuLabel",
  "context-menu-separator": "ContextMenu › ContextMenuSeparator",
  "context-menu-shortcut": "ContextMenu › ContextMenuShortcut",
  "drawer": "Drawer",
  "drawer-trigger": "Drawer › DrawerTrigger",
  "drawer-portal": "Drawer › DrawerPortal",
  "drawer-close": "Drawer › DrawerClose",
  "drawer-overlay": "Drawer › DrawerOverlay",
  "drawer-content": "Drawer › DrawerContent",
  "drawer-header": "Drawer › DrawerHeader",
  "drawer-footer": "Drawer › DrawerFooter",
  "drawer-title": "Drawer › DrawerTitle",
  "drawer-description": "Drawer › DrawerDescription",
  "field": "Field",
  "field-set": "Field › FieldSet",
  "field-legend": "Field › FieldLegend",
  "field-group": "Field › FieldGroup",
  "field-content": "Field › FieldContent",
  "field-label": "Field › FieldLabel",
  "field-description": "Field › FieldDescription",
  "field-separator": "Field › FieldSeparator",
  "field-separator-content": "Field › FieldSeparatorContent",
  "field-error": "Field › FieldError",
  "input-group": "InputGroup",
  "input-group-addon": "InputGroup › InputGroupAddon",
  "input-group-text": "InputGroup › InputGroupText",
  "input-group-control": "InputGroup › InputGroupInput/InputGroupTextarea",
  "input-otp": "InputOTP",
  "input-otp-group": "InputOTP › InputOTPGroup",
  "input-otp-slot": "InputOTP › InputOTPSlot",
  "input-otp-separator": "InputOTP › InputOTPSeparator",
  "item": "Item",
  "item-group": "Item › ItemGroup",
  "item-separator": "Item › ItemSeparator",
  "item-media": "Item › ItemMedia",
  "item-content": "Item › ItemContent",
  "item-title": "Item › ItemTitle",
  "item-description": "Item › ItemDescription",
  "item-actions": "Item › ItemActions",
  "item-header": "Item › ItemHeader",
  "item-footer": "Item › ItemFooter",
  "kbd": "Kbd",
  "kbd-group": "Kbd › KbdGroup",
  "menubar": "Menubar",
  "menubar-menu": "Menubar › MenubarMenu",
  "menubar-group": "Menubar › MenubarGroup",
  "menubar-portal": "Menubar › MenubarPortal",
  "menubar-radio-group": "Menubar › MenubarRadioGroup",
  "menubar-sub": "Menubar › MenubarSub",
  "menubar-trigger": "Menubar › MenubarTrigger",
  "menubar-content": "Menubar › MenubarContent",
  "menubar-item": "Menubar › MenubarItem",
  "menubar-checkbox-item": "Menubar › MenubarCheckboxItem",
  "menubar-radio-item": "Menubar › MenubarRadioItem",
  "menubar-label": "Menubar › MenubarLabel",
  "menubar-separator": "Menubar › MenubarSeparator",
  "menubar-shortcut": "Menubar › MenubarShortcut",
  "menubar-sub-trigger": "Menubar › MenubarSubTrigger",
  "menubar-sub-content": "Menubar › MenubarSubContent",
  "native-select": "NativeSelect",
  "native-select-wrapper": "NativeSelect › NativeSelectWrapper",
  "native-select-icon": "NativeSelect › NativeSelectIcon",
  "native-select-option": "NativeSelect › NativeSelectOption",
  "native-select-optgroup": "NativeSelect › NativeSelectOptGroup",
  "resizable-panel-group": "Resizable",
  "resizable-panel": "Resizable › ResizablePanel",
  "resizable-handle": "Resizable › ResizableHandle",
  "sidebar": "Sidebar",
  "sidebar-wrapper": "Sidebar › SidebarProvider",
  "sidebar-gap": "Sidebar › SidebarGap",
  "sidebar-container": "Sidebar › SidebarContainer",
  "sidebar-inner": "Sidebar › SidebarInner",
  "sidebar-trigger": "Sidebar › SidebarTrigger",
  "sidebar-rail": "Sidebar › SidebarRail",
  "sidebar-inset": "Sidebar › SidebarInset",
  "sidebar-input": "Sidebar › SidebarInput",
  "sidebar-header": "Sidebar › SidebarHeader",
  "sidebar-footer": "Sidebar › SidebarFooter",
  "sidebar-separator": "Sidebar › SidebarSeparator",
  "sidebar-content": "Sidebar › SidebarContent",
  "sidebar-group": "Sidebar › SidebarGroup",
  "sidebar-group-label": "Sidebar › SidebarGroupLabel",
  "sidebar-group-action": "Sidebar › SidebarGroupAction",
  "sidebar-group-content": "Sidebar › SidebarGroupContent",
  "sidebar-menu": "Sidebar › SidebarMenu",
  "sidebar-menu-item": "Sidebar › SidebarMenuItem",
  "sidebar-menu-button": "Sidebar › SidebarMenuButton",
  "sidebar-menu-action": "Sidebar › SidebarMenuAction",
  "sidebar-menu-badge": "Sidebar › SidebarMenuBadge",
  "sidebar-menu-skeleton": "Sidebar › SidebarMenuSkeleton",
  "sidebar-menu-sub": "Sidebar › SidebarMenuSub",
  "sidebar-menu-sub-item": "Sidebar › SidebarMenuSubItem",
  "sidebar-menu-sub-button": "Sidebar › SidebarMenuSubButton",
  "spinner": "Spinner",
  "typography": "Typography",
  "typography-h1": "Typography › TypographyH1",
  "typography-h2": "Typography › TypographyH2",
  "typography-h3": "Typography › TypographyH3",
  "typography-h4": "Typography › TypographyH4",
  "typography-p": "Typography › TypographyP",
  "typography-blockquote": "Typography › TypographyBlockquote",
  "typography-list": "Typography › TypographyList",
  "typography-inline-code": "Typography › TypographyInlineCode",
  "typography-lead": "Typography › TypographyLead",
  "typography-large": "Typography › TypographyLarge",
  "typography-small": "Typography › TypographySmall",
  "typography-muted": "Typography › TypographyMuted",
  "typography-table": "Typography › TypographyTable",
  "attachment": "Attachment",
  "attachment-group": "Attachment › AttachmentGroup",
  "attachment-media": "Attachment › AttachmentMedia",
  "attachment-content": "Attachment › AttachmentContent",
  "attachment-title": "Attachment › AttachmentTitle",
  "attachment-description": "Attachment › AttachmentDescription",
  "attachment-actions": "Attachment › AttachmentActions",
  "attachment-action": "Attachment › AttachmentAction",
  "attachment-trigger": "Attachment › AttachmentTrigger",
  "bubble": "Bubble",
  "bubble-group": "Bubble › BubbleGroup",
  "bubble-content": "Bubble › BubbleContent",
  "bubble-reactions": "Bubble › BubbleReactions",
  "marker": "Marker",
  "marker-icon": "Marker › MarkerIcon",
  "marker-content": "Marker › MarkerContent",
  "message": "Message",
  "message-group": "Message › MessageGroup",
  "message-avatar": "Message › MessageAvatar",
  "message-content": "Message › MessageContent",
  "message-header": "Message › MessageHeader",
  "message-footer": "Message › MessageFooter",
  "message-scroller": "MessageScroller",
  "message-scroller-viewport": "MessageScroller › MessageScrollerViewport",
  "message-scroller-content": "MessageScroller › MessageScrollerContent",
  "message-scroller-item": "MessageScroller › MessageScrollerItem",
  "message-scroller-button": "MessageScroller › MessageScrollerButton",
  "questionnaire": "Questionnaire",
  "questionnaire-progress": "Questionnaire › QuestionnaireProgress",
  "questionnaire-item": "Questionnaire › QuestionnaireItem",
  "questionnaire-title": "Questionnaire › QuestionnaireTitle",
  "questionnaire-description": "Questionnaire › QuestionnaireDescription",
  "questionnaire-choices": "Questionnaire › QuestionnaireChoices",
  "questionnaire-choice": "Questionnaire › QuestionnaireChoice",
  "questionnaire-choice-input": "Questionnaire › QuestionnaireChoiceInput",
  "questionnaire-choice-indicator": "Questionnaire › QuestionnaireChoiceIndicator",
  "questionnaire-choice-indicator-dot": "Questionnaire › QuestionnaireChoiceIndicatorDot",
  "questionnaire-choice-indicator-check": "Questionnaire › QuestionnaireChoiceIndicatorCheck",
  "questionnaire-choice-label": "Questionnaire › QuestionnaireChoiceLabel",
  "questionnaire-choice-shortcut": "Questionnaire › QuestionnaireChoiceShortcut",
  "questionnaire-choice-description": "Questionnaire › QuestionnaireChoiceDescription",
  "questionnaire-input-wrapper": "Questionnaire › QuestionnaireInputWrapper",
  "questionnaire-input": "Questionnaire › QuestionnaireInput",
  "questionnaire-error": "Questionnaire › QuestionnaireError",
  "questionnaire-actions": "Questionnaire › QuestionnaireActions",
  "questionnaire-previous": "Questionnaire › QuestionnairePrevious",
  "questionnaire-skip": "Questionnaire › QuestionnaireSkip",
  "questionnaire-next": "Questionnaire › QuestionnaireNext",
  "questionnaire-submit": "Questionnaire › QuestionnaireSubmit",
  "trace": "Trace",
  "trace-line": "Trace › TraceLine",
  "trace-icon": "Trace › TraceIcon",
  "trace-title": "Trace › TraceTitle",
  "trace-description": "Trace › TraceDescription",
  "trace-collapsible": "Trace › TraceCollapsible",
  "trace-collapsible-trigger": "Trace › TraceCollapsibleTrigger",
  "trace-collapsible-content": "Trace › TraceCollapsibleContent",
  "trace-collapsible-content-inner": "Trace › TraceCollapsibleContentInner",
};
