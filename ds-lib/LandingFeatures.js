import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * threditor design system — LandingFeatures
 *
 * Presentational feature grid for the marketing landing page. OLED-dark
 * surface cards with an electric-cyan underline that wipes in on hover and
 * a mono-type numeric index ("01"…). Pure: no props, no app imports.
 *
 * Copied into the DS tree verbatim from app/_components/LandingFeatures.tsx.
 */
const FEATURES = [
    {
        num: '01',
        title: 'Prompt → skin',
        body: 'Cloudflare Workers AI runs SDXL Lightning, then quantizes to a 16-color palette and emits a Minecraft-valid 64×64 atlas. No "almost a skin" output — it\'s always loadable.',
    },
    {
        num: '02',
        title: 'Sub-4-second p50',
        body: 'Groq fronts the prompt-shaping step at ~600 tokens/sec. Cloudflare\'s edge GPU does the image. You see a result before you\'ve finished re-reading what you typed.',
    },
    {
        num: '03',
        title: 'Live 3D preview',
        body: 'React Three Fiber renders the model the moment a pixel changes. Orbit, zoom, toggle the overlay. No "render" button.',
    },
    {
        num: '04',
        title: 'Pencil, bucket, picker, mirror',
        body: 'The five tools you actually need, with keyboard shortcuts (B, E, I, G, M). Mirror mode for symmetry. Unlimited undo.',
    },
    {
        num: '05',
        title: 'Edit AI output',
        body: 'Every generation lands as a new layer. Tune the helmet, repaint the boots, keep what works. The AI is a starting point — not a black box.',
    },
    {
        num: '06',
        title: 'Free forever',
        body: 'Open-source, MIT licensed. No "credits", no paywalls. Self-host the worker if you want. Sub-cent generation costs make this sustainable.',
    },
];
export default function LandingFeatures() {
    return (_jsx("section", { id: "features", className: "section", children: _jsxs("div", { className: "landing-container", children: [_jsxs("header", { className: "section__head", children: [_jsx("p", { className: "section__eyebrow", children: "What you get" }), _jsxs("h2", { className: "section__title", children: ["Six things that make threditor", ' ', _jsx("span", { className: "section__title-accent", children: "different" }), "."] }), _jsx("p", { className: "section__lede", children: "Most browser skin editors are either fast OR good. We chose both \u2014 by spending the AI budget on quality and the engineering budget on the paint loop." })] }), _jsx("div", { className: "features__grid", children: FEATURES.map((feature) => (_jsxs("article", { className: "feature-card", children: [_jsx("span", { className: "feature-card__num", children: feature.num }), _jsx("h3", { className: "feature-card__title", children: feature.title }), _jsx("p", { className: "feature-card__body", children: feature.body })] }, feature.num))) })] }) }));
}
