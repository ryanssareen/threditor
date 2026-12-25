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
export default function LandingFooter(): import("react/jsx-runtime").JSX.Element;
