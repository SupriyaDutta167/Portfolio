/**
 * Portfolio Data Model & Content Registry
 * Owner: David Heckhoff — Web Developer (WebGL & Node.js)
 * Bilingual support: EN / DE
 * Note: All color/theme references strictly use CSS custom properties from src/styles/tokens.css.
 */

export type Locale = 'en' | 'de';

export interface LocalizedText {
  en: string;
  de: string;
}

export interface LocalizedList {
  en: string[];
  de: string[];
}

/**
 * Palette tokens strictly matching src/styles/tokens.css
 */
export type PaletteToken =
  | '--color-background-navy'
  | '--color-background-slate'
  | '--color-background-ice'
  | '--color-background-cream'
  | '--color-background-mist'
  | '--color-surface-sand'
  | '--color-surface-beige'
  | '--color-text-ink'
  | '--color-text-indigo'
  | '--color-text-cobalt'
  | '--color-hologram-bottom'
  | '--color-text-royal'
  | '--color-text-slate'
  | '--color-text-umber'
  | '--color-text-muted'
  | '--color-text-gray'
  | '--color-text-sage'
  | '--color-accent-blue'
  | '--color-accent-cyan'
  | '--color-accent-green';

export type SurfaceToken =
  | '--color-bg-hero'
  | '--color-bg-elevated-dark'
  | '--color-bg-primary'
  | '--color-bg-secondary'
  | '--color-bg-tertiary'
  | '--color-surface-primary'
  | '--color-surface-secondary'
  | '--color-surface-tinted'
  | '--color-surface-hologram';

/* ============================================================================
   Site Metadata & Localization Toggle
   ============================================================================ */

export interface LanguageOption {
  code: Locale;
  shortLabel: 'EN' | 'DE';
  label: string;
  ariaLabel: string;
}

export interface SiteMeta {
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: LocalizedText;
  availabilityBadge: LocalizedText;
  email: string;
  location: LocalizedText;
  languageToggle: Record<Locale, LanguageOption>;
  copyright: LocalizedText;
}

export const SITE_META: SiteMeta = {
  title: 'David Heckhoff - Web Developer (WebGL & Node.js)',
  shortTitle: 'David Heckhoff',
  subtitle: 'Web Developer (WebGL & Node.js)',
  tagline: {
    en: 'Crafting tactile 3D web experiences, custom GLSL shaders, and resilient Node.js architectures.',
    de: 'Taktile 3D-Web-Erlebnisse, maßgeschneiderte GLSL-Shader und resiliente Node.js-Architekturen.',
  },
  availabilityBadge: {
    en: 'Available for select Q4 projects',
    de: 'Verfügbar für ausgewählte Q4-Projekte',
  },
  email: 'david.heckhoff@gmail.com',
  location: {
    en: 'Germany · Remote Worldwide',
    de: 'Deutschland · Weltweit Remote',
  },
  languageToggle: {
    en: {
      code: 'en',
      shortLabel: 'EN',
      label: 'English',
      ariaLabel: 'Switch language to English',
    },
    de: {
      code: 'de',
      shortLabel: 'DE',
      label: 'Deutsch',
      ariaLabel: 'Sprache auf Deutsch umstellen',
    },
  },
  copyright: {
    en: '© 2026 David Heckhoff. Crafted with Three.js, TypeScript & GLSL.',
    de: '© 2026 David Heckhoff. Entwickelt mit Three.js, TypeScript & GLSL.',
  },
};

/* ============================================================================
   Navigation Links
   ============================================================================ */

export type NavSectionId = 'home' | 'about' | 'projects' | 'lab' | 'contact';

export interface NavLink {
  id: NavSectionId;
  href: `#${NavSectionId}`;
  label: LocalizedText;
  indexCode: string;
}

export const NAV_LINKS: NavLink[] = [
  {
    id: 'home',
    href: '#home',
    label: { en: 'Home', de: 'Start' },
    indexCode: '01',
  },
  {
    id: 'about',
    href: '#about',
    label: { en: 'About', de: 'Über mich' },
    indexCode: '02',
  },
  {
    id: 'projects',
    href: '#projects',
    label: { en: 'Projects', de: 'Projekte' },
    indexCode: '03',
  },
  {
    id: 'lab',
    href: '#lab',
    label: { en: 'Lab', de: 'Labor' },
    indexCode: '04',
  },
  {
    id: 'contact',
    href: '#contact',
    label: { en: 'Contact', de: 'Kontakt' },
    indexCode: '05',
  },
];

/* ============================================================================
   Hero Section Data
   ============================================================================ */

export interface HeroCta {
  id: string;
  label: LocalizedText;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface HeroData {
  eyebrow: string;
  headline: string;
  subheadline: LocalizedText;
  primaryCta: HeroCta;
  secondaryCta: HeroCta;
  telemetryReadout: string;
  scrollHint: LocalizedText;
}

export const HERO_DATA: HeroData = {
  eyebrow: 'WEBGL & NODE.JS DEVELOPER',
  headline: 'David Heckhoff',
  subheadline: {
    en: 'Independent creative technologist building interactive 3D worlds, real-time GLSL shader pipelines, and low-latency Node.js services.',
    de: 'Unabhängiger Creative Technologist für interaktive 3D-Welten, Echtzeit-GLSL-Shader-Pipelines und latenzarme Node.js-Services.',
  },
  primaryCta: {
    id: 'hero-explore-work',
    label: {
      en: 'Explore selected work',
      de: 'Ausgewählte Projekte ansehen',
    },
    href: '#projects',
    variant: 'primary',
  },
  secondaryCta: {
    id: 'hero-get-in-touch',
    label: {
      en: 'Get in touch',
      de: 'Kontakt aufnehmen',
    },
    href: '#contact',
    variant: 'secondary',
  },
  telemetryReadout: 'Three.js · GLSL · Node.js · TypeScript',
  scrollHint: {
    en: 'Scroll to inspect the interactive scene',
    de: 'Scrollen, um die interaktive Szene zu erkunden',
  },
};

/* ============================================================================
   About Section & Skill Groups
   ============================================================================ */

export interface AboutStat {
  id: string;
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
  accentToken: PaletteToken;
}

export type SkillIconKey = 'webgl' | 'nodejs' | 'motion';

export type ProficiencyLevel = 'Core' | 'Specialist' | 'Production';

export interface SkillTag {
  name: string;
  proficiency: ProficiencyLevel;
}

export interface SkillGroup {
  id: 'frontend-webgl' | 'backend-nodejs' | 'motion-tooling';
  title: LocalizedText;
  subtitle: LocalizedText;
  iconKey: SkillIconKey;
  accentToken: PaletteToken;
  skills: SkillTag[];
}

export interface AboutData {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  bio: LocalizedList;
  stats: AboutStat[];
  skillGroups: SkillGroup[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-webgl',
    title: {
      en: 'Frontend & WebGL',
      de: 'Frontend & WebGL',
    },
    subtitle: {
      en: 'Real-time rendering & GPU pipelines',
      de: 'Echtzeit-Rendering & GPU-Pipelines',
    },
    iconKey: 'webgl',
    accentToken: '--color-accent-blue',
    skills: [
      { name: 'Three.js', proficiency: 'Specialist' },
      { name: 'GLSL / WebGL2', proficiency: 'Specialist' },
      { name: 'TypeScript', proficiency: 'Core' },
      { name: 'HTML5 Canvas', proficiency: 'Core' },
      { name: 'Post-Processing FBOs', proficiency: 'Specialist' },
      { name: 'Procedural Geometry', proficiency: 'Production' },
    ],
  },
  {
    id: 'backend-nodejs',
    title: {
      en: 'Backend & Node.js',
      de: 'Backend & Node.js',
    },
    subtitle: {
      en: 'Event-driven systems & real-time telemetry',
      de: 'Event-basierte Systeme & Echtzeit-Telemetrie',
    },
    iconKey: 'nodejs',
    accentToken: '--color-accent-green',
    skills: [
      { name: 'Node.js Cluster & Streams', proficiency: 'Core' },
      { name: 'WebSockets / Binary Frames', proficiency: 'Specialist' },
      { name: 'Distributed Telemetry', proficiency: 'Production' },
      { name: 'REST & GraphQL APIs', proficiency: 'Core' },
      { name: 'Redis Pub/Sub', proficiency: 'Production' },
      { name: 'Edge Workers & Docker', proficiency: 'Production' },
    ],
  },
  {
    id: 'motion-tooling',
    title: {
      en: 'Motion & Tooling',
      de: 'Motion & Tooling',
    },
    subtitle: {
      en: 'Tactile feel, audio & performance engineering',
      de: 'Taktile Dynamik, Audio & Performance-Engineering',
    },
    iconKey: 'motion',
    accentToken: '--color-accent-cyan',
    skills: [
      { name: 'Spring & Arcade Physics', proficiency: 'Specialist' },
      { name: 'Smooth Scroll Choreography', proficiency: 'Core' },
      { name: 'WebAudio Synthesis', proficiency: 'Production' },
      { name: 'Vite & Custom GLSL Loaders', proficiency: 'Core' },
      { name: 'GPU Frame Profiling', proficiency: 'Specialist' },
      { name: 'Accessible Motion Fallbacks', proficiency: 'Core' },
    ],
  },
];

export const ABOUT_DATA: AboutData = {
  eyebrow: {
    en: 'ABOUT & CAPABILITIES',
    de: 'ÜBER MICH & KOMPETENZEN',
  },
  heading: {
    en: 'Bridging custom GPU shaders with resilient Node.js systems.',
    de: 'Maßgeschneiderte GPU-Shader treffen auf resiliente Node.js-Systeme.',
  },
  bio: {
    en: [
      'I am David Heckhoff, a Germany-based web developer focused on interactive WebGL experiences, real-time graphics, and high-throughput Node.js architectures. My work combines deterministic engineering with tactile visual craft so complex scenes feel effortless at 60 FPS.',
      'Across client commissions and experimental web products, I design custom Three.js render pipelines, write GLSL vertex and fragment shaders from scratch, and build playful 2D/3D canvas worlds inspired by retro hardware and modern spatial interfaces.',
      'On the server side, I architect event-driven Node.js services, WebSocket telemetry meshes, and automated build tooling that keep initial payloads lean, accessible, and fast across desktop and mobile devices.',
    ],
    de: [
      'Ich bin David Heckhoff, Webentwickler aus Deutschland mit Fokus auf interaktive WebGL-Erlebnisse, Echtzeit-Grafik und leistungsfähige Node.js-Architekturen. Meine Arbeit verbindet präzises Engineering mit taktilem Design, sodass komplexe Szenen flüssig mit 60 FPS laufen.',
      'Für Kundenprojekte und experimentelle Web-Produkte entwickle ich eigene Three.js-Render-Pipelines, schreibe GLSL-Vertex- und Fragment-Shader von Grund auf und gestalte interaktive 2D/3D-Canvas-Welten zwischen Retro-Hardware und modernen Raum-Interfaces.',
      'Auf Serverseite konzipiere ich event-basierte Node.js-Dienste, WebSocket-Telemetrie-Systeme und schlanke Build-Workflows, die schnelle Ladezeiten und Barrierefreiheit auf Desktop und Mobilgeräten sicherstellen.',
    ],
  },
  stats: [
    {
      id: 'years-experience',
      value: '8+',
      label: {
        en: 'Years of experience',
        de: 'Jahre Erfahrung',
      },
      detail: {
        en: 'Shipping production WebGL, TypeScript & Node.js',
        de: 'Produktiv in WebGL, TypeScript & Node.js',
      },
      accentToken: '--color-accent-blue',
    },
    {
      id: 'webgl-experiences',
      value: '35+',
      label: {
        en: 'WebGL experiences',
        de: 'WebGL-Erlebnisse',
      },
      detail: {
        en: 'Custom 3D scenes, hologram shaders & 2D engines',
        de: 'Eigene 3D-Szenen, Hologramm-Shader & 2D-Engines',
      },
      accentToken: '--color-accent-cyan',
    },
    {
      id: 'awards-mentions',
      value: '12',
      label: {
        en: 'Awards & mentions',
        de: 'Auszeichnungen',
      },
      detail: {
        en: 'Awwwards, FWA & creative dev features',
        de: 'Awwwards, FWA & Creative-Dev-Features',
      },
      accentToken: '--color-hologram-bottom',
    },
    {
      id: 'open-source',
      value: '24',
      label: {
        en: 'Open source tools',
        de: 'Open-Source-Tools',
      },
      detail: {
        en: 'GLSL modules, Node.js workers & canvas kits',
        de: 'GLSL-Module, Node.js-Worker & Canvas-Kits',
      },
      accentToken: '--color-accent-green',
    },
  ],
  skillGroups: SKILL_GROUPS,
};

/* ============================================================================
   Projects / Case Studies
   ============================================================================ */

export type ProjectCategory = 'WebGL' | 'Node.js' | 'Interactive';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export type ProjectVisualPattern =
  | 'hologram-mesh'
  | 'shader-grid'
  | 'telemetry-nodes'
  | 'arcade-physics'
  | 'audio-spectrum'
  | 'kinetic-wave';

export type GalleryFrameVariant =
  | 'render'
  | 'wireframe'
  | 'telemetry'
  | 'architecture';

export interface ProjectGalleryFrame {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  variant: GalleryFrameVariant;
  aspectRatio: '16/10' | '4/3';
  highlightMetric: string;
  primaryToken: PaletteToken;
  secondaryToken: PaletteToken;
}

export interface ProjectVisualTheme {
  pattern: ProjectVisualPattern;
  primaryToken: PaletteToken;
  secondaryToken: PaletteToken;
  surfaceToken: SurfaceToken;
  thumbnailAlt: LocalizedText;
  svgViewBox: '0 0 640 400';
  gallery: ProjectGalleryFrame[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  indexCode: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  metrics: ProjectMetric[];
  stack: string[];
  accentToken: PaletteToken;
  liveUrl: string;
  repoUrl: string;
  visualTheme: ProjectVisualTheme;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'hologram-portfolio-engine',
    slug: 'hologram-portfolio-engine',
    indexCode: '01',
    title: 'Hologram Portfolio Engine',
    category: 'WebGL',
    year: '2025',
    role: {
      en: 'Lead Creative Developer',
      de: 'Lead Creative Developer',
    },
    summary: {
      en: 'Bespoke Three.js portfolio architecture featuring a dual-monitor isometric desk scene, Fresnel hologram projection, and embedded 2D canvas minigame.',
      de: 'Maßgeschneiderte Three.js-Portfolio-Architektur mit isometrischer Dual-Monitor-Szene, Fresnel-Hologramm-Projektion und integriertem 2D-Canvas-Minispiel.',
    },
    challenge: {
      en: 'Render crisp interactive 3D geometry, animated scanline holograms, and dynamic camera splines inside a lightweight bundle that boots quickly on integrated GPUs.',
      de: 'Gestochen scharfe 3D-Geometrie, animierte Scanline-Hologramme und dynamische Kamerafahrten in einem schlanken Bundle für integrierte GPUs darzustellen.',
    },
    solution: {
      en: 'Engineered custom GLSL Fresnel and chromatic-drift fragment shaders, instanced screen planes, adaptive device-pixel-ratio throttling, and clean disposal lifecycles.',
      de: 'Entwicklung eigener GLSL-Fresnel- und Scanline-Shader, instanziierter Display-Ebenen, adaptiver DPR-Skalierung und sauberer Speicherbereinigung.',
    },
    metrics: [
      { label: { en: 'Frame rate', de: 'Bildrate' }, value: '60 FPS' },
      { label: { en: 'Largest paint', de: 'Ladezeit (LCP)' }, value: '< 1.2s' },
      { label: { en: 'Draw calls', de: 'Draw Calls' }, value: '18' },
    ],
    stack: ['Three.js', 'GLSL', 'TypeScript', 'Vite', 'Post-Processing'],
    accentToken: '--color-accent-blue',
    liveUrl: 'https://david-hckh.com/#hologram-engine',
    repoUrl: 'https://github.com/david-hckh/hologram-portfolio-engine',
    visualTheme: {
      pattern: 'hologram-mesh',
      primaryToken: '--color-accent-blue',
      secondaryToken: '--color-hologram-bottom',
      surfaceToken: '--color-bg-hero',
      thumbnailAlt: {
        en: 'Isometric hologram mesh projection over deep navy WebGL viewport',
        de: 'Isometrische Hologramm-Projektion auf tiefblauem WebGL-Viewport',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'hpe-frame-1',
          title: { en: 'Fresnel Hologram Pass', de: 'Fresnel-Hologramm-Pass' },
          caption: {
            en: 'Rim-lit volumetric shader with animated horizontal scanline modulation.',
            de: 'Randbeleuchteter volumetrischer Shader mit animierter Scanline-Modulation.',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: '0.42ms GPU pass',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-hologram-bottom',
        },
        {
          id: 'hpe-frame-2',
          title: { en: 'Camera Spline Rig', de: 'Kamera-Spline-Rig' },
          caption: {
            en: 'Scroll-synchronized Catmull-Rom orbit rig with damped pointer parallax.',
            de: 'Scroll-synchronisiertes Catmull-Rom-Rig mit gedämpfter Maus-Parallaxe.',
          },
          variant: 'wireframe',
          aspectRatio: '16/10',
          highlightMetric: '18 draw calls',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-background-navy',
        },
        {
          id: 'hpe-frame-3',
          title: { en: 'Frame Budget Telemetry', de: 'Frame-Budget-Telemetrie' },
          caption: {
            en: 'Adaptive DPR controller holding steady 60 FPS across desktop and mobile.',
            de: 'Adaptiver DPR-Controller für konstante 60 FPS auf Desktop und Mobile.',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: '60 FPS locked',
          primaryToken: '--color-accent-green',
          secondaryToken: '--color-background-slate',
        },
      ],
    },
  },
  {
    id: 'realtime-shader-lab',
    slug: 'realtime-shader-lab',
    indexCode: '02',
    title: 'Realtime Shader Lab',
    category: 'WebGL',
    year: '2025',
    role: {
      en: 'Graphics & Shader Engineer',
      de: 'Grafik- & Shader-Entwickler',
    },
    summary: {
      en: 'Interactive WebGL2 multipass shader workbench with live uniform scrubbing, ping-pong framebuffer feedback, and GPU timing probes.',
      de: 'Interaktive WebGL2-Multipass-Shader-Workbench mit Live-Uniform-Steuerung, Ping-Pong-Framebuffern und GPU-Timing-Probes.',
    },
    challenge: {
      en: 'Prevent shader compilation stalls while iterating on complex signed-distance-field (SDF) raymarching and reaction-diffusion passes in the browser.',
      de: 'Vermeidung von Shader-Kompilierungs-Rucklern bei komplexen SDF-Raymarching- und Reaction-Diffusion-Passes im Browser.',
    },
    solution: {
      en: 'Built an asynchronous program linker using KHR_parallel_shader_compile, typed uniform bindings, and double-buffered floating-point textures.',
      de: 'Entwicklung eines asynchronen Shader-Linkers mit KHR_parallel_shader_compile, typisierten Uniforms und Float-Texturen.',
    },
    metrics: [
      { label: { en: 'Shader passes', de: 'Shader-Passes' }, value: '6 FBOs' },
      { label: { en: 'Frame time', de: 'Frame-Zeit' }, value: '4.8ms' },
      { label: { en: 'Compile stall', de: 'Compile-Verzögerung' }, value: '0ms' },
    ],
    stack: ['WebGL2', 'GLSL ES 3.0', 'TypeScript', 'SDF Raymarching', 'FBOs'],
    accentToken: '--color-accent-cyan',
    liveUrl: 'https://david-hckh.com/#shader-lab',
    repoUrl: 'https://github.com/david-hckh/realtime-shader-lab',
    visualTheme: {
      pattern: 'shader-grid',
      primaryToken: '--color-accent-cyan',
      secondaryToken: '--color-accent-blue',
      surfaceToken: '--color-bg-elevated-dark',
      thumbnailAlt: {
        en: 'WebGL2 simplex noise wave lattice rendered with cyan contour lines',
        de: 'WebGL2-Simplex-Noise-Wellenfeld mit cyanfarbenen Konturlinien',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'rsl-frame-1',
          title: { en: 'Ping-Pong FBO Feedback', de: 'Ping-Pong-FBO-Feedback' },
          caption: {
            en: 'Half-float texture advection pipeline running reaction-diffusion steps.',
            de: 'Half-Float-Textur-Pipeline für kontinuierliche Reaction-Diffusion-Schritte.',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: 'RGBA16F buffer',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-hologram-bottom',
        },
        {
          id: 'rsl-frame-2',
          title: { en: 'SDF Raymarch Lattice', de: 'SDF-Raymarch-Gitter' },
          caption: {
            en: 'Analytic surface normals and soft ambient occlusion in 48 march steps.',
            de: 'Analytische Oberflächennormalen und weiche Ambient Occlusion in 48 Schritten.',
          },
          variant: 'wireframe',
          aspectRatio: '16/10',
          highlightMetric: '48 march steps',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-background-slate',
        },
        {
          id: 'rsl-frame-3',
          title: { en: 'Uniform Telemetry Graph', de: 'Uniform-Telemetrie-Graph' },
          caption: {
            en: 'Real-time GPU timer query readout paired with live uniform sliders.',
            de: 'Echtzeit-GPU-Timer-Auswertung gekoppelt mit interaktiven Uniform-Reglern.',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: '4.8ms frame',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-background-navy',
        },
      ],
    },
  },
  {
    id: 'nodeflow-distributed-telemetry',
    slug: 'nodeflow-distributed-telemetry',
    indexCode: '03',
    title: 'NodeFlow Distributed Telemetry',
    category: 'Node.js',
    year: '2024',
    role: {
      en: 'Principal Backend Architect',
      de: 'Principal Backend Architect',
    },
    summary: {
      en: 'Clustered Node.js WebSocket ingestion engine streaming high-frequency render diagnostics and worker health metrics to live browser dashboards.',
      de: 'Geclusterte Node.js-WebSocket-Ingestion-Engine für hochfrequente Render-Diagnosen und Worker-Metriken in Echtzeit-Dashboards.',
    },
    challenge: {
      en: 'Sustain tens of thousands of concurrent telemetry sockets without event-loop saturation or garbage-collection spikes during burst traffic.',
      de: 'Zehntausende parallele Telemetrie-Sockets ohne Event-Loop-Blockaden oder GC-Spitzen bei Lastspitzen betreiben.',
    },
    solution: {
      en: 'Implemented multi-process Node.js cluster workers, compact binary ArrayBuffer frames, ring-buffer batching, and Redis Pub/Sub fan-out with strict backpressure.',
      de: 'Implementierung von Multi-Prozess-Node.js-Workern, kompakten Binär-Frames, Ring-Buffer-Batching und Redis Pub/Sub mit Backpressure-Kontrolle.',
    },
    metrics: [
      { label: { en: 'Active sockets', de: 'Aktive Sockets' }, value: '45k+' },
      { label: { en: 'P99 latency', de: 'P99-Latenz' }, value: '< 14ms' },
      { label: { en: 'Event loop lag', de: 'Event-Loop-Lag' }, value: '1.1ms' },
    ],
    stack: ['Node.js', 'WebSockets', 'Cluster API', 'TypeScript', 'Redis'],
    accentToken: '--color-accent-green',
    liveUrl: 'https://david-hckh.com/#nodeflow',
    repoUrl: 'https://github.com/david-hckh/nodeflow-telemetry',
    visualTheme: {
      pattern: 'telemetry-nodes',
      primaryToken: '--color-accent-green',
      secondaryToken: '--color-accent-cyan',
      surfaceToken: '--color-bg-hero',
      thumbnailAlt: {
        en: 'Distributed Node.js worker cluster graph with green telemetry pulse routes',
        de: 'Verteiltes Node.js-Worker-Cluster-Diagramm mit grünen Telemetrie-Routen',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'nf-frame-1',
          title: { en: 'Cluster Mesh Topology', de: 'Cluster-Mesh-Topologie' },
          caption: {
            en: 'Primary coordinator routing socket shards across 8 worker isolates.',
            de: 'Primärer Koordinator verteilt Socket-Shards über 8 Worker-Prozesse.',
          },
          variant: 'architecture',
          aspectRatio: '16/10',
          highlightMetric: '8 worker cores',
          primaryToken: '--color-accent-green',
          secondaryToken: '--color-background-navy',
        },
        {
          id: 'nf-frame-2',
          title: { en: 'Binary Frame Packing', de: 'Binär-Frame-Packing' },
          caption: {
            en: 'Zero-allocation DataView serializer cutting payload overhead by 68%.',
            de: 'Allokationsfreier DataView-Serializer reduziert Payload-Overhead um 68%.',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: '-68% payload',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-background-slate',
        },
        {
          id: 'nf-frame-3',
          title: { en: 'Backpressure Circuit', de: 'Backpressure-Schutz' },
          caption: {
            en: 'Adaptive drop-oldest ring buffer protecting slow mobile clients.',
            de: 'Adaptiver Ring-Buffer schützt langsame Mobil-Clients vor Überlastung.',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: '< 14ms P99',
          primaryToken: '--color-accent-green',
          secondaryToken: '--color-accent-blue',
        },
      ],
    },
  },
  {
    id: 'arcade-canvas-engine',
    slug: 'arcade-canvas-engine',
    indexCode: '04',
    title: '2D Arcade Canvas Engine',
    category: 'Interactive',
    year: '2024',
    role: {
      en: 'Engine & Physics Developer',
      de: 'Engine- & Physik-Entwickler',
    },
    summary: {
      en: 'Tactile HTML5 2D canvas game engine built to live directly inside a virtual CRT monitor in WebGL, complete with fixed-timestep physics and procedural audio.',
      de: 'Taktile HTML5-2D-Canvas-Game-Engine für einen virtuellen CRT-Monitor in WebGL, inklusive Fixed-Timestep-Physik und prozeduralem Audio.',
    },
    challenge: {
      en: 'Keep collision resolution deterministic across 60 Hz and 120 Hz displays while streaming the 2D canvas cleanly as a dynamic Three.js CanvasTexture.',
      de: 'Deterministische Kollisionsberechnung auf 60-Hz- und 120-Hz-Displays bei gleichzeitiger Übergabe als Three.js-CanvasTexture.',
    },
    solution: {
      en: 'Decoupled simulation via an accumulator loop, implemented a spatial hash broad-phase grid, and synthesized retro sound effects using WebAudio oscillators.',
      de: 'Entkoppelte Simulation per Akkumulator-Loop, Spatial-Hash-Kollisionsgitter und Retro-Soundeffekte über WebAudio-Oszillatoren.',
    },
    metrics: [
      { label: { en: 'Simulation tick', de: 'Simulations-Tick' }, value: '120 Hz' },
      { label: { en: 'Audio footprint', de: 'Audio-Größe' }, value: '0 KB' },
      { label: { en: 'Input latency', de: 'Eingabe-Latenz' }, value: '< 8ms' },
    ],
    stack: ['HTML5 Canvas', 'TypeScript', 'Rigid Physics', 'WebAudio', 'CanvasTexture'],
    accentToken: '--color-hologram-bottom',
    liveUrl: 'https://david-hckh.com/#arcade-engine',
    repoUrl: 'https://github.com/david-hckh/arcade-canvas-engine',
    visualTheme: {
      pattern: 'arcade-physics',
      primaryToken: '--color-hologram-bottom',
      secondaryToken: '--color-accent-blue',
      surfaceToken: '--color-surface-primary',
      thumbnailAlt: {
        en: 'Retro vector arcade canvas grid with physics collision trajectories',
        de: 'Retro-Vektor-Arcade-Canvas-Raster mit Physik-Kollisionsbahnen',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'ace-frame-1',
          title: { en: 'CRT Canvas Surface', de: 'CRT-Canvas-Oberfläche' },
          caption: {
            en: 'Pixel-crisp vector sprite renderer mapped onto curved WebGL monitor glass.',
            de: 'Pixelscharfer Vektor-Renderer projiziert auf gewölbtes WebGL-Monitor-Glas.',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: '120 Hz tick',
          primaryToken: '--color-hologram-bottom',
          secondaryToken: '--color-accent-blue',
        },
        {
          id: 'ace-frame-2',
          title: { en: 'Spatial Hash Grid', de: 'Spatial-Hash-Gitter' },
          caption: {
            en: 'O(1) cell lookup eliminating quadratic collision checks for 200+ entities.',
            de: 'O(1)-Zellensuche eliminiert quadratische Kollisionsprüfungen ab 200 Entitäten.',
          },
          variant: 'wireframe',
          aspectRatio: '16/10',
          highlightMetric: '0.18ms physics',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-text-indigo',
        },
        {
          id: 'ace-frame-3',
          title: { en: 'WebAudio Synth Patch', de: 'WebAudio-Synth-Patch' },
          caption: {
            en: 'Zero-asset square and noise envelopes triggered directly by impact impulses.',
            de: 'Asset-freie Rechteck- und Rausch-Hüllkurven direkt durch Kollisionen ausgelöst.',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: '0 KB audio assets',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-background-navy',
        },
      ],
    },
  },
  {
    id: 'spatial-audio-visualizer',
    slug: 'spatial-audio-visualizer',
    indexCode: '05',
    title: 'Spatial Audio Visualizer',
    category: 'WebGL',
    year: '2024',
    role: {
      en: 'WebGL & Audio Engineer',
      de: 'WebGL- & Audio-Entwickler',
    },
    summary: {
      en: 'GPU-instanced particle field driven by real-time WebAudio FFT frequency bands and 3D binaural HRTF spatial positioning.',
      de: 'GPU-instanziiertes Partikelfeld gesteuert durch Echtzeit-WebAudio-FFT-Frequenzbänder und räumliche 3D-HRTF-Positionierung.',
    },
    challenge: {
      en: 'Synchronize 65,000 audio-reactive particles with subtle harmonic transients without main-thread array allocations every animation frame.',
      de: 'Synchronisation von 65.000 audioreaktiven Partikeln mit harmonischen Transienten ohne Main-Thread-Allokationen pro Frame.',
    },
    solution: {
      en: 'Packed AnalyserNode FFT bins into a 1D DataTexture sampled directly inside the vertex shader, paired with curl-noise turbulence fields.',
      de: 'Übertragung der AnalyserNode-FFT-Daten in eine 1D-DataTexture direkt für den Vertex-Shader mit Curl-Noise-Turbulenzen.',
    },
    metrics: [
      { label: { en: 'Instanced particles', de: 'Instanziierte Partikel' }, value: '65k' },
      { label: { en: 'FFT resolution', de: 'FFT-Auflösung' }, value: '2048 bin' },
      { label: { en: 'Frame rate', de: 'Bildrate' }, value: '60 FPS' },
    ],
    stack: ['Three.js', 'WebAudio API', 'GLSL', 'DataTexture', 'HRTF 3D'],
    accentToken: '--color-text-cobalt',
    liveUrl: 'https://david-hckh.com/#spatial-audio',
    repoUrl: 'https://github.com/david-hckh/spatial-audio-visualizer',
    visualTheme: {
      pattern: 'audio-spectrum',
      primaryToken: '--color-text-cobalt',
      secondaryToken: '--color-accent-cyan',
      surfaceToken: '--color-bg-hero',
      thumbnailAlt: {
        en: 'Concentric harmonic particle rings pulsing to WebAudio FFT spectrum data',
        de: 'Konzentrische Partikelringe im Takt von WebAudio-FFT-Spektraldaten',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'sav-frame-1',
          title: { en: 'FFT DataTexture Field', de: 'FFT-DataTexture-Feld' },
          caption: {
            en: 'GPU vertex displacement driven by logarithmic sub-bass and transient bands.',
            de: 'GPU-Vertex-Displacement durch logarithmische Sub-Bass- und Transienten-Bänder.',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: '65k instances',
          primaryToken: '--color-text-cobalt',
          secondaryToken: '--color-accent-cyan',
        },
        {
          id: 'sav-frame-2',
          title: { en: 'Binaural Listener Rig', de: 'Binaurales Listener-Rig' },
          caption: {
            en: '3D PannerNode trajectories coupled to camera orientation in real time.',
            de: '3D-PannerNode-Trajektorien in Echtzeit an die Kameraausrichtung gekoppelt.',
          },
          variant: 'architecture',
          aspectRatio: '16/10',
          highlightMetric: 'HRTF spatial',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-background-navy',
        },
        {
          id: 'sav-frame-3',
          title: { en: 'Spectral Envelope Monitor', de: 'Spektral-Hüllkurven-Monitor' },
          caption: {
            en: 'Zero-GC Uint8Array reuse maintaining constant heap footprint.',
            de: 'Allokationsfreie Uint8Array-Wiederverwendung für konstanten Speicherverbrauch.',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: '0 GC spikes',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-background-slate',
        },
      ],
    },
  },
  {
    id: 'kinetic-brand-microsite',
    slug: 'kinetic-brand-microsite',
    indexCode: '06',
    title: 'Kinetic Brand Microsite',
    category: 'Interactive',
    year: '2023',
    role: {
      en: 'Frontend & Motion Lead',
      de: 'Frontend- & Motion-Lead',
    },
    summary: {
      en: 'Editorial product launch microsite combining damped smooth-scroll choreography, GPU-composited kinetic typography, and tactile micro-interactions.',
      de: 'Redaktionelle Produkt-Microsite mit gedämpftem Smooth-Scroll, GPU-kompositierter kinetischer Typografie und taktilen Mikro-Interaktionen.',
    },
    challenge: {
      en: 'Deliver expressive editorial motion and pinned narrative chapters without hijacking native keyboard scrolling or breaking prefers-reduced-motion.',
      de: 'Ausdrucksstarke Motion-Kapitel ohne Verlust der nativen Tastaturnavigation und mit vollem Respekt für prefers-reduced-motion.',
    },
    solution: {
      en: 'Built a native-scroll progress observer using IntersectionObserver + CSS transform-only interpolation, with instant static fallbacks when reduced motion is enabled.',
      de: 'Entwicklung eines nativen Scroll-Progress-Observers mit Transform-Interpolation und automatischem Reduced-Motion-Fallback.',
    },
    metrics: [
      { label: { en: 'Lighthouse perf', de: 'Lighthouse Perf' }, value: '100 / 100' },
      { label: { en: 'First input', de: 'Reaktionszeit' }, value: '< 10ms' },
      { label: { en: 'JS bundle', de: 'JS-Bundle' }, value: '28 KB' },
    ],
    stack: ['TypeScript', 'Smooth Scroll', 'CSS Transforms', 'SVG Morph', 'A11y'],
    accentToken: '--color-text-royal',
    liveUrl: 'https://david-hckh.com/#kinetic-microsite',
    repoUrl: 'https://github.com/david-hckh/kinetic-brand-microsite',
    visualTheme: {
      pattern: 'kinetic-wave',
      primaryToken: '--color-text-royal',
      secondaryToken: '--color-accent-blue',
      surfaceToken: '--color-surface-secondary',
      thumbnailAlt: {
        en: 'Editorial kinetic typography bands flowing over warm cream and royal blue accents',
        de: 'Redaktionelle kinetische Typografie-Bänder mit königsblauen Akzenten',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'kbm-frame-1',
          title: { en: 'Scroll Chapter Timeline', de: 'Scroll-Kapitel-Timeline' },
          caption: {
            en: 'Transform-only section reveals synced to native document scroll offsets.',
            de: 'Reine Transform-Animationen synchronisiert mit nativen Scroll-Positionen.',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: '100 Lighthouse',
          primaryToken: '--color-text-royal',
          secondaryToken: '--color-accent-blue',
        },
        {
          id: 'kbm-frame-2',
          title: { en: 'Vector Curve Morphing', de: 'Vektorkurven-Morphing' },
          caption: {
            en: 'Lightweight cubic-bezier SVG wave transitions between editorial themes.',
            de: 'Schlanke Cubic-Bezier-SVG-Wellenübergänge zwischen Themenbereichen.',
          },
          variant: 'wireframe',
          aspectRatio: '16/10',
          highlightMetric: '28 KB gzipped',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-text-indigo',
        },
        {
          id: 'kbm-frame-3',
          title: { en: 'Reduced Motion Matrix', de: 'Reduced-Motion-Matrix' },
          caption: {
            en: 'Verified keyboard focus flow and instant chapter transitions when motion is disabled.',
            de: 'Geprüfte Tastaturführung und sofortige Übergänge bei reduzierter Bewegung.',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: 'WCAG AA pass',
          primaryToken: '--color-accent-green',
          secondaryToken: '--color-text-royal',
        },
      ],
    },
  },
];

/* ============================================================================
   Interactive Lab Experiments
   ============================================================================ */

export type LabShaderKey =
  | 'fresnel-hologram'
  | 'simplex-noise-grid'
  | 'node-event-loop'
  | 'kinetic-typography';

export interface LabUniformControl {
  uniformName: string;
  label: LocalizedText;
  min: number;
  max: number;
  defaultValue: number;
  unit: string;
}

export interface LabExperiment {
  id: LabShaderKey;
  title: string;
  badge: string;
  category: ProjectCategory;
  description: LocalizedText;
  interactiveHint: LocalizedText;
  shaderKey: LabShaderKey;
  metricBadge: string;
  accentToken: PaletteToken;
  control: LabUniformControl;
}

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'fresnel-hologram',
    title: 'Fresnel Hologram',
    badge: 'GLSL Fragment',
    category: 'WebGL',
    description: {
      en: 'View-angle rim falloff combined with animated scanline interference and subtle vertical hologram drift.',
      de: 'Blickwinkelabhängiges Fresnel-Leuchten kombiniert mit animierten Scanlines und vertikaler Hologramm-Drift.',
    },
    interactiveHint: {
      en: 'Hover or scrub frequency to modulate hologram rim intensity.',
      de: 'Bewegen oder Frequenz regeln, um die Hologramm-Intensität zu steuern.',
    },
    shaderKey: 'fresnel-hologram',
    metricBadge: 'uFresnelPower: 2.4',
    accentToken: '--color-accent-cyan',
    control: {
      uniformName: 'uFresnelPower',
      label: { en: 'Rim falloff', de: 'Randabfall' },
      min: 1.0,
      max: 5.0,
      defaultValue: 2.4,
      unit: 'x',
    },
  },
  {
    id: 'simplex-noise-grid',
    title: 'Simplex Noise Grid',
    badge: 'Vertex Shader',
    category: 'WebGL',
    description: {
      en: '3D lattice displaced by layered 3D simplex noise waves with analytical gradient coloring.',
      de: '3D-Gitter verformt durch mehrschichtige 3D-Simplex-Noise-Wellen mit analytischer Farbgebung.',
    },
    interactiveHint: {
      en: 'Adjust wave amplitude to inspect real-time vertex displacement.',
      de: 'Wellenamplitude anpassen, um Echtzeit-Vertex-Displacement zu testen.',
    },
    shaderKey: 'simplex-noise-grid',
    metricBadge: '64x64 mesh',
    accentToken: '--color-accent-blue',
    control: {
      uniformName: 'uAmplitude',
      label: { en: 'Wave amplitude', de: 'Wellenamplitude' },
      min: 0.2,
      max: 2.5,
      defaultValue: 1.1,
      unit: 'u',
    },
  },
  {
    id: 'node-event-loop',
    title: 'Node Event Loop',
    badge: 'Cluster Telemetry',
    category: 'Node.js',
    description: {
      en: 'Live visual pulse model of Node.js libuv phases, worker thread queues, and WebSocket backpressure thresholds.',
      de: 'Visuelles Puls-Modell der Node.js-libuv-Phasen, Worker-Warteschlangen und WebSocket-Backpressure-Schwellen.',
    },
    interactiveHint: {
      en: 'Simulate burst throughput to watch queue batching stabilize.',
      de: 'Lastspitzen simulieren, um das Queue-Batching live zu beobachten.',
    },
    shaderKey: 'node-event-loop',
    metricBadge: '1.1ms tick lag',
    accentToken: '--color-accent-green',
    control: {
      uniformName: 'uConcurrency',
      label: { en: 'Worker load', de: 'Worker-Last' },
      min: 1,
      max: 16,
      defaultValue: 6,
      unit: 'k',
    },
  },
  {
    id: 'kinetic-typography',
    title: 'Kinetic Typography',
    badge: 'Spring Physics',
    category: 'Interactive',
    description: {
      en: 'Staggered glyph wave driven by critically damped spring oscillators with reduced-motion snap support.',
      de: 'Versetzte Glyphen-Welle gesteuert durch gedämpfte Feder-Oszillatoren mit Reduced-Motion-Unterstützung.',
    },
    interactiveHint: {
      en: 'Move pointer across glyphs or tune spring stiffness.',
      de: 'Maus über Glyphen bewegen oder Federhärte anpassen.',
    },
    shaderKey: 'kinetic-typography',
    metricBadge: 'ζ = 0.85 damped',
    accentToken: '--color-hologram-bottom',
    control: {
      uniformName: 'uStiffness',
      label: { en: 'Spring tension', de: 'Federspannung' },
      min: 80,
      max: 320,
      defaultValue: 180,
      unit: 'N/m',
    },
  },
];

/* ============================================================================
   Social Links & Distributed Link Architecture
   ============================================================================ */

export type SocialPlatformId =
  | 'github'
  | 'linkedin'
  | 'twitter'
  | 'awwwards'
  | 'codepen'
  | 'email';

export type LinkPlacement = 'header' | 'hero' | 'about' | 'contact' | 'footer';

export interface SocialLink {
  id: SocialPlatformId;
  label: string;
  handle: string;
  href: string;
  ariaLabel: LocalizedText;
  external: boolean;
  placements: LinkPlacement[];
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@david-hckh',
    href: 'https://github.com/david-hckh',
    ariaLabel: {
      en: 'Visit David Heckhoff on GitHub (opens in new tab)',
      de: 'David Heckhoff auf GitHub besuchen (öffnet in neuem Tab)',
    },
    external: true,
    placements: ['about', 'contact', 'footer'],
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/david-heckhoff',
    href: 'https://www.linkedin.com/in/david-heckhoff',
    ariaLabel: {
      en: 'Connect with David Heckhoff on LinkedIn (opens in new tab)',
      de: 'Mit David Heckhoff auf LinkedIn vernetzen (öffnet in neuem Tab)',
    },
    external: true,
    placements: ['about', 'contact', 'footer'],
  },
  {
    id: 'twitter',
    label: 'X / Twitter',
    handle: '@david_hckh',
    href: 'https://x.com/david_hckh',
    ariaLabel: {
      en: 'Follow David Heckhoff on X (opens in new tab)',
      de: 'David Heckhoff auf X folgen (öffnet in neuem Tab)',
    },
    external: true,
    placements: ['contact', 'footer'],
  },
  {
    id: 'awwwards',
    label: 'Awwwards',
    handle: 'david-heckhoff',
    href: 'https://www.awwwards.com/david-heckhoff/',
    ariaLabel: {
      en: 'View David Heckhoff profile on Awwwards (opens in new tab)',
      de: 'David Heckhoff auf Awwwards ansehen (öffnet in neuem Tab)',
    },
    external: true,
    placements: ['about', 'footer'],
  },
  {
    id: 'codepen',
    label: 'CodePen',
    handle: '@david-hckh',
    href: 'https://codepen.io/david-hckh',
    ariaLabel: {
      en: 'Explore shader pens by David Heckhoff on CodePen (opens in new tab)',
      de: 'Shader-Experimente von David Heckhoff auf CodePen ansehen (öffnet in neuem Tab)',
    },
    external: true,
    placements: ['contact', 'footer'],
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'david.heckhoff@gmail.com',
    href: 'mailto:david.heckhoff@gmail.com',
    ariaLabel: {
      en: 'Send an email to david.heckhoff@gmail.com',
      de: 'E-Mail an david.heckhoff@gmail.com senden',
    },
    external: false,
    placements: ['contact', 'footer'],
  },
];

/* ============================================================================
   Contact Inquiry Form Copy
   ============================================================================ */

export interface ContactData {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  description: LocalizedText;
  fields: {
    nameLabel: LocalizedText;
    namePlaceholder: LocalizedText;
    emailLabel: LocalizedText;
    emailPlaceholder: LocalizedText;
    scopeLabel: LocalizedText;
    scopeOptions: Array<{
      value: 'webgl-experience' | 'nodejs-architecture' | 'creative-prototype' | 'advisory';
      label: LocalizedText;
    }>;
    messageLabel: LocalizedText;
    messagePlaceholder: LocalizedText;
  };
  submitLabel: LocalizedText;
  submittingLabel: LocalizedText;
  successMessage: LocalizedText;
  validationErrors: {
    nameRequired: LocalizedText;
    emailInvalid: LocalizedText;
    messageTooShort: LocalizedText;
  };
}

export const CONTACT_DATA: ContactData = {
  eyebrow: {
    en: 'START A CONVERSATION',
    de: 'PROJEKTANFRAGE',
  },
  heading: {
    en: 'Let us build something tactile on the web.',
    de: 'Lassen Sie uns etwas Besonderes im Web bauen.',
  },
  description: {
    en: 'Looking for a WebGL showcase, custom GLSL pipeline, or scalable Node.js backend? Share a brief overview and I will reply within one business day.',
    de: 'Sie planen ein WebGL-Erlebnis, eine GLSL-Pipeline oder ein skalierbares Node.js-Backend? Schreiben Sie mir kurz – ich antworte innerhalb eines Werktags.',
  },
  fields: {
    nameLabel: { en: 'Your name', de: 'Ihr Name' },
    namePlaceholder: { en: 'Ada Lovelace', de: 'Ada Lovelace' },
    emailLabel: { en: 'Email address', de: 'E-Mail-Adresse' },
    emailPlaceholder: { en: 'ada@studio.example', de: 'ada@studio.example' },
    scopeLabel: { en: 'Project focus', de: 'Projektfokus' },
    scopeOptions: [
      {
        value: 'webgl-experience',
        label: { en: 'Interactive WebGL / 3D experience', de: 'Interaktives WebGL- / 3D-Erlebnis' },
      },
      {
        value: 'nodejs-architecture',
        label: { en: 'Node.js & real-time backend', de: 'Node.js- & Echtzeit-Backend' },
      },
      {
        value: 'creative-prototype',
        label: { en: 'Shader / R&D prototype', de: 'Shader- / R&D-Prototyp' },
      },
      {
        value: 'advisory',
        label: { en: 'Performance & architecture review', de: 'Performance- & Architektur-Review' },
      },
    ],
    messageLabel: { en: 'Project brief', de: 'Projektbeschreibung' },
    messagePlaceholder: {
      en: 'Tell me about your timeline, visual goals, and technical stack.',
      de: 'Erzählen Sie kurz von Zeitplan, Zielen und technischem Stack.',
    },
  },
  submitLabel: { en: 'Send inquiry', de: 'Anfrage senden' },
  submittingLabel: { en: 'Sending message…', de: 'Nachricht wird gesendet…' },
  successMessage: {
    en: 'Thanks for reaching out — your message has been queued and David will reply shortly.',
    de: 'Vielen Dank für Ihre Nachricht — David meldet sich in Kürze bei Ihnen.',
  },
  validationErrors: {
    nameRequired: {
      en: 'Please enter your name so I know who to reply to.',
      de: 'Bitte geben Sie Ihren Namen an.',
    },
    emailInvalid: {
      en: 'Please enter a valid email address.',
      de: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    },
    messageTooShort: {
      en: 'Please share at least a short sentence about your project.',
      de: 'Bitte beschreiben Sie Ihr Anliegen in mindestens einem kurzen Satz.',
    },
  },
};
