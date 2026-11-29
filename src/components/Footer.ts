import {
  NAV_LINKS,
  SITE_META,
  SOCIAL_LINKS,
  type Locale,
  type NavSectionId,
} from '../data/portfolioData.ts';
import {
  createBrandMarkSvg,
  createUiIconSvg,
  getSocialIconName,
} from './artwork.ts';

export interface FooterOptions {
  locale?: Locale;
  webglPaused?: boolean;
  onToggleWebGL?: () => boolean | void;
  onNavigate?: (sectionId: NavSectionId, href: string) => void;
  onBackToTop?: () => void;
  onHoverSound?: () => void;
  onActionSound?: () => void;
}

const FOOTER_COPY: Record<
  Locale,
  {
    navHeading: string;
    connectHeading: string;
    controlsHeading: string;
    pauseWebgl: string;
    resumeWebgl: string;
    backToTop: string;
  }
> = {
  en: {
    navHeading: 'Navigation',
    connectHeading: 'Connect',
    controlsHeading: 'Scene controls',
    pauseWebgl: 'Pause WebGL scene',
    resumeWebgl: 'Resume WebGL scene',
    backToTop: 'Back to top',
  },
  de: {
    navHeading: 'Navigation',
    connectHeading: 'Vernetzen',
    controlsHeading: 'Szenen-Steuerung',
    pauseWebgl: 'WebGL-Szene pausieren',
    resumeWebgl: 'WebGL-Szene fortsetzen',
    backToTop: 'Nach oben',
  },
};

export class Footer {
  private readonly footerEl: HTMLElement;
  private readonly taglineEl: HTMLParagraphElement;
  private readonly navHeadingEl: HTMLHeadingElement;
  private readonly navListEl: HTMLUListElement;
  private readonly connectHeadingEl: HTMLHeadingElement;
  private readonly socialListEl: HTMLUListElement;
  private readonly controlsHeadingEl: HTMLHeadingElement;
  private readonly webglToggleBtn: HTMLButtonElement;
  private readonly backToTopBtn: HTMLButtonElement;
  private readonly copyrightEl: HTMLSpanElement;
  private readonly locationEl: HTMLSpanElement;

  private locale: Locale;
  private webglPaused: boolean;
  private readonly options: FooterOptions;

  constructor(container: HTMLElement, options: FooterOptions = {}) {
    this.options = options;
    this.locale = options.locale ?? 'en';
    this.webglPaused = options.webglPaused ?? false;

    this.footerEl = document.createElement('footer');
    this.footerEl.className = 'site-footer';

    const inner = document.createElement('div');
    inner.className = 'container';

    const grid = document.createElement('div');
    grid.className = 'footer__grid';

    // Brand column
    const brandCol = document.createElement('div');
    brandCol.className = 'footer__brand';

    const brandRow = document.createElement('div');
    brandRow.className = 'footer__brand-row';
    brandRow.innerHTML = createBrandMarkSvg();

    const brandTitle = document.createElement('span');
    brandTitle.className = 'footer__brand-title';
    brandTitle.textContent = SITE_META.shortTitle;
    brandRow.appendChild(brandTitle);

    this.taglineEl = document.createElement('p');
    this.taglineEl.className = 'footer__tagline';

    brandCol.append(brandRow, this.taglineEl);

    // Quick links column
    const navCol = document.createElement('div');
    this.navHeadingEl = document.createElement('h2');
    this.navHeadingEl.className = 'footer__col-title';
    this.navListEl = document.createElement('ul');
    this.navListEl.className = 'footer__links';
    navCol.append(this.navHeadingEl, this.navListEl);

    // Social + Controls column
    const rightCol = document.createElement('div');
    rightCol.className = 'footer__controls';

    this.connectHeadingEl = document.createElement('h2');
    this.connectHeadingEl.className = 'footer__col-title';
    this.socialListEl = document.createElement('ul');
    this.socialListEl.className = 'footer__links';

    this.controlsHeadingEl = document.createElement('h2');
    this.controlsHeadingEl.className = 'footer__col-title';
    this.controlsHeadingEl.style.marginTop = 'var(--space-4)';

    this.webglToggleBtn = document.createElement('button');
    this.webglToggleBtn.type = 'button';
    this.webglToggleBtn.className = 'btn btn--ghost-dark btn--sm';
    this.webglToggleBtn.addEventListener('mouseenter', () => this.options.onHoverSound?.());
    this.webglToggleBtn.addEventListener('click', () => {
      this.options.onActionSound?.();
      const result = this.options.onToggleWebGL?.();
      const next = typeof result === 'boolean' ? result : !this.webglPaused;
      this.setWebGLPaused(next);
    });

    this.backToTopBtn = document.createElement('button');
    this.backToTopBtn.type = 'button';
    this.backToTopBtn.className = 'btn btn--ghost-dark btn--sm';
    this.backToTopBtn.addEventListener('mouseenter', () => this.options.onHoverSound?.());
    this.backToTopBtn.addEventListener('click', () => {
      this.options.onActionSound?.();
      if (this.options.onBackToTop) {
        this.options.onBackToTop();
      } else {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      }
    });

    rightCol.append(
      this.connectHeadingEl,
      this.socialListEl,
      this.controlsHeadingEl,
      this.webglToggleBtn,
      this.backToTopBtn
    );

    grid.append(brandCol, navCol, rightCol);

    // Bottom bar
    const bottom = document.createElement('div');
    bottom.className = 'footer__bottom';

    this.copyrightEl = document.createElement('span');
    this.locationEl = document.createElement('span');

    bottom.append(this.copyrightEl, this.locationEl);
    inner.append(grid, bottom);
    this.footerEl.appendChild(inner);
    container.appendChild(this.footerEl);

    this.render();
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.render();
  }

  public setWebGLPaused(paused: boolean): void {
    this.webglPaused = paused;
    this.syncWebGLButton();
  }

  private render(): void {
    const copy = FOOTER_COPY[this.locale];
    this.taglineEl.textContent = SITE_META.tagline[this.locale];
    this.navHeadingEl.textContent = copy.navHeading;
    this.connectHeadingEl.textContent = copy.connectHeading;
    this.controlsHeadingEl.textContent = copy.controlsHeading;
    this.copyrightEl.textContent = SITE_META.copyright[this.locale];
    this.locationEl.textContent = SITE_META.location[this.locale];

    this.navListEl.innerHTML = '';
    for (const item of NAV_LINKS) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'footer__link';
      a.href = item.href;
      a.textContent = item.label[this.locale];
      a.addEventListener('click', (e) => {
        if (this.options.onNavigate) {
          e.preventDefault();
          this.options.onNavigate(item.id, item.href);
        }
      });
      li.appendChild(a);
      this.navListEl.appendChild(li);
    }

    this.socialListEl.innerHTML = '';
    const socials = SOCIAL_LINKS.filter((s) => s.placements.includes('footer'));
    for (const item of socials) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'footer__link';
      a.href = item.href;
      a.setAttribute('aria-label', item.ariaLabel[this.locale]);
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.innerHTML = `${createUiIconSvg(getSocialIconName(item.id))}<span>${item.label}</span>`;
      li.appendChild(a);
      this.socialListEl.appendChild(li);
    }

    this.backToTopBtn.innerHTML = `${createUiIconSvg('arrow-up')}<span>${copy.backToTop}</span>`;
    this.syncWebGLButton();
  }

  private syncWebGLButton(): void {
    const copy = FOOTER_COPY[this.locale];
    this.webglToggleBtn.setAttribute('aria-pressed', String(this.webglPaused));
    this.webglToggleBtn.innerHTML = this.webglPaused
      ? `${createUiIconSvg('play')}<span>${copy.resumeWebgl}</span>`
      : `${createUiIconSvg('pause')}<span>${copy.pauseWebgl}</span>`;
  }

  public dispose(): void {
    this.footerEl.remove();
  }
}
