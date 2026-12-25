import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * threditor design system — LandingStrip
 *
 * Compact horizontal stats strip (mono numerals + uppercase labels, hairline
 * separators) shown between the hero and the footer. Pure presentational.
 *
 * Copied into the DS tree verbatim from app/_components/LandingStrip.tsx.
 */
const STATS = [
    { num: '~3.8s', label: 'Median generation' },
    { num: '64×64', label: 'Valid MC atlas' },
    { num: '16', label: 'Color palette' },
    { num: 'MIT', label: 'Open source' },
];
export default function LandingStrip() {
    return (_jsx("section", { className: "landing-strip", "aria-label": "Project facts", children: _jsx("div", { className: "landing-container landing-strip__inner", children: STATS.map((stat, i) => (_jsxs("div", { className: "landing-strip__stat-wrap", children: [_jsxs("div", { className: "landing-strip__stat", children: [_jsx("span", { className: "landing-strip__num", children: stat.num }), _jsx("span", { className: "landing-strip__label", children: stat.label })] }), i < STATS.length - 1 && _jsx("span", { className: "landing-strip__sep" })] }, stat.label))) }) }));
}
