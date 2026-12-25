import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsx("footer", { className: "landing-footer", children: _jsxs("div", { className: "landing-container landing-footer__inner", children: [_jsxs("span", { children: [_jsx("a", { href: "https://github.com/ryanssareen/threditor", target: "_blank", rel: "noreferrer", "data-testid": "footer-github", children: "\u2190 threditor" }), ' ', "\u00B7 MIT"] }), _jsx("nav", { "aria-label": "Footer", children: FOOTER_LINKS.map(({ href, label }, i) => (_jsxs("span", { children: [_jsx("a", { href: href, children: label }), i < FOOTER_LINKS.length - 1 ? '  ·  ' : ''] }, href))) }), _jsx("span", { children: "Not affiliated with Mojang or Microsoft." })] }) }));
}
