#!/usr/bin/env bash
# Deterministic DS build for Claude Design sync (threditor — Tailwind v4, @/ alias).
# Emits a mini-package (ds-lib/) from the clean DS barrel src/ds/index.ts:
# compiled JS + .d.ts for component discovery, plus the Tailwind-compiled
# stylesheet (ds-lib/ds.css).
set -euo pipefail
cd "$(dirname "$0")/.."   # repo root
export PATH="$HOME/.local/node/bin:$PATH"

OUT="ds-lib"
rm -rf "$OUT"

# tsc via a dedicated tsconfig that inherits the app's @/ path alias.
# rootDir = src/ds → flat ds-lib/*.js + *.d.ts incl. the barrel index.{js,d.ts}.
# noEmitOnError:false → emit despite any type errors; don't abort under set -e.
npx tsc -p .design-sync/tsconfig.ds.json || true

cat > "$OUT/package.json" <<'JSON'
{ "name": "threditor-app", "version": "0.1.0", "main": "index.js", "types": "index.d.ts" }
JSON

# Tailwind v4 compiled stylesheet (bounded scope + safelist).
# Pinned to the installed engine version.
npx @tailwindcss/cli@4.2.2 -i .design-sync/ds-input.css -o "$OUT/ds.css" --minify

echo "built $OUT ($(find "$OUT" -name '*.d.ts' | wc -l | tr -d ' ') .d.ts) + ds.css ($(wc -c < "$OUT/ds.css" | tr -d ' ') bytes)"
