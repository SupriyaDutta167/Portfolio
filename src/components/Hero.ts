import { HERO_DATA, SITE_META, type Locale } from '../data/portfolioData.ts';
import { createHologramBadgeSvg, createUiIconSvg } from './artwork.ts';

export interface HeroOptions {
  locale?: Locale;
  onNavigate?: (href: string) => void;
  onHoverSound?: () => void;
  onActionSound?: () => void;
}

export class Hero {
  private readonly sectionEl: HTMLElement;
  private readonly canvasLayerEl: HTMLDivElement;
  private readonly eyebrowTextEl: HTMLSpanElement;
  private readonly subheadlineEl: HTMLParagraphElement;
  private readonly primaryBtnEl: HTMLAnchorElement;
  private readonly secondaryBtnEl: HTMLAnchorElement;
  private readonly telemetryReadoutEl: HTMLSpanElement;
  private readonly scrollLabelEl: HTMLSpanElement;
  private readonly availabilityEl: HTMLSpanElement;

  private locale: Locale;
  private readonly options: HeroOptions;

  constructor(container: HTMLElement, options: HeroOptions = {}) {
    this.options = options;
    this.locale = options.locale ?? 'en';

    this.sectionEl = document.createElement('section');
    this.sectionEl.id = 'home';
    this.sectionEl.className = 'hero';
    this.sectionEl.setAttribute('aria-labelledby', 'hero-heading');

    // WebGL Hologram Canvas Layer
    this.canvasLayerEl = document.createElement('div');
    this.canvasLayerEl.className = 'hero__canvas-layer';
    this.canvasLayerEl.setAttribute('aria-hidden', 'true');

    const containerEl = document.createElement('div');
    containerEl.className = 'container hero__container';

    // Left content column
    const content = document.createElement('div');
    content.className = 'hero__content';

    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    const eyebrowDot = document.createElement('span');
    eyebrowDot.className = 'eyebrow__dot eyebrow__dot--live';
    eyebrowDot.setAttribute('aria-hidden', 'true');
    this.eyebrowTextEl = document.createElement('span');
    this.eyebrowTextEl.textContent = HERO_DATA.eyebrow[this.locale];
    eyebrow.append(eyebrowDot, this.eyebrowTextEl);

    const heading = document.createElement('h1');
    heading.id = 'hero-heading';
    heading.className = 'hero__heading';
    heading.innerHTML = `${HERO_DATA.headline}<span class="hero__heading-accent">.</span>`;

    this.subheadlineEl = document.createElement('p');
    this.subheadlineEl.className = 'hero__lead';
    this.subheadlineEl.textContent = HERO_DATA.subheadline[this.locale];

    const actions = document.createElement('div');
    actions.className = 'hero__actions';

    this.primaryBtnEl = document.createElement('a');
    this.primaryBtnEl.id = HERO_DATA.primaryCta.id;
    this.primaryBtnEl.className = 'btn btn--primary';
    this.primaryBtnEl.href = HERO_DATA.primaryCta.href;
    this.primaryBtnEl.addEventListener('mouseenter', () => this.options.onHoverSound?.());
    this.primaryBtnEl.addEventListener('click', (e) => {
      this.options.onActionSound?.();
      if (this.options.onNavigate) {
        e.preventDefault();
        this.options.onNavigate(HERO_DATA.primaryCta.href);
      }
    });

    this.secondaryBtnEl = document.createElement('a');
    this.secondaryBtnEl.id = HERO_DATA.secondaryCta.id;
    this.secondaryBtnEl.className = 'btn btn--secondary';
    this.secondaryBtnEl.href = HERO_DATA.secondaryCta.href;
    this.secondaryBtnEl.addEventListener('mouseenter', () => this.options.onHoverSound?.());
    this.secondaryBtnEl.addEventListener('click', (e) => {
      this.options.onActionSound?.();
      if (this.options.onNavigate) {
        e.preventDefault();
        this.options.onNavigate(HERO_DATA.secondaryCta.href);
      }
    });

    actions.append(this.primaryBtnEl, this.secondaryBtnEl);

    // Signature Scroll Icon with --animation-scroll-dot
    const scrollWrap = document.createElement('div');
    scrollWrap.className = 'hero__scroll-wrap';

    const scrollLink = document.createElement('a');
    scrollLink.className = 'scroll-indicator';
    scrollLink.href = '#about';
    scrollLink.addEventListener('click', (e) => {
      this.options.onActionSound?.();
      if (this.options.onNavigate) {
        e.preventDefault();
        this.options.onNavigate('#about');
      }
    });

    const mouse = document.createElement('span');
    mouse.className = 'scroll-indicator__mouse';
    mouse.setAttribute('aria-hidden', 'true');

    const dot = document.createElement('span');
    dot.className = 'scroll-indicator__dot';
    mouse.appendChild(dot);

    this.scrollLabelEl = document.createElement('span');
    this.scrollLabelEl.className = 'scroll-indicator__text';
    this.scrollLabelEl.textContent = HERO_DATA.scrollHint[this.locale];

    scrollLink.append(mouse, this.scrollLabelEl);
    scrollWrap.appendChild(scrollLink);

    content.append(eyebrow, heading, this.subheadlineEl, actions, scrollWrap);

    // Right aside column: Live WebGL telemetry chip + availability
    const aside = document.createElement('div');
    aside.className = 'hero__aside';

    const telemetryChip = document.createElement('div');
    telemetryChip.className = 'hero__telemetry';

    const badge = document.createElement('span');
    badge.className = 'hero__telemetry-badge';
    badge.innerHTML = createHologramBadgeSvg('shader', 'holo-badge__svg');

    const telemetryMeta = document.createElement('div');
    telemetryMeta.className = 'hero__telemetry-meta';

    this.availabilityEl = document.createElement('span');
    this.availabilityEl.className = 'hero__telemetry-title';
    this.availabilityEl.textContent = SITE_META.availabilityBadge[this.locale];

    this.telemetryReadoutEl = document.createElement('span');
    this.telemetryReadoutEl.className = 'hero__telemetry-readout';
    this.telemetryReadoutEl.textContent = HERO_DATA.telemetryReadout;

    telemetryMeta.append(this.availabilityEl, this.telemetryReadoutEl);
    telemetryChip.append(badge, telemetryMeta);
    aside.appendChild(telemetryChip);

    containerEl.append(content, aside);
    this.sectionEl.append(this.canvasLayerEl, containerEl);
    container.appendChild(this.sectionEl);

    this.renderLocaleStrings();
  }

  public getCanvasHost(): HTMLDivElement {
    return this.canvasLayerEl;
  }

  public setTelemetry(readout: string): void {
    this.telemetryReadoutEl.textContent = readout;
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.renderLocaleStrings();
  }

  private renderLocaleStrings(): void {
    this.eyebrowTextEl.textContent = HERO_DATA.eyebrow[this.locale];
    this.subheadlineEl.textContent = HERO_DATA.subheadline[this.locale];
    this.primaryBtnEl.innerHTML = `<span>${HERO_DATA.primaryCta.label[this.locale]}</span>${createUiIconSvg('arrow-right')}`;
    this.secondaryBtnEl.innerHTML = `<span>${HERO_DATA.secondaryCta.label[this.locale]}</span>${createUiIconSvg('mail')}`;
    this.scrollLabelEl.textContent = HERO_DATA.scrollHint[this.locale];
    this.availabilityEl.textContent = SITE_META.availabilityBadge[this.locale];
  }

  public dispose(): void {
    this.sectionEl.remove();
  }
}
