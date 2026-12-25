'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
];
export default function MarketingHeader({ activePath = '' }) {
    return (_jsx("header", { className: "landing-header", children: _jsxs("div", { className: "landing-container landing-header__inner", children: [_jsx("a", { href: "/", className: "landing-header__wordmark", children: "threditor" }), _jsx("nav", { className: "landing-header__nav", "aria-label": "Primary", children: NAV_LINKS.map(({ href, label }) => {
                        const active = activePath === href;
                        return (_jsx("a", { href: href, className: "landing-header__link", style: active ? { color: 'var(--color-text-primary)' } : undefined, "aria-current": active ? 'page' : undefined, children: label }, href));
                    }) }), _jsxs("div", { className: "landing-header__cta", children: [_jsx("a", { href: "/login", className: "btn btn-ghost", children: "Log in" }), _jsx("a", { href: "/signup", className: "btn btn-primary", children: "Sign up free" })] })] }) }));
}
