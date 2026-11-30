import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PROJECTS, SITE_META } from '../../src/data/portfolioData.ts';
import { bootstrap } from '../../src/main.ts';

function setupDomEnvironment(): void {
  document.body.innerHTML = '<div id="app"></div>';
  window.localStorage.clear();

  // Provide clean browser API shims not implemented in JSDOM
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = vi.fn();
  }
  window.scrollTo = vi.fn();
}

describe('Portfolio End-to-End Integration', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    setupDomEnvironment();
  });

  afterEach(() => {
    window.dispatchEvent(new Event('pagehide'));
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('bootstraps all sections, LinkedIn/GitHub links, and 10 experience items', () => {
    bootstrap();

    expect(document.title).toBe(SITE_META.title);
    expect(document.querySelector('header.site-header')).not.toBeNull();
    expect(document.querySelector('#home')).not.toBeNull();
    expect(document.querySelector('#about')).not.toBeNull();
    expect(document.querySelector('#projects')).not.toBeNull();
    expect(document.querySelector('#contact')).not.toBeNull();
    expect(document.querySelector('footer.site-footer')).not.toBeNull();

    // Hero displays Supriya Dutta & experience section renders Amazon Prime Video badge + 10 production bullets
    expect(document.querySelector('#hero-heading')?.textContent).toContain('Supriya Dutta');
    expect(document.querySelectorAll('.experience-card')).toHaveLength(10);
    const primeBadges = document.querySelectorAll(
      '[data-brand="amazon-prime-video"] svg[aria-label="Amazon Prime Video — SDE Internship"]',
    );
    expect(primeBadges.length).toBeGreaterThanOrEqual(2);
    for (const badge of primeBadges) {
      expect(badge.textContent).toContain('SDE INTERNSHIP');
    }

    // Verified LinkedIn and GitHub URLs are present
    const linkedin = document.querySelector<HTMLAnchorElement>(
      'a[href="https://www.linkedin.com/in/dsupriya167/"]',
    );
    const github = document.querySelector<HTMLAnchorElement>(
      'a[href="https://github.com/SupriyaDutta167"]',
    );
    expect(linkedin).not.toBeNull();
    expect(github).not.toBeNull();

    // All 6 project showcase image assets exist on disk
    for (const project of PROJECTS) {
      const rel = project.visualTheme.imageUrl.replace(/^\//, '');
      const fullPath = path.resolve(process.cwd(), 'public', rel);
      expect(fs.existsSync(fullPath)).toBe(true);
    }
  });

  it('toggles between Light and Dark themes and persists preference', () => {
    bootstrap();

    expect(document.documentElement.dataset.theme).toBe('light');

    const themeBtn = document.querySelector<HTMLButtonElement>('.theme-toggle');
    expect(themeBtn).not.toBeNull();
    themeBtn!.click();

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('dh-portfolio-theme')).toBe('dark');
    expect(themeBtn!.getAttribute('aria-pressed')).toBe('true');

    themeBtn!.click();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('dh-portfolio-theme')).toBe('light');
  });

  it('switches language between English (EN) and Hindi (HI) across sections', () => {
    bootstrap();

    const hiBtn = Array.from(document.querySelectorAll<HTMLButtonElement>('.lang-switch__btn')).find(
      (btn) => btn.textContent?.trim() === 'HI',
    );
    expect(hiBtn).not.toBeUndefined();
    hiBtn!.click();

    expect(document.documentElement.lang).toBe('hi');
    expect(window.localStorage.getItem('dh-portfolio-locale')).toBe('hi');
    expect(document.querySelector('#projects-heading')?.textContent).toContain('प्रोजेक्ट्स');
    expect(document.querySelector('#hero-explore-work')?.textContent).toContain('GitHub प्रोजेक्ट्स देखें');
    expect(document.querySelector('.brand-link')?.getAttribute('aria-label')).toContain('क्लाउड, सर्च और AI सिस्टम');
    expect(document.querySelector('#home .eyebrow')?.textContent).toContain('AWS और AI सिस्टम');

    const primeBadges = Array.from(document.querySelectorAll<HTMLElement>('[data-brand="amazon-prime-video"]'));
    expect(primeBadges).toHaveLength(2);
    for (const badge of primeBadges) {
      expect(badge.textContent).toContain('SDE इंटर्नशिप');
      expect(badge.querySelector('svg')?.getAttribute('aria-label')).toContain('SDE इंटर्नशिप');
    }
  });

  it('supports keyboard arrow navigation across About skill tabs', () => {
    bootstrap();

    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.skill-tabs__tab'));
    expect(tabs).toHaveLength(3);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');

    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));

    const updatedTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.skill-tabs__tab'));
    expect(updatedTabs[1].getAttribute('aria-selected')).toBe('true');
    const panel1 = document.getElementById(updatedTabs[1].getAttribute('aria-controls')!);
    expect(panel1?.hidden).toBe(false);
  });

  it('filters GitHub projects by category and opens/navigates/closes the case study modal', () => {
    bootstrap();

    expect(document.querySelectorAll('.project-card')).toHaveLength(6);

    const cloudFilter = Array.from(document.querySelectorAll<HTMLButtonElement>('.filter-pill')).find(
      (btn) => btn.textContent?.includes('Cloud & AI'),
    );
    expect(cloudFilter).not.toBeUndefined();
    cloudFilter!.click();

    expect(document.querySelectorAll('.project-card')).toHaveLength(2);
    expect(document.querySelector('.projects__count-status')?.textContent).toContain('2 of 6');

    const firstTrigger = document.querySelector<HTMLButtonElement>('.project-card__trigger');
    firstTrigger!.click();

    const modal = document.querySelector('.project-modal');
    const backdrop = document.querySelector('.modal-backdrop');
    expect(backdrop?.classList.contains('modal-backdrop--open')).toBe(true);
    expect(modal?.getAttribute('aria-modal')).toBe('true');

    // Step to frame 2 using Next button
    const nextFrameBtn = document.querySelector<HTMLButtonElement>(
      '.project-modal__stage-nav .project-modal__nav-btn:last-child',
    );
    nextFrameBtn!.click();
    const pressedThumb = document.querySelectorAll('.project-modal__thumb-btn')[1];
    expect(pressedThumb.getAttribute('aria-pressed')).toBe('true');

    // Close modal with Escape
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(backdrop?.classList.contains('modal-backdrop--open')).toBe(false);
  });

  it('validates Contact form errors and transitions cleanly through submit to success state', async () => {
    bootstrap();

    const form = document.querySelector<HTMLFormElement>('.contact__form')!;
    const nameInput = document.querySelector<HTMLInputElement>('#contact-name')!;
    const emailInput = document.querySelector<HTMLInputElement>('#contact-email')!;
    const messageInput = document.querySelector<HTMLTextAreaElement>('#contact-message')!;
    const statusBanner = document.querySelector<HTMLDivElement>('.form-status')!;

    // Submit invalid empty form
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(nameInput.getAttribute('aria-invalid')).toBe('true');
    expect(emailInput.getAttribute('aria-invalid')).toBe('true');
    expect(messageInput.getAttribute('aria-invalid')).toBe('true');
    expect(statusBanner.hidden).toBe(false);
    expect(statusBanner.classList.contains('form-status--error')).toBe(true);

    // Fill valid fields and submit
    nameInput.value = 'Aarav Sharma';
    emailInput.value = 'aarav@example.com';
    messageInput.value = 'Interested in collaborating on AWS observability and AI SRE automation.';

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(document.querySelector<HTMLButtonElement>('.contact__form button[type="submit"]')?.disabled).toBe(true);

    await vi.advanceTimersByTimeAsync(700);
    expect(statusBanner.classList.contains('form-status--success')).toBe(true);
    expect(statusBanner.textContent).toContain('Supriya');
  });
});
