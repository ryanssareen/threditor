/**
 * threditor design system — barrel.
 *
 * Presentational components extracted from the threditor 3D Minecraft skin
 * editor (Next.js 15 / React 19 / Tailwind v4). OLED-dark surfaces, electric
 * cyan (#00E5FF) accent, Geist + JetBrains Mono, square radii, type-as-icon.
 *
 * Marketing/landing components use semantic CSS classes shipped in ds.css
 * (mirrored from globals.css); the gallery/editor cards use Tailwind utilities
 * against the brand token palette. All next/* imports are swapped for plain
 * HTML so the bundle has no Next runtime dependency.
 */

export { default as LandingHero } from './LandingHero';
export { default as LandingFeatures } from './LandingFeatures';
export { default as LandingStrip } from './LandingStrip';
export { default as LandingFooter } from './LandingFooter';
export { default as MarketingHeader } from './MarketingHeader';
export { SkinCard } from './SkinCard';
export type { GallerySkin } from './SkinCard';
export { TemplateCard } from './TemplateCard';
export type { TemplateMeta } from './TemplateCard';
