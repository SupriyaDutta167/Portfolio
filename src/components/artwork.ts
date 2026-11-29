/**
 * Procedural SVG & geometric artwork generators for David Heckhoff's portfolio.
 * Uses CSS custom properties from tokens.css so all visuals stay locked to the
 * warm cream / deep navy / hologram cobalt design system.
 */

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
  | 'mail'
  | 'spark'
  | 'filter'
  | 'reset'
  | 'chevron-left'
  | 'chevron-right';

export type HologramBadgeVariant = 'webgl' | 'audio' | 'node' | 'shader';
export type ArtworkVariant = 'thumb' | 'frame-0' | 'frame-1' | 'frame-2';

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
        <linearGradient id="dh-brand-grad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-accent-blue)" />
          <stop offset="55%" stop-color="var(--color-background-navy)" />
          <stop offset="100%" stop-color="var(--color-hologram-bottom)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#dh-brand-grad)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="11.25" stroke="var(--color-background-mist)" stroke-opacity="0.28" stroke-width="1.5" />
      <circle cx="24" cy="24" r="16" stroke="var(--color-accent-cyan)" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 3" />
      <path d="M13 15.5h8.2c5.4 0 9.3 3.7 9.3 8.5s-3.9 8.5-9.3 8.5H13V15.5zm4.6 4.1v8.8h3.5c2.9 0 4.8-1.9 4.8-4.4s-1.9-4.4-4.8-4.4h-3.5z" fill="var(--color-background-mist)" />
      <path d="M31.5 15.5H36v17h-4.5v-6.7h-4.1v-3.7h4.1v-6.6z" fill="var(--color-accent-cyan)" />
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

      <!-- Coordinate rings -->
      <circle cx="160" cy="154" r="108" stroke="var(--color-background-ice)" stroke-opacity="0.16" stroke-width="1" />
      <circle cx="160" cy="154" r="84" stroke="var(--color-accent-cyan)" stroke-opacity="0.45" stroke-width="1.25" stroke-dasharray="5 4" />
      <circle cx="160" cy="154" r="58" stroke="var(--color-background-mist)" stroke-opacity="0.28" stroke-width="1" />

      <!-- Orbital ellipses -->
      <ellipse cx="160" cy="154" rx="116" ry="40" transform="rotate(-24 160 154)" stroke="var(--color-accent-cyan)" stroke-opacity="0.55" stroke-width="1.4" />
      <ellipse cx="160" cy="154" rx="116" ry="40" transform="rotate(28 160 154)" stroke="var(--color-background-mist)" stroke-opacity="0.34" stroke-width="1.2" />

      <!-- Isometric prism core -->
      <polygon points="160,72 226,110 226,186 160,224 94,186 94,110" fill="var(--color-background-navy)" fill-opacity="0.65" stroke="var(--color-background-mist)" stroke-opacity="0.7" stroke-width="1.6" />
      <polyline points="94,110 160,148 226,110" stroke="var(--color-accent-cyan)" stroke-width="1.6" />
      <line x1="160" y1="148" x2="160" y2="224" stroke="var(--color-accent-cyan)" stroke-width="1.6" />
      <polygon points="160,96 202,120 202,168 160,192 118,168 118,120" fill="var(--color-accent-blue)" fill-opacity="0.22" stroke="var(--color-accent-cyan)" stroke-opacity="0.75" stroke-width="1.2" />

      <!-- Monogram DH -->
      <path d="M132 132h16c10 0 17 6.8 17 16s-7 16-17 16h-16v-32zm8 6.8v18.4h7.5c5.8 0 9.4-3.7 9.4-9.2s-3.6-9.2-9.4-9.2H140z" fill="var(--color-background-mist)" />
      <path d="M172 132h7.6v12.4h10.8V132h7.6v32h-7.6v-12.6h-10.8V164H172v-32z" fill="var(--color-accent-cyan)" />

      <!-- Orbital nodes -->
      <circle cx="58" cy="196" r="5" fill="var(--color-accent-cyan)" />
      <circle cx="262" cy="112" r="5" fill="var(--color-background-mist)" />
      <circle cx="240" cy="222" r="4" fill="var(--color-accent-green)" />
      <circle cx="84" cy="96" r="3.5" fill="var(--color-accent-blue)" />

      <!-- Bottom telemetry strip -->
      <rect x="24" y="264" width="272" height="32" rx="12" fill="var(--color-background-navy)" fill-opacity="0.85" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      <circle cx="42" cy="280" r="4" fill="var(--color-accent-green)" />
      <text x="54" y="284" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="11" letter-spacing="0.06em">HOLOGRAM // CORE v2.4</text>
      <text x="282" y="284" text-anchor="end" fill="var(--color-accent-cyan)" font-family="var(--font-mono)" font-size="11">60 FPS</text>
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
      : variant === 'audio'
        ? 'var(--color-accent-cyan)'
        : variant === 'shader'
          ? 'var(--color-accent-blue)'
          : 'var(--color-accent-cyan)';

  const innerGlyph: Record<HologramBadgeVariant, string> = {
    webgl: `<polygon points="20,9 30,15 30,25 20,31 10,25 10,15" stroke="${accent}" stroke-width="1.6" fill="var(--color-accent-blue)" fill-opacity="0.2" /><polyline points="10,15 20,21 30,15" stroke="var(--color-background-mist)" stroke-width="1.4" /><line x1="20" y1="21" x2="20" y2="31" stroke="var(--color-background-mist)" stroke-width="1.4" />`,
    node: `<circle cx="20" cy="12" r="2.6" fill="${accent}" /><circle cx="12" cy="26" r="2.6" fill="var(--color-background-mist)" /><circle cx="28" cy="26" r="2.6" fill="var(--color-background-mist)" /><path d="M20 14.5L13.5 24M20 14.5L26.5 24M14.5 26H25.5" stroke="${accent}" stroke-width="1.5" />`,
    audio: `<path d="M9 20h3l2.5-6 3.5 12 3.5-10 2.5 4h7" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,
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
  } else if (key.includes('glsl') || key.includes('shader')) {
    paths = `
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.7" />
      <path d="M6.5 9.5c3.5 2.5 7.5 2.5 11 0M6.5 14.5c3.5-2.5 7.5-2.5 11 0" stroke="currentColor" stroke-width="1.4" />
    `;
  } else if (key.includes('node') || key.includes('express') || key.includes('worker')) {
    paths = `
      <polygon points="12,3 19.5,7.3 19.5,16.7 12,21 4.5,16.7 4.5,7.3" stroke="currentColor" stroke-width="1.7" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    `;
  } else if (key.includes('socket') || key.includes('rtc') || key.includes('stream')) {
    paths = `
      <circle cx="6" cy="12" r="2.2" fill="currentColor" />
      <circle cx="18" cy="7" r="2.2" fill="currentColor" />
      <circle cx="18" cy="17" r="2.2" fill="currentColor" />
      <path d="M8 11L16 7.8M8 13L16 16.2" stroke="currentColor" stroke-width="1.6" />
    `;
  } else if (key.includes('audio') || key.includes('sound') || key.includes('synth')) {
    paths = `
      <path d="M4 12h3l2-5 3 10 3-8 2 3h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
    `;
  } else if (key.includes('ts') || key.includes('typescript') || key.includes('javascript')) {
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
    mail: `<rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.8" /><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,
    spark: `<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />`,
    filter: `<path d="M4 6h16l-6 7v5l-4 2v-7L4 6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />`,
    reset: `<path d="M4 12a8 8 0 102.3-5.6L4 8.7M4 4v4.7h4.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />`,
    'chevron-left': `<path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
    'chevron-right': `<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
  };

  return `
    <svg class="${escapeXml(className)}" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      ${icons[name]}
    </svg>
  `.trim();
}

/**
 * Generates deterministic, rich multi-layer SVG visuals for project cards and
 * modal gallery frames.
 */
export function createProjectArtworkSvg(
  projectId: string,
  category: string,
  variant: ArtworkVariant = 'thumb',
  seedOffset = 0
): string {
  const seed = hashString(`${projectId}:${category}:${variant}`) + seedOffset * 131;
  const uid = `dh-art-${seed.toString(36)}`;
  const normalizedCat = category.toLowerCase();

  const frameLabel =
    variant === 'frame-0'
      ? 'PASS 01 // SCENE GRAPH'
      : variant === 'frame-1'
        ? 'PASS 02 // RUNTIME PIPELINE'
        : variant === 'frame-2'
          ? 'PASS 03 // TELEMETRY'
          : `${category.toUpperCase()} // MODULE`;

  const gridLines: string[] = [];
  for (let x = 32; x <= 448; x += 32) {
    gridLines.push(
      `<line x1="${x}" y1="24" x2="${x}" y2="256" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`
    );
  }
  for (let y = 24; y <= 256; y += 32) {
    gridLines.push(
      `<line x1="24" y1="${y}" x2="456" y2="${y}" stroke="var(--color-background-ice)" stroke-opacity="0.08" stroke-width="1" />`
    );
  }

  let centerPiece = '';

  if (normalizedCat.includes('webgl') || normalizedCat.includes('3d') || normalizedCat.includes('shader')) {
    const waveOffset = (seed % 18) - 9;
    const wavePaths: string[] = [];
    for (let row = 0; row < 5; row += 1) {
      const baseY = 148 + row * 14;
      const amp = 16 + (row % 3) * 6;
      const d = `M 56 ${baseY} Q 148 ${baseY - amp + waveOffset} 240 ${baseY} T 424 ${baseY - waveOffset}`;
      const op = (0.28 + row * 0.14).toFixed(2);
      wavePaths.push(
        `<path d="${d}" stroke="var(--color-accent-cyan)" stroke-opacity="${op}" stroke-width="1.8" fill="none" />`
      );
    }

    const cx = variant === 'frame-1' ? 210 : variant === 'frame-2' ? 270 : 240;
    centerPiece = `
      <circle cx="${cx}" cy="116" r="68" fill="url(#${uid}-glow)" />
      ${wavePaths.join('')}
      <polygon points="${cx},54 ${cx + 58},88 ${cx + 58},154 ${cx},188 ${cx - 58},154 ${cx - 58},88" fill="var(--color-background-navy)" fill-opacity="0.6" stroke="var(--color-background-mist)" stroke-opacity="0.75" stroke-width="1.6" />
      <polyline points="${cx - 58},88 ${cx},122 ${cx + 58},88" stroke="var(--color-accent-cyan)" stroke-width="1.6" />
      <line x1="${cx}" y1="122" x2="${cx}" y2="188" stroke="var(--color-accent-cyan)" stroke-width="1.6" />
      <ellipse cx="${cx}" cy="120" rx="88" ry="26" transform="rotate(-16 ${cx} 120)" stroke="var(--color-accent-blue)" stroke-opacity="0.75" stroke-width="1.4" stroke-dasharray="4 4" />
      <circle cx="${cx + 76}" cy="96" r="4.5" fill="var(--color-accent-cyan)" />
      <circle cx="${cx - 72}" cy="144" r="4" fill="var(--color-accent-green)" />
    `;
  } else if (normalizedCat.includes('node') || normalizedCat.includes('system') || normalizedCat.includes('backend')) {
    const nodes = [
      { x: 108, y: 98, r: 16, label: 'INGEST' },
      { x: 240, y: 76, r: 22, label: 'BROKER' },
      { x: 372, y: 104, r: 16, label: 'WORKER' },
      { x: 164, y: 178, r: 15, label: 'CACHE' },
      { x: 318, y: 180, r: 18, label: 'STREAM' },
    ];
    const shift = variant === 'frame-1' ? 10 : variant === 'frame-2' ? -10 : 0;

    centerPiece = `
      <path d="M108 ${98 + shift} C164 68 186 72 240 76" stroke="var(--color-accent-cyan)" stroke-width="2" />
      <path d="M240 76 C296 72 328 84 372 ${104 - shift}" stroke="var(--color-accent-blue)" stroke-width="2" />
      <path d="M108 ${98 + shift} L164 178 L318 180 L372 ${104 - shift}" stroke="var(--color-background-mist)" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="5 4" />
      <path d="M240 76 L164 178 M240 76 L318 180" stroke="var(--color-accent-green)" stroke-opacity="0.7" stroke-width="1.6" />
      ${nodes
        .map(
          (n, idx) => `
        <circle cx="${n.x}" cy="${n.y + (idx === 0 ? shift : idx === 2 ? -shift : 0)}" r="${n.r + 8}" fill="var(--color-accent-blue)" fill-opacity="0.16" />
        <circle cx="${n.x}" cy="${n.y + (idx === 0 ? shift : idx === 2 ? -shift : 0)}" r="${n.r}" fill="var(--color-background-navy)" stroke="${idx === 1 ? 'var(--color-accent-cyan)' : 'var(--color-background-mist)'}" stroke-width="1.8" />
        <circle cx="${n.x}" cy="${n.y + (idx === 0 ? shift : idx === 2 ? -shift : 0)}" r="4" fill="${idx === 4 ? 'var(--color-accent-green)' : 'var(--color-accent-cyan)'}" />
      `
        )
        .join('')}
      <rect x="64" y="210" width="352" height="22" rx="11" fill="var(--color-background-navy)" fill-opacity="0.75" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      ${Array.from({ length: 14 }, (_, i) => {
        const h = 6 + ((seed + i * 7) % 10);
        return `<rect x="${84 + i * 22}" y="${224 - h}" width="10" height="${h}" rx="3" fill="${i % 3 === 0 ? 'var(--color-accent-green)' : 'var(--color-accent-cyan)'}" fill-opacity="0.85" />`;
      }).join('')}
    `;
  } else {
    // Interactive / Audio / Creative Systems
    const barCount = 18;
    const bars = Array.from({ length: barCount }, (_, i) => {
      const h = 24 + ((seed + i * 19 + (variant === 'frame-1' ? 17 : 0)) % 72);
      const x = 72 + i * 19;
      const y = 166 - h;
      const color =
        i % 4 === 0
          ? 'var(--color-accent-green)'
          : i % 2 === 0
            ? 'var(--color-accent-cyan)'
            : 'var(--color-accent-blue)';
      return `<rect x="${x}" y="${y}" width="10" height="${h}" rx="5" fill="${color}" fill-opacity="0.82" />`;
    }).join('');

    centerPiece = `
      <circle cx="240" cy="132" r="76" fill="url(#${uid}-glow)" />
      ${bars}
      <path d="M56 146 C116 62 178 214 240 124 C302 34 364 196 424 114" stroke="var(--color-background-mist)" stroke-width="2.2" fill="none" />
      <path d="M56 164 C116 96 178 228 240 144 C302 68 364 206 424 134" stroke="var(--color-accent-cyan)" stroke-opacity="0.7" stroke-width="1.5" fill="none" />
      <circle cx="240" cy="124" r="7" fill="var(--color-background-mist)" stroke="var(--color-accent-blue)" stroke-width="3" />
      <circle cx="148" cy="136" r="4.5" fill="var(--color-accent-green)" />
      <circle cx="332" cy="112" r="4.5" fill="var(--color-accent-cyan)" />
    `;
  }

  return `
    <svg class="project-art__svg" viewBox="0 0 480 280" width="480" height="280" fill="none" role="img" aria-label="${escapeXml(projectId)} ${escapeXml(category)} visual preview">
      <defs>
        <linearGradient id="${uid}-bg" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--color-background-navy)" />
          <stop offset="58%" stop-color="var(--color-hologram-bottom)" />
          <stop offset="100%" stop-color="var(--color-background-slate)" />
        </linearGradient>
        <radialGradient id="${uid}-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--color-accent-cyan)" stop-opacity="0.42" />
          <stop offset="100%" stop-color="var(--color-background-navy)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="280" rx="12" fill="url(#${uid}-bg)" />
      ${gridLines.join('')}
      <!-- Reticle corners -->
      <path d="M22 38V22h16M442 22h16v16M22 242v16h16M442 258h16v-16" stroke="var(--color-accent-cyan)" stroke-opacity="0.6" stroke-width="1.5" />
      ${centerPiece}
      <!-- Top HUD bar -->
      <rect x="26" y="20" width="212" height="24" rx="12" fill="var(--color-background-navy)" fill-opacity="0.78" stroke="var(--color-background-ice)" stroke-opacity="0.22" />
      <circle cx="40" cy="32" r="3.5" fill="var(--color-accent-green)" />
      <text x="51" y="36" fill="var(--color-background-mist)" font-family="var(--font-mono)" font-size="10.5" letter-spacing="0.06em">${escapeXml(frameLabel)}</text>
      <text x="450" y="36" text-anchor="end" fill="var(--color-background-ice)" fill-opacity="0.78" font-family="var(--font-mono)" font-size="10.5">DH // 0${(seed % 9) + 1}</text>
    </svg>
  `.trim();
}
