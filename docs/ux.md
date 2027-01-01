# UX & Information Architecture Principles

Community Launch is designed to help neighbors move from browsing a screen to meeting in person with minimal friction. Rather than relying on ad-hoc page styling, both the public Astro site (`apps/public-site`) and the interactive TanStack Start application (`apps/community-app`) share `@community-launch/ui` tokens and follow five core UX pillars.

---

## 1. Information Architecture (IA) & Wayfinding

_How content is organized, labeled, and navigated so visitors always know where they are and where to go next._

- **Hub-and-spoke routing (`apps/public-site`):** Top-level pages like `/` and `/learn/` act as visual routers using `<FeatureCard>` grids with concise two-sentence previews ("information scent"), letting visitors self-select into deeper guides (`/resources/library/`, `/resources/safety/`, `/resources/social-connection/`, `/resources/other-options/`) without deep nested menus.
- **Canonical route registry:** All navigation links resolve from a single `ROUTES` source of truth (`apps/public-site/src/config/routes.ts`) so navigation labels, URLs, and localized paths stay consistent across `Header`, `Footer`, and page CTAs.
- **Neighborhood-first discovery (`apps/community-app` — planned):** Map and list views organize active gatherings, open proposals, and welcoming third places by neighborhood proximity and recurrence rhythm rather than algorithmic feeds.

---

## 2. Visual Hierarchy & Content Design

_How information is paced, chunked, and written so pages can be scanned in seconds on any screen._

- **Inverted-pyramid openings:** Every informational page opens with `layoutStyles.pageHeader` (`H1` + short summary) followed immediately by a high-signal anchor (`<StatCard>` strip or `<Callout>`), delivering the core takeaway above the fold.
- **Visual rhythm to prevent grid fatigue:** Long pages alternate layout geometry between scroll depths—pairing full-width `<Callout>` banners, 3-column `<StatCard>` metrics (`3–6 people`, `~50 hrs`, `3+ meetups`), alternating 50/50 `<MediaSplit>` photo sections, and 2-column `<StepCard>` checklists.
- **Cognitive chunking over wide tables:** Multi-option directories (such as `/resources/other-options/`) use uniform `<StepCard>` grids with a consistent three-part anatomy (**Goal → Recommended Route → Why It Fits**) instead of multi-column tables that force horizontal scrolling on mobile viewports.

---

## 3. Interaction Design (IxD) & UI States

_How the system responds when someone takes action, commits to a gathering, or encounters edge cases._

- **Zero dead-end transitions (`apps/public-site`):** Informational pages conclude with an `<ActionGroup>` pairing one high-contrast primary action (e.g., _Explore places and groups_) with one secondary escape hatch (e.g., _Read how it works_).
- **People-based progress bars (`apps/community-app` — planned):** Inspired by civic crowdfunding, gathering proposals visualize momentum through participant pledges (`e.g., 3 of 5 neighbors pledged` + practical role/item contributions) so nobody has to host an empty room alone.
- **Progressive commitment & forgiving forms (`apps/community-app` — planned):** Proposal creation breaks setup into small, template-guided steps (_Activity → Third Place → Time → Small Needs_) with sensible defaults, inline validation, and clear confirmation feedback.
- **Explicit UI state coverage (`apps/community-app` — planned):** Interactive views explicitly design for all five state types:
  - **Empty states:** When a neighborhood has no active groups yet, display an encouraging prompt to propose the first gathering rather than a blank list.
  - **Partial / pending states:** Clearly distinguish an open proposal gathering pledges from a confirmed recurring group.
  - **Loading & optimistic updates:** Use non-blocking skeleton placeholders during map/list fetches and immediate feedback when pledging or leaving a gathering.
  - **Error states:** Surface actionable recovery messages when network requests or permissions fail.

---

## 4. Accessibility (a11y) & Inclusive Design

_Ensuring neighbors of all abilities, devices, and languages can participate comfortably._

- **Semantic HTML landmarks:** Layouts enforce proper document hierarchy (`<header>`, `<nav>`, `<main>`, `<footer>`, sequential `H1`–`H3` headings) and keyboard-accessible focus states across interactive controls.
- **Theme contrast & low-bandwidth performance:** Design tokens in `@community-launch/ui` support accessible light and dark color schemes, while static Astro pages ship zero unnecessary client-side JavaScript and responsive `srcset` images.
- **Internationalization & RTL readiness:** Routing supports locale prefixes (`/`, `/es/`, `/ar/`, and `/zh/`), and stylesheets favor CSS logical properties (`margin-inline`, `padding-inline`, `text-align: start`) so layouts adapt cleanly to right-to-left (`dir="rtl"`) scripts.

---

## 5. Trust, Safety & Emotional Design

_How the product protects participants, sets honest boundaries, and builds real-world confidence._

- **Urgent safety triage first:** On `/resources/other-options/`, crisis and local social-service resources (**988** and **211**) appear in a top-of-page `<Callout>` ahead of general community directories.
- **Transparent platform boundaries:** Friendship-only, sober-friendly, and non-commercial expectations are stated plainly in `<Callout>` blocks rather than buried in fine print.
- **Anti-lock-in graduation:** Rather than optimizing for retention or screen time, `/resources/graduation/` actively helps established groups move to independent tools—from a simple group text to Signal, Mobilizon, Discourse, Nextcloud, or Matrix.

---

## Component Reference (`@community-launch/ui` & `@/components/ui`)

| UX Pillar              | UI Primitive                                      | Primary Use Case                                                |
| ---------------------- | ------------------------------------------------- | --------------------------------------------------------------- |
| **Visual Hierarchy**   | `layoutStyles.pageHeader`                         | Consistent `H1` + lead summary framing                          |
| **Trust & Triage**     | `<Callout>`                                       | Safety notices, core thesis highlights, optional hosting notes  |
| **Visual Hierarchy**   | `<StatCard>` inside `<CardGrid cols={3}>`         | Numeric anchors and research benchmarks                         |
| **Visual Hierarchy**   | `<MediaSplit>` (`reverse` optional)               | Alternating photo + unboxed prose storytelling                  |
| **IA & Wayfinding**    | `<FeatureCard>` inside `<CardGrid cols={2 \| 3}>` | Hub routing cards and illustrated step cards                    |
| **Chunking & IxD**     | `<StepCard>` (`step` optional)                    | Numbered sequences, checklists, and mobile-friendly directories |
| **Interaction Design** | `<ActionGroup>`                                   | End-of-page primary and secondary state transitions             |
