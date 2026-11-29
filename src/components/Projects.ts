import {
  PROJECTS,
  type Locale,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/portfolioData.ts';
import {
  createProjectArtworkSvg,
  createTechIconSvg,
  createUiIconSvg,
} from './artwork.ts';

export type ProjectFilter = 'All' | ProjectCategory;

export interface ProjectsOptions {
  locale?: Locale;
  projects?: ProjectCaseStudy[];
  initialCategory?: ProjectFilter;
  onSelectProject?: (project: ProjectCaseStudy, triggerEl: HTMLElement) => void;
  onHoverSound?: () => void;
  onActionSound?: () => void;
}

const FILTER_ORDER: ProjectFilter[] = ['All', 'Cloud & AI', 'Full-Stack', 'ML & Systems'];

const COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    lead: string;
    allLabel: string;
    inspectBtn: string;
    liveLabel: string;
    repoLabel: string;
    showing: (count: number, total: number) => string;
    emptyTitle: string;
    emptyBody: string;
    resetFilter: string;
  }
> = {
  en: {
    eyebrow: 'GITHUB PROJECTS',
    heading: 'Selected engineering & AI projects.',
    lead: 'Production-inspired autonomous SRE agents, IoT computer vision, Spring Boot backends, and full-stack apps from github.com/SupriyaDutta167.',
    allLabel: 'All',
    inspectBtn: 'Inspect case study',
    liveLabel: 'Live',
    repoLabel: 'Code',
    showing: (count, total) => `Showing ${count} of ${total} projects`,
    emptyTitle: 'No projects match this filter',
    emptyBody: 'Reset the category filter to view all Cloud & AI, Full-Stack, and ML & Systems projects.',
    resetFilter: 'Reset filters',
  },
  hi: {
    eyebrow: 'GITHUB प्रोजेक्ट्स',
    heading: 'चयनित इंजीनियरिंग और AI प्रोजेक्ट्स।',
    lead: 'github.com/SupriyaDutta167 से स्वायत्त SRE एजेंट, IoT कंप्यूटर विज़न, Spring Boot बैकएंड और फुल-स्टैक एप्लिकेशन।',
    allLabel: 'सभी',
    inspectBtn: 'केस स्टडी देखें',
    liveLabel: 'लाइव',
    repoLabel: 'कोड',
    showing: (count, total) => `${total} में से ${count} प्रोजेक्ट्स दिखाए जा रहे हैं`,
    emptyTitle: 'इस फ़िल्टर से कोई प्रोजेक्ट मेल नहीं खाता',
    emptyBody: 'सभी Cloud & AI, Full-Stack और ML & Systems प्रोजेक्ट्स देखने के लिए फ़िल्टर रीसेट करें।',
    resetFilter: 'फ़िल्टर रीसेट करें',
  },
};

export class Projects {
  private readonly sectionEl: HTMLElement;
  private readonly eyebrowTextEl: HTMLSpanElement;
  private readonly headingEl: HTMLHeadingElement;
  private readonly leadEl: HTMLParagraphElement;
  private readonly filtersWrapEl: HTMLDivElement;
  private readonly statusEl: HTMLSpanElement;
  private readonly gridEl: HTMLDivElement;

  private locale: Locale;
  private activeFilter: ProjectFilter;
  private readonly items: ProjectCaseStudy[];
  private readonly options: ProjectsOptions;

  constructor(container: HTMLElement, options: ProjectsOptions = {}) {
    this.options = options;
    this.locale = options.locale ?? 'en';
    this.items = options.projects ?? PROJECTS;
    this.activeFilter = options.initialCategory ?? 'All';

    this.sectionEl = document.createElement('section');
    this.sectionEl.id = 'projects';
    this.sectionEl.className = 'section projects';
    this.sectionEl.setAttribute('aria-labelledby', 'projects-heading');

    const inner = document.createElement('div');
    inner.className = 'container';

    const header = document.createElement('div');
    header.className = 'section-header';

    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    const dot = document.createElement('span');
    dot.className = 'eyebrow__dot';
    dot.setAttribute('aria-hidden', 'true');
    this.eyebrowTextEl = document.createElement('span');
    eyebrow.append(dot, this.eyebrowTextEl);

    this.headingEl = document.createElement('h2');
    this.headingEl.id = 'projects-heading';
    this.headingEl.className = 'section-title';

    this.leadEl = document.createElement('p');
    this.leadEl.className = 'section-lead';

    header.append(eyebrow, this.headingEl, this.leadEl);

    const toolbar = document.createElement('div');
    toolbar.className = 'projects__toolbar';

    this.filtersWrapEl = document.createElement('div');
    this.filtersWrapEl.className = 'projects__filters';
    this.filtersWrapEl.setAttribute('role', 'group');

    this.statusEl = document.createElement('span');
    this.statusEl.className = 'projects__count-status';
    this.statusEl.setAttribute('aria-live', 'polite');

    toolbar.append(this.filtersWrapEl, this.statusEl);

    this.gridEl = document.createElement('div');
    this.gridEl.className = 'projects__grid';

    inner.append(header, toolbar, this.gridEl);
    this.sectionEl.appendChild(inner);
    container.appendChild(this.sectionEl);

    this.render();
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.render();
  }

  public setFilter(filter: ProjectFilter): void {
    this.activeFilter = filter;
    this.renderFilters();
    this.renderGrid();
  }

  private render(): void {
    const copy = COPY[this.locale];
    this.eyebrowTextEl.textContent = copy.eyebrow;
    this.headingEl.textContent = copy.heading;
    this.leadEl.textContent = copy.lead;
    this.filtersWrapEl.setAttribute(
      'aria-label',
      this.locale === 'hi' ? 'श्रेणी के अनुसार प्रोजेक्ट फ़िल्टर करें' : 'Filter projects by category'
    );

    this.renderFilters();
    this.renderGrid();
  }

  private renderFilters(): void {
    const copy = COPY[this.locale];
    this.filtersWrapEl.innerHTML = '';

    for (const cat of FILTER_ORDER) {
      const count =
        cat === 'All'
          ? this.items.length
          : this.items.filter((p) => p.category === cat).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill';
      btn.setAttribute('aria-pressed', String(this.activeFilter === cat));

      const labelText = cat === 'All' ? copy.allLabel : cat;
      btn.innerHTML = `<span>${labelText}</span><span class="filter-pill__count">${count}</span>`;

      btn.addEventListener('mouseenter', () => this.options.onHoverSound?.());
      btn.addEventListener('click', () => {
        this.options.onActionSound?.();
        this.setFilter(cat);
      });

      this.filtersWrapEl.appendChild(btn);
    }
  }

  private renderGrid(): void {
    const copy = COPY[this.locale];
    const filtered =
      this.activeFilter === 'All'
        ? this.items
        : this.items.filter((p) => p.category === this.activeFilter);

    this.statusEl.textContent = copy.showing(filtered.length, this.items.length);
    this.gridEl.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'projects__empty';

      const title = document.createElement('h3');
      title.className = 'projects__empty-title';
      title.textContent = copy.emptyTitle;

      const body = document.createElement('p');
      body.className = 'projects__empty-copy';
      body.textContent = copy.emptyBody;

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn--primary btn--sm';
      resetBtn.innerHTML = `${createUiIconSvg('reset')}<span>${copy.resetFilter}</span>`;
      resetBtn.addEventListener('click', () => {
        this.options.onActionSound?.();
        this.setFilter('All');
      });

      empty.append(title, body, resetBtn);
      this.gridEl.appendChild(empty);
      return;
    }

    for (const project of filtered) {
      this.gridEl.appendChild(this.createProjectCard(project));
    }
  }

  private createProjectCard(project: ProjectCaseStudy): HTMLElement {
    const copy = COPY[this.locale];
    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.accent = project.visualTheme.accentName;

    // Accessible primary card trigger (never contains nested interactive links)
    const triggerBtn = document.createElement('button');
    triggerBtn.type = 'button';
    triggerBtn.className = 'project-card__trigger';
    triggerBtn.setAttribute('aria-label', `${project.title} — ${copy.inspectBtn}`);

    const media = document.createElement('div');
    media.className = 'project-card__media';

    const img = document.createElement('img');
    img.className = 'project-card__img';
    img.src = project.visualTheme.imageUrl;
    img.alt = project.visualTheme.thumbnailAlt[this.locale];
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => {
      img.remove();
      const fallback = document.createElement('div');
      fallback.className = 'project-card__svg-fallback';
      fallback.innerHTML = createProjectArtworkSvg({
        projectId: project.id,
        pattern: project.visualTheme.pattern,
        variant: 'thumb',
        primaryToken: project.visualTheme.primaryToken,
        secondaryToken: project.visualTheme.secondaryToken,
        badgeText: `${project.indexCode} // ${project.category.toUpperCase()}`,
        altText: project.visualTheme.thumbnailAlt[this.locale],
      });
      media.prepend(fallback);
    });

    const cornerTag = document.createElement('span');
    cornerTag.className = 'project-card__index-badge';
    cornerTag.textContent = `${project.indexCode} // ${project.category}`;

    media.append(img, cornerTag);

    const primaryMetric = project.metrics[0];
    if (primaryMetric) {
      const badge = document.createElement('span');
      badge.className = 'project-card__metric';
      badge.textContent = `${primaryMetric.value} · ${primaryMetric.label[this.locale]}`;
      media.appendChild(badge);
    }

    const body = document.createElement('div');
    body.className = 'project-card__body';

    const metaRow = document.createElement('div');
    metaRow.className = 'project-card__meta-row';

    const catEl = document.createElement('span');
    catEl.className = 'project-card__category';
    catEl.textContent = project.category;

    const yearEl = document.createElement('span');
    yearEl.className = 'project-card__year';
    yearEl.textContent = project.year;

    metaRow.append(catEl, yearEl);

    const titleEl = document.createElement('h3');
    titleEl.className = 'project-card__title';
    titleEl.textContent = project.title;

    const summaryEl = document.createElement('p');
    summaryEl.className = 'project-card__summary';
    summaryEl.textContent = project.summary[this.locale];

    body.append(metaRow, titleEl, summaryEl);
    triggerBtn.append(media, body);

    triggerBtn.addEventListener('mouseenter', () => this.options.onHoverSound?.());
    triggerBtn.addEventListener('click', () => {
      this.options.onActionSound?.();
      this.options.onSelectProject?.(project, triggerBtn);
    });

    // Stack chips (non-interactive)
    const stackWrap = document.createElement('div');
    stackWrap.className = 'project-card__stack';
    for (const tech of project.stack.slice(0, 4)) {
      const chip = document.createElement('span');
      chip.className = 'stack-chip';
      chip.innerHTML = createTechIconSvg(tech);
      const label = document.createElement('span');
      label.textContent = tech;
      chip.appendChild(label);
      stackWrap.appendChild(chip);
    }

    // Card footer with distinct sibling actions (no nested interactive elements)
    const footer = document.createElement('div');
    footer.className = 'project-card__footer';

    const inspectBtn = document.createElement('button');
    inspectBtn.type = 'button';
    inspectBtn.className = 'btn btn--secondary btn--sm';
    inspectBtn.innerHTML = `<span>${copy.inspectBtn}</span>${createUiIconSvg('arrow-right')}`;
    inspectBtn.addEventListener('mouseenter', () => this.options.onHoverSound?.());
    inspectBtn.addEventListener('click', () => {
      this.options.onActionSound?.();
      this.options.onSelectProject?.(project, inspectBtn);
    });

    const links = document.createElement('div');
    links.className = 'project-card__links';

    const liveLink = document.createElement('a');
    liveLink.className = 'project-card__ext-link';
    liveLink.href = project.liveUrl;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.setAttribute('aria-label', `${project.title} ${copy.liveLabel}`);
    liveLink.innerHTML = `<span>${copy.liveLabel}</span>${createUiIconSvg('arrow-up-right')}`;

    const repoLink = document.createElement('a');
    repoLink.className = 'project-card__ext-link';
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.setAttribute('aria-label', `${project.title} ${copy.repoLabel}`);
    repoLink.innerHTML = `${createUiIconSvg('github')}<span>${copy.repoLabel}</span>`;

    links.append(liveLink, repoLink);
    footer.append(inspectBtn, links);

    card.append(triggerBtn, stackWrap, footer);
    return card;
  }

  public dispose(): void {
    this.sectionEl.remove();
  }
}
