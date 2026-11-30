import {
  ABOUT_DATA,
  SITE_META,
  type Locale,
  type SkillGroup,
} from '../data/portfolioData.ts';
import {
  createAmazonPrimeVideoBadgeSvg,
  createAvatarEmblemSvg,
  createHologramBadgeSvg,
  createTechIconSvg,
  type HologramBadgeVariant,
} from './artwork.ts';

export interface AboutOptions {
  locale?: Locale;
  onHoverSound?: () => void;
  onSelectTabSound?: () => void;
}

const BADGE_FOR_SKILL_GROUP: Record<SkillGroup['iconKey'], HologramBadgeVariant> = {
  webgl: 'webgl',
  nodejs: 'node',
  motion: 'motion',
};

export class About {
  private readonly sectionEl: HTMLElement;
  private readonly eyebrowTextEl: HTMLSpanElement;
  private readonly headingEl: HTMLHeadingElement;
  private readonly bioWrapEl: HTMLDivElement;
  private readonly statsGridEl: HTMLDivElement;
  private readonly experienceTitleEl: HTMLHeadingElement;
  private readonly experienceSubEl: HTMLParagraphElement;
  private readonly experienceGridEl: HTMLDivElement;
  private readonly tabsTitleEl: HTMLHeadingElement;
  private readonly tabListEl: HTMLDivElement;
  private readonly panelsWrapEl: HTMLDivElement;
  private readonly primePillEl: HTMLSpanElement;
  private readonly primeBadgeEl: HTMLDivElement;

  private locale: Locale;
  private activeGroupIndex = 0;
  private readonly options: AboutOptions;

  constructor(container: HTMLElement, options: AboutOptions = {}) {
    this.options = options;
    this.locale = options.locale ?? 'en';

    this.sectionEl = document.createElement('section');
    this.sectionEl.id = 'about';
    this.sectionEl.className = 'section about';
    this.sectionEl.setAttribute('aria-labelledby', 'about-heading');

    const inner = document.createElement('div');
    inner.className = 'container';

    // Section header
    const header = document.createElement('div');
    header.className = 'section-header';

    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow eyebrow--on-dark';
    const dot = document.createElement('span');
    dot.className = 'eyebrow__dot';
    dot.setAttribute('aria-hidden', 'true');
    this.eyebrowTextEl = document.createElement('span');
    eyebrow.append(dot, this.eyebrowTextEl);

    this.headingEl = document.createElement('h2');
    this.headingEl.id = 'about-heading';
    this.headingEl.className = 'section-title section-title--on-dark';

    header.append(eyebrow, this.headingEl);

    // Top Grid: Bio Card + Visual Emblem / Stats
    const grid = document.createElement('div');
    grid.className = 'about__grid';

    const bioCard = document.createElement('article');
    bioCard.className = 'about__bio-card';

    this.bioWrapEl = document.createElement('div');
    this.bioWrapEl.className = 'about__bio-list';

    const highlights = document.createElement('div');
    highlights.className = 'about__highlights';

    const locPill = document.createElement('span');
    locPill.className = 'about__highlight-pill';
    locPill.dataset.role = 'location-pill';

    const stackPill = document.createElement('span');
    stackPill.className = 'about__highlight-pill';
    stackPill.textContent = 'AWS · Elasticsearch · Python · Java · AI Agents';

    this.primePillEl = document.createElement('span');
    this.primePillEl.className = 'about__brand-pill';
    this.primePillEl.dataset.brand = 'amazon-prime-video';

    highlights.append(this.primePillEl, locPill, stackPill);

    this.statsGridEl = document.createElement('div');
    this.statsGridEl.className = 'about__stats';

    bioCard.append(this.bioWrapEl, highlights, this.statsGridEl);

    const visualCol = document.createElement('div');
    visualCol.className = 'about__visual-col';

    const emblemCard = document.createElement('div');
    emblemCard.className = 'about__emblem-card';
    emblemCard.innerHTML = createAvatarEmblemSvg();
    visualCol.appendChild(emblemCard);

    grid.append(bioCard, visualCol);

    // Production Experience & Impact Cards
    const experiencePanel = document.createElement('div');
    experiencePanel.className = 'experience-panel';

    const experienceHeader = document.createElement('div');
    experienceHeader.className = 'experience-panel__header';

    const experienceTitleGroup = document.createElement('div');
    experienceTitleGroup.className = 'experience-panel__title-group';

    this.experienceTitleEl = document.createElement('h3');
    this.experienceTitleEl.className = 'experience-panel__title';

    this.experienceSubEl = document.createElement('p');
    this.experienceSubEl.className = 'experience-panel__subtitle';

    experienceTitleGroup.append(this.experienceTitleEl, this.experienceSubEl);

    this.primeBadgeEl = document.createElement('div');
    this.primeBadgeEl.className = 'experience-panel__brand-badge';
    this.primeBadgeEl.dataset.brand = 'amazon-prime-video';

    experienceHeader.append(experienceTitleGroup, this.primeBadgeEl);

    this.experienceGridEl = document.createElement('div');
    this.experienceGridEl.className = 'experience-grid';

    experiencePanel.append(experienceHeader, this.experienceGridEl);

    // Interactive Skill Filter Tabs
    const tabsContainer = document.createElement('div');
    tabsContainer.id = 'lab';
    tabsContainer.className = 'skill-tabs';

    const tabsHeader = document.createElement('div');
    tabsHeader.className = 'skill-tabs__header';

    this.tabsTitleEl = document.createElement('h3');
    this.tabsTitleEl.className = 'skill-tabs__title';

    this.tabListEl = document.createElement('div');
    this.tabListEl.className = 'skill-tabs__list';
    this.tabListEl.setAttribute('role', 'tablist');

    tabsHeader.append(this.tabsTitleEl, this.tabListEl);

    this.panelsWrapEl = document.createElement('div');
    tabsContainer.append(tabsHeader, this.panelsWrapEl);

    inner.append(header, grid, experiencePanel, tabsContainer);
    this.sectionEl.appendChild(inner);
    container.appendChild(this.sectionEl);

    this.render();
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.render();
  }

  private selectGroup(index: number, focusTab = false): void {
    const groups = ABOUT_DATA.skillGroups;
    if (groups.length === 0) return;
    this.activeGroupIndex = ((index % groups.length) + groups.length) % groups.length;
    this.options.onSelectTabSound?.();
    this.renderTabs(focusTab);
  }

  private render(): void {
    this.eyebrowTextEl.textContent = ABOUT_DATA.eyebrow[this.locale];
    this.headingEl.textContent = ABOUT_DATA.heading[this.locale];

    const badgeCaption = ABOUT_DATA.primeBadgeCaption[this.locale];
    const badgeAriaLabel = ABOUT_DATA.primeBadgeAriaLabel[this.locale];
    this.primePillEl.innerHTML = createAmazonPrimeVideoBadgeSvg(
      'prime-logo__svg prime-logo__svg--compact',
      badgeCaption,
      badgeAriaLabel,
    );
    this.primeBadgeEl.innerHTML = createAmazonPrimeVideoBadgeSvg(
      'prime-logo__svg',
      badgeCaption,
      badgeAriaLabel,
    );

    const locPill = this.sectionEl.querySelector<HTMLElement>('[data-role="location-pill"]');
    if (locPill) {
      locPill.textContent = SITE_META.location[this.locale];
    }

    // Bio paragraphs
    this.bioWrapEl.innerHTML = '';
    ABOUT_DATA.bio[this.locale].forEach((paragraph, index) => {
      const p = document.createElement('p');
      p.className = index === 0 ? 'about__bio-lead' : 'about__bio-copy';
      if (index > 0) p.style.marginTop = 'var(--space-4)';
      p.textContent = paragraph;
      this.bioWrapEl.appendChild(p);
    });

    // Stats grid
    this.statsGridEl.innerHTML = '';
    const statAccents = ['orange', 'cyan', 'green', 'gold'] as const;
    ABOUT_DATA.stats.forEach((stat, idx) => {
      const card = document.createElement('div');
      card.className = 'stat-card';
      card.dataset.accent = statAccents[idx % statAccents.length];

      const val = document.createElement('span');
      val.className = 'stat-card__value';
      val.textContent = stat.value;

      const label = document.createElement('span');
      label.className = 'stat-card__label';
      label.textContent = stat.label[this.locale];

      card.append(val, label);
      this.statsGridEl.appendChild(card);
    });

    this.experienceTitleEl.textContent = ABOUT_DATA.experienceTitle[this.locale];
    this.experienceSubEl.textContent = ABOUT_DATA.experienceSubtitle[this.locale];

    this.experienceGridEl.innerHTML = '';
    const expAccents = ['orange', 'cyan', 'green', 'gold', 'coral', 'blue'] as const;
    ABOUT_DATA.experiences.forEach((exp, idx) => {
      const card = document.createElement('article');
      card.className = 'experience-card';
      card.dataset.accent = expAccents[idx % expAccents.length];

      const top = document.createElement('div');
      top.className = 'experience-card__top';

      const metricEl = document.createElement('span');
      metricEl.className = 'experience-card__metric';
      metricEl.textContent = exp.metric;

      const domainEl = document.createElement('span');
      domainEl.className = 'experience-card__domain';
      domainEl.textContent = exp.domain;

      top.append(metricEl, domainEl);

      const summaryEl = document.createElement('p');
      summaryEl.className = 'experience-card__summary';
      summaryEl.textContent = exp.summary[this.locale];

      card.append(top, summaryEl);
      this.experienceGridEl.appendChild(card);
    });

    this.tabsTitleEl.textContent =
      this.locale === 'hi' ? 'तकनीकी स्टैक और क्षमताएँ' : 'Technical Stack & Capabilities';
    this.tabListEl.setAttribute(
      'aria-label',
      this.locale === 'hi' ? 'कौशल श्रेणियाँ' : 'Skill categories'
    );

    this.renderTabs(false);
  }

  private renderTabs(focusActiveTab: boolean): void {
    this.tabListEl.innerHTML = '';
    this.panelsWrapEl.innerHTML = '';

    const groups = ABOUT_DATA.skillGroups;
    groups.forEach((group, index) => {
      const isSelected = index === this.activeGroupIndex;
      const tabId = `skill-tab-${group.id}`;
      const panelId = `skill-panel-${group.id}`;

      const tabBtn = document.createElement('button');
      tabBtn.type = 'button';
      tabBtn.id = tabId;
      tabBtn.className = 'skill-tabs__tab';
      tabBtn.setAttribute('role', 'tab');
      tabBtn.setAttribute('aria-selected', String(isSelected));
      tabBtn.setAttribute('aria-controls', panelId);
      tabBtn.tabIndex = isSelected ? 0 : -1;

      const badge = createHologramBadgeSvg(BADGE_FOR_SKILL_GROUP[group.iconKey], 'tech-chip__icon');
      const labelSpan = document.createElement('span');
      labelSpan.textContent = group.title[this.locale];

      tabBtn.innerHTML = badge;
      tabBtn.appendChild(labelSpan);

      tabBtn.addEventListener('mouseenter', () => this.options.onHoverSound?.());
      tabBtn.addEventListener('click', () => this.selectGroup(index, false));
      tabBtn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.selectGroup(index + 1, true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.selectGroup(index - 1, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          this.selectGroup(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          this.selectGroup(groups.length - 1, true);
        }
      });

      this.tabListEl.appendChild(tabBtn);

      if (focusActiveTab && isSelected) {
        tabBtn.focus();
      }

      const panel = document.createElement('div');
      panel.id = panelId;
      panel.className = 'skill-tabs__panel';
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tabId);
      if (!isSelected) {
        panel.hidden = true;
      }

      for (const skill of group.skills) {
        const card = document.createElement('div');
        card.className = 'skill-card';

        const top = document.createElement('div');
        top.className = 'skill-card__top';

        const nameWrap = document.createElement('span');
        nameWrap.className = 'skill-card__name-wrap';
        nameWrap.innerHTML = createTechIconSvg(skill.name);

        const nameEl = document.createElement('span');
        nameEl.className = 'skill-card__name';
        nameEl.textContent = skill.name;
        nameWrap.appendChild(nameEl);

        const levelEl = document.createElement('span');
        levelEl.className = 'skill-card__level';
        levelEl.textContent = skill.proficiency;

        top.append(nameWrap, levelEl);

        const detailEl = document.createElement('p');
        detailEl.className = 'skill-card__detail';
        detailEl.textContent = group.subtitle[this.locale];

        card.append(top, detailEl);
        panel.appendChild(card);
      }

      this.panelsWrapEl.appendChild(panel);
    });
  }

  public dispose(): void {
    this.sectionEl.remove();
  }
}
