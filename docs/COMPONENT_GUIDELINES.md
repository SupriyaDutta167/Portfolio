# Component guidelines

Design and engineering specification for the core reusable components of the Supriya Dutta portfolio (`AWS`, `AI Systems`, and `WebGL` showcase). All component rules bind strictly to CSS custom properties defined in `src/styles/tokens.css`, use zero raw hex, unit, or font-family literals, and follow sentence case throughout.

---

## Authoring workflow

Every component guideline in this specification follows a strict six-stage authoring sequence before implementation or review:

1. **Foundation audit** — Verify all palette, semantic surface, typography, spacing, radius, and motion tokens directly against `src/styles/tokens.css`.
2. **Component contract** — Define the component's responsibility, data inputs from `src/data/portfolioData.ts`, and semantic HTML element.
3. **Anatomy and variant mapping** — Break the component into named structural slots and assign exact token pairings to each variant.
4. **State and motion specification** — Document every interactive state (default, hover, focus-visible, active, disabled, loading, error, open/closed) using `--duration-*` motion tokens and `prefers-reduced-motion` fallbacks.
5. **Accessibility verification** — Specify keyboard navigation, focus management, ARIA roles, target sizing, and token-paired contrast rules.
6. **Content, anti-pattern, and QA sign-off** — Enforce sentence-case copy, bilingual `EN`/`HI` parity, anti-pattern boundaries, and the definition of done QA checklist.

---

## 1. Overview

The portfolio UI pairs a real-time `WebGL` background canvas with tactile editorial surfaces and crisp interactive controls. Five core reusable components carry the entire user journey from hero introduction to case study inspection and project inquiry:

| Component | Identifier | Primary role |
| --- | --- | --- |
| Action button | `Button` | Triggers primary hero actions, modal openings, filter toggles, and form submission |
| Navigation and social link | `Link` | Connects section anchors, project demos, repositories, and external social profiles |
| Project case study card | `ProjectCard` | Summarizes a `WebGL`, `Node.js`, or `Interactive` project with generated `SVG`/canvas thumbnail and metrics |
| Case study modal | `Modal` | Presents deep project architecture, challenge/solution narrative, telemetry metrics, and multi-frame gallery previews |
| Contact inquiry form | `ContactForm` | Captures validated client project inquiries with inline feedback and polite status announcements |

### Surface contexts

Components operate across two primary surface polarities defined in `src/styles/tokens.css`:

- **Warm editorial light surfaces** (`--color-bg-primary`, `--color-bg-secondary`, `--color-bg-tertiary`, `--color-surface-primary`, `--color-surface-secondary`, `--color-surface-light`, `--color-surface-tinted`) paired with `--color-text-primary`, `--color-text-heading`, and `--color-text-secondary`.
- **Deep immersive dark surfaces** (`--color-bg-hero`, `--color-bg-elevated-dark`, `--color-surface-hologram`) paired with `--color-text-on-dark` and `--color-text-on-dark-muted`.

---

## 2. Tokens and foundations

Component stylesheets must reference tokens from `src/styles/tokens.css` exclusively. Raw color hexes, numeric length/time literals, or literal font stacks are prohibited inside component rules.

### Color tokens

| Role | Semantic token | Underlying palette token |
| --- | --- | --- |
| Page background | `--color-bg-primary` | `--color-background-cream` |
| Cool secondary band | `--color-bg-secondary` | `--color-background-ice` |
| Elevated light band | `--color-bg-tertiary` | `--color-background-mist` |
| Hero and dark stage | `--color-bg-hero` | `--color-background-navy` |
| Dark elevated container | `--color-bg-elevated-dark` | `--color-background-slate` |
| Primary card surface | `--color-surface-primary` | `--color-surface-beige` |
| Secondary card surface | `--color-surface-secondary` | `--color-surface-sand` |
| Light interactive surface | `--color-surface-light` | `--color-background-mist` |
| Tinted chip surface | `--color-surface-tinted` | `--color-background-ice` |
| Hologram accent surface | `--color-surface-hologram` | `--color-hologram-bottom` |
| Primary body ink | `--color-text-primary` | `--color-text-ink` |
| Secondary warm ink | `--color-text-secondary` | `--color-text-umber` |
| Section heading ink | `--color-text-heading` | `--color-text-indigo` |
| Brand link ink | `--color-text-brand` | `--color-text-cobalt` |
| Royal emphasis ink | `--color-text-accent-royal` | `--color-text-royal` |
| Cool body copy | `--color-text-body-cool` | `--color-text-slate` |
| Subtle metadata ink | `--color-text-subtle` | `--color-text-muted` |
| Caption ink | `--color-text-caption` | `--color-text-gray` |
| Faint decorative ink | `--color-text-faint` | `--color-text-sage` |
| High-contrast dark-surface ink | `--color-text-on-dark` | `--color-background-mist` |
| Muted dark-surface ink | `--color-text-on-dark-muted` | `--color-background-ice` |
| Primary action accent | `--color-accent-primary` | `--color-accent-blue` |
| Secondary shader accent | `--color-accent-secondary` | `--color-accent-cyan` |
| Positive availability accent | `--color-accent-positive` | `--color-accent-green` |
| Subtle hairline border | `--color-border-subtle` | Derived via `color-mix` with `--color-text-ink` |
| Strong container border | `--color-border-strong` | Derived via `color-mix` with `--color-text-indigo` |
| Accent interactive border | `--color-border-accent` | Derived via `color-mix` with `--color-accent-blue` |
| Ambient elevation shadow | `--color-shadow-tint` | Derived via `color-mix` with `--color-background-navy` |
| Keyboard focus indicator | `--color-focus-ring` | `--color-accent-blue` |

### Typography tokens

- **Font families**: `--font-sans` for display headings, UI controls, and prose; `--font-mono` for telemetry readouts, index codes, stack tags, and metric values.
- **Type scale**: `--text-xs` (captions, badges, micro-labels), `--text-sm` (compact controls, metadata, secondary links), `--text-base` (body copy, form inputs, primary actions), `--text-lg` (card titles, modal headings, stat figures), and `--text-xl` paired with `--leading-xl` (hero display headline; responsive clamp rules are managed automatically in `src/styles/tokens.css`).
- **Font weights**: `--font-weight-regular`, `--font-weight-bold`, `--font-weight-extrabold`, and `--font-weight-black`.

### Spacing, radii, and motion tokens

- **Spacing scale**: `--space-1` through `--space-11`, covering micro offsets (`--space-1`, `--space-2`), compact element gaps (`--space-3`, `--space-4`, `--space-5`), standard component padding (`--space-6`, `--space-7`, `--space-8`), and section/modal rhythm (`--space-9`, `--space-10`, `--space-11`).
- **Radii (strictly three tokens)**: `--radius-sm` for cards, modals, thumbnails, and form fields; `--radius-lg` for pills, action buttons, and filter chips; `--radius-full` for circular icon buttons, status dots, and close triggers.
- **Motion**: `--duration-fast` for immediate hover/press color shifts, `--duration-base` for control transitions and focus rings, `--duration-reveal` for modal and card entry transitions, `--duration-transform` for physical elevation and drawer motion, and `--animation-scroll-dot` for the hero scroll indicator.

---

## 3. Anatomy and variants

### Action button (`Button`)

Triggers in-page actions, state changes, modal launches, and form submissions using a native `<button>` element (or anchor styled as a button when navigating to a section hash).

- **Slots**:
  - `leading-icon` (optional `SVG` aligned with `gap: var(--space-3)`)
  - `label` (concise sentence-case text in `--font-sans`, `--font-weight-bold`, `--text-xs` or `--text-sm`)
  - `trailing-icon` or `spinner` (optional indicator for navigation or async submission)
- **Variants**:
  - **Primary**: Fill `--color-accent-primary`, text `--color-text-on-dark`, radius `--radius-lg`, padding `var(--space-5) var(--space-7)`.
  - **Secondary**: Fill `--color-surface-light` on light surfaces (or `--color-bg-elevated-dark` on dark surfaces), border `--color-border-strong`, text `--color-text-heading` (or `--color-text-on-dark`), radius `--radius-lg`, padding `var(--space-5) var(--space-7)`.
  - **Ghost / Subtle**: Transparent fill, text `--color-text-brand` (or `--color-text-on-dark`), hover fill `--color-surface-tinted`, radius `--radius-lg`, padding `var(--space-3) var(--space-6)`.
  - **Icon-only**: Square footprint minimum `var(--space-10)` by `var(--space-10)`, radius `--radius-full`, fill `--color-surface-tinted` or `--color-bg-elevated-dark`, requires an explicit `aria-label`.

### Navigation and social link (`Link`)

Navigates between sections, live project demos, GitHub repositories, and external profiles while keeping the site's distributed navigation footprint predictable.

- **Slots**:
  - `index-prefix` (optional `--font-mono` index token in `--text-xs` and `--color-text-subtle`)
  - `label` (sentence-case anchor text)
  - `external-indicator` (optional northeast arrow `SVG` for `target="_blank"` links)
- **Variants**:
  - **Header nav link**: `--font-sans`, `--text-sm`, `--font-weight-bold`, padding `var(--space-3) var(--space-5)`, radius `--radius-lg`.
  - **Inline editorial link**: `--color-text-brand`, underline offset `var(--space-1)`, transitions to `--color-accent-primary`.
  - **Social pill link**: Surface `--color-surface-light` (light section) or `--color-bg-elevated-dark` (footer/dark section), border `--color-border-subtle`, radius `--radius-lg`, gap `var(--space-3)`, padding `var(--space-3) var(--space-6)`.
  - **Skip link**: Uses the `.skip-link` utility class (`--color-bg-hero` fill, `--color-text-on-dark` text, `--radius-lg` corners) from `src/styles/base.css`.

### Project case study card (`ProjectCard`)

Represents one item from `PROJECTS` in a responsive grid, balancing generated visual previews with scannable technical metadata.

- **Slots**:
  - `media-frame`: Generated `SVG` or `Canvas` thumbnail inside a `--radius-sm` container using the project's `visualTheme` surface (`--color-bg-hero`, `--color-bg-elevated-dark`, `--color-surface-primary`, or `--color-surface-secondary`) and `accentToken`.
  - `header-row`: Category pill (`--text-xs`, `--font-mono`, `--radius-lg`), index code, and year (`--color-text-caption`).
  - `title`: Project title in `--text-lg`, `--font-weight-extrabold`, `--color-text-heading`.
  - `summary`: Concise two-to-three line overview in `--text-sm`, `--color-text-body-cool`.
  - `metrics-strip`: Key-value telemetry badges in `--font-mono`, `--text-xs`, surface `--color-surface-tinted`.
  - `stack-list`: Up to five stack tags in `--font-mono`, `--text-xs`, border `--color-border-subtle`, radius `--radius-lg`.
  - `actions-row`: Case study trigger (`Button` secondary/primary) plus direct `Link` triggers for live demo and source repository.
- **Variants**:
  - **Standard grid card**: Surface `--color-surface-primary` or `--color-bg-tertiary`, border `--color-border-subtle`, radius `--radius-sm`, internal padding `var(--space-7)`, vertical gap `var(--space-5)`.
  - **Featured dark-stage card**: Surface `--color-bg-hero`, border `--color-border-accent`, text `--color-text-on-dark`, muted copy `--color-text-on-dark-muted`, reserved for flagship `WebGL` highlights.

### Case study modal (`Modal`)

Displays the full engineering story, challenge/solution breakdown, and multi-frame visual gallery when a user inspects a `ProjectCard`.

- **Slots**:
  - `backdrop`: Full-viewport overlay tinted from `--color-bg-hero` with translucent opacity and subtle blur.
  - `dialog-container`: Surface `--color-bg-tertiary`, border `--color-border-strong`, radius `--radius-sm`, shadow `var(--space-3) var(--space-8) var(--color-shadow-tint)`, padding `var(--space-8)` (or `var(--space-6)` on compact screens).
  - `header`: Category badge, project title (`--text-lg` or `--text-xl` scaled), role/year metadata (`--color-text-subtle`), and circular close `Button` (`--radius-full`).
  - `gallery-stage`: Primary interactive frame paired with selectable thumbnail tabs from `visualTheme.gallery`, rendered inside `--radius-sm` containers with `--color-bg-hero` or `--color-bg-elevated-dark` backgrounds.
  - `narrative-grid`: Two-column `Challenge` and `Solution` blocks (`--text-sm`, `--color-text-primary`, headings in `--color-text-heading`), plus telemetry metrics strip.
  - `footer`: Full stack tag list and paired action `Link` controls (`Live preview` and `View repository`).
- **Variants**:
  - **Standard case study modal**: Centered dialog constrained for comfortable reading line length, scrolling internally while locking background scroll.
  - **Compact mobile sheet**: Expands cleanly within viewport padding `var(--space-4)` using `--space-6` internal padding and stacked gallery thumbnails.

### Contact inquiry form (`ContactForm`)

Provides an accessible, zero-friction channel for prospective clients to initiate a project inquiry directly on the page.

- **Slots**:
  - `header`: Eyebrow (`--font-mono`, `--text-xs`, `--color-accent-primary`), heading (`--text-lg`, `--color-text-heading`), and response-time note (`--text-sm`, `--color-text-body-cool`).
  - `field-group`: Label (`--text-sm`, `--font-weight-bold`, `--color-text-heading`), control (`input`, `select`, or `textarea` with `--color-surface-light` fill, `--color-border-strong` border, `--radius-sm` radius, padding `var(--space-5) var(--space-6)`), and inline validation message slot (`--text-xs`, `--font-sans`).
  - `actions-row`: Primary submit `Button` (`--radius-lg`) paired with direct email fallback `Link`.
  - `status-banner`: Polite live-region container surfaced on submission success (`--color-accent-positive` accent border and `--color-surface-tinted` fill) or validation summary.
- **Variants**:
  - **Two-column desktop layout**: Name and email fields side-by-side (`gap: var(--space-6)`), project scope selector and message brief spanning full width.
  - **Single-column stacked layout**: All fields stacked vertically with `gap: var(--space-5)` on narrow viewports.

---

## 4. States and interactions

Every interactive element uses token-defined transitions (`--duration-fast`, `--duration-base`, `--duration-reveal`, `--duration-transform`) and degrades gracefully under `@media (prefers-reduced-motion: reduce)`.

### `Button` states

- **Default**: Resting fill and border tokens per variant; minimum interactive height at least `var(--space-10)`.
- **Hover**: Primary shifts fill from `--color-accent-primary` to `--color-text-brand` over `--duration-base`; secondary shifts border to `--color-border-accent` and background to `--color-surface-tinted`; subtle vertical lift uses `transform` over `--duration-fast`.
- **Active / Pressed**: Slight downward press scale (`transform`) over `--duration-fast` with `--color-text-accent-royal` tint.
- **Focus-visible**: Continuous focus ring using `--color-focus-ring` with offset `var(--space-1)` (inherits global `:focus-visible` discipline).
- **Disabled**: Reduced visual prominence (`--color-text-faint` text, `--color-border-subtle` border, `--color-surface-tinted` background), `cursor: not-allowed`, no hover elevation.
- **Loading / Submitting**: Replaces or precedes label with subtle indicator, locks width to avoid layout shift, sets `aria-busy="true"`.

### `Link` states

- **Default**: Clear text contrast against parent surface (`--color-text-brand` on light, `--color-text-on-dark` on dark).
- **Hover**: Color shifts to `--color-accent-primary` over `--duration-fast`; social pills shift border to `--color-border-accent` and elevate with `--color-shadow-tint`.
- **Active / Current section**: Active nav links display a persistent `--color-accent-primary` indicator pill or underline and `aria-current="page"` (or `aria-current="location"` for in-page sections).
- **Focus-visible**: Unclipped outline in `--color-focus-ring` with offset `var(--space-1)`.
- **Visited**: External links remain visually consistent with resting link tokens so brand surfaces stay cohesive.

### `ProjectCard` states

- **Default**: Resting border `--color-border-subtle`, surface `--color-surface-primary` or `--color-bg-tertiary`.
- **Hover**: Border transitions to `--color-border-accent`, subtle card elevation via `--color-shadow-tint` and `--duration-transform`; `media-frame` `SVG` subtly shifts layer depth over `--duration-reveal`.
- **Focus-within**: Highlights card border with `--color-border-accent` when any internal trigger receives keyboard focus.
- **Pressed**: Clicking the card summary or `Explore case study` button triggers `Modal` open transition (`--duration-reveal`).
- **Filtered / Hidden**: When category filters (`All`, `WebGL`, `Node.js`, `Interactive`) exclude a card, remove it cleanly from tab order (`hidden` or unmounted) rather than leaving invisible focusable nodes.

### `Modal` states

- **Closed**: Unmounted or `hidden` with `aria-hidden="true"` so background content remains cleanly navigable.
- **Opening / Closing**: Backdrop fades over `--duration-base`; dialog enters via opacity and subtle `transform` over `--duration-reveal`. Under `prefers-reduced-motion: reduce`, transitions resolve immediately.
- **Gallery frame switching**: Selecting a gallery frame thumbnail updates the active `aria-pressed` / `aria-selected` tab border to `--color-accent-primary` and swaps the preview caption smoothly.
- **Dismissal**: Closes via `Esc` key, explicit close `Button`, or backdrop click; immediately restores keyboard focus to the exact `ProjectCard` trigger that opened the modal.

### `ContactForm` states

- **Pristine**: Helper placeholders visible in `--color-text-caption`; no premature error styling.
- **Focus**: Active input border transitions to `--color-accent-primary` with `--color-focus-ring` focus halo over `--duration-fast`.
- **Validation error**: Triggered on blur (after dirtying) or submit; invalid field border switches to `--color-text-royal` / `--color-border-strong` high-contrast indicator, sets `aria-invalid="true"`, and associates error text via `aria-describedby`.
- **Submitting**: Disables inputs and submit `Button` (`aria-busy="true"`), swaps button text to submitting copy.
- **Success**: Renders `status-banner` with `--color-accent-positive` highlight, announces confirmation via `aria-live="polite"`, and clears or preserves fields predictably without jarring page scroll.

---

## 5. Accessibility

Accessibility is non-negotiable across all interactive `WebGL` overlays and editorial surfaces:

- **Contrast and token pairing**:
  - Light surfaces (`--color-bg-primary`, `--color-bg-secondary`, `--color-bg-tertiary`, `--color-surface-primary`, `--color-surface-light`) must pair only with `--color-text-primary`, `--color-text-heading`, `--color-text-brand`, `--color-text-secondary`, or `--color-text-body-cool` for body text and interactive labels.
  - Reserve `--color-text-subtle`, `--color-text-caption`, and `--color-text-faint` strictly for supplementary metadata, decorative indices, or large bold markers where contrast against the underlying surface remains legible.
  - Dark surfaces (`--color-bg-hero`, `--color-bg-elevated-dark`, `--color-surface-hologram`) must pair exclusively with `--color-text-on-dark` and `--color-text-on-dark-muted`.
- **Keyboard navigation and focus order**:
  - Maintain a logical DOM order matching visual reading flow; provide the `.skip-link` target jumping straight to `#main-content`.
  - Every `Button`, `Link`, filter control, gallery selector, and form input must expose a visible `--color-focus-ring` indicator with `--space-1` offset.
- **`Modal` dialog semantics**:
  - Render with `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to the modal project title, and `aria-describedby` pointing to the challenge summary.
  - Trap `Tab` and `Shift+Tab` inside the open modal, close on `Escape`, make background landmarks `inert` while open, and return focus to the invoking trigger on close.
- **Media and `WebGL` canvas accessibility**:
  - Decorative background `WebGL` canvases use `aria-hidden="true"` and `tabindex="-1"`.
  - Project thumbnail `SVG` elements and gallery previews provide meaningful `role="img"` and `aria-label` descriptions sourced from `visualTheme.thumbnailAlt`, or mark purely ornamental sub-layers `aria-hidden="true"`.
- **Form accessibility (`ContactForm`)**:
  - Every input must have a visible `<label>` bound via `for`/`id` (never rely on placeholders alone).
  - Required fields declare `required` and `aria-required="true"`; errors link via `aria-describedby` and announce politely in an `aria-live="polite"` region.
- **Target size and reduced motion**:
  - Interactive touch/pointer targets meet or exceed `var(--space-10)` in minimum hit height or padded area.
  - Honor `@media (prefers-reduced-motion: reduce)` by suppressing continuous shader/scroll animations or switching to static keyframe states while keeping all functionality intact.

---

## 6. Content guidelines

- **Sentence case everywhere**: Write all headings, navigation links, button labels, category badges, form labels, error messages, and documentation items in sentence case (`Explore GitHub projects`, `Connect & inquire`, `Send inquiry`, `Elasticsearch cost cut`). Only proper nouns (`Supriya Dutta`, `Amazon`, `Chandigarh`, `Three.js`, `Elasticsearch`, `LinkedIn`, `GitHub`) and technical acronyms (`AWS`, `SDE`, `SRE`, `WebGL`, `GLSL`, `FPS`, `WCAG`, `ARIA`, `EN`, `HI`) retain uppercase styling.
- **Bilingual `EN` / `HI` parity**: Every user-facing string in `Button`, `Link`, `ProjectCard`, `Modal`, and `ContactForm` must exist in both English and Hindi within `src/data/portfolioData.ts`. Avoid hardcoding UI text inside component templates, and test Devanagari strings to ensure buttons and cards wrap cleanly without clipping.
- **Concise, action-oriented microcopy**:
  - `Button` labels: two to four words starting with a clear verb (`Explore GitHub projects`, `Send inquiry`, `Inspect case study`, `Close dialog`).
  - `Link` labels: descriptive destination names (`GitHub`, `LinkedIn`, `Live`, `Code`)—never generic `Click here` or `Read more`.
  - `ProjectCard` summaries: one concise sentence focused on architecture and user outcome; metrics use compact `--font-mono` pairs (`Java`, `ESP32-CAM`, `Vercel Live`).
- **Constructive validation and feedback**:
  - `ContactForm` validation messages state specifically how to resolve the input issue in calm, helpful language (`Please enter a valid email address.`).
  - Success messages confirm action completion and set expectations (`Thanks for reaching out — your message has been queued and Supriya will reply shortly.`).
- **Descriptive thumbnail alt text**:
  - Every generated `SVG`/canvas thumbnail alt text describes the visual composition and subject (`Isometric hologram mesh projection over deep navy WebGL viewport`), never `Thumbnail image` or `Screenshot`.

---

## 7. Anti-patterns

Avoid the following implementation and design regressions across all portfolio components:

- **Raw token bypasses**: Never write raw hex codes, numeric pixel/rem/millisecond literals, or literal font-family strings inside component CSS or inline styles; always consume `src/styles/tokens.css` variables.
- **Radius inflation**: Never introduce intermediate border radii outside the three strict system tokens (`--radius-sm`, `--radius-full`, `--radius-lg`).
- **Non-semantic interactive elements**: Never attach click handlers to `<div>` or `<span>` elements to simulate a `Button`, `Link`, or clickable `ProjectCard` header. Use native `<button>` and `<a>` elements.
- **Missing focus restoration or background scroll leak**: Never open `Modal` without trapping focus, locking background scroll, and restoring focus to the originating `ProjectCard` control on close.
- **Focus ring suppression**: Never set `outline: none` on `:focus` or `:focus-visible` without providing the system `--color-focus-ring` indicator.
- **Motion hijacking and heavy paint transitions**: Never animate `width`, `height`, `top`, `left`, or `box-shadow` continuously on scroll; animate `transform` and `opacity` only, and respect `prefers-reduced-motion`.
- **Placeholder-only form inputs**: Never omit visible `<label>` elements in `ContactForm`, and never clear user input on validation failure.
- **Title case or all-caps prose**: Never apply Title Case to sentences, form labels, or multi-word buttons, and reserve uppercase transforms solely for short eyebrow metadata (`WEBGL & NODE.JS DEVELOPER`).
- **Unlabeled icon controls**: Never ship an icon-only `Button` (such as the `Modal` close trigger or language toggle) without a localized `aria-label`.

---

## Definition of done QA checklist

Before marking any component implementation or PR complete, verify every item below:

- [ ] **Token purity**: Zero raw hex colors, raw numeric lengths/durations, or raw font-family literals exist in component styles; only `src/styles/tokens.css` custom properties are referenced.
- [ ] **Radius discipline**: Every corner radius maps strictly to `--radius-sm`, `--radius-lg`, or `--radius-full`.
- [ ] **Type and bilingual data binding**: All copy, stats, projects, lab items, and social links load from `src/data/portfolioData.ts` with verified `EN` and `DE` rendering and no clipped text in German mode.
- [ ] **Sentence case audit**: All component headings, buttons, links, form labels, validation errors, and documentation entries strictly follow sentence case.
- [ ] **Interactive states**: Default, hover, active, focus-visible, disabled, loading, error, and success states are implemented and visually verified across both light and dark surfaces.
- [ ] **Keyboard and focus verification**: Full page flow (`Skip link` -> `Header` -> `Hero` -> `About` -> `Projects` -> `Modal` trap & return focus -> `Lab` -> `ContactForm` -> `Footer`) succeeds using keyboard alone with visible `--color-focus-ring`.
- [ ] **ARIA and live announcements**: `Modal` exposes `role="dialog"` and `aria-modal="true"`; `ContactForm` associates labels, `aria-invalid`, `aria-describedby`, and `aria-live="polite"` status feedback; decorative `WebGL` canvases carry `aria-hidden="true"`.
- [ ] **Reduced motion parity**: Enabling `prefers-reduced-motion: reduce` disables continuous motion while preserving instant modal transitions, form feedback, and readable static project visuals.
- [ ] **Static checks**: TypeScript strict check (`npm run typecheck`) and production build (`npm run build`) pass with zero warnings or errors.
