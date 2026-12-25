'use client';

/**
 * threditor design system — MarketingHeader
 *
 * Sticky, blurred top bar for marketing pages: wordmark, mono uppercase nav,
 * and ghost/primary CTA buttons. OLED-dark with a cyan-on-hover wordmark.
 *
 * DS copy of app/_components/MarketingHeader.tsx. Two Next swaps:
 *   - `next/link` → plain `<a>` (avoids the process.env load-time crash).
 *   - `usePathname()` → an `activePath` prop, so the active-link highlight is
 *     driven by the caller instead of the Next router (unavailable standalone).
 */

const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/contact', label: 'Contact' },
] as const;

type Props = {
  /** Current route path; the matching nav link gets the active highlight. */
  activePath?: string;
};

export default function MarketingHeader({ activePath = '' }: Props) {
  return (
    <header className="landing-header">
      <div className="landing-container landing-header__inner">
        <a href="/" className="landing-header__wordmark">
          threditor
        </a>
        <nav className="landing-header__nav" aria-label="Primary">
          {NAV_LINKS.map(({ href, label }) => {
            const active = activePath === href;
            return (
              <a
                key={href}
                href={href}
                className="landing-header__link"
                style={active ? { color: 'var(--color-text-primary)' } : undefined}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <div className="landing-header__cta">
          <a href="/login" className="btn btn-ghost">
            Log in
          </a>
          <a href="/signup" className="btn btn-primary">
            Sign up free
          </a>
        </div>
      </div>
    </header>
  );
}
