# Implementation Changelog










## Asset structure + hero image (2026-12-07)

- Added `public/images/hero/arena-hero.jpg` to the Omega landing hero.
- Reorganized assets: `public/brand`, `public/favicons`, `public/images/hero`, `src/assets/images/hero`, `src/styles`, `docs`.
- Centralized public paths in `src/assets/paths.ts`.

## Omega landing rebuild (2026-12-07)

- Rebuilt the public landing page to match https://the-arena-omega.vercel.app structure, copy, and styling.
- Image slots left empty (placeholder surfaces only) per request.
- Home route uses the omega header (App Topbar hidden on `/`).

## Public docs pages from GitBook (2026-12-06)

- Added public documentation pages adapted from https://the-arena-1.gitbook.io/the-arena:
  About, Getting Started, Spartan System, Houses guide, Ascendancy, Academy mission, Contribute, Roadmap, Brand.
- Landing header/footer navigation routes to these public pages (no auth required).
- Shared docs layout with side nav, prev/next, dark mode, and GitBook source links.

## Blue/white text only (2026-12-06)

- Scrubbed remaining warm red/pink/brown text colors from CSS.
- Added `text-palette.css` so accents, kickers, badges, and muted copy use blue or cool blue-gray only (white/light in dark mode).

## Blue-and-white palette (2026-12-06)

- Removed orange, amber, gold, crimson, and pink accents across theme CSS, landing sections, and tokens.
- Unified brand/UI accents to Arena blue (`#1e5cb5` family) on white/light surfaces.
- Recolored logo monogram accents from red to blue for consistency.

## Dark-mode hero background (2026-12-06)

- Wired `src/assets/NexusHeroBgBlack.png` as the dark-mode landing hero background (light keeps `NexusHeroBg.jpg`).
- Applied the same dual-background treatment to public `DirectoryShowcase` banners.
- Softened dark-mode wash overlays so the black hero art remains visible under copy.

## Light / dark mode with diagonal wipe (2026-12-05)

- Added `ThemeProvider` (`arena.theme` in localStorage, system preference fallback) and FOUC-safe boot script in `index.html`.
- Moon/Sun toggle in landing topbar, workspace topbar, and auth screen.
- Theme switch uses the View Transitions API with a **diagonal clip-path wipe**; CSS fallback overlay when VT is unavailable; reduced-motion skips animation.
- Comprehensive `dark-mode.css` surface overrides for app chrome, landing sections, hero, auth, cards, and marquees.

## Landing rebuild with 21st.dev / Magic UI (2026-12-05)

- Kept `HeroSection` unchanged; rebuilt the rest of the public landing around Magic UI + shadcn components (featured on 21st.dev).
- Added sections: Logo marquee, live stats (NumberTicker), Features bento, How it works, Houses orbit, Activity stream (AnimatedList), Testimonials marquee, FAQ accordion, Newsletter, Final CTA (BorderBeam), richer footer.
- Installed registry components: marquee, number-ticker, bento-grid, blur-fade, border-beam, shine-border, animated-list, orbiting-circles, plus shadcn button/accordion/card/badge/separator/avatar.
- Landing header now sits *over* the hero (transparent) and glass-blurs on scroll so it blends into the hero background.

## Logo brand integration (2026-12-05)

- Wired `public/logo.png` (navy + crimson monogram) into the shared `Brand` component used by Sidebar, landing Topbar, LandingFooter, and AuthBrandPanel.
- Added `public/logo-light.png` (white + crimson) for dark surfaces (sidebar / dark auth panel).
- Replaced the CSS geometric brand-mark with the real logo images; CSS auto-selects dark vs light mark by context.
- Hero “Get Started” feature card now uses the light monogram on the blue plate instead of a plain “A”.
- Favicon set: `favicon-32.png`, `favicon-48.png`, full `logo.png`, plus `apple-touch-icon.png` and theme-color.

## Architectural Migration Summary
Evolved the imported static community UI template (`P0lym4thPunk/theArena`) into a stateful, specification-compliant frontend prototype of **The Arena**.

### 1. Styling & Layout Consolidation
- Replaced conflicting `src/App.css`, `src/theme.css`, and heavy `!important` utility overrides with a clean semantic light-surface token sheet in `src/styles/arena.css` (`#f6f8fc`/`#ffffff` canvas, `#102d5b` navy sidebar, `#1e5cb5` Arena blue, `#d83246` red accent).
- Fixed responsive breakpoints (`320px`, `375px`, `768px`, `1280px`) across hero metrics, leaderboard podium/rows, profile cards, tables, modals, and persona/filter selects.
- Added collapsible desktop sidebar (`AppLayout` + `Sidebar`), mobile slide-over drawer, and mobile landing menu drawer.

### 2. Domain Layer (`src/domain/`)
- Added `types.ts` (canonical interfaces for Members, Houses, Organisations, Missions, Escrow Budgets, Submissions, Disputes, XP Ledger, CP Events, Achievements, Academy, Events, Explore, Mentorship, PermissionGrants, Audit Logs).
- Added `constants.ts` (30 Lifetime XP thresholds, 6 Ascendancy ranks, 6 canonical Houses, 10 Mission categories, 4 participation formats, 9 mission statuses, 6 submission statuses, 8 evidence types, default XP/CP baselines & seasonal caps, 19 initial achievements, anti-engagement-farming regexes, 6 demo personas).
- Added `progression.ts` (level math, reward band classification, policy checks, append-only XP ledger transitions, seasonal CP cap checks, achievement evaluator, leaderboard builder with tie ranks & privacy opt-out, scoped RBAC helper).

### 3. Seed Snapshot & Service Layer (`src/data/seedData.ts`, `src/services/`)
- Authored mathematically reconciled `INITIAL_ARENA_STATE` across 8 seeded Spartans and ledger balances.
- Implemented pure immutable service operations in `arenaService.ts` and `localStorage` persistence (`arena.prototype.v1`) in `arenaStore.ts`.
- Wired unified React Context in `src/app/arenaContext.ts` and `src/app/ArenaProvider.tsx` (`⌘K` global search modal, notifications, quick-create modals).

### 4. Workspace Pages, Routing & Cleanup
- Replaced placeholder role-split pages (`MemberPage`, `OrganizationPage`, `AdminPage`, `DirectoryPage`, `GeneralPage`) with real feature modules: `HomePage`, `MissionsPage`, `MissionCreatePage`, `MissionDetailPage`, `HousesPage`, `HouseDetailPage`, `ExplorePage`, `AcademyPage`, `EventsPage`, `LeaderboardsPage`, `ActivityPage`, `ProfilePage`, `OrganisationsPage`, `StewardshipPage`, and `ControlRoomPage`.
- Updated `src/App.tsx` with canonical routes + legacy `<Navigate replace />` redirects and removed standalone `/messages` and legacy unused mock modules.

### 5. Automated Verification
- Added `vitest.config.ts` and 20 tests across `src/domain/__tests__/progression.test.ts`, `src/services/__tests__/journeys.test.ts`, and `src/components/__tests__/ui.test.tsx`.
