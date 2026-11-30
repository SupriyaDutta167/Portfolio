/**
 * Procedural SVG & geometric artwork generators for Supriya Dutta's portfolio.
 * Uses CSS custom properties from tokens.css so all visuals stay locked to the
 * warm cream / deep navy / hologram cobalt design system.
 */
import type {
  GalleryFrameVariant,
  ProjectVisualPattern,
  SocialPlatformId,
} from '../data/portfolioData.ts';

export type UiIconName =
  | 'arrow-right'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'sound-on'
  | 'sound-off'
  | 'menu'
  | 'close'
  | 'copy'
  | 'check'
  | 'globe'
  | 'play'
  | 'pause'
  | 'github'
  | 'linkedin'
  | 'twitter'
  | 'awwwards'
  | 'codepen'
  | 'mail'
  | 'spark'
  | 'filter'
  | 'reset'
  | 'chevron-left'
  | 'chevron-right'
  | 'sun'
  | 'moon';

export type HologramBadgeVariant = 'webgl' | 'audio' | 'node' | 'shader' | 'motion';
export type ArtworkVariant = 'thumb' | GalleryFrameVariant;

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function createBrandMarkSvg(className = 'brand-mark__svg'): string {
  return `
    <svg class="${escapeXml(className)}" viewBox="0 0 48 48" width="40" height="40" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sd-brand-grad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-accent-blue)" />
          <stop offset="55%" stop-color="var(--color-background-navy)" />
          <stop offset="100%" stop-color="var(--color-hologram-bottom)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#sd-brand-grad)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="11.25" stroke="var(--color-background-mist)" stroke-opacity="0.28" stroke-width="1.5" />
      <circle cx="24" cy="24" r="16" stroke="var(--color-accent-cyan)" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 3" />
      <text x="19" y="30" text-anchor="middle" fill="var(--color-background-mist)" font-family="var(--font-sans)" font-weight="900" font-size="18">S</text>
      <text x="31" y="30" text-anchor="middle" fill="var(--color-accent-cyan)" font-family="var(--font-sans)" font-weight="900" font-size="18">D</text>
      <circle cx="36" cy="12" r="2.2" fill="var(--color-background-mist)" />
    </svg>
  `.trim();
}

export function createAvatarEmblemSvg(className = 'about-emblem__svg'): string {
  return `
    <svg class="${escapeXml(className)}" viewBox="0 0 320 320" width="320" height="320" fill="none" role="img" aria-label="Holographic architectural emblem">
      <defs>
        <linearGradient id="dh-emblem-bg" x1="24" y1="16" x2="296" y2="304" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-background-navy)" />
          <stop offset="55%" stop-color="var(--color-hologram-bottom)" />
          <stop offset="100%" stop-color="var(--color-background-slate)" />
        </linearGradient>
        <radialGradient id="dh-emblem-glow" cx="50%" cy="44%" r="52%">
          <stop offset="0%" stop-color="var(--color-accent-cyan)" stop-opacity="0.45" />
          <stop offset="55%" stop-color="var(--color-accent-blue)" stop-opacity="0.16" />
          <stop offset="100%" stop-color="var(--color-background-navy)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="8" y="8" width="304" height="304" rx="12" fill="url(#dh-emblem-bg)" />
      <rect x="8.75" y="8.75" width="302.5" height="302.5" rx="11.25" stroke="var(--color-background-ice)" stroke-opacity="0.24" stroke-width="1.5" />
      <circle cx="160" cy="154" r="124" fill="url(#dh-emblem-glow)" />

      <circle cx="160" cy="154" r="108" stroke="var(--color-background-ice)" stroke-opacity="0.16" stroke-width="1" />
      <circle cx="160" cy="154" r="84" stroke="var(--color-accent-cyan)" stroke-opacity="0.45" stroke-width="1.25" stroke-dasharray="5 4" />
      <circle cx="160" cy="154" r="58" stroke="var(--color-background-mist)" stroke-opacity="0.28" stroke-width="1" />

      <ellipse cx="160" cy="154" rx="116" ry="40" transform="rotate(-24 160 154)" stroke="var(--color-accent-cyan)" stroke-opacity="0.55" stroke-width="1.4" />
      <ellipse cx="160" cy="154" rx="116" ry="40" transform="rotate(28 160 154)" stroke="var(--color-background-mist)" stroke-opacity="0.34" stroke-width="1.2" />

      <polygon points="160,72 226,110 226,186 160,224 94,186 94,110" fill="var(--color-background-navy)" fill-opacity="0.65" stroke="var(--color-background-mist)" stroke-opacity="0.7" stroke-width="1.6" />
      <polyline points="94,110 160,148 226,110" stroke="var(--color-accent-cyan)" stroke-width="1.6" />
      <line x1="160" y1="148" x2="160" y2="224" stroke="var(--color-accent-cyan)" stroke-width="1.6" />
      <polygon points="160,96 202,120 202,168 160,192 118,168 118,120" fill="var(--color-accent-blue)" fill-opacity="0.22" stroke="var(--color-accent-cyan)" stroke-opacity="0.75" stroke-width="1.2" />

      <text x="142" y="158" text-anchor="middle" fill="var(--color-background-mist)" font-family="var(--font-sans)" font-weight="900" font-size="34">S</text>
      <text x="178" y="158" text-anchor="middle" fill="var(--color-accent-cyan)" font-family="var(--font-sans)" font-weight="900" font-size="34">D</text>

      <circle cx="58" cy="196" r="5" fill="var(--color-accent-cyan)" />
      <circle cx="262" cy="112" r="5" fill="var(--color-background-mist)" />
      <circle cx="240" cy="222" r="4" fill="var(--color-accent-green)" />
      <circle cx="84" cy="96" r="3.5" fill="var(--color-accent-blue)" />

      <rect x="24" y="264" width="272" height="32" rx="12" fill="var(--color-background-navy)" fill-opacity="0.85" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      <circle cx="42" cy="280" r="4" fill="var(--color-accent-green)" />
      <text x="54" y="284" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="11" letter-spacing="0.06em">SUPRIYA // CORE v2.4</text>
      <text x="282" y="284" text-anchor="end" fill="var(--color-accent-cyan)" font-family="var(--font-mono)" font-size="11">AWS · AI</text>
    </svg>
  `.trim();
}

export function createHologramBadgeSvg(
  variant: HologramBadgeVariant = 'webgl',
  className = 'holo-badge__svg'
): string {
  const accent =
    variant === 'node'
      ? 'var(--color-accent-green)'
      : variant === 'audio' || variant === 'motion'
        ? 'var(--color-accent-cyan)'
        : variant === 'shader'
          ? 'var(--color-accent-blue)'
          : 'var(--color-accent-cyan)';

  const innerGlyph: Record<HologramBadgeVariant, string> = {
    webgl: `<polygon points="20,9 30,15 30,25 20,31 10,25 10,15" stroke="${accent}" stroke-width="1.6" fill="var(--color-accent-blue)" fill-opacity="0.2" /><polyline points="10,15 20,21 30,15" stroke="var(--color-background-mist)" stroke-width="1.4" /><line x1="20" y1="21" x2="20" y2="31" stroke="var(--color-background-mist)" stroke-width="1.4" />`,
    node: `<circle cx="20" cy="12" r="2.6" fill="${accent}" /><circle cx="12" cy="26" r="2.6" fill="var(--color-background-mist)" /><circle cx="28" cy="26" r="2.6" fill="var(--color-background-mist)" /><path d="M20 14.5L13.5 24M20 14.5L26.5 24M14.5 26H25.5" stroke="${accent}" stroke-width="1.5" />`,
    audio: `<path d="M9 20h3l2.5-6 3.5 12 3.5-10 2.5 4h7" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,
    motion: `<path d="M9 22c3.5-7 7.5-7 11 0s7.5 7 11 0" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" /><circle cx="20" cy="20" r="2.4" fill="var(--color-background-mist)" />`,
    shader: `<circle cx="20" cy="20" r="8" stroke="${accent}" stroke-width="1.6" /><ellipse cx="20" cy="20" rx="12" ry="4.5" transform="rotate(-28 20 20)" stroke="var(--color-background-mist)" stroke-width="1.3" />`,
  };

  return `
    <svg class="${escapeXml(className)}" viewBox="0 0 40 40" width="32" height="32" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="var(--color-background-navy)" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.2" />
      <circle cx="20" cy="20" r="14.5" stroke="var(--color-background-mist)" stroke-opacity="0.2" stroke-dasharray="2 3" />
      ${innerGlyph[variant]}
    </svg>
  `.trim();
}

export function createTechIconSvg(tech: string, className = 'tech-chip__icon'): string {
  const key = tech.toLowerCase();
  let paths = '';

  if (key.includes('three') || key.includes('webgl') || key.includes('3d')) {
    paths = `
      <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
      <polyline points="4,7.5 12,12 20,7.5" stroke="currentColor" stroke-width="1.5" />
      <line x1="12" y1="12" x2="12" y2="21" stroke="currentColor" stroke-width="1.5" />
    `;
  } else if (key.includes('glsl') || key.includes('shader') || key.includes('fbo') || key.includes('sdf')) {
    paths = `
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.7" />
      <path d="M6.5 9.5c3.5 2.5 7.5 2.5 11 0M6.5 14.5c3.5-2.5 7.5-2.5 11 0" stroke="currentColor" stroke-width="1.4" />
    `;
  } else if (key.includes('node') || key.includes('cluster') || key.includes('redis') || key.includes('docker')) {
    paths = `
      <polygon points="12,3 19.5,7.3 19.5,16.7 12,21 4.5,16.7 4.5,7.3" stroke="currentColor" stroke-width="1.7" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    `;
  } else if (key.includes('socket') || key.includes('telemetry') || key.includes('stream') || key.includes('api')) {
    paths = `
      <circle cx="6" cy="12" r="2.2" fill="currentColor" />
      <circle cx="18" cy="7" r="2.2" fill="currentColor" />
      <circle cx="18" cy="17" r="2.2" fill="currentColor" />
      <path d="M8 11L16 7.8M8 13L16 16.2" stroke="currentColor" stroke-width="1.6" />
    `;
  } else if (key.includes('audio') || key.includes('hrtf') || key.includes('sound')) {
    paths = `
      <path d="M4 12h3l2-5 3 10 3-8 2 3h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
    `;
  } else if (key.includes('aws') || key.includes('cloud') || key.includes('s3') || key.includes('lambda')) {
    paths = `
      <path d="M6.5 17h10.2a3.8 3.8 0 00.5-7.6A5.2 5.2 0 007 8.4a4.2 4.2 0 00-.5 8.6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
    `;
  } else if (key.includes('ai') || key.includes('gemini') || key.includes('ml') || key.includes('elastic')) {
    paths = `
      <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
    `;
  } else if (key.includes('ts') || key.includes('typescript')) {
    paths = `
      <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.7" />
      <path d="M8 10h5M10.5 10v6M15.5 11.2c0-.7.7-1.2 1.6-1.2.8 0 1.4.4 1.6 1M15.2 14.8c.2.7.9 1.2 1.8 1.2 1 0 1.7-.5 1.7-1.3 0-1.6-3.3-1-3.3-2.7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
    `;
  } else {
    paths = `
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" stroke="currentColor" stroke-width="1.6" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
    `;
  }

  return `
    <svg class="${escapeXml(className)}" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      ${paths}
    </svg>
  `.trim();
}

export function getSocialIconName(id: SocialPlatformId): UiIconName {
  return id === 'email' ? 'mail' : id;
}

export function createUiIconSvg(name: UiIconName, className = 'ui-icon'): string {
  const icons: Record<UiIconName, string> = {
    'arrow-right': `<path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
    'arrow-up': `<path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
    'arrow-up-right': `<path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
    'sound-on': `<path d="M4 10v4h4l5 4V6l-5 4H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16.5 9.2a4.2 4.2 0 010 5.6M19 7a7.5 7.5 0 010 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />`,
    'sound-off': `<path d="M4 10v4h4l5 4V6l-5 4H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />`,
    menu: `<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />`,
    close: `<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />`,
    copy: `<rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.8" /><path d="M5 15H4.5A2.5 2.5 0 012 12.5v-8A2.5 2.5 0 014.5 2h8A2.5 2.5 0 0115 4.5V5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />`,
    check: `<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />`,
    globe: `<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" /><ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" stroke-width="1.5" /><path d="M3.5 9h17M3.5 15h17" stroke="currentColor" stroke-width="1.5" />`,
    play: `<polygon points="7,5 19,12 7,19" fill="currentColor" />`,
    pause: `<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />`,
    github: `<path d="M9 19c-4.5 1.4-4.5-2.3-6.3-2.8M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />`,
    linkedin: `<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M7.5 10.5v6M7.5 7.5v.1M11.5 16.5v-3.5a2.5 2.5 0 015 0v3.5M11.5 10.5v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,
    twitter: `<path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />`,
    awwwards: `<path d="M4 17L8.5 7l3.5 7 3.5-7L20 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,
    codepen: `<polygon points="12,3 21,8.5 21,15.5 12,21 3,15.5 3,8.5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" /><polyline points="3,8.5 12,14 21,8.5" stroke="currentColor" stroke-width="1.5" /><polyline points="3,15.5 12,10 21,15.5" stroke="currentColor" stroke-width="1.5" />`,
    mail: `<rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,
    spark: `<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />`,
    filter: `<path d="M4 6h16l-6 7v5l-4 2v-7L4 6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />`,
    reset: `<path d="M4 12a8 8 0 102.3-5.6L4 8.7M4 4v4.7h4.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,
    'chevron-left': `<path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
    'chevron-right': `<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
    sun: `<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8" /><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />`,
    moon: `<path d="M20 14.5A8 8 0 019.5 4a7.5 7.5 0 1010.5 10.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />`,
  };

  return `
    <svg class="${escapeXml(className)}" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      ${icons[name]}
    </svg>
  `.trim();
}

export function createAmazonPrimeVideoBadgeSvg(
  className = 'prime-logo__svg',
  caption = 'SDE INTERNSHIP',
  ariaLabel = 'Amazon Prime Video',
): string {
  const safeClassName = escapeXml(className);
  const safeCaption = escapeXml(caption);
  const safeAriaLabel = escapeXml(ariaLabel);

  return `
    <svg class="${safeClassName}" viewBox="0 0 220 56" width="220" height="56" fill="none" role="img" aria-label="${safeAriaLabel}">
      <defs>
        <linearGradient id="pv-play-grad" x1="10" y1="10" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-accent-sky)" />
          <stop offset="100%" stop-color="var(--color-accent-blue)" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="218" height="54" rx="12" fill="var(--color-dark-canvas)" stroke="var(--color-accent-sky)" stroke-opacity="0.45" stroke-width="1.5" />
      <circle cx="28" cy="28" r="16" fill="url(#pv-play-grad)" />
      <polygon points="24,20 37,28 24,36" fill="var(--color-background-mist)" />
      <text x="54" y="25" fill="var(--color-background-mist)" font-family="var(--font-sans)" font-weight="900" font-size="16" letter-spacing="-0.02em">amazon</text>
      <path d="M55 30.5c13 5.5 31 5.5 44 0.4" stroke="var(--color-accent-orange)" stroke-width="2.2" stroke-linecap="round" />
      <path d="M95.5 28.5l4.2 2.1-2.1 4.1" stroke="var(--color-accent-orange)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
      <text x="115" y="26" fill="var(--color-accent-sky)" font-family="var(--font-sans)" font-weight="800" font-size="15" letter-spacing="-0.01em">prime video</text>
      <text x="115" y="42" fill="var(--color-accent-gold)" font-family="var(--font-mono)" font-weight="700" font-size="10" letter-spacing="0.06em">${safeCaption}</text>
    </svg>
  `.trim();
}

export interface ProjectArtworkOptions {
  projectId: string;
  pattern: ProjectVisualPattern;
  variant?: ArtworkVariant;
  primaryToken?: string;
  secondaryToken?: string;
  badgeText?: string;
  altText?: string;
}

/**
 * Generates deterministic, rich multi-layer SVG visuals for project cards and
 * modal gallery frames, keyed to portfolioData visualTheme patterns.
 */
export function createProjectArtworkSvg(options: ProjectArtworkOptions): string {
  const {
    projectId,
    pattern,
    variant = 'thumb',
    primaryToken = '--color-accent-blue',
    secondaryToken = '--color-accent-cyan',
    badgeText,
    altText,
  } = options;

  const seed = hashString(`${projectId}:${pattern}:${variant}`);
  const uid = `dh-art-${seed.toString(36)}`;
  const primary = `var(${primaryToken})`;
  const secondary = `var(${secondaryToken})`;

  const variantTag =
    badgeText ??
    (variant === 'render'
      ? 'PASS 01 // RENDER'
      : variant === 'wireframe'
        ? 'PASS 02 // WIREFRAME'
        : variant === 'telemetry'
          ? 'PASS 03 // TELEMETRY'
          : variant === 'architecture'
            ? 'PASS 02 // TOPOLOGY'
            : `${pattern.toUpperCase()}`);

  const gridLines: string[] = [];
  for (let x = 40; x <= 600; x += 40) {
    gridLines.push(
      `<line x1="${x}" y1="24" x2="${x}" y2="376" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`
    );
  }
  for (let y = 32; y <= 368; y += 32) {
    gridLines.push(
      `<line x1="24" y1="${y}" x2="616" y2="${y}" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`
    );
  }

  let centerPiece = '';
  const cx = variant === 'wireframe' ? 290 : variant === 'telemetry' ? 350 : 320;

  if (pattern === 'hologram-mesh' || pattern === 'shader-grid') {
    const wavePaths: string[] = [];
    const ampShift = variant === 'wireframe' ? 12 : variant === 'telemetry' ? -10 : 0;
    for (let row = 0; row < 6; row += 1) {
      const baseY = 220 + row * 18;
      const amp = 22 + (row % 3) * 8 + ampShift;
      const d = `M 64 ${baseY} Q 192 ${baseY - amp} 320 ${baseY} T 576 ${baseY + (row % 2 === 0 ? 10 : -10)}`;
      wavePaths.push(
        `<path d="${d}" stroke="${secondary}" stroke-opacity="${(0.28 + row * 0.11).toFixed(2)}" stroke-width="1.8" fill="none" />`
      );
    }
    centerPiece = `
      <circle cx="${cx}" cy="172" r="102" fill="url(#${uid}-glow)" />
      ${wavePaths.join('')}
      <polygon points="${cx},76 ${cx + 84},124 ${cx + 84},218 ${cx},266 ${cx - 84},218 ${cx - 84},124" fill="var(--color-background-navy)" fill-opacity="${variant === 'wireframe' ? '0.25' : '0.62'}" stroke="var(--color-background-mist)" stroke-opacity="0.78" stroke-width="1.8" />
      <polyline points="${cx - 84},124 ${cx},172 ${cx + 84},124" stroke="${primary}" stroke-width="1.8" />
      <line x1="${cx}" y1="172" x2="${cx}" y2="266" stroke="${primary}" stroke-width="1.8" />
      <ellipse cx="${cx}" cy="172" rx="134" ry="38" transform="rotate(-14 ${cx} 172)" stroke="${secondary}" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="5 4" />
      <circle cx="${cx + 114}" cy="134" r="5" fill="${secondary}" />
      <circle cx="${cx - 108}" cy="206" r="4.5" fill="var(--color-accent-green)" />
    `;
  } else if (pattern === 'telemetry-nodes') {
    const nodes = [
      { x: 140, y: 146, r: 20 },
      { x: 320, y: 112, r: 28 },
      { x: 500, y: 152, r: 20 },
      { x: 224, y: 246, r: 19 },
      { x: 422, y: 248, r: 22 },
    ];
    centerPiece = `
      <path d="M140 146 C205 106 248 108 320 112" stroke="${primary}" stroke-width="2.2" />
      <path d="M320 112 C392 108 438 122 500 152" stroke="${secondary}" stroke-width="2.2" />
      <path d="M140 146 L224 246 L422 248 L500 152" stroke="var(--color-background-mist)" stroke-opacity="0.45" stroke-width="1.8" stroke-dasharray="6 4" />
      <path d="M320 112 L224 246 M320 112 L422 248" stroke="${primary}" stroke-opacity="0.72" stroke-width="1.8" />
      ${nodes
        .map(
          (n, idx) => `
        <circle cx="${n.x}" cy="${n.y}" r="${n.r + 10}" fill="${primary}" fill-opacity="0.14" />
        <circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="var(--color-background-navy)" stroke="${idx === 1 ? primary : 'var(--color-background-mist)'}" stroke-width="2" />
        <circle cx="${n.x}" cy="${n.y}" r="5" fill="${idx % 2 === 0 ? primary : secondary}" />
      `
        )
        .join('')}
      <rect x="96" y="302" width="448" height="34" rx="12" fill="var(--color-background-navy)" fill-opacity="0.78" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      ${Array.from({ length: 18 }, (_, i) => {
        const h = 8 + ((seed + i * 11) % 16);
        return `<rect x="${120 + i * 22}" y="${328 - h}" width="11" height="${h}" rx="3" fill="${i % 3 === 0 ? primary : secondary}" fill-opacity="0.88" />`;
      }).join('')}
    `;
  } else if (pattern === 'arcade-physics') {
    centerPiece = `
      <rect x="116" y="78" width="408" height="248" rx="12" fill="var(--color-background-navy)" fill-opacity="0.78" stroke="var(--color-background-mist)" stroke-opacity="0.55" stroke-width="2" />
      <rect x="134" y="96" width="372" height="212" rx="8" stroke="${secondary}" stroke-opacity="0.4" stroke-dasharray="4 4" />
      <polyline points="158,258 242,152 338,228 452,134 486,184" stroke="${primary}" stroke-width="2.4" fill="none" />
      <circle cx="242" cy="152" r="14" fill="${secondary}" fill-opacity="0.3" stroke="${secondary}" stroke-width="2" />
      <circle cx="338" cy="228" r="18" fill="${primary}" fill-opacity="0.28" stroke="var(--color-background-mist)" stroke-width="2" />
      <circle cx="452" cy="134" r="11" fill="var(--color-accent-green)" />
      <rect x="164" y="132" width="38" height="14" rx="4" fill="${primary}" />
      <rect x="210" y="132" width="38" height="14" rx="4" fill="${secondary}" />
      <rect x="256" y="132" width="38" height="14" rx="4" fill="var(--color-background-mist)" fill-opacity="0.85" />
      <rect x="272" y="274" width="96" height="12" rx="6" fill="var(--color-background-mist)" />
    `;
  } else if (pattern === 'audio-spectrum') {
    const bars = Array.from({ length: 24 }, (_, i) => {
      const h = 28 + ((seed + i * 17) % 108);
      const x = 96 + i * 19;
      const y = 248 - h;
      const fill = i % 3 === 0 ? primary : secondary;
      return `<rect x="${x}" y="${y}" width="11" height="${h}" rx="5" fill="${fill}" fill-opacity="0.82" />`;
    }).join('');
    centerPiece = `
      <circle cx="320" cy="188" r="118" fill="url(#${uid}-glow)" />
      <circle cx="320" cy="188" r="96" stroke="${secondary}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 4" />
      <circle cx="320" cy="188" r="64" stroke="var(--color-background-mist)" stroke-opacity="0.32" stroke-width="1.2" />
      ${bars}
      <path d="M84 208 C176 112 248 274 320 184 C392 94 464 252 556 168" stroke="var(--color-background-mist)" stroke-width="2.4" fill="none" />
      <circle cx="320" cy="184" r="8" fill="var(--color-background-mist)" stroke="${primary}" stroke-width="3" />
    `;
  } else {
    // kinetic-wave
    centerPiece = `
      <circle cx="320" cy="196" r="112" fill="url(#${uid}-glow)" />
      <path d="M72 222 C164 106 238 296 320 184 C402 72 476 268 568 156" stroke="var(--color-background-mist)" stroke-width="3" fill="none" />
      <path d="M72 248 C164 138 238 318 320 212 C402 106 476 286 568 184" stroke="${secondary}" stroke-opacity="0.75" stroke-width="2" fill="none" />
      <path d="M72 196 C164 82 238 264 320 156 C402 48 476 238 568 128" stroke="${primary}" stroke-opacity="0.65" stroke-width="1.8" fill="none" />
      <rect x="136" y="102" width="128" height="36" rx="12" fill="var(--color-background-navy)" fill-opacity="0.82" stroke="var(--color-background-mist)" stroke-opacity="0.4" />
      <text x="200" y="125" text-anchor="middle" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="13">SPRING z=0.85</text>
      <circle cx="320" cy="184" r="9" fill="${primary}" stroke="var(--color-background-mist)" stroke-width="3" />
      <circle cx="456" cy="196" r="6" fill="var(--color-accent-green)" />
    `;
  }

  return `
    <svg class="project-art__svg" viewBox="0 0 640 400" width="640" height="400" fill="none" role="img" aria-label="${escapeXml(altText ?? `${projectId} ${pattern} visual preview`)}">
      <defs>
        <linearGradient id="${uid}-bg" x1="0" y1="0" x2="640" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-background-navy)" />
          <stop offset="56%" stop-color="var(--color-hologram-bottom)" />
          <stop offset="100%" stop-color="var(--color-background-slate)" />
        </linearGradient>
        <radialGradient id="${uid}-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${secondary}" stop-opacity="0.45" />
          <stop offset="100%" stop-color="var(--color-background-navy)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" rx="12" fill="url(#${uid}-bg)" />
      ${gridLines.join('')}
      <path d="M24 44V24h20M596 24h20v20M24 356v20h20M596 376h20v-20" stroke="${secondary}" stroke-opacity="0.6" stroke-width="1.8" />
      ${centerPiece}
      <rect x="30" y="24" width="262" height="28" rx="12" fill="var(--color-background-navy)" fill-opacity="0.82" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      <circle cx="46" cy="38" r="4" fill="var(--color-accent-green)" />
      <text x="58" y="42" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="11.5" letter-spacing="0.06em">${escapeXml(variantTag)}</text>
      <text x="606" y="42" text-anchor="end" fill="var(--color-background-ice)" fill-opacity="0.8" font-family="var(--font-mono)" font-size="11.5">DH // 0${(seed % 9) + 1}</text>
    </svg>
  `.trim();
}
