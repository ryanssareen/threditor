# design-sync notes — threditor (skin-editor)

Next.js 15 / React 19 app, **Tailwind v4** (`tailwindcss@4.2.2`, CSS `@theme`,
no `tailwind.config`), `@/*` → `./*` path alias (ROOT-based, not `src`). A 3D
Minecraft skin editor. There is no reusable-primitive library — the UI lives in
`app/` route folders, much of it coupled to the React Three Fiber canvas + a
zustand editor store. The sync extracts the cleanest **presentational** pieces
into a dedicated clean tree `src/ds/` and ships them on `window.ThreditorApp`.

## Build
- `bash .design-sync/build-ds.sh` (cfg.buildCmd): `tsc -p .design-sync/tsconfig.ds.json`
  (extends the app tsconfig; rootDir = `src/ds`) → flat `ds-lib/*.js` + `*.d.ts`
  + the barrel `ds-lib/index.{js,d.ts}`, named `package.json`. Then
  `@tailwindcss/cli@4.2.2` (pinned to the installed engine) compiles
  `ds-lib/ds.css` from `.design-sync/ds-input.css`.
- Entry is `ds-lib/index.js` (`ds-lib/package.json` main/types → index.{js,d.ts}).
- `cfg.tsconfig = "../tsconfig.json"` so the converter's esbuild resolves `@/`.
- `tsc` runs with `|| true` + `noEmitOnError:false` — emit despite type errors.
- The ds.ds tsconfig sets `"plugins": []` to drop the app's `next` TS plugin
  (irrelevant to the standalone emit).

## Component scope — 7 carded (all authored previews)
All seven are in `src/ds/` (clean copies, NO `@/` or `next/*` deps):
- **LandingHero** — marketing hero (rotating prompt ticker, pixel SVG on a
  checkerboard stage). `'use client'`, client state preserved.
- **LandingFeatures** — six-up feature grid (mono index + cyan hover underline).
- **LandingStrip** — stats strip (mono numerals + uppercase labels).
- **LandingFooter** — three-column mono footer.
- **MarketingHeader** — sticky blurred top bar; `usePathname` → `activePath` prop.
- **SkinCard** — gallery card; the app's Firebase like-network call is removed,
  heart is a purely-local optimistic toggle (`initialLiked`, `onToggleLike`).
- **TemplateCard** — editor template tile w/ hatched "Unavailable" fallback.

`GallerySkin` + `TemplateMeta` types are inlined (narrowed presentational
subsets) into SkinCard.tsx / TemplateCard.tsx so the DS tree has zero `@/`
deps; both are `componentSrcMap: null` (exported types, not components — the
build excludes them from the 7 cards automatically).

**Skipped (correctly):** the entire `app/editor/_components/*` engine (canvas,
toolbar, sidebar, layer panel, status bar, overlays — all zustand-store and/or
R3F coupled), the dialogs (`AuthDialog`, `AIGenerateDialog`, `PublishDialog`,
`ExportDialog` — store + Firebase + portal coupling), `GalleryGrid` (router +
auth provider + fetch), `AuthForm`/`UserMenu`/`EditorHeader` (auth context).

## The next/* → plain-HTML swap (the load-time crash fix)
Per the find-me-a-race / portfolio NOTES: bundling `next/link`,`next/image`,
`next/navigation` drags the Next runtime into the IIFE, which reads
`process.env.__NEXT_*` at module load → **`ReferenceError: process is not
defined`** crashes the WHOLE bundle in the static preview harness. So every
`src/ds/` copy swaps:
- `next/link` → plain `<a>` (Footer, Header, Hero, SkinCard) — nav is inert in
  static designs, visually identical.
- `next/image` → plain `<img>` (none needed; SkinCard/TemplateCard already used
  `<img>` in app source).
- `usePathname()` → `activePath` prop (MarketingHeader).
Confirm with `grep -rn "next/" src/ds/` → empty (eslint-disable comments aside).

## CSS / safelist — TWO idioms
The marketing components use **semantic CSS classes** (`.btn`, `.hero`,
`.feature-card`, `.landing-strip__*`, `.landing-header__*`, `.section__*`) — NOT
Tailwind utilities. Those rules are mirrored VERBATIM from `app/globals.css`
into `ds-input.css`. The gallery/editor cards use **Tailwind v4 utilities**
(`bg-ui-surface`, `border-ui-border`, `text-accent`, `hover:border-accent/40`,
`data-[liked=true]:text-accent`, `data-[active=true]:bg-accent`) — these are
picked up by the `@source "../src/ds"` scan (static strings) + a bounded
`@source inline(...)` for the variant/slash-opacity forms. The `@theme` block
(OLED-dark surfaces #000/#0A0A0A/#171717/#262626, electric-cyan #00E5FF accent,
Geist + JetBrains Mono, square radii) is mirrored from globals.css.
**Mirror any globals.css `@theme` / landing-class change into ds-input.css.**
ds.css ≈ 18.8KB minified (bounded). Geist + JetBrains Mono shipped via a Google
Fonts `@import` (the app sets `--font-geist`/`--font-jetbrains-mono` via
next/font; undefined standalone → 1 informational `[FONT_REMOTE]`, non-blocking).

## Overrides
`MarketingHeader` + `TemplateCard` are `cardMode: "column"` — their multi-story
previews render wider than the default grid cell (header full-width nav; the
TemplateCard `Row` story has 3 tiles). Column mode keeps all stories full-width.

## Converter invocation
```
bash .design-sync/build-ds.sh   # → ds-lib/ (index.js + .d.ts + ds.css)
node .ds-sync/package-build.mjs --config .design-sync/config.json \
  --node-modules ./node_modules --entry ./ds-lib/index.js --out ./ds-bundle
DS_CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  node .ds-sync/package-validate.mjs ./ds-bundle      # → ✓ bundle is complete (exit 0)
node .ds-sync/resync.mjs --config .design-sync/config.json \
  --node-modules ./node_modules --entry ./ds-lib/index.js --out ./ds-bundle
```
**resync REQUIRES `--entry ./ds-lib/index.js`** — without it the dts scanner
looks for `node_modules/threditor-app/package.json` (the package isn't installed
into node_modules; it lives in `ds-lib/`) and crashes with ENOENT. Render check
uses system Google Chrome via `DS_CHROMIUM_PATH` (the `.ds-sync/` playwright has
no bundled browser).

## Re-sync risks
- Token / landing-class drift: `ds-input.css` duplicates `app/globals.css`
  `@theme` + all the `.landing-*`/`.hero`/`.feature-card`/`.btn` rules.
- next/* swap drift: re-extracting from `app/` must re-apply the `<a>`/prop
  swaps, and re-inline the `GallerySkin`/`TemplateMeta` types.
- Tailwind CLI pinned (`@tailwindcss/cli@4.2.2`) to match the engine.
- New `src/ds/` exports auto-include on rebuild (add to the barrel `index.ts`
  with a RELATIVE specifier — the dts scanner does not follow the `@/` alias).
- Always pass `--entry ./ds-lib/index.js` to resync.
```
