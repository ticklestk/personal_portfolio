# Portfolio Build — Handoff Status

> Keep this file up to date as work progresses. Both Claude Code and Codex read this.

---

## Build Status
`npm run build` — **✅ passes clean** (0 errors, static page generated) — verified after Session 8 changes

---

## Page Order (current source of truth)

`PortfolioShell.tsx` renders, top to bottom:
1. `TopNav` — full-width glass bar, centered links, drops in once `window.scrollY > heroHeight × 0.5`
2. `<section id="hero">` → `HeroSection` (name + photo)
3. `AboutSection` (**`id="about"`**) — the readable About Me (bio + photo + Location/Experience cards). **This is what the nav's "About" link targets.**
4. `RoomCaption` — "Here's a room that's everything about me." + bouncing chevron
5. `RoomScrollSection` — the scroll-scrubbed room video (decorative; **no `id`**, not a nav target)
6. `ExperienceSection` → `ProjectsSection` → `SkillsSection` → `EducationSection` → `ContactSection`

> Naming note: the scroll-scrubbed video lives in `components/ui/RoomScrollSection.tsx` (renamed from the old `IntroSection`). The About Me content is `components/about/AboutSection.tsx`. Do not confuse the two — `id="about"` belongs to AboutSection only.

---

## Session 8 — About Me Rework + Full-Page Scroll Layout

Restructured the portfolio away from the click-to-toggle SectionPanel pattern. Now everything is a single scroll with all sections always visible and a full-width top nav.

| File | Action |
|---|---|
| `lib/types.ts` | Added `SkillCategory` type; extended `SectionKey` to include `hero`, `about`, `skills` |
| `lib/data/skills.ts` | **NEW** — 4 categorised groups (Languages, Frameworks, Data & ML, Tools & Cloud) |
| `components/skills/SkillsSection.tsx` | **NEW** — glass category cards (icon + name + chips), stagger-in on scroll |
| `components/layout/TopNav.tsx` | **NEW** — full-width frosted bar, centered mono-uppercase links, drops in at `scrollY > heroHeight × 0.5`; `IntersectionObserver` active section; sliding active pill (`layoutId="topnav-active"`) |
| `components/about/AboutSection.tsx` | **NEW** — readable About Me, two-column bio glass card + photo offset-shadow frame + mono Location/Experience cards, `whileInView` reveals (once) |
| `components/ui/RoomScrollSection.tsx` | Renamed from `IntroSection`; now video-only scroll-scrubber (no overlay content) |
| `components/layout/PortfolioShell.tsx` | Rewritten — removed `activeSection`/NavTabs/SectionPanel; stacks all sections + `RoomCaption` |
| `Experience/Projects/Skills/Education/Contact/About` | Removed the redundant `[ SECTION ]` mono mini-headers — each section leads with its big heading only |

Orphaned (kept but no longer imported): `NavTabs.tsx`, `SectionPanel.tsx`.

**Bio:** "Passionate developer studying Business Analytics at NUS, specialising in Machine Learning and Financial Analytics. I love building systems that reason, act, and scale — from agentic AI workflows to production data pipelines. When I'm off the screen, you'll find me on the basketball or pickleball court, or unwinding with a good manga."

---

## Session 7 — IntroSection Scroll Story + HeroName Shimmer

| Change | Detail |
|---|---|
| `components/hero/HeroName.tsx` | "Tay" characters now use `aurora-text-shimmer` (matches "Kai." — full name shimmers) |
| `components/ui/IntroSection.tsx` | Complete rewrite — 280vh scroll container, full-screen video (`object-cover`, re-encoded `-g 1`), 3 glass cards revealed at scroll keyframes |
| `components/layout/PortfolioShell.tsx` | NavTabs moved below IntroSection; HeroSection simplified to name + photo only; `handleViewWork` removed |
| `components/hero/HeroSection.tsx` | Removed subtitle, NavTabs, CTA button — now just `HeroPhoto` + `HeroName` + bouncing chevron scroll cue |
| `public/assets/intro.mp4` | Re-encoded with `ffmpeg -g 1 -keyint_min 1` — every frame is a keyframe; eliminates P-frame lag during scrubbing |

**IntroSection scroll story (0–100% of 280vh):**
- 0–14%: intro card fades + rises in (left-center, full self-intro bio)
- 14–68%: intro card holds
- 35–50%: Sports card pops in (bottom-right, `–rotate-2`, Basketball/Pickleball)
- 55–70%: Code card pops in (top-right, `rotate-2`, Coding/Hackathons)
- 68–84%: all cards fade out
- 84–100%: clean room, section ends

---

## Light Mode Switch — Session 6

Switched from dark to **professional pastel light** mode.

| Change | Detail |
|---|---|
| `app/layout.tsx` | Removed `dark` class from `<html>` — light mode now active |
| `app/globals.css` | Full palette overhaul: soft lavender-white bg, deep charcoal fg, deeper periwinkle accent |
| `components/hero/HeroSection.tsx` | Removed `<ParticleCanvas>` (HSL-cycling WebGL particles look garish on light bg); updated CTA button inline oklch |
| `components/hero/NavTabs.tsx` | Updated all inline oklch values for light bg (glass white/75%, visible borders) |
| `components/layout/SectionPanel.tsx` | Updated drop-shadow oklch for deeper accent |
| `components/experience/ExperienceCard.tsx` | Updated hover borderColor oklch |
| `CLAUDE.md`, `AGENTS.md` | Updated Color Rule to document light palette |

| Token | Old (dark) | New (light) |
|---|---|---|
| `--aurora-violet` | `oklch(0.70 0.10 258)` | `oklch(0.48 0.15 258)` — deeper for contrast |
| `--aurora-rose` | `oklch(0.74 0.07 5)` | `oklch(0.52 0.12 5)` — deeper for contrast |
| `--background` | `oklch(0.11 0.012 255)` | `oklch(0.97 0.012 270)` — soft lavender-white |
| `--foreground` | `oklch(0.95 0.01 255)` | `oklch(0.18 0.015 265)` — deep charcoal |
| `--muted-foreground` | `oklch(0.95 0.01 255 / 50%)` | `oklch(0.46 0.015 265)` — solid slate-600 |
| `.glass` bg | `oklch(1 0 0 / 5%)` | `oklch(1 0 0 / 75%)` — visible on light |

---

## Palette Refinement — Session 5b (UI Pro Max)

Shifted from muted lavender (hue 287, chroma 0.14) to **periwinkle-indigo** (hue 258, chroma 0.10).
This is the critical professional upgrade: hue 287 reads as "violet/purple" (creative), hue 258 reads as "indigo/periwinkle" (dev/fintech standard).

| Token | Old | New |
|---|---|---|
| `--aurora-violet` | `oklch(0.72 0.14 287)` | `oklch(0.70 0.10 258)` |
| `--aurora-rose` | `oklch(0.75 0.10 355)` | `oklch(0.74 0.07 5)` |
| `--background` | `oklch(0.12 0.01 265)` | `oklch(0.11 0.012 255)` |
| `--foreground` | `oklch(0.96 0.02 60)` | `oklch(0.95 0.01 255)` |

All inline `style` oklch values in `HeroSection.tsx`, `NavTabs.tsx`, `SectionPanel.tsx`, `ExperienceCard.tsx` updated to match.
`CLAUDE.md` and `AGENTS.md` updated with new palette values and a note about inline style maintenance.

---

## Full Redesign — Session 5

| Area | What changed |
|---|---|
| **Palette** | `globals.css` — aurora-violet `oklch(0.52 0.26 287)` → muted lavender `oklch(0.72 0.14 287)`; aurora-rose → dusty rose `oklch(0.75 0.10 355)`; background → deep charcoal `oklch(0.12 0.01 265)`; foreground → warm cream `oklch(0.96 0.02 60)`. Both `:root` and `.dark` updated. Aurora gradient opacity halved. `aurora-text-shimmer` uses softer lavender-blush stops. |
| **Layout** | `PortfolioShell` — `h-screen overflow-hidden` → `min-h-screen` normal scroll; `contentRef` + `handleViewWork` + smart `handleSelect` (no scroll on toggle-off). Hero → `min-h-screen`, fills viewport on first load. Section panel below the fold. |
| **Hero CTA** | "View My Work ↓" pill button with bouncing arrow added below NavTabs. Sets education active if nothing selected, then smooth-scrolls to content ref. |
| **NavTabs** | Hardcoded oklch values updated to pastel equivalents (active pill bg, border, glow). |
| **HeroPhoto** | Glow ring opacity reduced (`/40` → `/30`) to suit softer palette. |
| **EducationCard** | Tags pills row added (after highlights list, conditionally rendered). Highlights list conditionally rendered (empty for HCI). |
| **ExperienceCard** | `bullets[]` → single `description` string + tags pills row. `whileHover` borderColor fixed. Ping opacity toned down `opacity-40` → `opacity-20`. |
| **ProjectCard** | Icon buttons moved from header to bottom action row with divider. Grey/disabled state for `"#"` placeholder URLs. Stack badge: added `font-mono`. |
| **SectionPanel** | Contact: labelled cards → 3 icon-only links (Code2, Link2, Mail) with spring entrance + pastel drop-shadow hover. Layout: removed `flex-1 min-h-0`; panel now in normal document flow with `pb-16`. |
| **Data** | `lib/types.ts` — `EducationEntry` gains `tags[]`; `ExperienceEntry` replaces `bullets[]` with `description` + `tags[]`. All 3 data files fully populated with real content (2 edu, 3 exp, 6 projects). |

---

## Layout Redesign — Session 4 (Interactive Single-View)

| What | Detail |
|---|---|
| `app/page.tsx` | Now only renders `<PortfolioShell />` — all section state lives there |
| `components/layout/PortfolioShell.tsx` | New client component; owns `activeSection` state, composes `HeroSection` + `SectionPanel` |
| `components/hero/NavTabs.tsx` | Replaces BentoGrid as navigation — horizontal pill tabs, glass style, sliding active indicator via `layoutId="nav-active-pill"` |
| `components/hero/HeroSection.tsx` | Removed `min-h-screen`; now compact `flex-shrink-0`; receives `activeSection` + `onSelect` and passes to `NavTabs` |
| `components/layout/SectionPanel.tsx` | New animated panel; `AnimatePresence mode="wait"` with scaleY unfurl from top + spring; `flex-1 min-h-0 overflow-auto` fills remaining viewport below hero; renders cards directly without `SectionWrapper` |
| `lib/types.ts` | Added `SectionKey` union type |

**Interaction pattern:**  
Page starts as hero-only (full-viewport feel). Clicking a nav tab reveals that section's cards in the panel below with a spring unfurl. Clicking the same tab again collapses it. Switching tabs crossfades the panel content.

---

## What's Done

| Area | Files | Status |
|---|---|---|
| Config | `CLAUDE.md`, `AGENTS.md` | ✅ |
| Fonts | `app/fonts/ClashDisplay-Variable.woff2` | ✅ |
| Styles | `app/globals.css` — aurora palette, `.glass`, `.glass-hover`, `.aurora-gradient`, `.aurora-text` | ✅ |
| Layout | `app/layout.tsx` — Inter + Clash Display, `dark` class | ✅ |
| Page | `app/page.tsx` — composes all 5 sections | ✅ |
| Types | `lib/types.ts` | ✅ |
| Data | `lib/data/education.ts`, `experience.ts`, `projects.ts` — placeholder content | ✅ |
| Hooks | `hooks/useReducedMotion.ts`, `hooks/useScrollProgress.ts` | ✅ |
| Layout component | `components/layout/SectionWrapper.tsx` — scroll-reveal with useInView | ✅ |
| Hero | `HeroSection`, `HeroName`, `HeroPhoto`, `HeroSubtitle`, `BentoGrid` | ✅ |
| 3D chain | `components/three/LogoMesh.tsx`, `LogoCanvas.tsx` → `components/education/LogoViewer3D.tsx` | ✅ |
| Education | `EducationCard.tsx` (enhanced), `EducationSection.tsx` | ✅ |
| Experience | `ExperienceCard.tsx` (enhanced), `ExperienceSection.tsx` | ✅ |
| Projects | `ProjectCard.tsx` (enhanced), `ProjectsSection.tsx` | ✅ |
| Contact | `ContactSection.tsx` (enhanced) | ✅ |
| next.config.ts | Turbopack workspace root warning fixed | ✅ |
| Placeholder images | `public/images/profile.jpg`, `nus-logo.png`, `hci-logo.png` | ✅ |

---

## Visual Enhancements Completed (session 2)

| Component | What changed |
|---|---|
| `BentoGrid` | Mouse-follow spotlight radial gradient per tile, gradient glow on hover icon, icon shadow glow |
| `ProjectCard` | Animated top accent stripe (scaleX draw-in), staggered badge chip animation, icon button link treatment |
| `ExperienceCard` | Full timeline layout redesign — glowing dot with ping animation, animated vertical connecting line draw-in, removed border-l in favor of explicit timeline column |
| `EducationCard` | Gradient border ring around 3D viewer, hover glow halo, period styled as mono badge, `▸` bullet style |
| `ContactSection` | Per-card gradient bg on hover, animated ArrowUpRight on external links, border ring transitions per accent color |

---

## Missing Assets (user must replace placeholders)

| File | Needed by | Current state |
|---|---|---|
| `public/images/profile.jpg` | `HeroPhoto` | ⚠️ Placeholder colored gradient (not a real photo) |
| `public/images/nus-logo.png` | `EducationCard` 3D logo | ⚠️ Placeholder violet square |
| `public/images/hci-logo.png` | `EducationCard` 3D logo | ⚠️ Placeholder rose square |

---

## Visual Enhancements — Session 3

| What | Detail |
|---|---|
| ParticleCanvas | WebGL cursor-following firework particles — `components/ui/particle-canvas-1.tsx`, dynamic-imported in `HeroSection` with `ssr:false` |
| HeroName | Per-character spring animation (blur + y + rotateX), "Kai." gets `aurora-text-shimmer` CSS (animated background-position gradient sweep) |
| Smooth scrolling | `scroll-behavior: smooth` on `html` in `globals.css` — all `#anchor` links now scroll smoothly |

---

## Next Steps (in priority order)

1. **Replace placeholder images** — drop real `profile.jpg`, `nus-logo.png`, `hci-logo.png` into `public/images/`.

2. **Add real project URLs** — edit `lib/data/projects.ts` and replace `"#"` placeholders with actual GitHub repo and demo links.

3. **Full browser visual check** — `npm run dev`, open localhost:
   - Hero fills full viewport, photo + name + subtitle + tabs + "View My Work ↓" CTA visible
   - CTA click → smooth-scrolls to content panel, auto-selects Education
   - Nav tab click → sets section + scrolls to content; active pill glides between tabs
   - Clicking active tab again → collapses panel, stays scrolled
   - Education: 3D logo, course highlights (▸), tags pills (GPA, skills)
   - Experience: description text + tags pills, timeline dot + line
   - Projects: 2–3 col grid, name + desc + stack badges + bottom action row (icons greyed for "#" placeholders)
   - Contact: 3 icons (GitHub, LinkedIn, Mail), pastel glow on hover
   - Palette: charcoal bg, muted lavender + dusty rose (not neon), warm cream text, "Kai." shimmers with pastel gradient

---

## Design Decisions (locked)

| Concern | Decision |
|---|---|
| Hero layout | Centered name + photo, bento grid tiles below |
| 3D logos | Static/idle; drag-to-rotate (OrbitControls, no auto-rotate) |
| Color palette | Violet `#7c3aed` + rose `#ec4899`, bg `#0d0d12` |
| Typography | Clash Display (headings) + Inter (body) |
| Theme | Dark only — no light mode toggle |
| Timeline layout | Dot + vertical line column left of card (not border-l on card) |
| Bullet style | `▸` rose accent character (was `·`) |
