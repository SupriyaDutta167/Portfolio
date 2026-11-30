import {
  NAV_LINKS,
  SITE_META,
  type Locale,
  type NavSectionId,
} from '../data/portfolioData.ts';
import { createBrandMarkSvg, createUiIconSvg } from './artwork.ts';

export type ThemeMode = 'light' | 'dark';

export interface HeaderOptions {
  locale?: Locale;
  theme?: ThemeMode;
  soundEnabled?: boolean;
  activeSection?: NavSectionId;
  onLocaleChange?: (locale: Locale) => void;
  onToggleTheme?: () => ThemeMode | void;
  onToggleSound?: () => boolean | void;
  onHoverSound?: () => void;
  onNavigate?: (sectionId: NavSectionId, href: string) => void;
}

const THEME_LABELS: Record<Locale, { light: string; dark: string; ariaToDark: string; ariaToLight: string }> = {
  en: {
    light: 'Light',
    dark: 'Dark',
    ariaToDark: 'Switch to dark theme',
    ariaToLight: 'Switch to light theme',
  },
  hi: {
    light: 'लाइट',
    dark: 'डार्क',
    ariaToDark: 'डार्क थीम चालू करें',
    ariaToLight: 'लाइट थीम चालू करें',
  },
};

const SOUND_LABELS: Record<Locale, { on: string; off: string; ariaOn: string; ariaOff: string }> = {
  en: {
    on: 'Sound on',
    off: 'Sound off',
    ariaOn: 'Mute ambient audio and UI sound effects',
    ariaOff: 'Enable ambient audio and UI sound effects',
  },
  hi: {
    on: 'ध्वनि चालू',
    off: 'ध्वनि बंद',
    ariaOn: 'एम्बिएंट ऑडियो और ध्वनि प्रभाव म्यूट करें',
    ariaOff: 'एम्बिएंट ऑडियो और ध्वनि प्रभाव चालू करें',
  },
};

export class Header {
  private readonly headerEl: HTMLElement;
  private readonly drawerEl: HTMLDivElement;
  private readonly drawerPanelEl: HTMLDivElement;
  private readonly navLinkEls = new Map<NavSectionId, HTMLAnchorElement>();
  private readonly mobileLinkEls = new Map<NavSectionId, HTMLAnchorElement>();
  private readonly langBtns = new Map<Locale, HTMLButtonElement>();
  private readonly themeBtns: HTMLButtonElement[] = [];
  private readonly soundBtns: HTMLButtonElement[] = [];
  private readonly mobileToggleBtn: HTMLButtonElement;
  private readonly drawerCloseBtn: HTMLButtonElement;
  private readonly brandLink: HTMLAnchorElement;
  private readonly brandRoleEl: HTMLSpanElement;

  private locale: Locale;
  private theme: ThemeMode;
  private soundEnabled: boolean;
  private activeSection: NavSectionId;
  private drawerOpen = false;
  private previousFocused: HTMLElement | null = null;
  private readonly options: HeaderOptions;

  private readonly handleScrollBound = () => this.onScroll();
  private readonly handleKeyDownBound = (e: KeyboardEvent) => this.onKeyDown(e);

  constructor(container: HTMLElement, options: HeaderOptions = {}) {
    this.options = options;
    this.locale = options.locale ?? 'en';
    this.theme = options.theme ?? 'light';
    this.soundEnabled = options.soundEnabled ?? false;
    this.activeSection = options.activeSection ?? 'home';

    this.headerEl = document.createElement('header');
    this.headerEl.className = 'site-header';

    const inner = document.createElement('div');
    inner.className = 'container site-header__inner';

    // Brand link
    this.brandLink = document.createElement('a');
    this.brandLink.className = 'brand-link';
    this.brandLink.href = '#home';
    this.brandLink.setAttribute('aria-label', `${SITE_META.shortTitle} — ${SITE_META.subtitle[this.locale]}`);
    this.brandLink.innerHTML = createBrandMarkSvg();

    const brandText = document.createElement('span');
    brandText.className = 'brand-link__text';

    const brandName = document.createElement('span');
    brandName.className = 'brand-link__name';
    brandName.textContent = SITE_META.shortTitle;

    this.brandRoleEl = document.createElement('span');
    this.brandRoleEl.className = 'brand-link__role';
    this.brandRoleEl.textContent = SITE_META.brandRole;

    brandText.append(brandName, this.brandRoleEl);
    this.brandLink.appendChild(brandText);
    this.brandLink.addEventListener('click', (e) => {
      this.handleNavClick(e, 'home', '#home');
    });

    // Desktop nav (5 links)
    const nav = document.createElement('nav');
    nav.className = 'header-nav';
    nav.setAttribute('aria-label', 'Primary navigation');

    const navList = document.createElement('ul');
    navList.className = 'header-nav__list';

    for (const item of NAV_LINKS) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'header-nav__link';
      link.href = item.href;
      link.dataset.section = item.id;
      link.textContent = item.label[this.locale];
      link.addEventListener('mouseenter', () => this.options.onHoverSound?.());
      link.addEventListener('click', (e) => this.handleNavClick(e, item.id, item.href));
      this.navLinkEls.set(item.id, link);
      li.appendChild(link);
      navList.appendChild(li);
    }
    nav.appendChild(navList);

    // Controls: Theme toggle, Language switcher, Sound toggle, Mobile Menu button
    const controls = document.createElement('div');
    controls.className = 'header-controls';

    const desktopThemeBtn = this.createThemeButton();
    const langSwitch = this.createLangSwitcher();
    const desktopSoundBtn = this.createSoundButton();

    this.mobileToggleBtn = document.createElement('button');
    this.mobileToggleBtn.type = 'button';
    this.mobileToggleBtn.className = 'icon-btn mobile-menu-btn';
    this.mobileToggleBtn.setAttribute('aria-expanded', 'false');
    this.mobileToggleBtn.setAttribute('aria-controls', 'mobile-nav-drawer');
    this.mobileToggleBtn.setAttribute('aria-label', 'Open navigation menu');
    this.mobileToggleBtn.innerHTML = createUiIconSvg('menu');
    this.mobileToggleBtn.addEventListener('click', () => this.openDrawer());

    controls.append(desktopThemeBtn, langSwitch, desktopSoundBtn, this.mobileToggleBtn);
    inner.append(this.brandLink, nav, controls);
    this.headerEl.appendChild(inner);

    // Mobile Drawer
    this.drawerEl = document.createElement('div');
    this.drawerEl.id = 'mobile-nav-drawer';
    this.drawerEl.className = 'mobile-drawer';
    this.drawerEl.setAttribute('role', 'dialog');
    this.drawerEl.setAttribute('aria-modal', 'true');
    this.drawerEl.setAttribute('aria-label', 'Mobile navigation');
    this.drawerEl.setAttribute('aria-hidden', 'true');
    this.drawerEl.addEventListener('click', (e) => {
      if (e.target === this.drawerEl) this.closeDrawer();
    });

    this.drawerPanelEl = document.createElement('div');
    this.drawerPanelEl.className = 'mobile-drawer__panel';

    const drawerTop = document.createElement('div');
    drawerTop.className = 'mobile-drawer__top';

    const drawerBrand = document.createElement('span');
    drawerBrand.className = 'brand-link__name';
    drawerBrand.textContent = SITE_META.shortTitle;

    this.drawerCloseBtn = document.createElement('button');
    this.drawerCloseBtn.type = 'button';
    this.drawerCloseBtn.className = 'icon-btn';
    this.drawerCloseBtn.setAttribute('aria-label', 'Close navigation menu');
    this.drawerCloseBtn.innerHTML = createUiIconSvg('close');
    this.drawerCloseBtn.addEventListener('click', () => this.closeDrawer());

    drawerTop.append(drawerBrand, this.drawerCloseBtn);

    const mobileNav = document.createElement('nav');
    mobileNav.className = 'mobile-drawer__nav';
    mobileNav.setAttribute('aria-label', 'Mobile sections');

    for (const item of NAV_LINKS) {
      const link = document.createElement('a');
      link.className = 'mobile-drawer__link';
      link.href = item.href;
      link.innerHTML = `<span>${item.label[this.locale]}</span><span class="font-mono text-xs text-muted">${item.indexCode}</span>`;
      link.addEventListener('click', (e) => {
        this.closeDrawer();
        this.handleNavClick(e, item.id, item.href);
      });
      this.mobileLinkEls.set(item.id, link);
      mobileNav.appendChild(link);
    }

    const drawerFooter = document.createElement('div');
    drawerFooter.className = 'mobile-drawer__footer';
    const drawerThemeBtn = this.createThemeButton();
    const drawerSoundBtn = this.createSoundButton();
    drawerFooter.append(drawerThemeBtn, drawerSoundBtn);

    this.drawerPanelEl.append(drawerTop, mobileNav, drawerFooter);
    this.drawerEl.appendChild(this.drawerPanelEl);

    container.append(this.headerEl, this.drawerEl);

    this.syncActiveNav();
    this.syncThemeButtons();
    this.syncSoundButtons();
    this.syncLanguageButtons();

    window.addEventListener('scroll', this.handleScrollBound, { passive: true });
    document.addEventListener('keydown', this.handleKeyDownBound);
    this.onScroll();
  }

  private createLangSwitcher(): HTMLDivElement {
    const wrap = document.createElement('div');
    wrap.className = 'lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language switcher');

    (['en', 'hi'] as const).forEach((code) => {
      const opt = SITE_META.languageToggle[code];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-switch__btn';
      btn.textContent = opt.shortLabel;
      btn.setAttribute('aria-label', opt.ariaLabel);
      btn.setAttribute('aria-pressed', String(this.locale === code));
      btn.addEventListener('click', () => {
        if (this.locale !== code) {
          this.setLocale(code);
          this.options.onLocaleChange?.(code);
        }
      });
      this.langBtns.set(code, btn);
      wrap.appendChild(btn);
    });

    return wrap;
  }

  private createThemeButton(): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-btn theme-toggle';
    btn.addEventListener('click', () => {
      const result = this.options.onToggleTheme?.();
      const next: ThemeMode =
        result === 'light' || result === 'dark'
          ? result
          : this.theme === 'dark'
            ? 'light'
            : 'dark';
      this.setTheme(next);
    });
    this.themeBtns.push(btn);
    return btn;
  }

  private createSoundButton(): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon-btn sound-toggle';
    btn.addEventListener('click', () => {
      const result = this.options.onToggleSound?.();
      const next = typeof result === 'boolean' ? result : !this.soundEnabled;
      this.setSoundEnabled(next);
    });
    this.soundBtns.push(btn);
    return btn;
  }

  private handleNavClick(e: Event, sectionId: NavSectionId, href: string): void {
    this.setActiveSection(sectionId);
    if (this.options.onNavigate) {
      e.preventDefault();
      this.options.onNavigate(sectionId, href);
    }
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.brandLink.setAttribute('aria-label', `${SITE_META.shortTitle} — ${SITE_META.subtitle[locale]}`);
    for (const item of NAV_LINKS) {
      const desktopLink = this.navLinkEls.get(item.id);
      if (desktopLink) desktopLink.textContent = item.label[locale];

      const mobileLink = this.mobileLinkEls.get(item.id);
      if (mobileLink) {
        mobileLink.innerHTML = `<span>${item.label[locale]}</span><span class="font-mono text-xs text-muted">${item.indexCode}</span>`;
      }
    }
    this.syncLanguageButtons();
    this.syncThemeButtons();
    this.syncSoundButtons();
  }

  public setTheme(theme: ThemeMode): void {
    this.theme = theme;
    this.syncThemeButtons();
  }

  public setSoundEnabled(enabled: boolean): void {
    this.soundEnabled = enabled;
    this.syncSoundButtons();
  }

  public setActiveSection(sectionId: NavSectionId): void {
    this.activeSection = sectionId;
    this.syncActiveNav();
  }

  private syncActiveNav(): void {
    this.navLinkEls.forEach((el, id) => {
      const active = id === this.activeSection;
      el.classList.toggle('header-nav__link--active', active);
      if (active) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }
    });
  }

  private syncLanguageButtons(): void {
    this.langBtns.forEach((btn, code) => {
      btn.setAttribute('aria-pressed', String(this.locale === code));
    });
  }

  private syncThemeButtons(): void {
    const copy = THEME_LABELS[this.locale];
    const isDark = this.theme === 'dark';
    const icon = createUiIconSvg(isDark ? 'sun' : 'moon');
    const label = isDark ? copy.light : copy.dark;
    const aria = isDark ? copy.ariaToLight : copy.ariaToDark;

    for (const btn of this.themeBtns) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', aria);
      btn.innerHTML = `${icon}<span class="theme-toggle__label">${label}</span>`;
    }
  }

  private syncSoundButtons(): void {
    const copy = SOUND_LABELS[this.locale];
    const icon = createUiIconSvg(this.soundEnabled ? 'sound-on' : 'sound-off');
    const label = this.soundEnabled ? copy.on : copy.off;
    const aria = this.soundEnabled ? copy.ariaOn : copy.ariaOff;

    for (const btn of this.soundBtns) {
      btn.setAttribute('aria-pressed', String(this.soundEnabled));
      btn.setAttribute('aria-label', aria);
      btn.innerHTML = `${icon}<span class="sound-toggle__label">${label}</span>`;
    }
  }

  private openDrawer(): void {
    if (this.drawerOpen) return;
    this.drawerOpen = true;
    this.previousFocused = document.activeElement as HTMLElement | null;
    this.drawerEl.classList.add('mobile-drawer--open');
    this.drawerEl.setAttribute('aria-hidden', 'false');
    this.mobileToggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    this.drawerCloseBtn.focus();
  }

  private closeDrawer(): void {
    if (!this.drawerOpen) return;
    this.drawerOpen = false;
    this.drawerEl.classList.remove('mobile-drawer--open');
    this.drawerEl.setAttribute('aria-hidden', 'true');
    this.mobileToggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    this.previousFocused?.focus();
    this.previousFocused = null;
  }

  private onKeyDown(e: KeyboardEvent): void {
    if (!this.drawerOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      this.closeDrawer();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = Array.from(
        this.drawerPanelEl.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  private onScroll(): void {
    const scrolled = window.scrollY > 16;
    this.headerEl.classList.toggle('site-header--scrolled', scrolled);
  }

  public dispose(): void {
    window.removeEventListener('scroll', this.handleScrollBound);
    document.removeEventListener('keydown', this.handleKeyDownBound);
    if (this.drawerOpen) {
      document.body.style.overflow = '';
    }
    this.headerEl.remove();
    this.drawerEl.remove();
  }
}
