'use client';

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

/** Narrowed presentational subset of the app's GallerySkin. */
export type GallerySkin = {
  id: string;
  name: string;
  ownerUsername: string;
  thumbnailUrl: string;
  tags: string[];
  likeCount: number;
};

type Props = {
  skin: GallerySkin;
  /** Initial liked state for the viewer. */
  initialLiked?: boolean;
  /** Optional callback fired with the next liked state on toggle. */
  onToggleLike?: (liked: boolean) => void;
};

export function SkinCard({ skin, initialLiked = false, onToggleLike }: Props) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(skin.likeCount);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    setCount((c) => (next ? c + 1 : Math.max(0, c - 1)));
    onToggleLike?.(next);
  };

  return (
    <article
      data-testid={`skin-card-${skin.id}`}
      data-skin-id={skin.id}
      className="group overflow-hidden rounded-lg border border-ui-border bg-ui-surface transition-colors hover:border-accent/40"
    >
      <a
        href={`/skin/${skin.id}`}
        className="block"
        data-testid={`skin-card-link-${skin.id}`}
      >
        <div className="flex items-center justify-center bg-ui-base p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={skin.thumbnailUrl}
            alt={skin.name}
            width={128}
            height={128}
            loading="lazy"
            style={{ imageRendering: 'pixelated' }}
            className="h-32 w-32"
          />
        </div>
      </a>

      <div className="px-3 py-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <a
              href={`/skin/${skin.id}`}
              className="block truncate text-sm font-medium text-text-primary hover:text-accent"
            >
              {skin.name}
            </a>
            <p className="truncate text-xs text-text-secondary">
              by{' '}
              <a
                href={`/u/${skin.ownerUsername}`}
                data-testid={`skin-card-owner-${skin.id}`}
                className="hover:text-accent hover:underline"
              >
                {skin.ownerUsername}
              </a>
            </p>
          </div>

          <button
            type="button"
            data-testid={`skin-card-like-${skin.id}`}
            data-liked={liked ? 'true' : 'false'}
            aria-label={liked ? 'Unlike' : 'Like'}
            aria-pressed={liked}
            onClick={handleLike}
            className="flex shrink-0 items-center gap-1 rounded border border-ui-border px-2 py-1 font-mono text-xs text-text-secondary transition-colors hover:border-accent/60 hover:text-accent disabled:opacity-60 data-[liked=true]:border-accent data-[liked=true]:text-accent"
          >
            <span aria-hidden="true">{liked ? '♥' : '♡'}</span>
            <span data-testid={`skin-card-like-count-${skin.id}`}>{count}</span>
          </button>
        </div>

        {skin.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {skin.tags.slice(0, 4).map((t) => (
              <span
                key={t}
                data-testid={`skin-card-tag-${t}`}
                className="rounded bg-ui-base px-1.5 py-0.5 text-[10px] text-text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
