# threditor UI — how to build with this design system

A small, presentational React + **Tailwind v4** design system extracted from
**threditor**, a free, open-source 3D Minecraft skin editor (Next.js 15 /
React 19). Components are imported from `window.ThreditorApp`. The look is an
**OLED-dark surface stack** with an **electric-cyan** accent, square radii, and
a **type-as-icon** discipline (mono numerals and uppercase micro-labels stand in
for icons — there is no icon set).

## Setup — no provider needed
Components are self-contained. The bundled `ds.css` sets the page background
(`--color-ui-base`, near-black `#0A0A0A`), the dark color-scheme, and the
**Geist** (sans) + **JetBrains Mono** fonts. There is no light mode — the app is
dark-only.

## The palette (mirrored from globals.css `@theme`)
| Token | Value | Use |
|---|---|---|
| `--color-canvas` | `#000000` | true-black canvas / stage |
| `--color-ui-base` | `#0A0A0A` | page background |
| `--color-ui-surface` | `#171717` | cards, panels, header |
| `--color-ui-border` | `#262626` | hairline borders |
| `--color-accent` | `#00E5FF` | electric cyan — the only accent |
| `--color-accent-hover` | `#66FFFF` | accent hover |
| `--color-text-primary` | `#EDEDED` | headings / body |
| `--color-text-secondary` | `#A3A3A3` | secondary copy |
| `--color-text-muted` | `#525252` | mono micro-labels |

Radii are deliberately small: `--radius-sm` `2px`, `--radius-md` `6px`,
`--radius-lg` `8px`. Buttons and inputs are nearly square (`2px`).

## Two styling idioms
This DS mixes two conventions, by component origin:

1. **Marketing / landing components** (`LandingHero`, `LandingFeatures`,
   `LandingStrip`, `LandingFooter`, `MarketingHeader`) use **semantic CSS
   classes** shipped in `ds.css` — e.g. `.btn .btn-primary`, `.hero`,
   `.feature-card`, `.section__title-accent`, `.landing-strip__num`. You do not
   compose these with Tailwind; they are self-contained blocks.
2. **Gallery / editor cards** (`SkinCard`, `TemplateCard`) use **Tailwind v4
   utilities** mapped to the brand tokens — e.g. `bg-ui-surface`,
   `border-ui-border`, `text-accent`, `hover:border-accent/40`, and
   `data-[liked=true]:text-accent` / `data-[active=true]:bg-accent`
   state-driven variants.

Buttons (semantic): `.btn` + one of `.btn-primary` (cyan fill, black text),
`.btn-outline`, `.btn-ghost` (border-only); add `.btn-lg` for the hero size.

## Components (all in `window.ThreditorApp`)
- **LandingHero** — the marketing hero: copy + CTAs on the left, a pixel-art
  character on a checkerboard stage with a live rotating prompt ticker on the
  right. Radial cyan/orange glow background. Self-contained (no props).
- **LandingFeatures** — six-up feature grid; OLED cards with a cyan underline
  that wipes in on hover and a mono numeric index. No props.
- **LandingStrip** — compact stats strip (mono numerals + uppercase labels,
  hairline separators). No props.
- **LandingFooter** — three-column mono footer (project + license, nav links,
  Mojang disclaimer). No props. (next/link → `<a>`; nav is inert in designs.)
- **MarketingHeader** — sticky blurred top bar: wordmark, mono uppercase nav,
  ghost + primary CTAs. Prop: `activePath?` highlights the matching nav link.
  (next/link → `<a>`; `usePathname` → the `activePath` prop.)
- **SkinCard** — gallery card for a published skin: pixelated thumbnail on an
  inset canvas, name + owner byline, a local optimistic like toggle (heart +
  count), and up to four tag chips. Props: `skin` (`GallerySkin`),
  `initialLiked?`, `onToggleLike?`. *Presentational: the app's Firebase
  like-network call is removed — the heart is a purely local toggle.*
- **TemplateCard** — editor template tile: square thumbnail (with a
  diagonal-hatch "Unavailable" fallback on image error), mono label, and a
  Classic/Slim variant chip. Props: `template` (`TemplateMeta`), `onClick?`.

## Where the truth lives
Read the bound `ds.css` for compiled tokens + the semantic landing classes, and
each component's `<Name>.d.ts` / `<Name>.prompt.md` before composing.

## One idiomatic snippet
```jsx
<SkinCard
  skin={{
    id: 'sk1', name: 'Forest Knight', ownerUsername: 'pixelsmith',
    thumbnailUrl: '/thumbs/forest-knight.png',
    tags: ['knight', 'green', 'armor'], likeCount: 128,
  }}
/>
```

# ThreditorApp (threditor-app@0.1.0)

This design system is the published threditor-app React library, bundled as a single
browser global. All 7 components are the real upstream code.

## Where things are

- `_ds_bundle.js` — the whole-DS bundle at the project root; loads every component to `window.ThreditorApp`. First line is a `/* @ds-bundle: … */` metadata header.
- `styles.css` — the single stylesheet entry: it `@import`s the tokens, fonts, and component styles (`_ds_bundle.css`). Link this one file.
- `components/<group>/<Name>/<Name>.prompt.md` (example JSX + variants), `<Name>.d.ts` (types), `<Name>.html` (variant grid).
- `tokens/*.css` — CSS custom properties, names verbatim from upstream.
- `fonts/` — `@font-face` files + `fonts.css` (when the package ships fonts).

For a specific component, `read_file("components/<group>/<Name>/<Name>.prompt.md")`.

## Loading

Add these two lines to your page once (React must be on the page first):

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
```

Components are then available at `window.ThreditorApp.*`. Mount into a dedicated child node (e.g. `<div id="ds-root">`), not the host page's own React root, so the two trees don't collide:

```jsx
const { LandingFeatures } = window.ThreditorApp;
ReactDOM.createRoot(document.getElementById('ds-root')).render(<LandingFeatures />);
```

## Tokens

44 CSS custom properties from threditor-app. Names are
preserved verbatim from upstream. They are declared inside `_ds_bundle.css` (this DS ships one compiled stylesheet rather than separate token files).

- **color** (21): `--tw-border-style`, `--tw-shadow-color`, `--tw-inset-shadow-color`, …
- **spacing** (4): `--tw-inset-shadow`, `--tw-inset-shadow-alpha`, `--tw-inset-ring-shadow`, …
- **typography** (6): `--tw-font-weight`, `--font-sans`, `--font-mono`, …
- **radius** (3): `--radius-sm`, `--radius-md`, `--radius-lg`
- **shadow** (5): `--tw-shadow`, `--tw-shadow-alpha`, `--tw-ring-shadow`, …
- **other** (5): `--tw-ring-offset-width`, `--spacing`, `--default-transition-duration`, …

## Components

### general
- `LandingFeatures` — threditor design system  LandingFeatures
- `LandingFooter` — threditor design system  LandingFooter
- `LandingHero`
- `LandingStrip` — threditor design system  LandingStrip
- `MarketingHeader`
- `SkinCard`
- `TemplateCard`
