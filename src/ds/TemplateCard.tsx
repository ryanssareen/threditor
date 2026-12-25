'use client';

/**
 * threditor design system — TemplateCard
 *
 * A single template tile for the editor's template picker: square thumbnail,
 * mono label, and a Classic/Slim variant chip. On thumbnail load failure it
 * falls back to a diagonal-hatch placeholder + "Unavailable" label (the tile
 * stays clickable). Tailwind utilities against the OLED-dark token palette.
 *
 * DS copy of app/editor/_components/TemplateCard.tsx. The `TemplateMeta` type
 * import from `@/lib/editor/types` is inlined here (a narrowed presentational
 * subset) so the DS tree has no `@/` dependencies.
 */

import { useState } from 'react';

/** Narrowed presentational subset of the app's TemplateMeta. */
export type TemplateMeta = {
  id: string;
  label: string;
  variant: 'classic' | 'slim';
  /** Absolute URL to a square thumbnail. */
  thumbnail: string;
};

type Props = {
  template: TemplateMeta;
  onClick?: () => void;
};

export function TemplateCard({ template, onClick }: Props) {
  const [thumbError, setThumbError] = useState(false);

  const variantLabel = template.variant === 'slim' ? 'Slim' : 'Classic';

  return (
    <button
      type="button"
      data-testid={`template-card-${template.id}`}
      onClick={onClick}
      className="flex flex-col gap-1 rounded-md border border-ui-border bg-ui-base p-2 text-left hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      style={{ scrollSnapAlign: 'start', minWidth: 120 }}
    >
      {thumbError ? (
        <div
          aria-label="Thumbnail unavailable"
          style={{
            width: '100%',
            aspectRatio: '1',
            background:
              'repeating-linear-gradient(45deg, #333 0px, #333 2px, #222 2px, #222 10px)',
          }}
          className="rounded"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={template.thumbnail}
          alt={template.label}
          onError={() => setThumbError(true)}
          style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }}
          className="rounded"
        />
      )}

      <span className="truncate font-mono text-xs text-text-primary">
        {thumbError ? 'Unavailable' : template.label}
      </span>

      <span className="inline-block rounded-sm border border-ui-border px-1 font-mono text-xs text-text-secondary">
        {variantLabel}
      </span>
    </button>
  );
}
