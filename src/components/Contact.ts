import {
  CONTACT_DATA,
  SITE_META,
  SOCIAL_LINKS,
  type Locale,
} from '../data/portfolioData.ts';
import { createUiIconSvg, getSocialIconName } from './artwork.ts';

export interface ContactFormPayload {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export interface ContactOptions {
  locale?: Locale;
  onSubmit?: (payload: ContactFormPayload) => Promise<void> | void;
  onHoverSound?: () => void;
  onSuccessSound?: () => void;
  onActionSound?: () => void;
}

type FormStatus = 'idle' | 'loading' | 'error' | 'success';

const EXTRA_COPY: Record<
  Locale,
  {
    directTitle: string;
    copyEmail: string;
    copiedEmail: string;
    socialTitle: string;
    sendAnother: string;
    errorSummary: string;
    resetForm: string;
  }
> = {
  en: {
    directTitle: 'Direct contact (LinkedIn / GitHub)',
    copyEmail: 'Copy LinkedIn URL',
    copiedEmail: 'Copied to clipboard',
    socialTitle: 'Profiles & live demos',
    sendAnother: 'Send another inquiry',
    errorSummary: 'Please fix the highlighted fields before sending.',
    resetForm: 'Clear form',
  },
  hi: {
    directTitle: 'सीधा संपर्क (LinkedIn / GitHub)',
    copyEmail: 'LinkedIn कॉपी करें',
    copiedEmail: 'क्लिपबोर्ड पर कॉपी हो गया',
    socialTitle: 'ऑनलाइन प्रोफ़ाइल और लाइव डेमो',
    sendAnother: 'एक और संदेश भेजें',
    errorSummary: 'कृपया भेजने से पहले हाइलाइट किए गए फ़ील्ड ठीक करें।',
    resetForm: 'फ़ॉर्म साफ़ करें',
  },
};

export class Contact {
  private readonly sectionEl: HTMLElement;
  private readonly eyebrowTextEl: HTMLSpanElement;
  private readonly headingEl: HTMLHeadingElement;
  private readonly leadEl: HTMLParagraphElement;

  private readonly formEl: HTMLFormElement;
  private readonly nameLabelEl: HTMLLabelElement;
  private readonly nameInputEl: HTMLInputElement;
  private readonly nameErrorEl: HTMLSpanElement;

  private readonly emailLabelEl: HTMLLabelElement;
  private readonly emailInputEl: HTMLInputElement;
  private readonly emailErrorEl: HTMLSpanElement;

  private readonly scopeLabelEl: HTMLLabelElement;
  private readonly scopeSelectEl: HTMLSelectElement;

  private readonly messageLabelEl: HTMLLabelElement;
  private readonly messageInputEl: HTMLTextAreaElement;
  private readonly messageErrorEl: HTMLSpanElement;

  private readonly submitBtnEl: HTMLButtonElement;
  private readonly resetBtnEl: HTMLButtonElement;
  private readonly statusBannerEl: HTMLDivElement;

  private readonly directTitleEl: HTMLHeadingElement;
  private readonly copyBtnEl: HTMLButtonElement;
  private readonly copyStatusEl: HTMLSpanElement;
  private readonly socialTitleEl: HTMLHeadingElement;
  private readonly socialListEl: HTMLDivElement;

  private locale: Locale;
  private status: FormStatus = 'idle';
  private copied = false;
  private copyTimer: number | null = null;
  private submitTimer: number | null = null;
  private readonly options: ContactOptions;

  constructor(container: HTMLElement, options: ContactOptions = {}) {
    this.options = options;
    this.locale = options.locale ?? 'en';

    this.sectionEl = document.createElement('section');
    this.sectionEl.id = 'contact';
    this.sectionEl.className = 'section contact';
    this.sectionEl.setAttribute('aria-labelledby', 'contact-heading');

    const inner = document.createElement('div');
    inner.className = 'container';

    // Header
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
    this.headingEl.id = 'contact-heading';
    this.headingEl.className = 'section-title';

    this.leadEl = document.createElement('p');
    this.leadEl.className = 'section-lead';

    header.append(eyebrow, this.headingEl, this.leadEl);

    const grid = document.createElement('div');
    grid.className = 'contact__grid';

    // Form card
    const formCard = document.createElement('div');
    formCard.className = 'contact__form-card';

    this.formEl = document.createElement('form');
    this.formEl.className = 'contact__form';
    this.formEl.noValidate = true;

    const row = document.createElement('div');
    row.className = 'contact__row';

    // Name
    const nameField = document.createElement('div');
    nameField.className = 'form-field';
    this.nameLabelEl = document.createElement('label');
    this.nameLabelEl.className = 'form-label';
    this.nameLabelEl.htmlFor = 'contact-name';
    this.nameInputEl = document.createElement('input');
    this.nameInputEl.id = 'contact-name';
    this.nameInputEl.name = 'name';
    this.nameInputEl.type = 'text';
    this.nameInputEl.required = true;
    this.nameInputEl.className = 'form-input';
    this.nameInputEl.setAttribute('aria-describedby', 'contact-name-error');
    this.nameErrorEl = document.createElement('span');
    this.nameErrorEl.id = 'contact-name-error';
    this.nameErrorEl.className = 'form-error';
    this.nameErrorEl.setAttribute('aria-live', 'polite');
    nameField.append(this.nameLabelEl, this.nameInputEl, this.nameErrorEl);

    // Email
    const emailField = document.createElement('div');
    emailField.className = 'form-field';
    this.emailLabelEl = document.createElement('label');
    this.emailLabelEl.className = 'form-label';
    this.emailLabelEl.htmlFor = 'contact-email';
    this.emailInputEl = document.createElement('input');
    this.emailInputEl.id = 'contact-email';
    this.emailInputEl.name = 'email';
    this.emailInputEl.type = 'email';
    this.emailInputEl.required = true;
    this.emailInputEl.className = 'form-input';
    this.emailInputEl.setAttribute('aria-describedby', 'contact-email-error');
    this.emailErrorEl = document.createElement('span');
    this.emailErrorEl.id = 'contact-email-error';
    this.emailErrorEl.className = 'form-error';
    this.emailErrorEl.setAttribute('aria-live', 'polite');
    emailField.append(this.emailLabelEl, this.emailInputEl, this.emailErrorEl);

    row.append(nameField, emailField);

    // Scope select
    const scopeField = document.createElement('div');
    scopeField.className = 'form-field';
    this.scopeLabelEl = document.createElement('label');
    this.scopeLabelEl.className = 'form-label';
    this.scopeLabelEl.htmlFor = 'contact-scope';
    this.scopeSelectEl = document.createElement('select');
    this.scopeSelectEl.id = 'contact-scope';
    this.scopeSelectEl.name = 'scope';
    this.scopeSelectEl.className = 'form-input';
    scopeField.append(this.scopeLabelEl, this.scopeSelectEl);

    // Message
    const messageField = document.createElement('div');
    messageField.className = 'form-field';
    this.messageLabelEl = document.createElement('label');
    this.messageLabelEl.className = 'form-label';
    this.messageLabelEl.htmlFor = 'contact-message';
    this.messageInputEl = document.createElement('textarea');
    this.messageInputEl.id = 'contact-message';
    this.messageInputEl.name = 'message';
    this.messageInputEl.required = true;
    this.messageInputEl.className = 'form-textarea';
    this.messageInputEl.setAttribute('aria-describedby', 'contact-message-error');
    this.messageErrorEl = document.createElement('span');
    this.messageErrorEl.id = 'contact-message-error';
    this.messageErrorEl.className = 'form-error';
    this.messageErrorEl.setAttribute('aria-live', 'polite');
    messageField.append(this.messageLabelEl, this.messageInputEl, this.messageErrorEl);

    // Actions
    const actions = document.createElement('div');
    actions.className = 'form-actions';

    this.submitBtnEl = document.createElement('button');
    this.submitBtnEl.type = 'submit';
    this.submitBtnEl.className = 'btn btn--primary';
    this.submitBtnEl.addEventListener('mouseenter', () => this.options.onHoverSound?.());

    this.resetBtnEl = document.createElement('button');
    this.resetBtnEl.type = 'button';
    this.resetBtnEl.className = 'btn btn--secondary btn--sm';
    this.resetBtnEl.addEventListener('click', () => {
      this.options.onActionSound?.();
      this.resetForm();
    });

    actions.append(this.submitBtnEl, this.resetBtnEl);

    // Live status banner
    this.statusBannerEl = document.createElement('div');
    this.statusBannerEl.className = 'form-status';
    this.statusBannerEl.setAttribute('aria-live', 'polite');
    this.statusBannerEl.hidden = true;

    this.formEl.append(row, scopeField, messageField, actions, this.statusBannerEl);
    formCard.appendChild(this.formEl);

    // Direct contact + Social info card
    const infoCard = document.createElement('aside');
    infoCard.className = 'contact__info-card';

    const directBox = document.createElement('div');
    directBox.className = 'contact__direct-box';

    this.directTitleEl = document.createElement('h3');
    this.directTitleEl.className = 'project-modal__block-title';

    const emailDisplay = document.createElement('p');
    emailDisplay.className = 'contact__email-display';
    emailDisplay.textContent = SITE_META.linkedinHandle;

    const copyRow = document.createElement('div');
    copyRow.className = 'form-actions';

    this.copyBtnEl = document.createElement('button');
    this.copyBtnEl.type = 'button';
    this.copyBtnEl.className = 'btn btn--secondary btn--sm';
    this.copyBtnEl.addEventListener('mouseenter', () => this.options.onHoverSound?.());
    this.copyBtnEl.addEventListener('click', () => void this.copyEmail());

    this.copyStatusEl = document.createElement('span');
    this.copyStatusEl.className = 'font-mono text-xs text-positive';
    this.copyStatusEl.setAttribute('aria-live', 'polite');

    copyRow.append(this.copyBtnEl, this.copyStatusEl);
    directBox.append(this.directTitleEl, emailDisplay, copyRow);

    this.socialTitleEl = document.createElement('h3');
    this.socialTitleEl.className = 'project-modal__block-title';

    this.socialListEl = document.createElement('div');
    this.socialListEl.className = 'contact__social-list';

    infoCard.append(directBox, this.socialTitleEl, this.socialListEl);

    grid.append(formCard, infoCard);
    inner.append(header, grid);
    this.sectionEl.appendChild(inner);
    container.appendChild(this.sectionEl);

    this.nameInputEl.addEventListener('input', () => this.clearFieldError('name'));
    this.emailInputEl.addEventListener('input', () => this.clearFieldError('email'));
    this.messageInputEl.addEventListener('input', () => this.clearFieldError('message'));
    this.formEl.addEventListener('submit', (e) => void this.handleSubmit(e));

    this.renderLocale();
  }

  public setLocale(locale: Locale): void {
    this.locale = locale;
    this.renderLocale();
  }

  private renderLocale(): void {
    const extra = EXTRA_COPY[this.locale];
    this.eyebrowTextEl.textContent = CONTACT_DATA.eyebrow[this.locale];
    this.headingEl.textContent = CONTACT_DATA.heading[this.locale];
    this.leadEl.textContent = CONTACT_DATA.description[this.locale];

    this.nameLabelEl.textContent = CONTACT_DATA.fields.nameLabel[this.locale];
    this.nameInputEl.placeholder = CONTACT_DATA.fields.namePlaceholder[this.locale];

    this.emailLabelEl.textContent = CONTACT_DATA.fields.emailLabel[this.locale];
    this.emailInputEl.placeholder = CONTACT_DATA.fields.emailPlaceholder[this.locale];

    this.scopeLabelEl.textContent = CONTACT_DATA.fields.scopeLabel[this.locale];
    const prevScope = this.scopeSelectEl.value;
    this.scopeSelectEl.innerHTML = '';
    for (const opt of CONTACT_DATA.fields.scopeOptions) {
      const optionEl = document.createElement('option');
      optionEl.value = opt.value;
      optionEl.textContent = opt.label[this.locale];
      this.scopeSelectEl.appendChild(optionEl);
    }
    if (prevScope) {
      this.scopeSelectEl.value = prevScope;
    }

    this.messageLabelEl.textContent = CONTACT_DATA.fields.messageLabel[this.locale];
    this.messageInputEl.placeholder = CONTACT_DATA.fields.messagePlaceholder[this.locale];

    this.resetBtnEl.textContent = extra.resetForm;
    this.directTitleEl.textContent = extra.directTitle;
    this.socialTitleEl.textContent = extra.socialTitle;

    this.syncCopyButton();
    this.syncSubmitButton();
    this.renderSocialLinks();

    if (this.status === 'success') {
      this.renderStatusBanner('success');
    } else if (this.status === 'error') {
      this.validateFields();
    }
  }

  private renderSocialLinks(): void {
    this.socialListEl.innerHTML = '';
    const links = SOCIAL_LINKS.filter((s) => s.placements.includes('contact'));

    for (const item of links) {
      const a = document.createElement('a');
      a.className = 'contact__social-link';
      a.href = item.href;
      a.setAttribute('aria-label', item.ariaLabel[this.locale]);
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }

      const left = document.createElement('span');
      left.className = 'contact__social-meta';
      left.innerHTML = createUiIconSvg(getSocialIconName(item.id));
      const label = document.createElement('span');
      label.textContent = item.label;
      left.appendChild(label);

      const handle = document.createElement('span');
      handle.className = 'font-mono text-xs';
      handle.textContent = item.handle;

      a.append(left, handle);
      a.addEventListener('mouseenter', () => this.options.onHoverSound?.());
      this.socialListEl.appendChild(a);
    }
  }

  private clearFieldError(field: 'name' | 'email' | 'message'): void {
    if (field === 'name') {
      this.nameInputEl.removeAttribute('aria-invalid');
      this.nameErrorEl.textContent = '';
    } else if (field === 'email') {
      this.emailInputEl.removeAttribute('aria-invalid');
      this.emailErrorEl.textContent = '';
    } else {
      this.messageInputEl.removeAttribute('aria-invalid');
      this.messageErrorEl.textContent = '';
    }
    if (this.status === 'error') {
      this.statusBannerEl.hidden = true;
      this.status = 'idle';
    }
  }

  private validateFields(): boolean {
    const errors = CONTACT_DATA.validationErrors;
    let valid = true;

    const nameVal = this.nameInputEl.value.trim();
    if (!nameVal) {
      this.nameInputEl.setAttribute('aria-invalid', 'true');
      this.nameErrorEl.textContent = errors.nameRequired[this.locale];
      valid = false;
    } else {
      this.nameInputEl.removeAttribute('aria-invalid');
      this.nameErrorEl.textContent = '';
    }

    const emailVal = this.emailInputEl.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    if (!emailOk) {
      this.emailInputEl.setAttribute('aria-invalid', 'true');
      this.emailErrorEl.textContent = errors.emailInvalid[this.locale];
      valid = false;
    } else {
      this.emailInputEl.removeAttribute('aria-invalid');
      this.emailErrorEl.textContent = '';
    }

    const msgVal = this.messageInputEl.value.trim();
    if (msgVal.length < 10) {
      this.messageInputEl.setAttribute('aria-invalid', 'true');
      this.messageErrorEl.textContent = errors.messageTooShort[this.locale];
      valid = false;
    } else {
      this.messageInputEl.removeAttribute('aria-invalid');
      this.messageErrorEl.textContent = '';
    }

    return valid;
  }

  private async handleSubmit(e: Event): Promise<void> {
    e.preventDefault();
    if (this.status === 'loading') return;

    if (!this.validateFields()) {
      this.status = 'error';
      this.renderStatusBanner('error');
      const firstInvalid = this.formEl.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    this.setLoading(true);

    const payload: ContactFormPayload = {
      name: this.nameInputEl.value.trim(),
      email: this.emailInputEl.value.trim(),
      scope: this.scopeSelectEl.value,
      message: this.messageInputEl.value.trim(),
    };

    try {
      if (this.options.onSubmit) {
        await this.options.onSubmit(payload);
      } else {
        await new Promise<void>((resolve) => {
          this.submitTimer = window.setTimeout(resolve, 650);
        });
      }

      this.setLoading(false);
      this.status = 'success';
      this.options.onSuccessSound?.();
      this.formEl.reset();
      this.renderStatusBanner('success');
    } catch {
      this.setLoading(false);
      this.status = 'error';
      this.renderStatusBanner('error');
    }
  }

  private setLoading(loading: boolean): void {
    this.status = loading ? 'loading' : 'idle';
    this.nameInputEl.disabled = loading;
    this.emailInputEl.disabled = loading;
    this.scopeSelectEl.disabled = loading;
    this.messageInputEl.disabled = loading;
    this.submitBtnEl.disabled = loading;
    this.resetBtnEl.disabled = loading;
    if (loading) {
      this.statusBannerEl.hidden = true;
    }
    this.syncSubmitButton();
  }

  private syncSubmitButton(): void {
    if (this.status === 'loading') {
      this.submitBtnEl.innerHTML = `<span class="form-spinner" aria-hidden="true"></span><span>${CONTACT_DATA.submittingLabel[this.locale]}</span>`;
    } else {
      this.submitBtnEl.innerHTML = `<span>${CONTACT_DATA.submitLabel[this.locale]}</span>${createUiIconSvg('arrow-right')}`;
    }
  }

  private renderStatusBanner(kind: 'error' | 'success'): void {
    const extra = EXTRA_COPY[this.locale];
    this.statusBannerEl.hidden = false;
    this.statusBannerEl.className = `form-status form-status--${kind}`;
    this.statusBannerEl.innerHTML = '';

    if (kind === 'error') {
      this.statusBannerEl.setAttribute('role', 'alert');
      this.statusBannerEl.textContent = extra.errorSummary;
      return;
    }

    this.statusBannerEl.setAttribute('role', 'status');
    const msg = document.createElement('p');
    msg.textContent = CONTACT_DATA.successMessage[this.locale];

    const againBtn = document.createElement('button');
    againBtn.type = 'button';
    againBtn.className = 'btn btn--secondary btn--sm';
    againBtn.textContent = extra.sendAnother;
    againBtn.addEventListener('click', () => {
      this.resetForm();
      this.nameInputEl.focus();
    });

    this.statusBannerEl.append(msg, againBtn);
  }

  private resetForm(): void {
    this.formEl.reset();
    this.clearFieldError('name');
    this.clearFieldError('email');
    this.clearFieldError('message');
    this.status = 'idle';
    this.statusBannerEl.hidden = true;
    this.syncSubmitButton();
  }

  private async copyEmail(): Promise<void> {
    this.options.onActionSound?.();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_META.linkedinUrl);
      }
      this.copied = true;
      this.syncCopyButton();
      if (this.copyTimer !== null) {
        window.clearTimeout(this.copyTimer);
      }
      this.copyTimer = window.setTimeout(() => {
        this.copied = false;
        this.syncCopyButton();
      }, 2200);
    } catch {
      this.copyStatusEl.textContent = SITE_META.linkedinUrl;
    }
  }

  private syncCopyButton(): void {
    const extra = EXTRA_COPY[this.locale];
    if (this.copied) {
      this.copyBtnEl.innerHTML = `${createUiIconSvg('check')}<span>${extra.copiedEmail}</span>`;
      this.copyStatusEl.textContent = extra.copiedEmail;
    } else {
      this.copyBtnEl.innerHTML = `${createUiIconSvg('copy')}<span>${extra.copyEmail}</span>`;
      this.copyStatusEl.textContent = '';
    }
  }

  public dispose(): void {
    if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
    if (this.submitTimer !== null) window.clearTimeout(this.submitTimer);
    this.sectionEl.remove();
  }
}
