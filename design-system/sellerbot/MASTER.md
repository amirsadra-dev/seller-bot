# SellerBot — Operations Ledger

Design system for SellerBot, a Persian RTL platform for seller management, bank
incentive capacity, credit-facility orders and operational review.

## Direction

The interface behaves like a **private-banking operations desk**: bone paper,
petrol ink, ruled registers, tabular figures, and a working console rather than
a stack of marketing cards. Every ornamental device comes from financial
documents — docket numbers, registers, seals, engraved guilloche — but is used
sparingly, once per surface.

**Avoid:** gradient hero cards, glassmorphism, floating rounded tiles, emoji
icons, purple/pink AI gradients, icon-card grids, fake balances or promises.

## Tokens

Defined in `src/app/globals.css` under `@theme`.

| Role | Token | Value |
| --- | --- | --- |
| Canvas | `paper` | `#f1f0e8` |
| Surface | `sheet` | `#faf9f3` |
| Raised surface | `sheet-raised` | `#fdfcf8` |
| Primary text | `ink-950` | `#0a1411` |
| Secondary text | `ink-500` | `#4f6a5e` |
| Muted text | `ink-400` | `#6a8074` |
| Structural accent | `seal-600` | `#155066` |
| Value accent | `brass-500` | `#9b793e` |
| Exception only | `rust-600` | `#a4422e` |
| Hairline | `line` | `#d8d8cb` |
| Strong rule | `line-strong` | `#bdbead` |

Rules:

- Brass marks financial value, the active module and the single premium accent.
- Rust is reserved for limits, rejection, and errors. Never use it for emphasis.
- No raw hex values in components; use semantic tokens.
- Contrast is kept at or above 4.5:1 for body text on both paper and sheet.

## Typography

- One family: **Yekan Bakh Variable** (`--font-yekan-bakh`), weights 400–800.
- Display: `text-display`, 1.2 line-height, tight `-0.028em` tracking.
- Section title: `text-title`, 1.32 line-height.
- Lead: `text-lead`, 1.95 line-height for Persian reading comfort.
- Micro labels: `.micro-label` (10px, 600, tabular) only for Latin/system meta.
- Figures use tabular numerals (`.tnum`, table cells, `time`).
- Persian digits are used in UI copy; Latin identifiers stay `dir="ltr"`.

## Layout

- Container: `1200px`, gutters `20 / 32 / 40px`.
- Vertical rhythm: `section-y` = `clamp(3.25rem, 5.5vw, 5.5rem)`.
- Grid: 12 columns on `lg`; asymmetric content/support splits (7/5, 8/4).
- Structure is drawn with **rules**, not shadows. One shadow exists for the
  console (`--shadow-console`) and one for pressed paper (`--shadow-sheet`).
- Radius is 2–7px; circles only for seals, status dots and avatars.

## RTL

- `html lang="fa" dir="rtl"`; all spacing uses logical properties
  (`ps`, `pe`, `ms`, `me`, `start`, `end`).
- Directional icons (arrows, chevrons) are flipped or chosen for RTL.
- Numeric/ID columns may set `dir="ltr"` without breaking the table flow.
- Charts read right-to-left: first period at the inline start.

## Core components

- **Console** (`.console`): chrome bar, rail, KPI strip, chart, data tables,
  detail panel. Fully interactive sample data, explicitly labelled as such.
- **Register table** (`.data-table`): hairline rows, header on paper, hover on
  brass-50, no zebra striping, no card wrapper.
- **SectionHeading**: docket number + eyebrow + rule + title + description +
  optional meta. The rule carries structure.
- **Capability register**: numbered module rows with an explicit status column.
- **Workflow rail**: hairline spine, numbered nodes, human/automatic badges.
- **Control matrix**: dark surface, numeric rows, mode column.
- **Seal**: double outline, rotated, used once per page at most.
- **Buttons**: squared; primary is ink, secondary is ruled paper, on-dark is
  outlined; focus ring is seal-600 with 2px offset.

## Motion

- One coordinated entrance: rule draw, sheet rise, console rise, chart draw.
- 200–300ms for hover/focus; no perpetual floating decoration except none.
- All animation is disabled by `prefers-reduced-motion`.
- No motion that conveys information alone.

## Accessibility

- Skip link, one `main#main-content`, labelled navigation landmarks.
- All interactive controls are native buttons/links; tables have scoped headers.
- Focus-visible ring on every interactive element; 44px targets on mobile where
  practical.
- Charts carry a text alternative; status always has a label, never color alone.
- Forms keep persistent labels, inline errors and `aria-invalid`/`aria-describedby`.
