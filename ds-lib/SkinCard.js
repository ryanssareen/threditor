'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * threditor design system — SkinCard
 *
 * Gallery card for a published skin: pixelated thumbnail on an inset canvas,
 * name + owner byline, a like toggle (heart glyph + count), and up to four
 * tag chips. OLED-dark surface with a cyan hover border. Tailwind utilities
 * against the brand token palette.
 *
 * Presentational DS copy of app/gallery/_components/SkinCard.tsx:
 *   - `next/link` → plain `<a>` (avoids the Next process.env load-time crash).
 *   - the Firebase like-toggle network call is removed; the heart is a purely
 *     local optimistic toggle (no token, no fetch, no app store). `initialLiked`
 *     seeds it; `onToggleLike` is an optional callback for the host.
 *   - `GallerySkin` type from `@/lib/firebase/gallery` is inlined (narrowed
 *     presentational subset) so the DS tree has no `@/` dependencies.
 */
import { useState } from 'react';
export function SkinCard({ skin, initialLiked = false, onToggleLike }) {
    const [liked, setLiked] = useState(initialLiked);
    const [count, setCount] = useState(skin.likeCount);
    const handleLike = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const next = !liked;
        setLiked(next);
        setCount((c) => (next ? c + 1 : Math.max(0, c - 1)));
        onToggleLike?.(next);
    };
    return (_jsxs("article", { "data-testid": `skin-card-${skin.id}`, "data-skin-id": skin.id, className: "group overflow-hidden rounded-lg border border-ui-border bg-ui-surface transition-colors hover:border-accent/40", children: [_jsx("a", { href: `/skin/${skin.id}`, className: "block", "data-testid": `skin-card-link-${skin.id}`, children: _jsx("div", { className: "flex items-center justify-center bg-ui-base p-4", children: _jsx("img", { src: skin.thumbnailUrl, alt: skin.name, width: 128, height: 128, loading: "lazy", style: { imageRendering: 'pixelated' }, className: "h-32 w-32" }) }) }), _jsxs("div", { className: "px-3 py-2", children: [_jsxs("div", { className: "flex items-start justify-between gap-2", children: [_jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("a", { href: `/skin/${skin.id}`, className: "block truncate text-sm font-medium text-text-primary hover:text-accent", children: skin.name }), _jsxs("p", { className: "truncate text-xs text-text-secondary", children: ["by", ' ', _jsx("a", { href: `/u/${skin.ownerUsername}`, "data-testid": `skin-card-owner-${skin.id}`, className: "hover:text-accent hover:underline", children: skin.ownerUsername })] })] }), _jsxs("button", { type: "button", "data-testid": `skin-card-like-${skin.id}`, "data-liked": liked ? 'true' : 'false', "aria-label": liked ? 'Unlike' : 'Like', "aria-pressed": liked, onClick: handleLike, className: "flex shrink-0 items-center gap-1 rounded border border-ui-border px-2 py-1 font-mono text-xs text-text-secondary transition-colors hover:border-accent/60 hover:text-accent disabled:opacity-60 data-[liked=true]:border-accent data-[liked=true]:text-accent", children: [_jsx("span", { "aria-hidden": "true", children: liked ? '♥' : '♡' }), _jsx("span", { "data-testid": `skin-card-like-count-${skin.id}`, children: count })] })] }), skin.tags.length > 0 && (_jsx("div", { className: "mt-2 flex flex-wrap gap-1", children: skin.tags.slice(0, 4).map((t) => (_jsx("span", { "data-testid": `skin-card-tag-${t}`, className: "rounded bg-ui-base px-1.5 py-0.5 text-[10px] text-text-muted", children: t }, t))) }))] })] }));
}
