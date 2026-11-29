import { SITE_META, type Locale } from '../data/portfolioData.ts';
import { createBrandMarkSvg, createHologramBadgeSvg } from './artwork.ts';

export interface PreloaderOptions {
  locale?: Locale;
  onComplete?: () => void;
}

const BOOT_MESSAGES: Record<Locale, [string, string, string]> = {
  en: [
    'Initializing WebGL context…',
    'Compiling GLSL hologram shaders…',
    'Ready for interaction',
  ],
  de: [
    'WebGL-Kontext wird initialisiert…',
    'GLSL-Hologramm-Shader werden kompiliert…',
    'Bereit für Interaktion',
  ],
};

export class Preloader {
  private readonly root: HTMLDivElement;
  private readonly fillEl: HTMLDivElement;
  private readonly percentEl: HTMLSpanElement;
  private readonly statusEl: HTMLSpanElement;
  private readonly trackEl: HTMLDivElement;
  private readonly subtitleEl: HTMLParagraphElement;

  private locale: Locale;
  private progress = 0;
  private completed = false;
  private disposed = false;
  private rafId: number | null = null;
  private hideTimer: number | null = null;
  private readonly onComplete?: () => void;

  constructor(container: HTMLElement, options: PreloaderOptions = {}) {
    this.locale = options.locale ?? 'en';
    this.onComplete = options.onComplete;

    this.root = document.createElement('div');
    this.root.className = 'preloader';
    this.root.setAttribute('role', 'status');
    this.root.setAttribute('aria-live', 'polite');

    const panel = document.createElement('div');
    panel.className = 'preloader__panel';

    const brand = document.createElement('div');
    brand.className = 'preloader__brand';
    brand.innerHTML = createBrandMarkSvg('brand-mark__svg');

    const titleWrap = document.createElement('div');
    const title = document.createElement('p');
    title.className = 'preloader__title';
    title.textContent = SITE_META.shortTitle;

    this.subtitleEl = document.createElement('p');
    this.subtitleEl.className = 'preloader__subtitle';
    this.subtitleEl.textContent = 'HOLOGRAM // BOOT';

    titleWrap.append(title, this.subtitleEl);

    const badge = document.createElement('span');
    badge.innerHTML = createHologramBadgeSvg('webgl', 'holo-badge__svg');

    brand.append(titleWrap, badge);

    const progressWrap = document.createElement('div');
    progressWrap.className = 'preloader__progress-wrap';

    this.trackEl = document.createElement('div');
    this.trackEl.className = 'preloader__track';
    this.trackEl.setAttribute('role', 'progressbar');
    this.trackEl.setAttribute('aria-valuemin', '0');
    this.trackEl.setAttribute('aria-valuemax', '100');
    this.trackEl.setAttribute('aria-valuenow', '0');

    this.fillEl = document.createElement('div');
    this.fillEl.className = 'preloader__fill';
    this.trackEl.appendChild(this.fillEl);

    const meta = document.createElement('div');
    meta.className = 'preloader__meta';

    this.statusEl = document.createElement('span');
    this.statusEl.textContent = BOOT_MESSAGES[this.locale][0];

    this.percentEl = document.createElement('span');
    this.percentEl.className = 'preloader__percent';
    this.percentEl.textContent = '0%';

    meta.append(this.statusEl, this.percentEl);
    progressWrap.append(this.trackEl, meta);
    panel.append(brand, progressWrap);
    this.root.appendChild(panel);

    container.appendChild(this.root);
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.updateStatusForProgress(this.progress);
  }

  public setProgress(value: number, customStatus?: string): void {
    if (this.disposed) return;
    const clamped = Math.max(0, Math.min(100, Math.round(value)));
    this.progress = clamped;
    this.fillEl.style.width = `${clamped}%`;
    this.percentEl.textContent = `${clamped}%`;
    this.trackEl.setAttribute('aria-valuenow', String(clamped));

    if (customStatus) {
      this.statusEl.textContent = customStatus;
    } else {
      this.updateStatusForProgress(clamped);
    }
  }

  private updateStatusForProgress(percent: number): void {
    const messages = BOOT_MESSAGES[this.locale];
    if (percent >= 98) {
      this.statusEl.textContent = messages[2];
    } else if (percent >= 42) {
      this.statusEl.textContent = messages[1];
    } else {
      this.statusEl.textContent = messages[0];
    }
  }

  public runAutoSequence(durationMs = 750): Promise<void> {
    if (this.disposed || this.completed) return Promise.resolve();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || durationMs <= 0) {
      this.setProgress(100);
      return this.complete();
    }

    return new Promise((resolve) => {
      const start = performance.now();
      const tick = (now: number) => {
        if (this.disposed || this.completed) {
          resolve();
          return;
        }
        const t = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        this.setProgress(eased * 100);
        if (t < 1) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.rafId = null;
          void this.complete().then(resolve);
        }
      };
      this.rafId = requestAnimationFrame(tick);
    });
  }

  public complete(): Promise<void> {
    if (this.disposed || this.completed) return Promise.resolve();
    this.completed = true;
    this.setProgress(100);

    return new Promise((resolve) => {
      this.root.classList.add('preloader--hidden');
      this.root.setAttribute('aria-hidden', 'true');

      this.hideTimer = window.setTimeout(() => {
        if (!this.disposed) {
          this.root.style.display = 'none';
          this.onComplete?.();
        }
        resolve();
      }, 520);
    });
  }

  public dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.hideTimer !== null) {
      window.clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    this.root.remove();
  }
}
