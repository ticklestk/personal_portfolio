# Kai's Portfolio

Single-page light pastel portfolio. Entry point: `app/page.tsx` composes all sections in order:
Hero → Education → Experience → Projects → Contact

## Stack
Next.js 15/16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui (radix-nova),
Framer Motion 12, React Three Fiber 9, Three.js 0.184, Inter + Clash Display fonts

## Style
- **Palette (pastel light):** periwinkle-indigo `oklch(0.48 0.15 258)` (primary) + muted rose `oklch(0.52 0.12 5)` (secondary) on soft lavender-white `oklch(0.97 0.012 270)`. Foreground is deep charcoal `oklch(0.18 0.015 265)`. Light mode only — no `dark` class on `<html>`.
- All colors via CSS custom properties in `globals.css` (`--aurora-violet`, `--aurora-rose`) — **never hardcode** hex or oklch values in component files. Use Tailwind utilities (`text-aurora-violet`, `bg-aurora-rose/10`) or `var(--aurora-violet)`.
- Inline `style` props that need oklch values (e.g. Framer Motion `borderColor`, `boxShadow`) must use the same oklch values as the CSS vars. Update them whenever the palette changes.
- Fonts: Clash Display (headings, local woff2 at `app/fonts/`) + Inter (body, Google Fonts)
- Glass utility: `.glass` class defined in `globals.css` — use it, don't duplicate

## 3D
All R3F components live in `components/three/`. Always lazy-loaded via `dynamic(..., { ssr: false })`.
Never import Three.js or R3F in server components.

## Content
All portfolio data lives in `lib/data/*.ts` as typed arrays. Components receive typed props — no inline content.

## MCP
21st dev magic MCP is available as the "magic" server. Use it proactively for UI components
(animated buttons, cards, hover effects, loaders) when a match exists — without waiting to be asked.

## Current Build Status
See `HANDOFF.md` in the project root for what's done, what's missing, and next steps.

## HANDOFF.md Update Rule
After completing any of the following, immediately update `HANDOFF.md` to reflect the new state:
- A component is created or meaningfully improved
- A section is completed
- `npm run build` passes or a new error is introduced
- User-provided assets (images, content) are added
- Any "Next Steps" item is finished

Keep the "What's Done" table and "Next Steps" list accurate at all times. Do not wait until the end of a session — update incrementally as you go.

@AGENTS.md
