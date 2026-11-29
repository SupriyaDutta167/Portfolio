import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';

import { SoundEngine } from './audio/SoundEngine.ts';
import { About } from './components/About.ts';
import { Contact } from './components/Contact.ts';
import { CursorFollower } from './components/CursorFollower.ts';
import { Footer } from './components/Footer.ts';
import { Header, type ThemeMode } from './components/Header.ts';
import { Hero } from './components/Hero.ts';
import { Preloader } from './components/Preloader.ts';
import { ProjectModal } from './components/ProjectModal.ts';
import { Projects } from './components/Projects.ts';
import {
  HERO_DATA,
  SITE_META,
  type Locale,
  type NavSectionId,
} from './data/portfolioData.ts';
import { HologramScene, type PortfolioSection } from './webgl/HologramScene.ts';

const LOCALE_STORAGE_KEY = 'dh-portfolio-locale';
const THEME_STORAGE_KEY = 'dh-portfolio-theme';

const SECTION_TO_PORTFOLIO: Record<string, PortfolioSection> = {
  home: 'hero',
  about: 'about',
  projects: 'projects',
  contact: 'contact',
};

const SECTION_TO_NAV: Record<string, NavSectionId> = {
  home: 'home',
  about: 'about',
  projects: 'projects',
  contact: 'contact',
};

const REVEAL_SELECTORS = [
  '.hero__content',
  '.hero__aside',
  '.section-header',
  '.about__bio-card',
  '.about__emblem-card',
  '.experience-panel',
  '.skill-tabs',
  '.projects__toolbar',
  '.project-card',
  '.contact__form-card',
  '.contact__info-card',
].join(', ');

function loadInitialLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'en' || stored === 'hi') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'en';
}

function saveLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors in restricted contexts
  }
}

function loadInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage access errors in restricted contexts
  }
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function bootstrap(): void {
  const appRoot = document.getElementById('app');
  if (!appRoot) {
    throw new Error('Portfolio mount element "#app" was not found.');
  }

  let locale: Locale = loadInitialLocale();
  let theme: ThemeMode = loadInitialTheme();
  let webglPaused = false;
  let webglAvailable = true;

  document.documentElement.lang = locale;
  document.documentElement.dataset.theme = theme;
  document.title = SITE_META.title;

  const sound = new SoundEngine();

  // Root application shell in strict logical tab order:
  // Skip Link -> Header -> Main (Hero -> About -> Projects -> Contact) -> Footer
  const shell = document.createElement('div');
  shell.className = 'app-shell';

  new CursorFollower(shell);

  const skipLink = document.createElement('a');
  skipLink.className = 'skip-link';
  skipLink.href = '#main-content';
  const updateSkipLinkCopy = (nextLocale: Locale): void => {
    skipLink.textContent =
      nextLocale === 'hi' ? 'मुख्य सामग्री पर जाएँ' : 'Skip to main content';
  };
  updateSkipLinkCopy(locale);

  shell.appendChild(skipLink);

  const navigateToHref = (href: string): void => {
    const rawId = href.startsWith('#') ? href.slice(1) : href;
    const targetEl =
      document.getElementById(rawId) ??
      (rawId === 'lab' ? document.getElementById('projects') : null);

    if (!targetEl) return;

    targetEl.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });

    if (rawId === 'lab') {
      hologram.triggerPulse(1.1);
    }

    if (window.location.hash !== `#${rawId}`) {
      window.history.replaceState(null, '', `#${rawId}`);
    }
  };

  let setLocaleAll: (nextLocale: Locale) => void = () => {};
  let applyThemeAll: (nextTheme: ThemeMode) => void = () => {};

  const header = new Header(shell, {
    locale,
    theme,
    soundEnabled: !sound.isMuted(),
    activeSection: 'home',
    onLocaleChange: (nextLocale) => setLocaleAll(nextLocale),
    onToggleTheme: () => {
      const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      applyThemeAll(next);
      sound.playClick();
      return next;
    },
    onToggleSound: () => {
      const enabled = sound.toggle();
      if (enabled) {
        sound.playClick();
      }
      return enabled;
    },
    onHoverSound: () => sound.playHover(),
    onNavigate: (_sectionId, href) => {
      sound.playClick();
      navigateToHref(href);
    },
  });

  const mainEl = document.createElement('main');
  mainEl.id = 'main-content';
  mainEl.className = 'app-main';
  mainEl.tabIndex = -1;
  shell.appendChild(mainEl);

  const hero = new Hero(mainEl, {
    locale,
    onNavigate: (href) => navigateToHref(href),
    onHoverSound: () => sound.playHover(),
    onActionSound: () => sound.playClick(),
  });

  const about = new About(mainEl, {
    locale,
    onHoverSound: () => sound.playHover(),
    onSelectTabSound: () => sound.playClick(),
  });

  const projectModal = new ProjectModal(shell, {
    locale,
    onActionSound: () => sound.playClick(),
  });

  const projects = new Projects(mainEl, {
    locale,
    onSelectProject: (project, triggerEl) => projectModal.open(project, triggerEl),
    onHoverSound: () => sound.playHover(),
    onActionSound: () => sound.playClick(),
  });

  const contact = new Contact(mainEl, {
    locale,
    onHoverSound: () => sound.playHover(),
    onActionSound: () => sound.playClick(),
    onSuccessSound: () => sound.playSuccess(),
  });

  const updateHeroTelemetry = (): void => {
    if (!webglAvailable) {
      hero.setTelemetry(
        locale === 'hi' ? 'WebGL-फ़ॉलबैक · 2D मोड' : 'WebGL fallback · 2D mode',
      );
      return;
    }
    if (webglPaused) {
      hero.setTelemetry(
        locale === 'hi'
          ? 'WebGL रुका हुआ · Three.js · GLSL'
          : 'WebGL paused · Three.js · GLSL',
      );
      return;
    }
    hero.setTelemetry(HERO_DATA.telemetryReadout);
  };

  const footer = new Footer(shell, {
    locale,
    webglPaused,
    onToggleWebGL: () => {
      if (!webglAvailable) return true;
      webglPaused = !webglPaused;
      hologram.setPaused(webglPaused);
      updateHeroTelemetry();
      return webglPaused;
    },
    onNavigate: (_sectionId, href) => {
      sound.playClick();
      navigateToHref(href);
    },
    onBackToTop: () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
      header.setActiveSection('home');
      hologram.setActiveSection('hero');
    },
    onHoverSound: () => sound.playHover(),
    onActionSound: () => sound.playClick(),
  });

  // Mount WebGL HologramScene inside Hero's canvas container
  const hologram = new HologramScene(hero.getCanvasHost(), {
    initialSection: 'hero',
    maxPixelRatio: 2,
    onInteract: (type) => {
      if (type === 'hover') sound.playHover();
      if (type === 'click') sound.playClick();
    },
    onFallback: () => {
      webglAvailable = false;
      webglPaused = true;
      footer.setWebGLPaused(true);
      updateHeroTelemetry();
    },
  });
  hologram.setTheme(theme);

  applyThemeAll = (nextTheme: ThemeMode): void => {
    theme = nextTheme;
    saveTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    header.setTheme(nextTheme);
    hologram.setTheme(nextTheme);
  };

  // Pointer movement parallax connected to HologramScene
  const onPointerMove = (event: PointerEvent): void => {
    const width = Math.max(window.innerWidth, 1);
    const height = Math.max(window.innerHeight, 1);
    const nx = (event.clientX / width) * 2 - 1;
    const ny = -(event.clientY / height) * 2 + 1;
    hologram.setPointer(nx, ny);
  };

  const onPointerLeave = (): void => {
    hologram.setPointer(0, 0);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerleave', onPointerLeave, { passive: true });

  // Scroll progress tracking for 3D camera & rig choreography
  let scrollRafPending = false;
  const syncScrollProgress = (): void => {
    scrollRafPending = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    hologram.setScrollProgress(progress);
  };

  const onScroll = (): void => {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(syncScrollProgress);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  syncScrollProgress();

  // Pause WebGL render loop automatically while tab is hidden (unless manually paused)
  const onVisibilityChange = (): void => {
    if (!webglAvailable || webglPaused) return;
    hologram.setPaused(document.hidden);
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  // IntersectionObserver section tracking -> updates HologramScene + Header active nav
  const sectionEls = ['home', 'about', 'projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  let sectionObserver: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined' && sectionEls.length > 0) {
    const visibleHeights = new Map<string, number>();

    sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleHeights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0,
          );
        }

        let topId: string | null = null;
        let maxHeight = 0;
        visibleHeights.forEach((height, id) => {
          if (height > maxHeight) {
            maxHeight = height;
            topId = id;
          }
        });

        if (topId) {
          const portfolioSection = SECTION_TO_PORTFOLIO[topId];
          const navSection = SECTION_TO_NAV[topId];
          if (portfolioSection) {
            hologram.setActiveSection(portfolioSection);
          }
          if (navSection) {
            header.setActiveSection(navSection);
          }
        }
      },
      {
        threshold: [0.05, 0.2, 0.4, 0.65],
      },
    );

    for (const section of sectionEls) {
      sectionObserver.observe(section);
    }
  }

  // Reveal-on-scroll ([data-reveal]) setup + MutationObserver for filtered project cards
  let revealObserver: IntersectionObserver | null = null;

  const revealElement = (el: Element): void => {
    el.setAttribute('data-reveal', 'visible');
    revealObserver?.unobserve(el);
  };

  const registerRevealTargets = (): void => {
    const targets = mainEl.querySelectorAll<HTMLElement>(REVEAL_SELECTORS);
    const reduced = prefersReducedMotion();

    targets.forEach((el) => {
      if (el.hasAttribute('data-reveal')) return;

      if (el.classList.contains('project-card')) {
        const siblingIndex = Array.from(el.parentElement?.children ?? []).indexOf(el);
        el.style.setProperty('--reveal-delay', `${Math.max(0, siblingIndex) * 55}ms`);
      }

      if (reduced || !revealObserver) {
        el.setAttribute('data-reveal', 'visible');
        return;
      }

      el.setAttribute('data-reveal', '');
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        revealElement(el);
      } else {
        revealObserver.observe(el);
      }
    });
  };

  if (typeof IntersectionObserver !== 'undefined' && !prefersReducedMotion()) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            revealElement(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      },
    );
  }

  const domMutationObserver = new MutationObserver(() => {
    registerRevealTargets();
  });
  domMutationObserver.observe(mainEl, { childList: true, subtree: true });

  // Subtle delegated hover/click sound hooks for buttons/controls without component-level hooks
  let lastClickSoundAt = 0;
  const playClickThrottled = (): void => {
    const now = performance.now();
    if (now - lastClickSoundAt < 40) return;
    lastClickSoundAt = now;
    sound.playClick();
  };

  shell.addEventListener('mouseover', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const interactive = target.closest(
      'button, .btn, .icon-btn, .filter-pill, .lang-switch__btn, .skill-tabs__tab, .project-modal__thumb-btn',
    );
    if (!interactive) return;
    if (event.relatedTarget instanceof Node && interactive.contains(event.relatedTarget)) {
      return;
    }
    sound.playHover();
  });

  shell.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const control = target.closest(
      '.lang-switch__btn, .mobile-menu-btn, .mobile-drawer__top .icon-btn, .mobile-drawer__link, .brand-link, .footer__link, .project-card__ext-link, .contact__social-link, .form-status .btn',
    );
    if (control) {
      playClickThrottled();
    }
  });

  // Preloader overlay (fades out once boot sequence completes)
  const preloader = new Preloader(shell, {
    locale,
    onComplete: () => {
      registerRevealTargets();
      hologram.triggerPulse(0.9);
    },
  });

  // Bilingual EN / DE state propagation across every component
  setLocaleAll = (nextLocale: Locale): void => {
    locale = nextLocale;
    saveLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    updateSkipLinkCopy(nextLocale);
    preloader.setLocale(nextLocale);
    header.setLocale(nextLocale);
    hero.setLocale(nextLocale);
    about.setLocale(nextLocale);
    projects.setLocale(nextLocale);
    projectModal.setLocale(nextLocale);
    contact.setLocale(nextLocale);
    footer.setLocale(nextLocale);
    updateHeroTelemetry();
    registerRevealTargets();
  };

  appRoot.replaceChildren(shell);
  registerRevealTargets();
  void preloader.runAutoSequence(750);

  // Clean teardown on page unload
  window.addEventListener('pagehide', () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    sectionObserver?.disconnect();
    revealObserver?.disconnect();
    domMutationObserver.disconnect();
    preloader.dispose();
    header.dispose();
    hero.dispose();
    about.dispose();
    projects.dispose();
    projectModal.dispose();
    contact.dispose();
    footer.dispose();
    hologram.dispose();
    sound.dispose();
  });
}

if (typeof document !== 'undefined' && document.getElementById('app')) {
  bootstrap();
}
