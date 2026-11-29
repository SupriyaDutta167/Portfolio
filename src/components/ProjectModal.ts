import type { Locale, ProjectCaseStudy } from '../data/portfolioData.ts';
import {
  createProjectArtworkSvg,
  createTechIconSvg,
  createUiIconSvg,
} from './artwork.ts';

export interface ProjectModalOptions {
  locale?: Locale;
  onClose?: () => void;
  onActionSound?: () => void;
}

const MODAL_COPY: Record<
  Locale,
  {
    closeAria: string;
    prevFrameAria: string;
    nextFrameAria: string;
    challengeTitle: string;
    solutionTitle: string;
    liveCta: string;
    repoCta: string;
    closeBtn: string;
  }
> = {
  en: {
    closeAria: 'Close case study dialog',
    prevFrameAria: 'Previous visual frame',
    nextFrameAria: 'Next visual frame',
    challengeTitle: 'Engineering challenge',
    solutionTitle: 'Architecture & solution',
    liveCta: 'Open live demo',
    repoCta: 'View source',
    closeBtn: 'Close',
  },
  hi: {
    closeAria: 'केस स्टडी संवाद बंद करें',
    prevFrameAria: 'पिछला दृश्य',
    nextFrameAria: 'अगला दृश्य',
    challengeTitle: 'इंजीनियरिंग चुनौती',
    solutionTitle: 'आर्किटेक्चर और समाधान',
    liveCta: 'लाइव डेमो खोलें',
    repoCta: 'सोर्स कोड देखें',
    closeBtn: 'बंद करें',
  },
};

export class ProjectModal {
  private readonly backdropEl: HTMLDivElement;
  private readonly dialogEl: HTMLDivElement;

  private locale: Locale;
  private currentProject: ProjectCaseStudy | null = null;
  private activeFrameIndex = 0;
  private triggerElement: HTMLElement | null = null;
  private readonly options: ProjectModalOptions;

  private readonly handleKeyDownBound = (e: KeyboardEvent) => this.onKeyDown(e);

  constructor(container: HTMLElement, options: ProjectModalOptions = {}) {
    this.options = options;
    this.locale = options.locale ?? 'en';

    this.backdropEl = document.createElement('div');
    this.backdropEl.className = 'modal-backdrop';
    this.backdropEl.setAttribute('aria-hidden', 'true');
    this.backdropEl.addEventListener('click', (e) => {
      if (e.target === this.backdropEl) {
        this.close();
      }
    });

    this.dialogEl = document.createElement('div');
    this.dialogEl.className = 'project-modal';
    this.dialogEl.setAttribute('role', 'dialog');
    this.dialogEl.setAttribute('aria-modal', 'true');
    this.dialogEl.setAttribute('aria-labelledby', 'project-modal-title');
    this.dialogEl.setAttribute('aria-describedby', 'project-modal-summary');

    this.backdropEl.appendChild(this.dialogEl);
    container.appendChild(this.backdropEl);

    document.addEventListener('keydown', this.handleKeyDownBound);
  }

  public isOpen(): boolean {
    return this.currentProject !== null;
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    if (this.currentProject) {
      this.render();
    }
  }

  public open(project: ProjectCaseStudy, triggerEl?: HTMLElement | null): void {
    this.triggerElement = triggerEl ?? (document.activeElement as HTMLElement | null);
    this.currentProject = project;
    this.activeFrameIndex = 0;

    this.render();

    this.backdropEl.classList.add('modal-backdrop--open');
    this.backdropEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = this.dialogEl.querySelector<HTMLButtonElement>('[data-role="modal-close"]');
    closeBtn?.focus();
  }

  public close(): void {
    if (!this.currentProject) return;
    this.options.onActionSound?.();
    this.currentProject = null;
    this.backdropEl.classList.remove('modal-backdrop--open');
    this.backdropEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    this.triggerElement?.focus();
    this.triggerElement = null;
    this.options.onClose?.();
  }

  private setFrame(index: number): void {
    if (!this.currentProject) return;
    const frames = this.currentProject.visualTheme.gallery;
    if (frames.length === 0) return;
    this.activeFrameIndex = ((index % frames.length) + frames.length) % frames.length;
    this.options.onActionSound?.();
    this.render();
  }

  private render(): void {
    const project = this.currentProject;
    if (!project) return;
    const copy = MODAL_COPY[this.locale];
    const frames = project.visualTheme.gallery;
    const activeFrame = frames[this.activeFrameIndex] ?? frames[0];

    this.dialogEl.innerHTML = '';

    // Header
    const header = document.createElement('div');
    header.className = 'project-modal__header';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'project-modal__title-wrap';

    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = `${project.indexCode} · ${project.category} · ${project.year} · ${project.role[this.locale]}`;

    const title = document.createElement('h2');
    title.id = 'project-modal-title';
    title.className = 'project-modal__title';
    title.textContent = project.title;

    const summary = document.createElement('p');
    summary.id = 'project-modal-summary';
    summary.className = 'section-lead';
    summary.textContent = project.summary[this.locale];

    titleWrap.append(eyebrow, title, summary);

    const closeIconBtn = document.createElement('button');
    closeIconBtn.type = 'button';
    closeIconBtn.className = 'icon-btn';
    closeIconBtn.dataset.role = 'modal-close';
    closeIconBtn.setAttribute('aria-label', copy.closeAria);
    closeIconBtn.innerHTML = createUiIconSvg('close');
    closeIconBtn.addEventListener('click', () => this.close());

    header.append(titleWrap, closeIconBtn);

    // Multi-frame gallery preview
    const gallery = document.createElement('div');
    gallery.className = 'project-modal__gallery';

    const stage = document.createElement('div');
    stage.className = 'project-modal__stage';
    if (this.activeFrameIndex === 0) {
      const heroImg = document.createElement('img');
      heroImg.className = 'project-modal__img';
      heroImg.src = project.visualTheme.imageUrl;
      heroImg.alt = project.visualTheme.thumbnailAlt[this.locale];
      stage.appendChild(heroImg);
    } else if (activeFrame) {
      stage.innerHTML = createProjectArtworkSvg({
        projectId: `${project.id}-${activeFrame.id}`,
        pattern: project.visualTheme.pattern,
        variant: activeFrame.variant,
        primaryToken: activeFrame.primaryToken,
        secondaryToken: activeFrame.secondaryToken,
        badgeText: `${activeFrame.title[this.locale].toUpperCase()} · ${activeFrame.highlightMetric}`,
        altText: `${activeFrame.title[this.locale]}: ${activeFrame.caption[this.locale]}`,
      });
    }

    if (frames.length > 1) {
      const stageNav = document.createElement('div');
      stageNav.className = 'project-modal__stage-nav';

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'icon-btn project-modal__nav-btn';
      prevBtn.setAttribute('aria-label', copy.prevFrameAria);
      prevBtn.innerHTML = createUiIconSvg('chevron-left');
      prevBtn.addEventListener('click', () => this.setFrame(this.activeFrameIndex - 1));

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'icon-btn project-modal__nav-btn';
      nextBtn.setAttribute('aria-label', copy.nextFrameAria);
      nextBtn.innerHTML = createUiIconSvg('chevron-right');
      nextBtn.addEventListener('click', () => this.setFrame(this.activeFrameIndex + 1));

      stageNav.append(prevBtn, nextBtn);
      stage.appendChild(stageNav);
    }

    const captionEl = document.createElement('p');
    captionEl.className = 'project-modal__block-copy';
    if (activeFrame) {
      captionEl.textContent = `${activeFrame.title[this.locale]} — ${activeFrame.caption[this.locale]}`;
    }

    const thumbs = document.createElement('div');
    thumbs.className = 'project-modal__thumbs';
    frames.forEach((frame, idx) => {
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = 'project-modal__thumb-btn';
      thumbBtn.setAttribute('aria-pressed', String(idx === this.activeFrameIndex));

      const preview = document.createElement('div');
      if (idx === 0) {
        const thumbImg = document.createElement('img');
        thumbImg.className = 'project-modal__thumb-img';
        thumbImg.src = project.visualTheme.imageUrl;
        thumbImg.alt = frame.title[this.locale];
        preview.appendChild(thumbImg);
      } else {
        preview.innerHTML = createProjectArtworkSvg({
          projectId: `${project.id}-${frame.id}`,
          pattern: project.visualTheme.pattern,
          variant: frame.variant,
          primaryToken: frame.primaryToken,
          secondaryToken: frame.secondaryToken,
          badgeText: frame.highlightMetric,
        });
      }

      const cap = document.createElement('span');
      cap.className = 'project-modal__thumb-caption';
      cap.textContent = frame.title[this.locale];

      thumbBtn.append(preview, cap);
      thumbBtn.addEventListener('click', () => this.setFrame(idx));
      thumbs.appendChild(thumbBtn);
    });

    gallery.append(stage, captionEl, thumbs);

    // Metrics row
    const metricsRow = document.createElement('div');
    metricsRow.className = 'project-modal__metrics';
    for (const metric of project.metrics) {
      const box = document.createElement('div');
      box.className = 'modal-metric';

      const val = document.createElement('span');
      val.className = 'modal-metric__value';
      val.textContent = metric.value;

      const lbl = document.createElement('span');
      lbl.className = 'modal-metric__label';
      lbl.textContent = metric.label[this.locale];

      box.append(val, lbl);
      metricsRow.appendChild(box);
    }

    // Challenge & Solution
    const details = document.createElement('div');
    details.className = 'project-modal__details';

    const challengeBlock = document.createElement('div');
    challengeBlock.className = 'project-modal__block';
    const challengeTitle = document.createElement('h3');
    challengeTitle.className = 'project-modal__block-title';
    challengeTitle.textContent = copy.challengeTitle;
    const challengeCopy = document.createElement('p');
    challengeCopy.className = 'project-modal__block-copy';
    challengeCopy.textContent = project.challenge[this.locale];
    challengeBlock.append(challengeTitle, challengeCopy);

    const solutionBlock = document.createElement('div');
    solutionBlock.className = 'project-modal__block';
    const solutionTitle = document.createElement('h3');
    solutionTitle.className = 'project-modal__block-title';
    solutionTitle.textContent = copy.solutionTitle;
    const solutionCopy = document.createElement('p');
    solutionCopy.className = 'project-modal__block-copy';
    solutionCopy.textContent = project.solution[this.locale];
    solutionBlock.append(solutionTitle, solutionCopy);

    details.append(challengeBlock, solutionBlock);

    // Stack chips
    const stackWrap = document.createElement('div');
    stackWrap.className = 'project-card__stack';
    stackWrap.style.paddingInline = '0';
    for (const tech of project.stack) {
      const chip = document.createElement('span');
      chip.className = 'stack-chip';
      chip.innerHTML = createTechIconSvg(tech);
      const label = document.createElement('span');
      label.textContent = tech;
      chip.appendChild(label);
      stackWrap.appendChild(chip);
    }

    // Footer links + close button
    const footer = document.createElement('div');
    footer.className = 'project-modal__footer';

    const links = document.createElement('div');
    links.className = 'project-modal__links';

    const liveLink = document.createElement('a');
    liveLink.className = 'btn btn--primary btn--sm';
    liveLink.href = project.liveUrl;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.innerHTML = `<span>${copy.liveCta}</span>${createUiIconSvg('arrow-up-right')}`;

    const repoLink = document.createElement('a');
    repoLink.className = 'btn btn--secondary btn--sm';
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.innerHTML = `${createUiIconSvg('github')}<span>${copy.repoCta}</span>`;

    links.append(liveLink, repoLink);

    const footerCloseBtn = document.createElement('button');
    footerCloseBtn.type = 'button';
    footerCloseBtn.className = 'btn btn--secondary btn--sm';
    footerCloseBtn.textContent = copy.closeBtn;
    footerCloseBtn.addEventListener('click', () => this.close());

    footer.append(links, footerCloseBtn);

    this.dialogEl.append(header, gallery, metricsRow, details, stackWrap, footer);
  }

  private onKeyDown(e: KeyboardEvent): void {
    if (!this.currentProject) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = Array.from(
        this.dialogEl.querySelectorAll<HTMLElement>(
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

  public dispose(): void {
    document.removeEventListener('keydown', this.handleKeyDownBound);
    if (this.currentProject) {
      document.body.style.overflow = '';
    }
    this.backdropEl.remove();
  }
}
