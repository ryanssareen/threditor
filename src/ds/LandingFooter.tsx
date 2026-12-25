/**
 * threditor design system — LandingFooter
 *
 * Three-column mono-type footer (project + license, nav links, disclaimer).
 *
 * DS copy of app/_components/LandingFooter.tsx with `next/link` swapped for a
 * plain `<a>` (the bundled Next runtime references process.env at module load,
 * which crashes the whole IIFE in the static preview harness). Navigation is
 * inert in static designs, so the visual result is identical.
 */

const FOOTER_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/contact', label: 'Contact' },
  { href: '/login', label: 'Log in' },
  { href: '/signup', label: 'Sign up' },
];

export default function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="landing-container landing-footer__inner">
        <span>
          <a
            href="https://github.com/ryanssareen/threditor"
            target="_blank"
            rel="noreferrer"
            data-testid="footer-github"
          >
            ← threditor
          </a>{' '}
          · MIT
        </span>
        <nav aria-label="Footer">
          {FOOTER_LINKS.map(({ href, label }, i) => (
            <span key={href}>
              <a href={href}>{label}</a>
              {i < FOOTER_LINKS.length - 1 ? '  ·  ' : ''}
            </span>
          ))}
        </nav>
        <span>Not affiliated with Mojang or Microsoft.</span>
      </div>
    </footer>
  );
}
