# GitHub Copilot Pull Request Review Guidelines

When reviewing pull requests in this repository (`SupriyaDutta167/Portfolio` — Vite + TypeScript + Three.js + Vitest), act as a strict Staff Security & Frontend Systems Reviewer. Flag every violation clearly with the exact file and line range.

## 1. Security & Injection Prevention (Blockers)
- **DOM & XSS Safety**: Flag any use of `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `document.write` that interpolates user input, URL parameters, `localStorage` values, or unescaped strings. Dynamic text must use `textContent` or `escapeXml()` (see `src/components/artwork.ts`).
- **Unsafe Evaluation & Links**: Reject `eval()`, `new Function()`, dynamic `import()` of non-literal paths, or unvalidated `href` values (`javascript:`, `data:` in anchors). Every external `target="_blank"` link must include `rel="noopener noreferrer"`.
- **Secrets & Sensitive Data**: Reject any API keys, tokens, credentials, or private endpoints committed to source, tests, or workflow files.
- **GitHub Actions Security**: In `.github/workflows/*.yml`, flag untrusted context interpolation (`${{ github.event.pull_request.title }}`, body, branch names) inside `run:` blocks, missing `permissions:` blocks (least privilege required), or unpinned/deprecated actions.

## 2. Error Handling & Runtime Resilience
- **Browser API Guards**: Verify `localStorage`, `matchMedia`, `navigator.clipboard`, `IntersectionObserver`, `ResizeObserver`, and `AudioContext` calls are guarded for restricted contexts, headless/JSDOM environments, or older browsers.
- **WebGL & GPU Lifecycle**: Verify `HologramScene` (`src/webgl/HologramScene.ts`) handles WebGL initialization failures gracefully via fallback attributes/callbacks, handles `webglcontextlost` / `webglcontextrestored`, and disposes all geometries, materials, textures, listeners, observers, and `requestAnimationFrame` handles in `dispose()`.
- **Async Form & State Handling**: Verify `Contact` (`src/components/Contact.ts`) prevents double-submission while `status === 'loading'`, cleans up timers on `dispose()`, and surfaces clear error states when `onSubmit` rejects.

## 3. Edge Cases, Accessibility & Localization
- **Bilingual Parity (`EN` / `HI`)**: Every user-facing string added or modified in `src/data/portfolioData.ts` or UI components must provide both `en` and `hi` (Hindi) translations and update cleanly via `setLocale()`.
- **Light & Dark Theme Parity**: Verify new or updated UI works in both `light` and `[data-theme="dark"]` modes with readable foreground/background contrast.
- **Accessibility**: Reject nested interactive elements (`<button>` inside `<a>` or vice versa), missing `aria-label` / `aria-pressed` / `aria-invalid` / `aria-live` attributes, broken modal/drawer `Escape` handling or focus restoration, and animations that ignore `prefers-reduced-motion`.
- **GitHub Pages Base Path**: Verify asset paths (such as project images) use `import.meta.env.BASE_URL` rather than hardcoded `/` roots so deployments under `/Portfolio/` do not 404.

## 4. Design System & Architecture Adherence
- **Strict Design Tokens**: Flag any hardcoded hex colors (`#...`), `rgb()`/`hsl()` literals, raw `px` spacing/font sizes, or `border-radius` values outside `var(--radius-sm)`, `var(--radius-full)`, and `var(--radius-lg)` inside `src/styles/components.css`. All styling must reference tokens in `src/styles/tokens.css`.
- **Module Boundaries**: Keep state/content in `src/data/`, 3D rendering in `src/webgl/`, audio synthesis in `src/audio/`, and DOM UI in `src/components/`. Avoid unused TypeScript symbols (`noUnusedLocals` / `noUnusedParameters`).

## 5. Mandatory Test Coverage
- Reject PRs that add or modify interactive UI behavior, filtering, routing/navigation, theme/locale persistence, modal workflows, or form validation without corresponding Vitest + JSDOM integration test coverage in `tests/integration/`.
- Confirm `npm run typecheck`, `npm test`, and `npm run build` succeed without skipped or weakened assertions.
