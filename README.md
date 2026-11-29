# Supriya Dutta — Portfolio (AWS, AI Systems & WebGL)

Interactive developer portfolio for **Supriya Dutta** (SDE Intern @ Amazon · Computer Science, Chandigarh University), combining a cursor-reactive **Three.js** 3D studio character scene, custom **GLSL** shaders, multi-theme **Light & Dark** design tokens, **English / Hindi (`EN` / `HI`)** localization, and project case studies from [github.com/SupriyaDutta167](https://github.com/SupriyaDutta167).

- **LinkedIn:** [linkedin.com/in/dsupriya167](https://www.linkedin.com/in/dsupriya167/)
- **GitHub:** [github.com/SupriyaDutta167](https://github.com/SupriyaDutta167)

---

## Features

- **Interactive Three.js 3D Developer Character & Studio (`src/webgl/HologramScene.ts`)**:
  - Stylized 3D character sitting at a dual-monitor workstation facing the viewer with cursor-tracked head, glasses, eyes, typing animation, rising coffee steam, and floating multi-color satellites.
  - Real-time animated `CanvasTexture` monitor charts and AI-SRE terminal feeds, plus automatic WebGL fallback and `prefers-reduced-motion` support.
- **Light & Dark Themes (`src/styles/tokens.css`, `src/components/Header.ts`)**:
  - Token-driven warm cream/colorful editorial Light theme (`#F5EFE6`, `#FF8400`, `#FEC600`, `#FF5350`, `#22904B`, `#176CFE`) and midnight studio Dark theme (`[data-theme="dark"]`), persisted in `localStorage` and synchronized with 3D scene lighting.
- **Bilingual `EN` / `HI` (हिन्दी) Support (`src/data/portfolioData.ts`)**:
  - Instant header toggle updating navigation, hero copy, production experience cards, skill tabs, project case studies, modal dialogs, and contact validation in English and Hindi.
- **Cursor-Reactive Interface (`src/components/CursorFollower.ts`)**:
  - Custom pointer halo with contextual hover labels, magnetic buttons, and 3D perspective card tilt with radial sheen.
- **Procedural Web Audio Synthesizer (`src/audio/SoundEngine.ts`)**:
  - Zero-asset ambient pad and subtle UI hover/click/success audio (muted by default).
- **Accessible by Default**:
  - Skip link, `role="tablist"` keyboard arrow navigation, focus-trapped mobile drawer and case-study modal (`Escape` to close), `aria-live` form validation, and strict `:focus-visible` outlines.

---

## Tech Stack

- **Core:** TypeScript 5, Vite 6, Three.js, Custom GLSL Shaders, Web Audio API
- **Testing:** Vitest + JSDOM integration tests
- **CI/CD & Hosting:** GitHub Actions + GitHub Pages

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # CI (typecheck, integration tests, build) + GH Pages deploy
├── docs/COMPONENT_GUIDELINES.md   # Token-driven component specification
├── public/
│   ├── .nojekyll                  # Disable Jekyll processing on GitHub Pages
│   └── images/projects/           # 3D showcase artwork for each GitHub project
├── src/
│   ├── audio/SoundEngine.ts       # Procedural Web Audio synth
│   ├── components/                # Modular UI components (Header, Hero, About, Projects, Modal, Contact, Footer)
│   ├── data/portfolioData.ts      # Bilingual EN/HI content, experience & GitHub projects
│   ├── styles/                    # Design tokens (Light & Dark), base styles, component styles
│   ├── webgl/                     # Three.js character/studio scene & GLSL shaders
│   └── main.ts                    # Application bootstrap & observers
├── tests/integration/             # Vitest + JSDOM integration test suite
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts                 # Dynamic base path for local dev & GitHub Pages
└── vitest.config.ts
```

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Start Vite development server (http://localhost:5173)
npm run dev

# Run TypeScript typechecking
npm run typecheck

# Run integration tests
npm test

# Build production bundle
npm run build

# Preview production bundle locally
npm run preview
```

---

## Deploying to GitHub Pages

1. Push this repository to the `main` branch of `SupriyaDutta167/Portfolio`.
2. In GitHub repository settings, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` automatically runs `npm run typecheck`, `npm test`, and `npm run build` (with `VITE_BASE_PATH=/Portfolio/`), then deploys `./dist` to GitHub Pages.

> If you rename the repository from `Portfolio`, update `VITE_BASE_PATH` in `.github/workflows/deploy.yml` and `vite.config.ts` to `/<your-repo-name>/`.
