/*!
 * Kit blok AI shadcn/ui untuk landing Portoweb (#54, 7 Des 2026): Attachment, Bubble, Marker, Message, Message Scroller, Questionnaire, Trace.
 * Sumber (MIT): https://github.com/shadcn-ui/ui
 *   - Attachment, Bubble, Marker, Message, Message Scroller: apps/v4/registry/new-york-v4/ui/<nama>.tsx
 *   - Questionnaire, Trace: apps/v4/registry/bases/radix/ui/<nama>.tsx (belum ada di new-york-v4); kelas `cn-*` diganti isi @apply dari apps/v4/registry/styles/style-vega.css
 *   - Utilitas shimmer, scroll-fade-*: packages/shadcn/src/tailwind.css (disalin utuh)
 * Pustaka tambahan: @shadcn/react 0.3.1 (MIT, unpkg/npm, headless; dipakai Message Scroller dan Questionnaire seperti sumber resmi).
 * Tambahan importmap (tempel di <script type="importmap"> landing, di samping importmap demo.html):
 *   "@shadcn/react/message-scroller": "https://esm.sh/@shadcn/react@0.3.1/message-scroller?external=react,react-dom",
 *   "@shadcn/react/questionnaire": "https://esm.sh/@shadcn/react@0.3.1/questionnaire?external=react,react-dom"
 * Penyimpangan sengaja: kata Inggris diganti Indonesia (label sr-only, Progress, Error, tombol bawaan Questionnaire); ikon = SVG sebaris (tanpa impor lucide baru);
 * kontras (diukur >= 4,5:1): Trace pending jadi miring (bukan opacity-60), TraceDescription tanpa /70, teks destructive gelap = red-400;
 * gaya Questionnaire/Trace = vega (paling dekat new-york) dengan `translate-y-[--spacing(n)]` ditulis `calc(var(--spacing)*n)`; sunting langsung di sini bila perlu.
 */
import { React, cn, Button, buttonVariants, Collapsible, CollapsibleContent, CollapsibleTrigger } from "./kit.js";
import { MessageScroller as MessageScrollerPrimitive, useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility } from "@shadcn/react/message-scroller";
import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";

const h = React.createElement;
const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const ArrowDownIcon = (p) => h("svg", { ...svgProps, ...p }, h("path", { d: "M12 5v14M19 12l-7 7-7-7" }));
const ChevronRightIcon = (p) => h("svg", { ...svgProps, ...p }, h("path", { d: "m9 18 6-6-6-6" }));
const CheckIcon = (p) => h("svg", { ...svgProps, ...p }, h("path", { d: "M20 6 9 17l-5-5" }));

// Utilitas yang dipakai blok AI tetapi belum ada di kit.js: shimmer, scroll-fade-b/-x, scrollbar-*, varian data-*.
export const TAILWIND_BLOCK_AI = `
@custom-variant dark (&:is(.dark *));
@custom-variant data-open { &:where([data-state="open"]), &:where([data-open]:not([data-open="false"])) { @slot; } }
@custom-variant data-closed { &:where([data-state="closed"]), &:where([data-closed]:not([data-closed="false"])) { @slot; } }
@custom-variant data-checked { &:where([data-state="checked"]), &:where([data-checked]:not([data-checked="false"])) { @slot; } }
@custom-variant data-unchecked { &:where([data-state="unchecked"]), &:where([data-unchecked]:not([data-unchecked="false"])) { @slot; } }
@custom-variant data-disabled { &:where([data-disabled="true"]), &:where([data-disabled]:not([data-disabled="false"])) { @slot; } }
@custom-variant data-invalid { &:where([data-invalid]:not([data-invalid="false"])) { @slot; } }
@custom-variant data-autoscrolling { &:where([data-autoscrolling]:not([data-autoscrolling="false"])) { @slot; } }
@custom-variant data-pending-scroll { &:where([data-pending-scroll]:not([data-pending-scroll="false"])) { @slot; } }
@theme inline {
  @keyframes accordion-down { from { height: 0; } to { height: var(--radix-accordion-content-height, var(--accordion-panel-height, auto)); } }
  @keyframes accordion-up { from { height: var(--radix-accordion-content-height, var(--accordion-panel-height, auto)); } to { height: 0; } }
  @keyframes scroll-fade-reveal-s { from { --scroll-fade-s: 0px; } to { --scroll-fade-s: var(--_scroll-fade-size-s, var(--scroll-fade-size, min(12%, calc(var(--spacing) * 10)))); } }
  @keyframes scroll-fade-reveal-e { from { --scroll-fade-e: var(--_scroll-fade-size-e, var(--scroll-fade-size, min(12%, calc(var(--spacing) * 10)))); } to { --scroll-fade-e: 0px; } }
  @keyframes scroll-fade-reveal-b { from { --scroll-fade-b: var(--_scroll-fade-size-b, var(--scroll-fade-size, min(12%, calc(var(--spacing) * 10)))); } to { --scroll-fade-b: 0px; } }
  @keyframes tw-shimmer { from { background-position: 100% 0; } to { background-position: 0 0; } }
}
@property --scroll-fade-s { syntax: "<length-percentage>"; inherits: false; initial-value: 0px; }
@property --scroll-fade-e { syntax: "<length-percentage>"; inherits: false; initial-value: 0px; }
@property --scroll-fade-b { syntax: "<length-percentage>"; inherits: false; initial-value: 0px; }
@property --scroll-fade-mask { syntax: "*"; inherits: false; }
@property --shimmer-angle { syntax: "<angle>"; inherits: true; initial-value: 20deg; }
@property --shimmer-image { syntax: "*"; inherits: false; }
@property --shimmer-text-fill { syntax: "*"; inherits: false; }
@utility scroll-fade-x {
  --_scroll-fade-size-s: var(--scroll-fade-s-size, var(--scroll-fade-size, min(12%, calc(var(--spacing) * 10))));
  --_scroll-fade-size-e: var(--scroll-fade-e-size, var(--scroll-fade-size, min(12%, calc(var(--spacing) * 10))));
  --scroll-fade-inline: linear-gradient(to right, transparent 0, #000 var(--scroll-fade-s, 0px), #000 calc(100% - var(--scroll-fade-e, 0px)), transparent 100%);
  &:where([dir="rtl"], [dir="rtl"] *) { --scroll-fade-inline: linear-gradient(to left, transparent 0, #000 var(--scroll-fade-s, 0px), #000 calc(100% - var(--scroll-fade-e, 0px)), transparent 100%); }
  -webkit-mask-image: var(--scroll-fade-mask, var(--scroll-fade-inline));
  mask-image: var(--scroll-fade-mask, var(--scroll-fade-inline));
  -webkit-mask-composite: source-in; mask-composite: intersect; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  @supports (animation-timeline: scroll()) {
    animation: scroll-fade-reveal-s 1ms ease-in-out, scroll-fade-reveal-e 1ms ease-in-out;
    animation-timeline: scroll(self inline), scroll(self inline);
    animation-range: 0 var(--scroll-fade-reveal, calc(var(--spacing) * 24)), calc(100% - var(--scroll-fade-reveal, calc(var(--spacing) * 24))) 100%;
    animation-fill-mode: both;
  }
  @supports not (animation-timeline: scroll()) { --scroll-fade-s: var(--_scroll-fade-size-s); --scroll-fade-e: var(--_scroll-fade-size-e); }
}
@utility scroll-fade-b {
  --_scroll-fade-size-b: var(--scroll-fade-b-size, var(--scroll-fade-size, min(12%, calc(var(--spacing) * 10))));
  --scroll-fade-mask: linear-gradient(to bottom, #000 0, #000 calc(100% - var(--scroll-fade-b, 0px)), transparent 100%);
  -webkit-mask-image: var(--scroll-fade-mask);
  mask-image: var(--scroll-fade-mask);
  -webkit-mask-composite: source-in; mask-composite: intersect; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  @supports (animation-timeline: scroll()) {
    animation: scroll-fade-reveal-b 1ms ease-in-out;
    animation-timeline: scroll(self y);
    animation-range: calc(100% - var(--scroll-fade-reveal, calc(var(--spacing) * 24))) 100%;
    animation-fill-mode: both;
  }
  @supports not (animation-timeline: scroll()) { --scroll-fade-b: var(--_scroll-fade-size-b); }
}
@utility shimmer {
  --_spread: var(--shimmer-spread, calc(3ch + 40px));
  --_base: currentColor;
  --_highlight: var(--shimmer-color, oklch(from currentColor l c h / calc(alpha* 0.2)));
  background-image: var(--shimmer-image, linear-gradient(calc(90deg + var(--shimmer-angle)), var(--_base) calc(50% - var(--_spread)), color-mix(in oklch, var(--_highlight), var(--_base) 50%) calc(50% - var(--_spread) * 0.5), var(--_highlight) 50%, color-mix(in oklch, var(--_highlight), var(--_base) 50%) calc(50% + var(--_spread) * 0.5), var(--_base) calc(50% + var(--_spread))));
  background-repeat: no-repeat;
  background-size: calc(200% + var(--_spread) * 2) 100%;
  background-position: 0 0;
  background-clip: text; -webkit-background-clip: text;
  -webkit-text-fill-color: var(--shimmer-text-fill, transparent);
  animation: tw-shimmer var(--shimmer-duration, 2s) linear infinite;
  @variant dark { --_highlight: var(--shimmer-color, oklch(from currentColor max(0.8, calc(l + 0.4)) c h / calc(alpha + 0.4))); }
  &:where([dir="rtl"], [dir="rtl"] *) { animation-direction: reverse; }
  @media (prefers-reduced-motion: reduce) { animation: none; background-image: none; -webkit-text-fill-color: currentColor; }
}
@utility shimmer-none { --shimmer-image: none; --shimmer-text-fill: currentColor; }
@utility scrollbar-none { scrollbar-width: none; &::-webkit-scrollbar { display: none; } }
@utility scrollbar-thin { scrollbar-width: thin; &::-webkit-scrollbar { width: 4px; height: 4px; } &::-webkit-scrollbar-thumb { background: var(--border); border-radius: 9999px; } }
@utility scrollbar-gutter-stable { scrollbar-gutter: stable; }
@utility scrollbar-thumb-transparent { scrollbar-color: transparent transparent; }
@utility wrap-break-word { overflow-wrap: break-word; }
`;
if (typeof document !== "undefined" && !document.querySelector("style[data-kit-tw-ai]")) {
  const st = document.createElement("style");
  st.type = "text/tailwindcss";
  st.setAttribute("data-kit-tw-ai", "");
  st.textContent = TAILWIND_BLOCK_AI;
  document.head.prepend(st);
}

// ---- attachment ----
const attachmentVariants = cva(
  "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border bg-card text-card-foreground transition-colors focus-within:ring-1 focus-within:ring-ring/50 has-[>a,>button]:hover:bg-muted/50 data-[state=error]:border-destructive/30 data-[state=idle]:border-dashed",
  {
    variants: {
      size: {
        default: "gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2",
        sm: "gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5",
        xs: "gap-1.5 rounded-lg text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1"
      },
      orientation: {
        horizontal: "min-w-40 items-center",
        vertical: "w-24 flex-col has-data-[slot=attachment-content]:w-30"
      }
    }
  }
);
function Attachment({ className, state = "done", size = "default", orientation = "horizontal", ...props }) {
  return h("div", {
    "data-slot": "attachment", "data-state": state, "data-size": size, "data-orientation": orientation,
    className: cn(attachmentVariants({ size, orientation }), className),
    ...props
  });
}
const attachmentMediaVariants = cva(
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        icon: "",
        image: "opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover"
      }
    },
    defaultVariants: { variant: "icon" }
  }
);
function AttachmentMedia({ className, variant = "icon", ...props }) {
  return h("div", { "data-slot": "attachment-media", "data-variant": variant, className: cn(attachmentMediaVariants({ variant }), className), ...props });
}
function AttachmentContent({ className, ...props }) {
  return h("div", { "data-slot": "attachment-content", className: cn("max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1", className), ...props });
}
function AttachmentTitle({ className, ...props }) {
  return h("span", { "data-slot": "attachment-title", className: cn("block max-w-full min-w-0 truncate font-medium group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer", className), ...props });
}
function AttachmentDescription({ className, ...props }) {
  return h("span", { "data-slot": "attachment-description", className: cn("mt-0.5 block min-w-0 truncate text-xs text-muted-foreground group-data-[state=error]/attachment:text-destructive dark:group-data-[state=error]/attachment:text-red-400", "max-w-full", className), ...props });
}
function AttachmentActions({ className, ...props }) {
  return h("div", { "data-slot": "attachment-actions", className: cn("relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3 group-data-[orientation=vertical]/attachment:gap-1", className), ...props });
}
function AttachmentAction({ className, variant, size = "icon-xs", ...props }) {
  return h(Button, { "data-slot": "attachment-action", variant: variant ?? "ghost", size, className: cn(className), ...props });
}
function AttachmentTrigger({ className, asChild = false, type, ...props }) {
  const Comp = asChild ? Slot.Root : "button";
  return h(Comp, { "data-slot": "attachment-trigger", type: asChild ? undefined : (type ?? "button"), className: cn("absolute inset-0 z-10 outline-none", className), ...props });
}
function AttachmentGroup({ className, ...props }) {
  return h("div", { "data-slot": "attachment-group", className: cn("flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 scrollbar-none gap-3 overflow-x-auto overscroll-x-contain py-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start", className), ...props });
}

// ---- bubble ----
function BubbleGroup({ className, ...props }) {
  return h("div", { "data-slot": "bubble-group", className: cn("flex min-w-0 flex-col gap-2", className), ...props });
}
const bubbleVariants = cva(
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default: "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80",
        secondary: "*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        muted: "*:data-[slot=bubble-content]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]",
        tinted: "*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] *:data-[slot=bubble-content]:text-foreground dark:*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)] [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.88_calc(c*0.5)_h)] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.35_calc(c*0.5)_h)]",
        outline: "*:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:bg-background [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-input/30",
        ghost: "border-none *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted/50",
        destructive: "*:data-[slot=bubble-content]:bg-destructive/10 *:data-[slot=bubble-content]:text-destructive dark:*:data-[slot=bubble-content]:bg-destructive/20 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/20 dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/30"
      }
    },
    defaultVariants: { variant: "default" }
  }
);
function Bubble({ variant = "default", align = "start", className, ...props }) {
  return h("div", { "data-slot": "bubble", "data-variant": variant, "data-align": align, className: cn(bubbleVariants({ variant }), className), ...props });
}
function BubbleContent({ asChild = false, className, ...props }) {
  const Comp = asChild ? Slot.Root : "div";
  return h(Comp, {
    "data-slot": "bubble-content",
    className: cn("w-fit max-w-full min-w-0 overflow-hidden rounded-xl border border-transparent px-3 py-2 text-sm leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-left [button,a]:transition-colors [button,a]:outline-none [button,a]:focus-visible:border-ring [button,a]:focus-visible:ring-3 [button,a]:focus-visible:ring-ring/50", className),
    ...props
  });
}
const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-sm ring-3 ring-card has-[button]:p-0",
  {
    variants: {
      side: { top: "top-0 -translate-y-3/4", bottom: "bottom-0 translate-y-3/4" },
      align: { start: "left-3", end: "right-3" }
    },
    defaultVariants: { side: "bottom", align: "end" }
  }
);
function BubbleReactions({ side = "bottom", align = "end", className, ...props }) {
  return h("div", { "data-slot": "bubble-reactions", "data-align": align, "data-side": side, className: cn(bubbleReactionsVariants({ side, align }), className), ...props });
}

// ---- marker ----
const markerVariants = cva(
  "group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-sm text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground",
  {
    variants: {
      variant: {
        default: "",
        separator: "before:mr-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ml-1 after:h-px after:min-w-0 after:flex-1 after:bg-border",
        border: "border-b border-border pb-2"
      }
    }
  }
);
function Marker({ className, variant = "default", asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "div";
  return h(Comp, { "data-slot": "marker", "data-variant": variant, className: cn(markerVariants({ variant, className })), ...props });
}
function MarkerIcon({ className, ...props }) {
  return h("span", { "data-slot": "marker-icon", "aria-hidden": "true", className: cn("size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props });
}
function MarkerContent({ className, ...props }) {
  return h("span", { "data-slot": "marker-content", className: cn("min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props });
}

// ---- message ----
function MessageGroup({ className, ...props }) {
  return h("div", { "data-slot": "message-group", className: cn("flex min-w-0 flex-col gap-2", className), ...props });
}
function Message({ className, align = "start", ...props }) {
  return h("div", { "data-slot": "message", "data-align": align, className: cn("group/message relative flex w-full min-w-0 gap-2 text-sm data-[align=end]:flex-row-reverse", className), ...props });
}
function MessageAvatar({ className, ...props }) {
  return h("div", { "data-slot": "message-avatar", className: cn("flex w-fit min-w-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted group-has-data-[slot=message-footer]/message:-translate-y-8", className), ...props });
}
function MessageContent({ className, ...props }) {
  return h("div", { "data-slot": "message-content", className: cn("flex w-full min-w-0 flex-col gap-2.5 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end", className), ...props });
}
function MessageHeader({ className, ...props }) {
  return h("div", { "data-slot": "message-header", className: cn("flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0", className), ...props });
}
function MessageFooter({ className, ...props }) {
  return h("div", { "data-slot": "message-footer", className: cn("flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0 group-data-[align=end]/message:justify-end", className), ...props });
}

// ---- message-scroller (primitif @shadcn/react) ----
function MessageScrollerProvider(props) {
  return h(MessageScrollerPrimitive.Provider, props);
}
function MessageScroller({ className, ...props }) {
  return h(MessageScrollerPrimitive.Root, { "data-slot": "message-scroller", className: cn("group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden", className), ...props });
}
function MessageScrollerViewport({ className, ...props }) {
  return h(MessageScrollerPrimitive.Viewport, {
    "data-slot": "message-scroller-viewport",
    className: cn("size-full min-h-0 min-w-0 scroll-fade-b scrollbar-thin scrollbar-gutter-stable overflow-y-auto overscroll-contain contain-content data-autoscrolling:scrollbar-none data-pending-scroll:invisible", className),
    ...props
  });
}
function MessageScrollerContent({ className, ...props }) {
  return h(MessageScrollerPrimitive.Content, { "data-slot": "message-scroller-content", className: cn("flex h-max min-h-full flex-col gap-8", className), ...props });
}
function MessageScrollerItem({ className, scrollAnchor = false, ...props }) {
  return h(MessageScrollerPrimitive.Item, { "data-slot": "message-scroller-item", scrollAnchor, className: cn("min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]", className), ...props });
}
function MessageScrollerButton({ direction = "end", className, children, render, variant = "secondary", size = "icon-sm", ...props }) {
  return h(MessageScrollerPrimitive.Button, {
    "data-slot": "message-scroller-button", "data-direction": direction, "data-variant": variant, "data-size": size, direction,
    className: cn("absolute inset-s-1/2 -translate-x-1/2 border-border bg-background text-foreground transition-[translate,scale,opacity] duration-200 hover:bg-muted hover:text-foreground data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[active=false]:duration-400 data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] data-[active=true]:translate-y-0 data-[active=true]:scale-100 data-[active=true]:opacity-100 data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180", className),
    render: render ?? h(Button, { variant, size }),
    ...props
  }, children ?? [
    h(ArrowDownIcon, { key: "i" }),
    h("span", { key: "s", className: "sr-only" }, direction === "end" ? "Gulir ke pesan terbaru" : "Gulir ke awal percakapan")
  ]);
}

// ---- questionnaire (primitif @shadcn/react; gaya = vega) ----
function Questionnaire({ className, ...props }) {
  return h(QuestionnairePrimitive.Root, { "data-slot": "questionnaire", className: cn("flex w-full min-w-0 flex-col gap-6", className), ...props });
}
// Teks bawaan primitif berbahasa Inggris: diganti lewat render (Progress) dan children (Error, tombol).
const progressIndonesia = (props, state) => h("div", { ...props, "aria-label": "Kemajuan kuesioner", "aria-valuetext": state.total ? `Pertanyaan ${state.current} dari ${state.total}` : undefined }, state.total ? `Pertanyaan ${state.current} dari ${state.total}` : null);
function QuestionnaireProgress({ className, ...props }) {
  return h(QuestionnairePrimitive.Progress, {
    "data-slot": "questionnaire-progress", render: progressIndonesia,
    className: cn("min-h-[1lh] w-fit min-w-[14ch] font-medium text-muted-foreground tabular-nums text-xs", className),
    ...props
  });
}
function QuestionnaireItem({ className, ...props }) {
  return h(QuestionnairePrimitive.Item, { "data-slot": "questionnaire-item", className: cn("min-w-0 border-0 p-0 outline-none flex flex-col gap-5", className), ...props });
}
function QuestionnaireTitle({ className, ...props }) {
  return h(QuestionnairePrimitive.Title, { "data-slot": "questionnaire-title", className: cn("text-pretty text-base font-semibold [&:not(:has(~[data-slot=questionnaire-description]))]:mb-5", className), ...props });
}
function QuestionnaireDescription({ className, ...props }) {
  return h(QuestionnairePrimitive.Description, { "data-slot": "questionnaire-description", className: cn("text-pretty text-muted-foreground text-sm", className), ...props });
}
function QuestionnaireChoices({ className, ...props }) {
  return h(QuestionnairePrimitive.Choices, { "data-slot": "questionnaire-choices", className: cn("group/questionnaire-choices grid min-w-0 gap-3", className), ...props });
}
function QuestionnaireChoice({ children, className, ...props }) {
  return h(QuestionnairePrimitive.Choice, {
    "data-slot": "questionnaire-choice",
    className: cn(
      "group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start text-start transition-colors outline-none select-none",
      "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
      "border-input dark:bg-input/20 hover:bg-muted/50 data-checked:border-primary/40 data-checked:bg-muted dark:data-checked:bg-muted data-invalid:border-destructive has-[>input:focus-visible]:border-ring has-[>input:focus-visible]:ring-ring/50 gap-3 rounded-md border bg-transparent px-4 py-3.5 text-sm shadow-xs has-[>input:focus-visible]:ring-3",
      className
    ),
    ...props
  },
    h(QuestionnairePrimitive.ChoiceInput, { "data-slot": "questionnaire-choice-input", className: "absolute inset-0 z-10 size-full cursor-pointer opacity-0" }),
    h("span", {
      "aria-hidden": "true", "data-slot": "questionnaire-choice-indicator",
      className: "pointer-events-none relative flex shrink-0 items-center justify-center border group-data-[type=radio]/questionnaire-choice:rounded-full border-input dark:bg-input/30 group-data-checked/questionnaire-choice:bg-primary dark:group-data-checked/questionnaire-choice:bg-primary group-data-checked/questionnaire-choice:text-primary-foreground group-data-checked/questionnaire-choice:border-primary size-4 translate-y-[calc(var(--spacing)*0.45)] group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 rounded-[4px]"
    },
      h("span", { "data-slot": "questionnaire-choice-indicator-dot", className: "hidden rounded-full group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block bg-primary-foreground size-2" }),
      h(CheckIcon, { "data-slot": "questionnaire-choice-indicator-check", className: "hidden group-data-[type=radio]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block size-3.5" })),
    h(QuestionnairePrimitive.ChoiceLabel, { "data-slot": "questionnaire-choice-label", className: "flex min-w-0 flex-1 flex-col leading-snug gap-1" }, children),
    h(QuestionnairePrimitive.ChoiceShortcut, {
      "data-slot": "questionnaire-choice-shortcut",
      className: "pointer-events-none ms-auto hidden shrink-0 group-data-[shortcut]/questionnaire-choice:inline-flex border-input bg-background text-muted-foreground size-5 translate-y-[calc(var(--spacing)*0.45)] group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 items-center justify-center rounded-md border font-sans tabular-nums text-[0.625rem] font-medium leading-none shadow-xs"
    }));
}
function QuestionnaireChoiceDescription({ className, ...props }) {
  return h("span", { "data-slot": "questionnaire-choice-description", className: cn("text-muted-foreground", className), ...props });
}
function QuestionnaireInput({ className, ...props }) {
  return h("div", { "data-slot": "questionnaire-input-wrapper", className: "group/questionnaire-input relative min-w-0 w-full" },
    h(QuestionnairePrimitive.Input, {
      "data-slot": "questionnaire-input",
      className: cn(
        "min-h-11 w-full min-w-0 transition-[color,box-shadow,background-color] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0",
        "selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground",
        "dark:bg-input/30 border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 h-9 rounded-md border bg-transparent px-2.5 py-1 text-base shadow-xs focus-visible:ring-3 aria-invalid:ring-3 md:text-sm",
        className
      ),
      ...props
    }));
}
// Teks bawaan "Pilih satu jawaban untuk melanjutkan." cocok untuk pertanyaan wajib; pertanyaan opsional mengisi children sendiri.
function QuestionnaireError({ className, children = "Pilih satu jawaban untuk melanjutkan.", ...props }) {
  return h(QuestionnairePrimitive.Error, { "data-slot": "questionnaire-error", className: cn("text-destructive dark:text-red-400 text-sm", className), ...props }, children);
}
function QuestionnaireActions({ className, ...props }) {
  return h("div", { "data-slot": "questionnaire-actions", className: cn("grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:min-h-9", className), ...props });
}
function QuestionnairePrevious({ children, className, size = "default", variant = "outline", ...props }) {
  return h(QuestionnairePrimitive.Previous, { "data-slot": "questionnaire-previous", "data-size": size, "data-variant": variant, className: cn(buttonVariants({ size, variant }), "col-start-1 row-start-1 min-h-11 justify-self-start sm:min-h-0", className), ...props }, children ?? "Sebelumnya");
}
function QuestionnaireSkip({ children, className, size = "default", variant = "outline", ...props }) {
  return h(QuestionnairePrimitive.Skip, { "data-slot": "questionnaire-skip", "data-size": size, "data-variant": variant, className: cn(buttonVariants({ size, variant }), "col-start-2 row-start-1 min-h-11 justify-self-end sm:min-h-0", className), ...props }, children ?? "Lewati");
}
function QuestionnaireNext({ children, className, size = "default", variant = "default", ...props }) {
  return h(QuestionnairePrimitive.Next, { "data-slot": "questionnaire-next", "data-size": size, "data-variant": variant, className: cn(buttonVariants({ size, variant }), "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0", className), ...props }, children ?? "Lanjut");
}
function QuestionnaireSubmit({ children, className, size = "default", variant = "default", ...props }) {
  return h(QuestionnairePrimitive.Submit, { "data-slot": "questionnaire-submit", "data-size": size, "data-variant": variant, className: cn(buttonVariants({ size, variant }), "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0", className), ...props }, children ?? "Kirim");
}

// ---- trace ----
function Trace({ className, ...props }) {
  return h("div", {
    "data-slot": "trace",
    className: cn("flex w-full min-w-0 flex-col *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:text-left *:has-[>[data-slot=trace-line]]:outline-none gap-2 *:has-[>[data-slot=trace-line]]:rounded-md *:has-[>[data-slot=trace-line]]:focus-visible:ring-3 *:has-[>[data-slot=trace-line]]:focus-visible:ring-ring/50", className),
    ...props
  });
}
function TraceLine({ className, status, ...props }) {
  return h("span", {
    "data-slot": "trace-line", "data-status": status,
    className: cn("flex w-fit max-w-full min-w-0 items-center text-muted-foreground transition-colors in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive dark:data-[status=error]:text-red-400 data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:italic data-[status=running]:*:data-[slot=trace-title]:shimmer gap-2 text-sm", className),
    ...props
  });
}
function TraceIcon({ className, ...props }) {
  return h("span", { "data-slot": "trace-icon", "aria-hidden": "true", className: cn("flex shrink-0 items-center justify-center [&_svg]:pointer-events-none size-4 [&_svg:not([class*='size-'])]:size-4 [[data-slot=trace-title]~&]:-ml-1", className), ...props });
}
function TraceTitle({ className, ...props }) {
  return h("span", { "data-slot": "trace-title", className: cn("min-w-0 truncate motion-reduce:shimmer-none", className), ...props });
}
function TraceDescription({ className, ...props }) {
  return h("span", { "data-slot": "trace-description", className: cn("shrink-0 text-muted-foreground tabular-nums", className), ...props });
}
function TraceCollapsible({ className, ...props }) {
  return h(Collapsible, { "data-slot": "trace-collapsible", className: cn("flex w-full min-w-0 flex-col", className), ...props });
}
function TraceCollapsibleTrigger({ className, children, ...props }) {
  return h(CollapsibleTrigger, {
    "data-slot": "trace-collapsible-trigger",
    className: cn("group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center text-left text-muted-foreground transition-colors outline-none hover:text-foreground has-[[data-status=error]]:text-destructive dark:has-[[data-status=error]]:text-red-400 gap-1 rounded-md focus-visible:ring-3 focus-visible:ring-ring/50", className),
    ...props
  },
    children,
    h(TraceIcon, { className: "transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90" }, h(ChevronRightIcon)));
}
function TraceCollapsibleContent({ className, children, ...props }) {
  return h(CollapsibleContent, {
    "data-slot": "trace-collapsible-content",
    className: "min-w-0 overflow-hidden [--radix-accordion-content-height:var(--radix-collapsible-content-height)] data-open:animate-accordion-down data-closed:animate-accordion-up duration-200",
    ...props
  },
    h("div", { "data-slot": "trace-collapsible-content-inner", className: cn("min-w-0 wrap-break-word text-muted-foreground mt-2 mb-1 ml-[calc(var(--spacing)*2-1px)] border-l pr-1 pl-4 leading-relaxed", className) }, children));
}

export {
  Attachment, AttachmentGroup, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction, AttachmentTrigger,
  BubbleGroup, Bubble, BubbleContent, BubbleReactions,
  Marker, MarkerIcon, MarkerContent, markerVariants,
  MessageGroup, Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader,
  MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton,
  useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility,
  Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoiceDescription, QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSkip, QuestionnaireSubmit, QuestionnaireTitle,
  Trace, TraceLine, TraceIcon, TraceTitle, TraceDescription, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent
};

/** Peta data-slot -> nama tampilan, format sama dengan SLOT_NAMES di kit.js (sesi utama menggabungkannya). */
export const SLOT_NAMES_AI = {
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
  "trace-collapsible-content-inner": "Trace › TraceCollapsibleContentInner"
};
