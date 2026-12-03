---
name: HUM Developers
description: Elevation Curtain & Brass Index design system for HUM Developers Mumbai residential portfolio
colors:
  basalt: "#141311"
  basalt-soft: "#1d1b18"
  ivory: "#f5f1e8"
  ivory-muted: "#ebe4d5"
  bronze: "#b08d57"
  bronze-dim: "#735830"
  stone: "#59544d"
  stone-border: "#d9d1c2"
  ink-light: "#f6eee1"
  ink-light-muted: "#c8c1b4"
  ink-dark-muted: "#4b4740"
typography:
  display:
    fontFamily: "Charis SIL, Georgia, serif"
    fontSize: "clamp(2.75rem, 5.4vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Charis SIL, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline-lg:
    fontFamily: "Charis SIL, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Charis SIL, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Vend Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-compact:
    fontFamily: "Vend Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Vend Sans, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.14em"
  caption:
    fontFamily: "Vend Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.14em"
  micro:
    fontFamily: "Vend Sans, sans-serif"
    fontSize: "10px"
    fontWeight: 400
    letterSpacing: "0.26em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "80px"
components:
  button-primary-light:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.basalt}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-primary-light-hover:
    backgroundColor: "{colors.bronze}"
    textColor: "{colors.basalt}"
  button-primary-dark:
    backgroundColor: "{colors.basalt}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-outline-bronze:
    backgroundColor: "transparent"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  input-dark:
    backgroundColor: "{colors.basalt-soft}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
---

# Design System: HUM Developers

## Overview

**Creative North Star: "Elevation Curtain & Brass Index"**

HUM Developers' digital system translates contemporary residential architecture into alternating planes of matte charcoal basalt and warm ivory rag paper, joined by fine brushed-bronze rules and sharp rectangular geometry. Rather than presenting real estate listings as generic rounded cards or gradient hero banners, the interface reads like an architectural elevation directory: calm typography, full-bleed dusk and daylight building renders, and disciplined hairline tables that prioritize clarity and trust.

The system deliberately rejects rounded card templates, neon accents, decorative glassmorphism, gradient text, and fabricated eyebrow kickers above section headings.

**Key Characteristics:**
- High-contrast band alternation between charcoal basalt (`#141311`) and warm ivory (`#F5F1E8`) sections.
- Zero-radius rectangular architectural framing (`0px`) across buttons, inputs, dropdown menus, and image bays.
- Self-hosted editorial serif (`Charis SIL`) paired with geometric UI sans (`Vend Sans`) with tabular numerals for portfolio metrics and plate numbers.
- Single-axis brushed-bronze rules (`#B08D57`) replacing drop shadows as the primary structural divider.

## Colors

The palette anchors dark architectural framing and light editorial reading surfaces with one restrained metallic accent.

### Primary
- **Brushed Bronze** (`#B08D57`): Used for structural hairline rules, vertical elevation mullions, the architectural `H` monogram, active state fills, focus rings, and text underlines.
- **Deep Bronze** (`#735830`): Used on warm ivory grounds for secondary links and custom scrollbar thumbs where ≥4.5:1 contrast against ivory is required.

### Neutral
- **Charcoal Basalt** (`#141311`): Ground for the hero curtain, achievements ledger, philosophy split, journey timeline, enquiry hub, and footer.
- **Charcoal Surface** (`#1D1B18`): Elevated dark surface for form fields, dropdown panels, and contact cards.
- **Warm Ivory** (`#F5F1E8`): Primary ground for editorial introduction, development portfolio, presence survey, and homeowner trust sections.
- **Warm Ivory Muted** (`#EBE4D5`): Secondary light surface for precinct drawers and nested comparison panels.
- **Stone Border** (`#D9D1C2`): Hairline structural divider across ivory sections and specification strips.
- **Stone Grey** (`#6D6963`) / **Muted Dark Ink** (`#524E47`): Supporting text on ivory surfaces.
- **Warm Ivory Ink** (`#F6EEE1`) / **Light Muted Ink** (`#C8C1B4`): Primary and secondary text on charcoal basalt surfaces.

### Named Rules
**The Alternating Ground Rule.** Major homepage bands alternate strictly between charcoal basalt and warm ivory separated by a bronze or stone rule so scrolling maintains clear structural cadence without card clutter.

**The Restrained Bronze Rule.** Brushed bronze serves exclusively as structural framing, active state emphasis, and precision indicators—never as wide decorative gradients or glowing halos.

## Typography

**Display Font:** `Charis SIL` (with `Georgia, 'Times New Roman', serif` fallback), self-hosted (`400` and `700`).
**Body Font:** `Vend Sans` (with `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` fallback), self-hosted variable (`300–700`).

**Character:** `Charis SIL` brings authoritative, bookish editorial stature to large headlines and project titles, while `Vend Sans` keeps navigation, configuration tables, and enquiry forms compact, neutral, and legible across desktop and mobile.

### Hierarchy
- **Display** (`400`, `clamp(2.75rem, 5.4vw, 5.25rem)`, `1.03` line-height, `-0.02em` tracking): Reserved for the hero headline (`Building More Than Homes.`) and inner page H1 titles.
- **Headline** (`400`, `3rem`–`3.5rem`, `1.08–1.15` line-height): Major section headings (`Spaces Designed for Better Living.`, `An Approach Built on Trust.`).
- **Title** (`400`, `1.5rem`–`2.25rem`, `1.2` line-height): Individual project titles, journey phases, and form headers.
- **Body** (`400`, `15px`–`17px`, `1.6–1.7` line-height): Editorial paragraphs constrained to `44ch–64ch` measure.
- **Label** (`500`, `12px`, `0.12em–0.16em` tracking, uppercase): Table keys, configuration headers, and form field labels.

### Named Rules
**The No-Kicker Rule.** Section headings stand directly on their typographic scale without decorative uppercase eyebrow tags sitting above them.

## Layout

Content lives inside a centered `1440px` maximum-width architectural frame with consistent horizontal gutters (`20px` mobile, `32px` tablet, `56px` desktop).

- **Hero Split:** A `28px` vertical bronze drafting tick ruler edges a `47%` charcoal thesis bay alongside a `53%` three-column vertical tower elevation triptych (`tower-bay-1`, `tower-bay-2`, `tower-bay-3`) on desktop, stacking cleanly into a headline-first column above a 3-column elevation strip on mobile.
- **Asymmetric Portfolio:** Developments alternate between wide horizontal spreads (`7/5` and `5/7` column splits) and paired vertical/landscape plates (`5/7`) rather than uniform 4-card grids.
- **Spacing Rhythm:** Section vertical padding runs `80px` (`py-20`) on mobile and `112px` (`py-28`) on desktop, with tighter internal grouping (`16px–24px`).

## Elevation & Depth

This is a **flat, line-ruled architectural system**—depth comes from tonal contrast between charcoal and ivory grounds, crisp `1px` bronze/stone hairlines, and architectural parallax rather than drop shadows. The sole shadow (`shadow-2xl`) appears on the floating navigation dropdown panel over light/dark scroll regions.

**The Hairline Division Rule.** Adjacent surfaces and specification rows separate via `1px` stone (`#D9D1C2`) or translucent bronze (`rgba(176, 141, 87, 0.34)`) rules rather than blurred elevation cards.

## Shapes

Every container, button, input field, badge, and image frame uses sharp `0px` corners (`rounded-none`), reinforcing the precision of architectural blueprints and stone joinery. Motion relies on GPU-composited `transform`, `opacity`, and `clip-path` transitions using `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`), gated for fine pointers (`@media (hover: hover) and (pointer: fine)`) and toned to opacity-only under `prefers-reduced-motion: reduce`.

## Components

### Buttons
- **Shape:** Sharp rectangular (`0px` radius).
- **Primary (on dark):** Warm ivory fill (`#F5F1E8`), charcoal basalt text (`#141311`), `14px 24px` padding; shifts to brushed bronze (`#B08D57`) on hover and scales `0.97` on `:active`.
- **Primary (on light):** Charcoal basalt fill (`#141311`), warm ivory text (`#F5F1E8`), `12px 24px` padding; shifts to brushed bronze (`#B08D57`) with charcoal ink on hover.
- **Secondary / Header CTA:** Transparent fill with `1px` bronze border (`rgba(176, 141, 87, 0.75)`), warm ivory text, `10px 20px` padding.

### Navigation
- Fixed `80px` header transitioning smoothly (`200ms`) from translucent charcoal over the hero to solid charcoal (`#141311` at `96%`) on scroll, bordered below by a bronze hairline.
- Origin-aware dropdown (`transform-origin: top left`) for the 4 developments and mobile slide-down drawer (`320ms` `--ease-drawer`).

### Inputs / Fields
- **Style:** Sharp rectangular dark fields (`#1D1B18`), `1px` bronze border (`rgba(176, 141, 87, 0.35)`), `12px 16px` padding, warm ivory text (`#F6EEE1`).
- **Focus & Error:** Border sharpens to solid `#B08D57` on focus; validation errors display inline beneath the field in `#E07B6C` with `aria-invalid` and `aria-describedby`.

### Architectural Plates
- Edge-to-edge full-bleed imagery framed in `1px` borders with fine-pointer `scale(1.035)` zoom over `650ms` `--ease-out` and paired specification strips (`Location` and `Configurations`).

## Do's and Don'ts

### Do:
- **Do** alternate charcoal basalt (`#141311`) and warm ivory (`#F5F1E8`) grounds cleanly across full-bleed horizontal sections.
- **Do** keep corners sharp (`0px`) and animate strictly via `transform`, `opacity`, and `clip-path` under `300ms` for UI controls.
- **Do** keep unverified project data (prices, possession dates, RERA numbers, travel times) editable and absent until verified.

### Don't:
- **Don't** add rounded cards, pill buttons, glowing halos, neon hues, or gradient text.
- **Don't** place small uppercase eyebrow kickers above section headings.
- **Don't** animate `width`, `height`, `margin`, `padding`, `top`, or `left`, or use `transition: all`.
