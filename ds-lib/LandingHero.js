'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * threditor design system — LandingHero
 *
 * Two-column marketing hero: copy + CTAs on the left, a pixel-art character on
 * a checkerboard "stage" with a live, rotating prompt ticker on the right.
 * Radial cyan/orange glow background, type-as-icon eyebrow.
 *
 * DS copy of app/_components/LandingHero.tsx with `next/link` → plain `<a>`
 * (avoids the Next process.env load-time crash; navigation is inert in static
 * designs). The prompt-rotation client state is preserved.
 */
import { useEffect, useState } from 'react';
const PROMPTS = [
    'forest knight, leather armor, mossy green',
    'redstone wizard, glowing staff, dark robes',
    'lava golem, cracked obsidian skin',
    'snow-pirate captain, frosted tricorn',
    'cyber-shogun, neon trim, charcoal kimono',
];
const ROTATE_MS = 2800;
const FADE_MS = 200;
export default function LandingHero() {
    const [index, setIndex] = useState(0);
    const [fading, setFading] = useState(false);
    useEffect(() => {
        let cancelled = false;
        const id = window.setInterval(() => {
            if (cancelled)
                return;
            setFading(true);
            window.setTimeout(() => {
                if (cancelled)
                    return;
                setIndex((i) => (i + 1) % PROMPTS.length);
                setFading(false);
            }, FADE_MS);
        }, ROTATE_MS);
        return () => {
            cancelled = true;
            window.clearInterval(id);
        };
    }, []);
    return (_jsx("section", { className: "hero", id: "top", children: _jsxs("div", { className: "landing-container hero__grid", children: [_jsxs("div", { children: [_jsx("p", { className: "hero__eyebrow", children: "Powered by Groq + Cloudflare Workers AI" }), _jsxs("h1", { className: "hero__title", children: ["Type a prompt. Get a", ' ', _jsx("span", { className: "hero__title-accent", children: "Minecraft skin" }), " in seconds."] }), _jsx("p", { className: "hero__subtitle", children: "A free, open-source 3D skin editor with native AI generation. Describe what you want \u2014 a forest knight, a glow-in-the-dark astronaut, a redstone wizard \u2014 and we paint a 64\u00D764 atlas you can keep editing by hand." }), _jsxs("div", { className: "hero__ctas", children: [_jsx("a", { href: "/editor", className: "btn btn-primary btn-lg", "data-testid": "hero-cta", children: "Open the editor \u2192" }), _jsx("a", { href: "/features", className: "btn btn-ghost btn-lg", children: "See features" })] }), _jsx("p", { className: "hero__meta", children: "MIT licensed \u00B7 No account required to paint \u00B7 < 4 s p50 generation" })] }), _jsxs("div", { className: "hero__stage", "aria-hidden": "true", children: [_jsx("div", { className: "hero__stage-inner", children: _jsx(SteveSvg, {}) }), _jsxs("div", { className: "hero__stage-prompt", children: [_jsx("span", { className: "hero__stage-pulse" }), _jsx("span", { className: "hero__stage-prompt-label", children: "Live" }), _jsx("span", { className: "hero__stage-prompt-text", "data-fading": fading ? 'true' : 'false', children: PROMPTS[index] })] })] })] }) }));
}
function SteveSvg() {
    return (_jsxs("svg", { className: "hero__steve", viewBox: "0 0 80 100", xmlns: "http://www.w3.org/2000/svg", shapeRendering: "crispEdges", role: "img", "aria-label": "Pixel character preview", children: [_jsx("rect", { x: "24", y: "6", width: "32", height: "32", fill: "#6b3a1e", stroke: "#262626" }), _jsx("rect", { x: "30", y: "16", width: "6", height: "4", fill: "#ffffff" }), _jsx("rect", { x: "44", y: "16", width: "6", height: "4", fill: "#ffffff" }), _jsx("rect", { x: "32", y: "17", width: "3", height: "3", fill: "#3366cc" }), _jsx("rect", { x: "46", y: "17", width: "3", height: "3", fill: "#3366cc" }), _jsx("rect", { x: "34", y: "26", width: "12", height: "4", fill: "#3a1f10" }), _jsx("rect", { x: "20", y: "38", width: "40", height: "36", fill: "#4a7a32", stroke: "#262626" }), _jsx("rect", { x: "36", y: "46", width: "8", height: "4", fill: "#3a6228" }), _jsx("rect", { x: "6", y: "40", width: "14", height: "32", fill: "#6b3a1e", stroke: "#262626" }), _jsx("rect", { x: "60", y: "40", width: "14", height: "32", fill: "#6b3a1e", stroke: "#262626" }), _jsx("rect", { x: "20", y: "74", width: "18", height: "22", fill: "#3a4ce0", stroke: "#262626" }), _jsx("rect", { x: "42", y: "74", width: "18", height: "22", fill: "#3a4ce0", stroke: "#262626" })] }));
}
