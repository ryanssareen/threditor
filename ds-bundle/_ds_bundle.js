/* @ds-bundle: {"namespace":"ThreditorApp","components":[{"name":"LandingFeatures","sourcePath":"components/general/LandingFeatures/LandingFeatures.jsx"},{"name":"LandingFooter","sourcePath":"components/general/LandingFooter/LandingFooter.jsx"},{"name":"LandingHero","sourcePath":"components/general/LandingHero/LandingHero.jsx"},{"name":"LandingStrip","sourcePath":"components/general/LandingStrip/LandingStrip.jsx"},{"name":"MarketingHeader","sourcePath":"components/general/MarketingHeader/MarketingHeader.jsx"},{"name":"SkinCard","sourcePath":"components/general/SkinCard/SkinCard.jsx"},{"name":"TemplateCard","sourcePath":"components/general/TemplateCard/TemplateCard.jsx"}],"sourceHashes":{"components/general/LandingFeatures/LandingFeatures.jsx":"926bf8b3e57a","components/general/LandingFeatures/LandingFeatures.d.ts":"1f1707e2d801","components/general/LandingFeatures/LandingFeatures.prompt.md":"a8964d4625bc","components/general/LandingFooter/LandingFooter.jsx":"3e21162f0b58","components/general/LandingFooter/LandingFooter.d.ts":"7c7f24a55237","components/general/LandingFooter/LandingFooter.prompt.md":"cfa846de4212","components/general/LandingHero/LandingHero.jsx":"797f036923ed","components/general/LandingHero/LandingHero.d.ts":"d3dd44f79749","components/general/LandingHero/LandingHero.prompt.md":"e6884a3ed758","components/general/LandingStrip/LandingStrip.jsx":"a3922f9b1f6b","components/general/LandingStrip/LandingStrip.d.ts":"ed354ce7810c","components/general/LandingStrip/LandingStrip.prompt.md":"5ef95fd9524e","components/general/MarketingHeader/MarketingHeader.jsx":"d7e1ded84903","components/general/MarketingHeader/MarketingHeader.d.ts":"e16b151742b5","components/general/MarketingHeader/MarketingHeader.prompt.md":"67dd6b50965b","components/general/SkinCard/SkinCard.jsx":"9e681e8b1622","components/general/SkinCard/SkinCard.d.ts":"f27aaaa8a0ef","components/general/SkinCard/SkinCard.prompt.md":"b87afce5a3a2","components/general/TemplateCard/TemplateCard.jsx":"2806ba19d04a","components/general/TemplateCard/TemplateCard.d.ts":"387350ca3d36","components/general/TemplateCard/TemplateCard.prompt.md":"21b1915335e1"},"inlinedExternals":[],"builtBy":"cc-design-sync"} */
"use strict";
var ThreditorApp = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function jsx(t, p, k) {
        return R.createElement(t, k === void 0 ? p : Object.assign({ key: k }, p));
      }
      module.exports = R;
      module.exports.jsx = jsx;
      module.exports.jsxs = jsx;
      module.exports.jsxDEV = jsx;
      module.exports.Fragment = R.Fragment;
    }
  });

  // ds-lib/index.js
  var index_exports = {};
  __export(index_exports, {
    LandingFeatures: () => LandingFeatures,
    LandingFooter: () => LandingFooter,
    LandingHero: () => LandingHero,
    LandingStrip: () => LandingStrip,
    MarketingHeader: () => MarketingHeader,
    SkinCard: () => SkinCard,
    TemplateCard: () => TemplateCard
  });
  init_define_import_meta_env();

  // ds-lib/LandingHero.js
  init_define_import_meta_env();
  var import_jsx_runtime = __toESM(require_react_shim());
  var import_react = __toESM(require_react_shim());
  var PROMPTS = [
    "forest knight, leather armor, mossy green",
    "redstone wizard, glowing staff, dark robes",
    "lava golem, cracked obsidian skin",
    "snow-pirate captain, frosted tricorn",
    "cyber-shogun, neon trim, charcoal kimono"
  ];
  var ROTATE_MS = 2800;
  var FADE_MS = 200;
  function LandingHero() {
    const [index, setIndex] = (0, import_react.useState)(0);
    const [fading, setFading] = (0, import_react.useState)(false);
    (0, import_react.useEffect)(() => {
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
    return (0, import_jsx_runtime.jsx)("section", { className: "hero", id: "top", children: (0, import_jsx_runtime.jsxs)("div", { className: "landing-container hero__grid", children: [(0, import_jsx_runtime.jsxs)("div", { children: [(0, import_jsx_runtime.jsx)("p", { className: "hero__eyebrow", children: "Powered by Groq + Cloudflare Workers AI" }), (0, import_jsx_runtime.jsxs)("h1", { className: "hero__title", children: ["Type a prompt. Get a", " ", (0, import_jsx_runtime.jsx)("span", { className: "hero__title-accent", children: "Minecraft skin" }), " in seconds."] }), (0, import_jsx_runtime.jsx)("p", { className: "hero__subtitle", children: "A free, open-source 3D skin editor with native AI generation. Describe what you want \u2014 a forest knight, a glow-in-the-dark astronaut, a redstone wizard \u2014 and we paint a 64\xD764 atlas you can keep editing by hand." }), (0, import_jsx_runtime.jsxs)("div", { className: "hero__ctas", children: [(0, import_jsx_runtime.jsx)("a", { href: "/editor", className: "btn btn-primary btn-lg", "data-testid": "hero-cta", children: "Open the editor \u2192" }), (0, import_jsx_runtime.jsx)("a", { href: "/features", className: "btn btn-ghost btn-lg", children: "See features" })] }), (0, import_jsx_runtime.jsx)("p", { className: "hero__meta", children: "MIT licensed \xB7 No account required to paint \xB7 < 4 s p50 generation" })] }), (0, import_jsx_runtime.jsxs)("div", { className: "hero__stage", "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("div", { className: "hero__stage-inner", children: (0, import_jsx_runtime.jsx)(SteveSvg, {}) }), (0, import_jsx_runtime.jsxs)("div", { className: "hero__stage-prompt", children: [(0, import_jsx_runtime.jsx)("span", { className: "hero__stage-pulse" }), (0, import_jsx_runtime.jsx)("span", { className: "hero__stage-prompt-label", children: "Live" }), (0, import_jsx_runtime.jsx)("span", { className: "hero__stage-prompt-text", "data-fading": fading ? "true" : "false", children: PROMPTS[index] })] })] })] }) });
  }
  function SteveSvg() {
    return (0, import_jsx_runtime.jsxs)("svg", { className: "hero__steve", viewBox: "0 0 80 100", xmlns: "http://www.w3.org/2000/svg", shapeRendering: "crispEdges", role: "img", "aria-label": "Pixel character preview", children: [(0, import_jsx_runtime.jsx)("rect", { x: "24", y: "6", width: "32", height: "32", fill: "#6b3a1e", stroke: "#262626" }), (0, import_jsx_runtime.jsx)("rect", { x: "30", y: "16", width: "6", height: "4", fill: "#ffffff" }), (0, import_jsx_runtime.jsx)("rect", { x: "44", y: "16", width: "6", height: "4", fill: "#ffffff" }), (0, import_jsx_runtime.jsx)("rect", { x: "32", y: "17", width: "3", height: "3", fill: "#3366cc" }), (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "17", width: "3", height: "3", fill: "#3366cc" }), (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "26", width: "12", height: "4", fill: "#3a1f10" }), (0, import_jsx_runtime.jsx)("rect", { x: "20", y: "38", width: "40", height: "36", fill: "#4a7a32", stroke: "#262626" }), (0, import_jsx_runtime.jsx)("rect", { x: "36", y: "46", width: "8", height: "4", fill: "#3a6228" }), (0, import_jsx_runtime.jsx)("rect", { x: "6", y: "40", width: "14", height: "32", fill: "#6b3a1e", stroke: "#262626" }), (0, import_jsx_runtime.jsx)("rect", { x: "60", y: "40", width: "14", height: "32", fill: "#6b3a1e", stroke: "#262626" }), (0, import_jsx_runtime.jsx)("rect", { x: "20", y: "74", width: "18", height: "22", fill: "#3a4ce0", stroke: "#262626" }), (0, import_jsx_runtime.jsx)("rect", { x: "42", y: "74", width: "18", height: "22", fill: "#3a4ce0", stroke: "#262626" })] });
  }

  // ds-lib/LandingFeatures.js
  init_define_import_meta_env();
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var FEATURES = [
    {
      num: "01",
      title: "Prompt \u2192 skin",
      body: `Cloudflare Workers AI runs SDXL Lightning, then quantizes to a 16-color palette and emits a Minecraft-valid 64\xD764 atlas. No "almost a skin" output \u2014 it's always loadable.`
    },
    {
      num: "02",
      title: "Sub-4-second p50",
      body: "Groq fronts the prompt-shaping step at ~600 tokens/sec. Cloudflare's edge GPU does the image. You see a result before you've finished re-reading what you typed."
    },
    {
      num: "03",
      title: "Live 3D preview",
      body: 'React Three Fiber renders the model the moment a pixel changes. Orbit, zoom, toggle the overlay. No "render" button.'
    },
    {
      num: "04",
      title: "Pencil, bucket, picker, mirror",
      body: "The five tools you actually need, with keyboard shortcuts (B, E, I, G, M). Mirror mode for symmetry. Unlimited undo."
    },
    {
      num: "05",
      title: "Edit AI output",
      body: "Every generation lands as a new layer. Tune the helmet, repaint the boots, keep what works. The AI is a starting point \u2014 not a black box."
    },
    {
      num: "06",
      title: "Free forever",
      body: 'Open-source, MIT licensed. No "credits", no paywalls. Self-host the worker if you want. Sub-cent generation costs make this sustainable.'
    }
  ];
  function LandingFeatures() {
    return (0, import_jsx_runtime2.jsx)("section", { id: "features", className: "section", children: (0, import_jsx_runtime2.jsxs)("div", { className: "landing-container", children: [(0, import_jsx_runtime2.jsxs)("header", { className: "section__head", children: [(0, import_jsx_runtime2.jsx)("p", { className: "section__eyebrow", children: "What you get" }), (0, import_jsx_runtime2.jsxs)("h2", { className: "section__title", children: ["Six things that make threditor", " ", (0, import_jsx_runtime2.jsx)("span", { className: "section__title-accent", children: "different" }), "."] }), (0, import_jsx_runtime2.jsx)("p", { className: "section__lede", children: "Most browser skin editors are either fast OR good. We chose both \u2014 by spending the AI budget on quality and the engineering budget on the paint loop." })] }), (0, import_jsx_runtime2.jsx)("div", { className: "features__grid", children: FEATURES.map((feature) => (0, import_jsx_runtime2.jsxs)("article", { className: "feature-card", children: [(0, import_jsx_runtime2.jsx)("span", { className: "feature-card__num", children: feature.num }), (0, import_jsx_runtime2.jsx)("h3", { className: "feature-card__title", children: feature.title }), (0, import_jsx_runtime2.jsx)("p", { className: "feature-card__body", children: feature.body })] }, feature.num)) })] }) });
  }

  // ds-lib/LandingStrip.js
  init_define_import_meta_env();
  var import_jsx_runtime3 = __toESM(require_react_shim());
  var STATS = [
    { num: "~3.8s", label: "Median generation" },
    { num: "64\xD764", label: "Valid MC atlas" },
    { num: "16", label: "Color palette" },
    { num: "MIT", label: "Open source" }
  ];
  function LandingStrip() {
    return (0, import_jsx_runtime3.jsx)("section", { className: "landing-strip", "aria-label": "Project facts", children: (0, import_jsx_runtime3.jsx)("div", { className: "landing-container landing-strip__inner", children: STATS.map((stat, i) => (0, import_jsx_runtime3.jsxs)("div", { className: "landing-strip__stat-wrap", children: [(0, import_jsx_runtime3.jsxs)("div", { className: "landing-strip__stat", children: [(0, import_jsx_runtime3.jsx)("span", { className: "landing-strip__num", children: stat.num }), (0, import_jsx_runtime3.jsx)("span", { className: "landing-strip__label", children: stat.label })] }), i < STATS.length - 1 && (0, import_jsx_runtime3.jsx)("span", { className: "landing-strip__sep" })] }, stat.label)) }) });
  }

  // ds-lib/LandingFooter.js
  init_define_import_meta_env();
  var import_jsx_runtime4 = __toESM(require_react_shim());
  var FOOTER_LINKS = [
    { href: "/features", label: "Features" },
    { href: "/contact", label: "Contact" },
    { href: "/login", label: "Log in" },
    { href: "/signup", label: "Sign up" }
  ];
  function LandingFooter() {
    return (0, import_jsx_runtime4.jsx)("footer", { className: "landing-footer", children: (0, import_jsx_runtime4.jsxs)("div", { className: "landing-container landing-footer__inner", children: [(0, import_jsx_runtime4.jsxs)("span", { children: [(0, import_jsx_runtime4.jsx)("a", { href: "https://github.com/ryanssareen/threditor", target: "_blank", rel: "noreferrer", "data-testid": "footer-github", children: "\u2190 threditor" }), " ", "\xB7 MIT"] }), (0, import_jsx_runtime4.jsx)("nav", { "aria-label": "Footer", children: FOOTER_LINKS.map(({ href, label }, i) => (0, import_jsx_runtime4.jsxs)("span", { children: [(0, import_jsx_runtime4.jsx)("a", { href, children: label }), i < FOOTER_LINKS.length - 1 ? "  \xB7  " : ""] }, href)) }), (0, import_jsx_runtime4.jsx)("span", { children: "Not affiliated with Mojang or Microsoft." })] }) });
  }

  // ds-lib/MarketingHeader.js
  init_define_import_meta_env();
  var import_jsx_runtime5 = __toESM(require_react_shim());
  var NAV_LINKS = [
    { href: "/features", label: "Features" },
    { href: "/contact", label: "Contact" }
  ];
  function MarketingHeader({ activePath = "" }) {
    return (0, import_jsx_runtime5.jsx)("header", { className: "landing-header", children: (0, import_jsx_runtime5.jsxs)("div", { className: "landing-container landing-header__inner", children: [(0, import_jsx_runtime5.jsx)("a", { href: "/", className: "landing-header__wordmark", children: "threditor" }), (0, import_jsx_runtime5.jsx)("nav", { className: "landing-header__nav", "aria-label": "Primary", children: NAV_LINKS.map(({ href, label }) => {
      const active = activePath === href;
      return (0, import_jsx_runtime5.jsx)("a", { href, className: "landing-header__link", style: active ? { color: "var(--color-text-primary)" } : void 0, "aria-current": active ? "page" : void 0, children: label }, href);
    }) }), (0, import_jsx_runtime5.jsxs)("div", { className: "landing-header__cta", children: [(0, import_jsx_runtime5.jsx)("a", { href: "/login", className: "btn btn-ghost", children: "Log in" }), (0, import_jsx_runtime5.jsx)("a", { href: "/signup", className: "btn btn-primary", children: "Sign up free" })] })] }) });
  }

  // ds-lib/SkinCard.js
  init_define_import_meta_env();
  var import_jsx_runtime6 = __toESM(require_react_shim());
  var import_react2 = __toESM(require_react_shim());
  function SkinCard({ skin, initialLiked = false, onToggleLike }) {
    const [liked, setLiked] = (0, import_react2.useState)(initialLiked);
    const [count, setCount] = (0, import_react2.useState)(skin.likeCount);
    const handleLike = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const next = !liked;
      setLiked(next);
      setCount((c) => next ? c + 1 : Math.max(0, c - 1));
      onToggleLike?.(next);
    };
    return (0, import_jsx_runtime6.jsxs)("article", { "data-testid": `skin-card-${skin.id}`, "data-skin-id": skin.id, className: "group overflow-hidden rounded-lg border border-ui-border bg-ui-surface transition-colors hover:border-accent/40", children: [(0, import_jsx_runtime6.jsx)("a", { href: `/skin/${skin.id}`, className: "block", "data-testid": `skin-card-link-${skin.id}`, children: (0, import_jsx_runtime6.jsx)("div", { className: "flex items-center justify-center bg-ui-base p-4", children: (0, import_jsx_runtime6.jsx)("img", { src: skin.thumbnailUrl, alt: skin.name, width: 128, height: 128, loading: "lazy", style: { imageRendering: "pixelated" }, className: "h-32 w-32" }) }) }), (0, import_jsx_runtime6.jsxs)("div", { className: "px-3 py-2", children: [(0, import_jsx_runtime6.jsxs)("div", { className: "flex items-start justify-between gap-2", children: [(0, import_jsx_runtime6.jsxs)("div", { className: "min-w-0 flex-1", children: [(0, import_jsx_runtime6.jsx)("a", { href: `/skin/${skin.id}`, className: "block truncate text-sm font-medium text-text-primary hover:text-accent", children: skin.name }), (0, import_jsx_runtime6.jsxs)("p", { className: "truncate text-xs text-text-secondary", children: ["by", " ", (0, import_jsx_runtime6.jsx)("a", { href: `/u/${skin.ownerUsername}`, "data-testid": `skin-card-owner-${skin.id}`, className: "hover:text-accent hover:underline", children: skin.ownerUsername })] })] }), (0, import_jsx_runtime6.jsxs)("button", { type: "button", "data-testid": `skin-card-like-${skin.id}`, "data-liked": liked ? "true" : "false", "aria-label": liked ? "Unlike" : "Like", "aria-pressed": liked, onClick: handleLike, className: "flex shrink-0 items-center gap-1 rounded border border-ui-border px-2 py-1 font-mono text-xs text-text-secondary transition-colors hover:border-accent/60 hover:text-accent disabled:opacity-60 data-[liked=true]:border-accent data-[liked=true]:text-accent", children: [(0, import_jsx_runtime6.jsx)("span", { "aria-hidden": "true", children: liked ? "\u2665" : "\u2661" }), (0, import_jsx_runtime6.jsx)("span", { "data-testid": `skin-card-like-count-${skin.id}`, children: count })] })] }), skin.tags.length > 0 && (0, import_jsx_runtime6.jsx)("div", { className: "mt-2 flex flex-wrap gap-1", children: skin.tags.slice(0, 4).map((t) => (0, import_jsx_runtime6.jsx)("span", { "data-testid": `skin-card-tag-${t}`, className: "rounded bg-ui-base px-1.5 py-0.5 text-[10px] text-text-muted", children: t }, t)) })] })] });
  }

  // ds-lib/TemplateCard.js
  init_define_import_meta_env();
  var import_jsx_runtime7 = __toESM(require_react_shim());
  var import_react3 = __toESM(require_react_shim());
  function TemplateCard({ template, onClick }) {
    const [thumbError, setThumbError] = (0, import_react3.useState)(false);
    const variantLabel = template.variant === "slim" ? "Slim" : "Classic";
    return (0, import_jsx_runtime7.jsxs)("button", { type: "button", "data-testid": `template-card-${template.id}`, onClick, className: "flex flex-col gap-1 rounded-md border border-ui-border bg-ui-base p-2 text-left hover:border-accent/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent", style: { scrollSnapAlign: "start", minWidth: 120 }, children: [thumbError ? (0, import_jsx_runtime7.jsx)("div", { "aria-label": "Thumbnail unavailable", style: {
      width: "100%",
      aspectRatio: "1",
      background: "repeating-linear-gradient(45deg, #333 0px, #333 2px, #222 2px, #222 10px)"
    }, className: "rounded" }) : (
      // eslint-disable-next-line @next/next/no-img-element
      (0, import_jsx_runtime7.jsx)("img", { src: template.thumbnail, alt: template.label, onError: () => setThumbError(true), style: { width: "100%", aspectRatio: "1", objectFit: "cover" }, className: "rounded" })
    ), (0, import_jsx_runtime7.jsx)("span", { className: "truncate font-mono text-xs text-text-primary", children: thumbError ? "Unavailable" : template.label }), (0, import_jsx_runtime7.jsx)("span", { className: "inline-block rounded-sm border border-ui-border px-1 font-mono text-xs text-text-secondary", children: variantLabel })] });
  }
  return __toCommonJS(index_exports);
})();
window.ThreditorApp=ThreditorApp.__dsMainNs?Object.assign({},ThreditorApp,ThreditorApp.__dsMainNs,{__dsMainNs:undefined}):ThreditorApp;
