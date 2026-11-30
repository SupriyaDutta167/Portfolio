/**
 * Portfolio Data Model & Content Registry
 * Owner: Supriya Dutta — SDE Intern @ Amazon | Cloud, Search & AI Systems Engineer
 * Bilingual support: EN / HI (Hindi)
 * Note: All color/theme references strictly use CSS custom properties from src/styles/tokens.css.
 */

export type Locale = 'en' | 'hi';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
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
  | '--color-accent-green'
  | '--color-accent-orange'
  | '--color-accent-gold'
  | '--color-accent-coral'
  | '--color-accent-sky';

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
  shortLabel: 'EN' | 'HI';
  label: string;
  ariaLabel: string;
}

export interface SiteMeta {
  title: string;
  shortTitle: string;
  subtitle: LocalizedText;
  brandRole: string;
  tagline: LocalizedText;
  availabilityBadge: LocalizedText;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUrl: string;
  githubHandle: string;
  location: LocalizedText;
  languageToggle: Record<Locale, LanguageOption>;
  copyright: LocalizedText;
}

export const SITE_META: SiteMeta = {
  title: 'Supriya Dutta - Software & Cloud Engineer (AWS, AI & WebGL)',
  shortTitle: 'Supriya Dutta',
  subtitle: {
    en: 'SDE Intern @ Amazon Prime Video · Cloud, Search & AI Systems',
    hi: 'SDE इंटर्न @ Amazon Prime Video · क्लाउड, सर्च और AI सिस्टम',
  },
  brandRole: 'AWS · AI · WebGL',
  tagline: {
    en: 'Engineering low-latency search infrastructure, resilient AWS serverless pipelines, and autonomous AI SRE systems.',
    hi: 'कम-विलंबता सर्च इन्फ्रास्ट्रक्चर, लचीली AWS सर्वरलेस पाइपलाइन और स्वायत्त AI SRE सिस्टम का निर्माण।',
  },
  availabilityBadge: {
    en: 'SDE Intern @ Amazon Prime Video · Open to SWE & Cloud roles',
    hi: 'SDE इंटर्न @ Amazon Prime Video · SWE और क्लाउड भूमिकाओं के लिए उपलब्ध',
  },
  linkedinUrl: 'https://www.linkedin.com/in/dsupriya167/',
  linkedinHandle: 'linkedin.com/in/dsupriya167',
  githubUrl: 'https://github.com/SupriyaDutta167',
  githubHandle: 'github.com/SupriyaDutta167',
  location: {
    en: 'Chandigarh, India · Remote Worldwide',
    hi: 'चंडीगढ़, भारत · रिमोट वर्ल्डवाइड',
  },
  languageToggle: {
    en: {
      code: 'en',
      shortLabel: 'EN',
      label: 'English',
      ariaLabel: 'Switch language to English',
    },
    hi: {
      code: 'hi',
      shortLabel: 'HI',
      label: 'हिन्दी',
      ariaLabel: 'भाषा हिन्दी में बदलें',
    },
  },
  copyright: {
    en: '© 2026 Supriya Dutta. Built with Three.js, TypeScript & GLSL.',
    hi: '© 2026 सुप्रिया दत्ता। Three.js, TypeScript और GLSL के साथ निर्मित।',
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
    label: { en: 'Home', hi: 'होम' },
    indexCode: '01',
  },
  {
    id: 'about',
    href: '#about',
    label: { en: 'Experience', hi: 'अनुभव' },
    indexCode: '02',
  },
  {
    id: 'projects',
    href: '#projects',
    label: { en: 'Projects', hi: 'प्रोजेक्ट्स' },
    indexCode: '03',
  },
  {
    id: 'lab',
    href: '#lab',
    label: { en: 'Skills & Impact', hi: 'कौशल' },
    indexCode: '04',
  },
  {
    id: 'contact',
    href: '#contact',
    label: { en: 'Contact', hi: 'संपर्क' },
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
  eyebrow: LocalizedText;
  headline: string;
  subheadline: LocalizedText;
  primaryCta: HeroCta;
  secondaryCta: HeroCta;
  telemetryReadout: string;
  scrollHint: LocalizedText;
}

export const HERO_DATA: HeroData = {
  eyebrow: {
    en: 'SDE INTERN @ AMAZON PRIME VIDEO · AWS & AI SYSTEMS',
    hi: 'SDE इंटर्न @ Amazon Prime Video · AWS और AI सिस्टम',
  },
  headline: 'Supriya Dutta',
  subheadline: {
    en: 'Computer Science & Cloud Systems Engineer cutting Elasticsearch costs by ~60%, slashing query latency by 83%, hardening AWS serverless pipelines, and shipping AI-powered SRE & full-stack systems.',
    hi: 'कंप्यूटर साइंस और क्लाउड सिस्टम्स इंजीनियर — Elasticsearch लागत में ~60% और क्वेरी विलंबता में 83% की कमी, AWS सर्वरलेस पाइपलाइनों का सुदृढ़ीकरण, और AI-आधारित SRE व फुल-स्टैक सिस्टम निर्माण।',
  },
  primaryCta: {
    id: 'hero-explore-work',
    label: {
      en: 'Explore GitHub projects',
      hi: 'GitHub प्रोजेक्ट्स देखें',
    },
    href: '#projects',
    variant: 'primary',
  },
  secondaryCta: {
    id: 'hero-get-in-touch',
    label: {
      en: 'Connect & inquire',
      hi: 'संपर्क करें',
    },
    href: '#contact',
    variant: 'secondary',
  },
  telemetryReadout: 'AWS Lambda · Elasticsearch · Python · Java · AI Agents',
  scrollHint: {
    en: 'Scroll to inspect experience & systems',
    hi: 'अनुभव और सिस्टम देखने के लिए स्क्रॉल करें',
  },
};

/* ============================================================================
   About, Production Experience & Skill Groups
   ============================================================================ */

export interface AboutStat {
  id: string;
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
  accentToken: PaletteToken;
}

export interface ExperienceImpact {
  id: string;
  metric: string;
  domain: string;
  summary: LocalizedText;
}

export type SkillIconKey = 'webgl' | 'nodejs' | 'motion';

export type ProficiencyLevel = 'Core' | 'Specialist' | 'Production';

export interface SkillTag {
  name: string;
  proficiency: ProficiencyLevel;
}

export interface SkillGroup {
  id: 'aws-cloud' | 'search-observability' | 'languages-ai-web';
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
  experienceTitle: LocalizedText;
  experienceSubtitle: LocalizedText;
  primeBadgeCaption: LocalizedText;
  primeBadgeAriaLabel: LocalizedText;
  experiences: ExperienceImpact[];
  skillGroups: SkillGroup[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'aws-cloud',
    title: {
      en: 'AWS & Cloud Infra',
      hi: 'AWS और क्लाउड इन्फ्रा',
    },
    subtitle: {
      en: 'Serverless pipelines, IaC & zero-downtime migrations',
      hi: 'सर्वरलेस पाइपलाइन, IaC और ज़ीरो-डाउनटाइम माइग्रेशन',
    },
    iconKey: 'nodejs',
    accentToken: '--color-accent-green',
    skills: [
      { name: 'AWS Lambda', proficiency: 'Production' },
      { name: 'DynamoDB Streams', proficiency: 'Production' },
      { name: 'S3', proficiency: 'Core' },
      { name: 'CloudFormation', proficiency: 'Production' },
      { name: 'CloudWatch', proficiency: 'Specialist' },
      { name: 'io1 → gp3 Storage Tuning', proficiency: 'Specialist' },
    ],
  },
  {
    id: 'search-observability',
    title: {
      en: 'Search & Observability',
      hi: 'सर्च और ऑब्ज़र्वेबिलिटी',
    },
    subtitle: {
      en: 'Elasticsearch performance, load testing & SRE reliability',
      hi: 'Elasticsearch प्रदर्शन, लोड टेस्टिंग और SRE विश्वसनीयता',
    },
    iconKey: 'webgl',
    accentToken: '--color-accent-blue',
    skills: [
      { name: 'Elasticsearch', proficiency: 'Specialist' },
      { name: 'Shard Pruning & Query Tuning', proficiency: 'Specialist' },
      { name: 'Locust Load Testing', proficiency: 'Production' },
      { name: '180-Day Performance Dashboards', proficiency: 'Production' },
      { name: 'Ticketed CloudWatch Alarms', proficiency: 'Specialist' },
      { name: 'TLS & CI/CD Recovery', proficiency: 'Production' },
    ],
  },
  {
    id: 'languages-ai-web',
    title: {
      en: 'Languages, AI & Web',
      hi: 'भाषाएँ, AI और वेब',
    },
    subtitle: {
      en: 'Autonomous RCA agents, backend APIs & full-stack apps',
      hi: 'स्वायत्त RCA एजेंट, बैकएंड API और फुल-स्टैक ऐप्स',
    },
    iconKey: 'motion',
    accentToken: '--color-accent-cyan',
    skills: [
      { name: 'Python', proficiency: 'Core' },
      { name: 'Java / Spring Boot', proficiency: 'Core' },
      { name: 'AI Agents (RCA & FinOps)', proficiency: 'Specialist' },
      { name: 'React & TypeScript', proficiency: 'Core' },
      { name: 'Flask & REST APIs', proficiency: 'Production' },
      { name: 'Three.js / WebGL', proficiency: 'Production' },
    ],
  },
];

export const EXPERIENCE_HIGHLIGHTS: ExperienceImpact[] = [
  {
    id: 'es-cluster-cost',
    metric: '~60% Cost Cut',
    domain: 'Elasticsearch',
    summary: {
      en: 'Cut Elasticsearch cost ~60% by retiring a duplicate internet-facing cluster, mapping every consumer from 365 days of logs and moving all traffic to a private multi-AZ cluster with zero customer impact.',
      hi: '365 दिनों के लॉग से हर उपभोक्ता को मैप करके और डुप्लिकेट इंटरनेट-फेसिंग क्लस्टर को हटाकर सभी ट्रैफिक को निजी मल्टी-AZ क्लस्टर में ले जाकर Elasticsearch लागत ~60% कम की (शून्य ग्राहक प्रभाव)।',
    },
  },
  {
    id: 'es-shard-pruning',
    metric: '480 → 83 ms',
    domain: 'Query Pruning',
    summary: {
      en: 'Reduced query latency 83% (480 ms → 83 ms) and shards searched per lookup from 368 to 4, by moving filters to the top-level query to enable shard pruning, with byte-identical results.',
      hi: 'शार्ड प्रूनिंग सक्षम करने के लिए फ़िल्टर को टॉप-लेवल क्वेरी में ले जाकर क्वेरी विलंबता 83% (480 ms → 83 ms) और प्रति लुकअप खोजे गए शार्ड 368 से घटाकर 4 किए, बाइट-समान परिणामों के साथ।',
    },
  },
  {
    id: 'es-locust-migration',
    metric: '1.8M / month',
    domain: 'Locust Load Test',
    summary: {
      en: 'Migrated 1.8M searches/month to the private cluster with identical output, by load testing peak traffic with Locust and comparing both clusters before each switch.',
      hi: 'पीक ट्रैफिक पर Locust से लोड टेस्टिंग कर और हर स्विच से पहले दोनों क्लस्टर के आउटपुट की तुलना करके 1.8M सर्च/माह को समान परिणामों के साथ निजी क्लस्टर में माइग्रेट किया।',
    },
  },
  {
    id: 'shared-client-redirect',
    metric: '11 Workers → 1 Edit',
    domain: 'Shared Library',
    summary: {
      en: 'Moved 11 test workers off direct cluster access with 1 change instead of 13, by adding a redirect in a shared client library.',
      hi: 'शेयर्ड क्लाइंट लाइब्रेरी में रीडायरेक्ट जोड़कर 13 के बजाय केवल 1 बदलाव के साथ 11 टेस्ट वर्कर्स को डायरेक्ट क्लस्टर एक्सेस से हटाया।',
    },
  },
  {
    id: 'oncall-time-bound',
    metric: '58% Faster · 0 Loss',
    domain: 'Reliability',
    summary: {
      en: 'Removed the top on-call ticket driver (~17/year) and made lookups 58% faster, by adding a time bound validated on 9,758 items with zero data loss.',
      hi: '9,758 आइटम पर मान्य टाइम बाउंड जोड़कर प्रमुख ऑन-कॉल टिकट कारण (~17/वर्ष) समाप्त किया और शून्य डेटा हानि के साथ लुकअप 58% तेज़ किए।',
    },
  },
  {
    id: 'io1-gp3-migration',
    metric: '~89% Storage Cut',
    domain: 'AWS FinOps',
    summary: {
      en: 'Lowered storage and IOPS cost ~89% with zero downtime, by migrating 12 nodes from io1 to gp3 in place under go/no-go latency limits.',
      hi: 'गो/नो-गो विलंबता सीमाओं के भीतर 12 नोड्स को io1 से gp3 में इन-प्लेस माइग्रेट करके ज़ीरो डाउनटाइम के साथ स्टोरेज और IOPS लागत ~89% कम की।',
    },
  },
  {
    id: 's3-dynamodb-streams',
    metric: '40% Fewer S3 Calls',
    domain: 'AWS Lambda',
    summary: {
      en: 'Cut S3 requests 40% and stopped 2 recurring alarms, by removing a redundant S3 call and isolating per-record failures in a DynamoDB Streams pipeline.',
      hi: 'अनावश्यक S3 कॉल हटाकर और DynamoDB Streams पाइपलाइन में प्रति-रिकॉर्ड विफलताओं को अलग करके S3 अनुरोध 40% कम किए और 2 आवर्ती अलार्म रोके।',
    },
  },
  {
    id: 'sev3-ai-rca',
    metric: 'AI First-Pass RCA',
    domain: 'AI Agents',
    summary: {
      en: 'Reduced on-call triage effort on every Sev-3 ticket, by setting up an AI agent that posts an automatic first-pass RCA comment with likely cause and next steps.',
      hi: 'संभावित कारण और अगले कदमों के साथ स्वचालित फ़र्स्ट-पास RCA टिप्पणी पोस्ट करने वाला AI एजेंट स्थापित करके हर Sev-3 टिकट पर ऑन-कॉल ट्रायेज प्रयास कम किया।',
    },
  },
  {
    id: 'cloudwatch-observability',
    metric: '0 False Tickets',
    domain: 'CloudWatch',
    summary: {
      en: 'Added 10+ ticketed alarms with 0 false tickets over a 60-day replay, plus 180-day performance dashboards.',
      hi: '60-दिवसीय रीप्ले पर 0 गलत टिकट के साथ 10+ टिकट किए गए अलार्म और 180-दिवसीय प्रदर्शन डैशबोर्ड जोड़े।',
    },
  },
  {
    id: 'sev2-tls-cicd',
    metric: 'Sev-2 & CI/CD Fix',
    domain: 'Production Ops',
    summary: {
      en: 'Resolved a Sev-2 production TLS certificate expiry with zero downtime, and unblocked a CI/CD pipeline that had not deployed to prod in over a year.',
      hi: 'ज़ीरो डाउनटाइम के साथ Sev-2 प्रोडक्शन TLS प्रमाणपत्र समाप्ति हल की और एक साल से अधिक समय से रुकी CI/CD पाइपलाइन को अनब्लॉक किया।',
    },
  },
];

export const ABOUT_DATA: AboutData = {
  eyebrow: {
    en: 'EXPERIENCE & ENGINEERING IMPACT',
    hi: 'अनुभव और इंजीनियरिंग प्रभाव',
  },
  heading: {
    en: 'Building high-reliability cloud systems, fast search & AI tooling.',
    hi: 'उच्च-विश्वसनीयता क्लाउड सिस्टम, तेज़ सर्च और AI टूलिंग का निर्माण।',
  },
  bio: {
    en: [
      'I am Supriya Dutta, an SDE Intern at Amazon and Computer Science student at Chandigarh University focused on distributed search, serverless AWS infrastructure, observability, and AI-assisted reliability engineering.',
      'In production, I have driven major cost and latency wins across Elasticsearch and AWS — cutting cluster costs by ~60%, reducing query latency by 83% (480 ms to 83 ms), migrating 12 nodes from io1 to gp3 for ~89% storage savings, and cutting S3 requests by 40% in DynamoDB Streams pipelines.',
      'Beyond production infrastructure, I build autonomous SRE/FinOps agents in Java and Python, real-time AI vision tools for embedded hardware, and full-stack web applications.',
    ],
    hi: [
      'मैं सुप्रिया दत्ता हूँ — Amazon में SDE इंटर्न और चंडीगढ़ विश्वविद्यालय में कंप्यूटर साइंस की छात्रा। मेरा कार्य वितरित सर्च, सर्वरलेस AWS इन्फ्रास्ट्रक्चर, ऑब्ज़र्वेबिलिटी और AI-सहायता प्राप्त विश्वसनीयता इंजीनियरिंग पर केंद्रित है।',
      'प्रोडक्शन में मैंने Elasticsearch और AWS पर बड़े लागत और विलंबता सुधार किए हैं — क्लस्टर लागत ~60% घटाई, क्वेरी विलंबता 83% (480 ms से 83 ms) कम की, io1 से gp3 माइग्रेशन द्वारा ~89% स्टोरेज बचत हासिल की, और DynamoDB Streams पाइपलाइन में S3 अनुरोध 40% कम किए।',
      'प्रोडक्शन इन्फ्रास्ट्रक्चर के साथ-साथ मैं Java और Python में स्वायत्त SRE/FinOps एजेंट, एम्बेडेड हार्डवेयर के लिए रीयल-टाइम AI विज़न टूल और फुल-स्टैक वेब एप्लिकेशन भी बनाती हूँ।',
    ],
  },
  stats: [
    {
      id: 'es-cost',
      value: '~60%',
      label: {
        en: 'Elasticsearch cost cut',
        hi: 'Elasticsearch लागत में कमी',
      },
      detail: {
        en: 'Retired duplicate cluster across 365 days of logs',
        hi: '365 दिनों के लॉग मैपिंग से डुप्लिकेट क्लस्टर हटाया',
      },
      accentToken: '--color-accent-blue',
    },
    {
      id: 'query-latency',
      value: '83%',
      label: {
        en: 'Query latency drop',
        hi: 'क्वेरी विलंबता में गिरावट',
      },
      detail: {
        en: '480 ms → 83 ms · Shards pruned 368 → 4',
        hi: '480 ms → 83 ms · शार्ड 368 → 4',
      },
      accentToken: '--color-accent-cyan',
    },
    {
      id: 'storage-savings',
      value: '~89%',
      label: {
        en: 'Storage & IOPS savings',
        hi: 'स्टोरेज और IOPS बचत',
      },
      detail: {
        en: '12 nodes migrated io1 → gp3 with zero downtime',
        hi: 'ज़ीरो डाउनटाइम के साथ 12 नोड्स io1 → gp3',
      },
      accentToken: '--color-accent-green',
    },
    {
      id: 's3-requests',
      value: '40%',
      label: {
        en: 'S3 requests reduced',
        hi: 'S3 अनुरोधों में कमी',
      },
      detail: {
        en: 'DynamoDB Streams isolation + 2 alarms stopped',
        hi: 'DynamoDB Streams आइसोलेशन + 2 अलार्म बंद',
      },
      accentToken: '--color-hologram-bottom',
    },
  ],
  experienceTitle: {
    en: 'Production Experience & Verified Outcomes',
    hi: 'प्रोडक्शन अनुभव और प्रमाणित परिणाम',
  },
  experienceSubtitle: {
    en: 'SDE Intern @ Amazon Prime Video · Production Highlights',
    hi: 'SDE इंटर्न @ Amazon Prime Video · प्रोडक्शन उपलब्धियाँ',
  },
  primeBadgeCaption: {
    en: 'SDE INTERNSHIP',
    hi: 'SDE इंटर्नशिप',
  },
  primeBadgeAriaLabel: {
    en: 'Amazon Prime Video — SDE Internship',
    hi: 'Amazon Prime Video — SDE इंटर्नशिप',
  },
  experiences: EXPERIENCE_HIGHLIGHTS,
  skillGroups: SKILL_GROUPS,
};

/* ============================================================================
   Projects / Case Studies (Verified from github.com/SupriyaDutta167)
   ============================================================================ */

export type ProjectCategory = 'Cloud & AI' | 'Full-Stack' | 'ML & Systems';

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
  imageUrl: string;
  accentName: 'orange' | 'cyan' | 'green' | 'gold' | 'coral' | 'blue';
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

const ASSET_BASE = import.meta.env?.BASE_URL ?? '/';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'autonomous-sre-finops-agent',
    slug: 'autonomous-sre-finops-agent',
    indexCode: '01',
    title: 'Autonomous SRE & FinOps Agent',
    category: 'Cloud & AI',
    year: '2026',
    role: {
      en: 'Creator & Cloud AI Engineer',
      hi: 'निर्माता एवं क्लाउड AI इंजीनियर',
    },
    summary: {
      en: 'AI-powered autonomous SRE and FinOps agent built in Java that uses Gemini to analyze cloud telemetry, safely recommend and execute infrastructure actions, verify outcomes, and optimize cloud spend.',
      hi: 'Java में निर्मित AI-संचालित स्वायत्त SRE और FinOps एजेंट जो क्लाउड टेलीमेट्री का विश्लेषण करने, सुरक्षित इन्फ्रास्ट्रक्चर कार्रवाइयों की सिफारिश व निष्पादन करने और क्लाउड लागत अनुकूलित करने के लिए Gemini का उपयोग करता है।',
    },
    challenge: {
      en: 'Automate incident triage and cloud cost optimization without risking unsafe production mutations when telemetry signals spike.',
      hi: 'टेलीमेट्री स्पाइक के दौरान असुरक्षित प्रोडक्शन बदलावों के जोखिम के बिना घटना ट्रायेज और क्लाउड लागत अनुकूलन को स्वचालित करना।',
    },
    solution: {
      en: 'Designed a guarded action loop combining Gemini reasoning over telemetry traces, policy validation before execution, and post-action verification checks.',
      hi: 'टेलीमेट्री ट्रेस पर Gemini तर्क, निष्पादन से पहले नीति सत्यापन और कार्रवाई के बाद परिणाम सत्यापन जांच को जोड़ने वाला सुरक्षित एक्शन लूप डिज़ाइन किया।',
    },
    metrics: [
      { label: { en: 'Primary runtime', hi: 'मुख्य रनटाइम' }, value: 'Java' },
      { label: { en: 'AI reasoning', hi: 'AI इंजन' }, value: 'Gemini' },
      { label: { en: 'Workflow', hi: 'कार्यप्रवाह' }, value: 'Verify Loop' },
    ],
    stack: ['Java', 'AI Agents', 'Gemini', 'FinOps', 'Cloud Telemetry'],
    accentToken: '--color-accent-orange',
    liveUrl: 'https://github.com/SupriyaDutta167/autonomous-sre-finops-agent',
    repoUrl: 'https://github.com/SupriyaDutta167/autonomous-sre-finops-agent',
    visualTheme: {
      imageUrl: `${ASSET_BASE}images/projects/sre-finops-agent.jpg`,
      accentName: 'orange',
      pattern: 'telemetry-nodes',
      primaryToken: '--color-accent-orange',
      secondaryToken: '--color-accent-cyan',
      surfaceToken: '--color-bg-hero',
      thumbnailAlt: {
        en: 'Autonomous SRE and FinOps agent telemetry decision graph',
        hi: 'स्वायत्त SRE और FinOps एजेंट टेलीमेट्री निर्णय ग्राफ़',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'sre-frame-1',
          title: { en: 'Telemetry Analysis Graph', hi: 'टेलीमेट्री विश्लेषण ग्राफ़' },
          caption: {
            en: 'Ingests cloud metrics and anomalies into structured Gemini RCA context.',
            hi: 'क्लाउड मेट्रिक्स और विसंगतियों को संरचित Gemini RCA संदर्भ में संसाधित करता है।',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: 'RCA + FinOps',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-accent-cyan',
        },
        {
          id: 'sre-frame-2',
          title: { en: 'Guarded Execution Pipeline', hi: 'सुरक्षित निष्पादन पाइपलाइन' },
          caption: {
            en: 'Validates action safety constraints before applying infrastructure changes.',
            hi: 'इन्फ्रास्ट्रक्चर बदलाव लागू करने से पहले सुरक्षा बाधाओं की पुष्टि करता है।',
          },
          variant: 'architecture',
          aspectRatio: '16/10',
          highlightMetric: 'Safe Guardrails',
          primaryToken: '--color-hologram-bottom',
          secondaryToken: '--color-accent-green',
        },
        {
          id: 'sre-frame-3',
          title: { en: 'Outcome Verification Loop', hi: 'परिणाम सत्यापन लूप' },
          caption: {
            en: 'Confirms latency, error rates, and cost deltas after remediation.',
            hi: 'सुधार के बाद विलंबता, त्रुटि दर और लागत में अंतर की पुष्टि करता है।',
          },
          variant: 'render',
          aspectRatio: '4/3',
          highlightMetric: 'Closed-Loop',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-text-cobalt',
        },
      ],
    },
  },
  {
    id: 'microplastic-detector',
    slug: 'microplastic-detector',
    indexCode: '02',
    title: 'MicroplasticDetector (AI + ESP32-CAM)',
    category: 'Cloud & AI',
    year: '2026',
    role: {
      en: 'Full-Stack & AI Vision Developer',
      hi: 'फुल-स्टैक एवं AI विज़न डेवलपर',
    },
    summary: {
      en: 'AI-powered microplastic detector supporting live video feeds (ESP32-CAM, microscopic, or phone cameras) and image uploads. Built with Flask + React to analyze water quality, log data, and alert on unsafe levels.',
      hi: 'लाइव वीडियो फ़ीड (ESP32-CAM, माइक्रोस्कोपिक या फोन कैमरा) और इमेज अपलोड सपोर्ट वाला AI माइक्रोप्लास्टिक डिटेक्टर। Flask + React से निर्मित, जो पानी की गुणवत्ता का विश्लेषण कर अलर्ट भेजता है।',
    },
    challenge: {
      en: 'Process heterogeneous camera streams in real time while maintaining accurate particle detection logs and instant safety threshold alerts.',
      hi: 'सटीक कण पहचान लॉग और त्वरित सुरक्षा सीमा अलर्ट बनाए रखते हुए विभिन्न कैमरा स्ट्रीम को रीयल-टाइम में प्रोसेस करना।',
    },
    solution: {
      en: 'Built a Flask computer-vision inference backend paired with a responsive React monitoring dashboard supporting ESP32-CAM streams, uploads, and threshold logs.',
      hi: 'ESP32-CAM स्ट्रीम, अपलोड और थ्रेशोल्ड लॉग का समर्थन करने वाले रिस्पॉन्सिव React डैशबोर्ड के साथ Flask कंप्यूटर-विज़न बैकएंड तैयार किया।',
    },
    metrics: [
      { label: { en: 'GitHub stars', hi: 'GitHub स्टार्स' }, value: '2 ★' },
      { label: { en: 'Hardware', hi: 'हार्डवेयर' }, value: 'ESP32-CAM' },
      { label: { en: 'Stack', hi: 'तकनीकी स्टैक' }, value: 'Flask + React' },
    ],
    stack: ['Python', 'Flask', 'React', 'JavaScript', 'ESP32-CAM'],
    accentToken: '--color-accent-cyan',
    liveUrl: 'https://github.com/SupriyaDutta167/MicroplasticDetector',
    repoUrl: 'https://github.com/SupriyaDutta167/MicroplasticDetector',
    visualTheme: {
      imageUrl: `${ASSET_BASE}images/projects/microplastic-detector.jpg`,
      accentName: 'cyan',
      pattern: 'shader-grid',
      primaryToken: '--color-accent-cyan',
      secondaryToken: '--color-accent-green',
      surfaceToken: '--color-bg-elevated-dark',
      thumbnailAlt: {
        en: 'AI water quality and microplastic particle detection stream visualization',
        hi: 'AI जल गुणवत्ता और माइक्रोप्लास्टिक कण पहचान विज़ुअलाइज़ेशन',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'mp-frame-1',
          title: { en: 'Live Camera Particle Feed', hi: 'लाइव कैमरा कण फ़ीड' },
          caption: {
            en: 'Supports ESP32-CAM, microscopic optics, and mobile camera video streams.',
            hi: 'ESP32-CAM, माइक्रोस्कोपिक लेंस और मोबाइल कैमरा वीडियो स्ट्रीम का समर्थन।',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: 'Live Stream',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-accent-blue',
        },
        {
          id: 'mp-frame-2',
          title: { en: 'Threshold Alert Pipeline', hi: 'थ्रेशोल्ड अलर्ट पाइपलाइन' },
          caption: {
            en: 'Logs water-quality readings and fires alerts when counts exceed safe limits.',
            hi: 'जल-गुणवत्ता रीडिंग लॉग करता है और सुरक्षित सीमा पार होने पर अलर्ट भेजता है।',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: 'Water Alerting',
          primaryToken: '--color-accent-green',
          secondaryToken: '--color-hologram-bottom',
        },
        {
          id: 'mp-frame-3',
          title: { en: 'Flask + React Architecture', hi: 'Flask + React आर्किटेक्चर' },
          caption: {
            en: 'Clean API boundary between Python inference endpoints and React UI.',
            hi: 'Python इन्फरेंस एंडपॉइंट्स और React UI के बीच स्पष्ट API संरचना।',
          },
          variant: 'architecture',
          aspectRatio: '4/3',
          highlightMetric: 'Dual Input',
          primaryToken: '--color-text-cobalt',
          secondaryToken: '--color-accent-cyan',
        },
      ],
    },
  },
  {
    id: 'seat-booking-system',
    slug: 'seat-booking-system',
    indexCode: '03',
    title: 'Seat Booking System',
    category: 'Full-Stack',
    year: '2026',
    role: {
      en: 'Full-Stack Developer (Wissen Challenge)',
      hi: 'फुल-स्टैक डेवलपर (Wissen चैलेंज)',
    },
    summary: {
      en: 'Interactive seat reservation web application built for the Wissen AI coding challenge, deployed live on Vercel with responsive layout selection and instant booking feedback.',
      hi: 'Wissen AI कोडिंग चैलेंज के लिए निर्मित इंटरैक्टिव सीट आरक्षण वेब एप्लिकेशन, रिस्पॉन्सिव सीट चयन और त्वरित बुकिंग प्रतिक्रिया के साथ Vercel पर लाइव।',
    },
    challenge: {
      en: 'Deliver an intuitive multi-row seat selection experience with deterministic state transitions and zero double-booking edge cases.',
      hi: 'बिना डबल-बुकिंग त्रुटियों के स्पष्ट मल्टी-रो सीट चयन अनुभव और त्वरित स्टेट अपडेट प्रदान करना।',
    },
    solution: {
      en: 'Implemented clean seat state management, visual availability indicators, and fast Vercel deployment for instant interactive testing.',
      hi: 'स्वच्छ सीट स्टेट प्रबंधन, विज़ुअल उपलब्धता संकेतक और त्वरित इंटरैक्टिव परीक्षण के लिए Vercel परिनियोजन लागू किया।',
    },
    metrics: [
      { label: { en: 'Deployment', hi: 'परिनियोजन' }, value: 'Vercel Live' },
      { label: { en: 'Challenge', hi: 'चैलेंज' }, value: 'Wissen AI' },
      { label: { en: 'Language', hi: 'भाषा' }, value: 'JavaScript' },
    ],
    stack: ['JavaScript', 'React', 'Vercel', 'State Management'],
    accentToken: '--color-accent-green',
    liveUrl: 'https://seat-booking-system-beta.vercel.app',
    repoUrl: 'https://github.com/SupriyaDutta167/Seat-Booking-System',
    visualTheme: {
      imageUrl: `${ASSET_BASE}images/projects/seat-booking-system.jpg`,
      accentName: 'green',
      pattern: 'kinetic-wave',
      primaryToken: '--color-accent-green',
      secondaryToken: '--color-accent-gold',
      surfaceToken: '--color-bg-secondary',
      thumbnailAlt: {
        en: 'Interactive seat map grid and reservation workflow preview',
        hi: 'इंटरैक्टिव सीट मैप ग्रिड और आरक्षण कार्यप्रवाह पूर्वावलोकन',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'seat-frame-1',
          title: { en: 'Interactive Seat Matrix', hi: 'इंटरैक्टिव सीट मैट्रिक्स' },
          caption: {
            en: 'Color-coded available, selected, and reserved seats with keyboard clarity.',
            hi: 'उपलब्ध, चयनित और आरक्षित सीटों का स्पष्ट रंग-संकेतित दृश्य।',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: 'Live Demo',
          primaryToken: '--color-accent-green',
          secondaryToken: '--color-accent-blue',
        },
        {
          id: 'seat-frame-2',
          title: { en: 'Reservation State Machine', hi: 'आरक्षण स्टेट मशीन' },
          caption: {
            en: 'Prevents conflicting bookings with atomic client-side confirmation.',
            hi: 'स्पष्ट कन्फर्मेशन के साथ विरोधाभासी बुकिंग को रोकता है।',
          },
          variant: 'wireframe',
          aspectRatio: '16/10',
          highlightMetric: 'Conflict-Free',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-text-cobalt',
        },
        {
          id: 'seat-frame-3',
          title: { en: 'Vercel Edge Preview', hi: 'Vercel एज प्रीव्यू' },
          caption: {
            en: 'Publicly hosted live demo ready for immediate evaluation.',
            hi: 'त्वरित मूल्यांकन के लिए सार्वजनिक रूप से होस्ट किया गया लाइव डेमो।',
          },
          variant: 'architecture',
          aspectRatio: '4/3',
          highlightMetric: 'Fast Load',
          primaryToken: '--color-text-cobalt',
          secondaryToken: '--color-accent-green',
        },
      ],
    },
  },
  {
    id: 'globacart-ecommerce',
    slug: 'globacart-ecommerce',
    indexCode: '04',
    title: 'GlobaCart E-Commerce Platform',
    category: 'Full-Stack',
    year: '2025',
    role: {
      en: 'Backend & Full-Stack Engineer',
      hi: 'बैकएंड और फुल-स्टैक इंजीनियर',
    },
    summary: {
      en: 'Spring Boot-based e-commerce backend application managing products, users, and orders with RESTful APIs, JPA persistence, and secure authentication.',
      hi: 'उत्पादों, उपयोगकर्ताओं और ऑर्डर के प्रबंधन के लिए RESTful API, JPA परसिस्टेंस और सुरक्षित प्रमाणीकरण के साथ Spring Boot आधारित ई-कॉमर्स बैकएंड एप्लिकेशन।',
    },
    challenge: {
      en: 'Model relational product catalogs, user sessions, and transactional order workflows cleanly across modular REST endpoints.',
      hi: 'मॉड्यूलर REST एंडपॉइंट्स पर रिलेशनल उत्पाद कैटलॉग, उपयोगकर्ता सत्र और ऑर्डर वर्कफ़्लो को स्वच्छता से मॉडल करना।',
    },
    solution: {
      en: 'Built layered Spring Boot controllers, services, and JPA repositories with structured authentication and extensible order-processing APIs.',
      hi: 'संरचित प्रमाणीकरण और विस्तार योग्य ऑर्डर-प्रोसेसिंग API के साथ लेयर्ड Spring Boot कंट्रोलर, सेवाएँ और JPA रिपॉज़िटरी बनाई।',
    },
    metrics: [
      { label: { en: 'Framework', hi: 'फ्रेमवर्क' }, value: 'Spring Boot' },
      { label: { en: 'Data layer', hi: 'डेटा लेयर' }, value: 'JPA / SQL' },
      { label: { en: 'API style', hi: 'API शैली' }, value: 'REST + Auth' },
    ],
    stack: ['Java', 'Spring Boot', 'JPA', 'REST API', 'JavaScript'],
    accentToken: '--color-accent-gold',
    liveUrl: 'https://github.com/SupriyaDutta167/GlobaCart',
    repoUrl: 'https://github.com/SupriyaDutta167/GlobaCart',
    visualTheme: {
      imageUrl: `${ASSET_BASE}images/projects/globacart-platform.jpg`,
      accentName: 'gold',
      pattern: 'hologram-mesh',
      primaryToken: '--color-accent-gold',
      secondaryToken: '--color-accent-orange',
      surfaceToken: '--color-bg-hero',
      thumbnailAlt: {
        en: 'GlobaCart Spring Boot REST and JPA service topology diagram',
        hi: 'GlobaCart Spring Boot REST और JPA सेवा संरचना आरेख',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'gc-frame-1',
          title: { en: 'Spring Boot Service Layers', hi: 'Spring Boot सेवा स्तर' },
          caption: {
            en: 'Controller, service, and JPA persistence separation for clean maintainability.',
            hi: 'आसान रखरखाव के लिए कंट्रोलर, सर्विस और JPA लेयर का पृथक्करण।',
          },
          variant: 'architecture',
          aspectRatio: '16/10',
          highlightMetric: 'RESTful',
          primaryToken: '--color-hologram-bottom',
          secondaryToken: '--color-accent-cyan',
        },
        {
          id: 'gc-frame-2',
          title: { en: 'Product & Order Entities', hi: 'उत्पाद और ऑर्डर मॉडल' },
          caption: {
            en: 'Relational JPA schema linking inventory, user accounts, and order records.',
            hi: 'इन्वेंटरी, उपयोगकर्ता खातों और ऑर्डर रिकॉर्ड को जोड़ने वाला JPA स्कीमा।',
          },
          variant: 'wireframe',
          aspectRatio: '16/10',
          highlightMetric: 'JPA Schema',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-text-cobalt',
        },
        {
          id: 'gc-frame-3',
          title: { en: 'Authenticated Checkout API', hi: 'प्रमाणीकृत चेकआउट API' },
          caption: {
            en: 'Token-verified endpoints safeguarding user profiles and order history.',
            hi: 'उपयोगकर्ता प्रोफ़ाइल और ऑर्डर इतिहास की सुरक्षा करने वाले सत्यापित एंडपॉइंट्स।',
          },
          variant: 'telemetry',
          aspectRatio: '4/3',
          highlightMetric: 'Secure Auth',
          primaryToken: '--color-accent-green',
          secondaryToken: '--color-accent-blue',
        },
      ],
    },
  },
  {
    id: 'automated-job-notifier',
    slug: 'automated-job-notifier',
    indexCode: '05',
    title: 'Automated Job Notifier',
    category: 'ML & Systems',
    year: '2026',
    role: {
      en: 'Python Automation Developer',
      hi: 'Python ऑटोमेशन डेवलपर',
    },
    summary: {
      en: 'Python automation service that continuously tracks relevant engineering job openings and dispatches instant, formatted Telegram alerts.',
      hi: 'Python ऑटोमेशन सेवा जो प्रासंगिक इंजीनियरिंग नौकरी के अवसरों को लगातार ट्रैक करती है और तुरंत स्वरूपित Telegram अलर्ट भेजती है।',
    },
    challenge: {
      en: 'Avoid missed opportunities and noisy duplicate alerts across frequent polling runs.',
      hi: 'बार-बार पोलिंग के दौरान छूटे हुए अवसरों और दोहराए गए शोर वाले अलर्ट से बचना।',
    },
    solution: {
      en: 'Implemented scheduled Python scraping/fetching with deduplication state and clean Telegram Bot API notifications.',
      hi: 'डिडुप्लिकेशन स्टेट और स्पष्ट Telegram Bot API सूचनाओं के साथ शेड्यूल्ड Python फेचिंग लागू की।',
    },
    metrics: [
      { label: { en: 'Language', hi: 'भाषा' }, value: 'Python' },
      { label: { en: 'Channel', hi: 'माध्यम' }, value: 'Telegram Bot' },
      { label: { en: 'GitHub stars', hi: 'GitHub स्टार्स' }, value: '1 ★' },
    ],
    stack: ['Python', 'Telegram API', 'Automation', 'Deduplication'],
    accentToken: '--color-accent-coral',
    liveUrl: 'https://github.com/SupriyaDutta167/Job-Notifier',
    repoUrl: 'https://github.com/SupriyaDutta167/Job-Notifier',
    visualTheme: {
      imageUrl: `${ASSET_BASE}images/projects/job-notifier.jpg`,
      accentName: 'coral',
      pattern: 'audio-spectrum',
      primaryToken: '--color-accent-coral',
      secondaryToken: '--color-accent-sky',
      surfaceToken: '--color-bg-tertiary',
      thumbnailAlt: {
        en: 'Automated Python job polling and Telegram dispatch pipeline',
        hi: 'स्वचालित Python जॉब पोलिंग और Telegram अलर्ट पाइपलाइन',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'jn-frame-1',
          title: { en: 'Polling & Filter Pipeline', hi: 'पोलिंग और फ़िल्टर पाइपलाइन' },
          caption: {
            en: 'Extracts matching listings and filters out previously seen postings.',
            hi: 'उपयुक्त अवसरों को निकालता है और पहले देखे गए पदों को फ़िल्टर करता है।',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: '0 Duplicates',
          primaryToken: '--color-text-cobalt',
          secondaryToken: '--color-accent-cyan',
        },
        {
          id: 'jn-frame-2',
          title: { en: 'Instant Telegram Dispatch', hi: 'त्वरित Telegram संदेश' },
          caption: {
            en: 'Delivers concise role links and metadata directly to Telegram.',
            hi: 'सीधे Telegram पर संक्षिप्त भूमिका लिंक और विवरण भेजता है।',
          },
          variant: 'render',
          aspectRatio: '16/10',
          highlightMetric: 'Real-Time',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-accent-green',
        },
        {
          id: 'jn-frame-3',
          title: { en: 'Lightweight Worker Loop', hi: 'हल्का वर्कर लूप' },
          caption: {
            en: 'Minimal Python footprint designed for reliable unattended runs.',
            hi: 'विश्वसनीय स्वचालित संचालन के लिए न्यूनतम Python संसाधन उपयोग।',
          },
          variant: 'architecture',
          aspectRatio: '4/3',
          highlightMetric: 'Python 3',
          primaryToken: '--color-accent-cyan',
          secondaryToken: '--color-hologram-bottom',
        },
      ],
    },
  },
  {
    id: 'realtime-news-classification',
    slug: 'realtime-news-classification',
    indexCode: '06',
    title: 'Real-Time News Classification',
    category: 'ML & Systems',
    year: '2025',
    role: {
      en: 'Machine Learning Developer',
      hi: 'मशीन लर्निंग डेवलपर',
    },
    summary: {
      en: 'Fast article categorization pipeline using TF-IDF feature extraction, NLP preprocessing, and Logistic Regression with comprehensive model evaluation for dynamic content filtering.',
      hi: 'गतिशील सामग्री फ़िल्टरिंग के लिए TF-IDF फ़ीचर निष्कर्षण, NLP प्रीप्रोसेसिंग और लॉजिस्टिक रिग्रेशन का उपयोग करने वाली तेज़ समाचार वर्गीकरण पाइपलाइन।',
    },
    challenge: {
      en: 'Classify incoming news streams with low inference overhead compared to heavy transformer baselines.',
      hi: 'भारी ट्रांसफ़ॉर्मर मॉडलों की तुलना में कम कंप्यूट लागत के साथ आने वाली समाचार स्ट्रीम को वर्गीकृत करना।',
    },
    solution: {
      en: 'Engineered a reproducible Python + scikit-learn TF-IDF and Logistic Regression workflow achieving high accuracy and rapid inference.',
      hi: 'उच्च सटीकता और तेज़ इन्फरेंस प्राप्त करने वाला Python + scikit-learn TF-IDF और लॉजिस्टिक रिग्रेशन वर्कफ़्लो तैयार किया।',
    },
    metrics: [
      { label: { en: 'Vectorizer', hi: 'वेक्टराइज़र' }, value: 'TF-IDF' },
      { label: { en: 'Classifier', hi: 'मॉडल' }, value: 'LogReg' },
      { label: { en: 'Runtime', hi: 'रनटाइम' }, value: 'Low-Latency' },
    ],
    stack: ['Python', 'TF-IDF', 'Logistic Regression', 'NLP', 'Jupyter'],
    accentToken: '--color-accent-blue',
    liveUrl:
      'https://github.com/SupriyaDutta167/Real-Time-News-Classification-Using-Logistic-Regression-and-Traditional-Machine-Learning-Techniques',
    repoUrl:
      'https://github.com/SupriyaDutta167/Real-Time-News-Classification-Using-Logistic-Regression-and-Traditional-Machine-Learning-Techniques',
    visualTheme: {
      imageUrl: `${ASSET_BASE}images/projects/news-classification.jpg`,
      accentName: 'blue',
      pattern: 'arcade-physics',
      primaryToken: '--color-accent-blue',
      secondaryToken: '--color-accent-green',
      surfaceToken: '--color-surface-primary',
      thumbnailAlt: {
        en: 'TF-IDF feature matrix and Logistic Regression classification accuracy visual',
        hi: 'TF-IDF फ़ीचर मैट्रिक्स और लॉजिस्टिक रिग्रेशन वर्गीकरण दृश्य',
      },
      svgViewBox: '0 0 640 400',
      gallery: [
        {
          id: 'nc-frame-1',
          title: { en: 'NLP Preprocessing & TF-IDF', hi: 'NLP प्रीप्रोसेसिंग और TF-IDF' },
          caption: {
            en: 'Tokenization, stopword cleanup, and weighted n-gram term matrices.',
            hi: 'टोकनाइज़ेशन, स्टॉपवर्ड सफ़ाई और भारित n-gram शब्द मैट्रिक्स।',
          },
          variant: 'wireframe',
          aspectRatio: '16/10',
          highlightMetric: 'TF-IDF',
          primaryToken: '--color-accent-blue',
          secondaryToken: '--color-accent-cyan',
        },
        {
          id: 'nc-frame-2',
          title: { en: 'Model Evaluation Metrics', hi: 'मॉडल मूल्यांकन मेट्रिक्स' },
          caption: {
            en: 'Confusion matrices, precision-recall curves, and multi-class F1 scores.',
            hi: 'कन्फ्यूज़न मैट्रिक्स, प्रिसिज़न-रिकॉल वक्र और मल्टी-क्लास F1 स्कोर।',
          },
          variant: 'telemetry',
          aspectRatio: '16/10',
          highlightMetric: 'Benchmarked',
          primaryToken: '--color-accent-green',
          secondaryToken: '--color-text-cobalt',
        },
        {
          id: 'nc-frame-3',
          title: { en: 'Fast Category Routing', hi: 'तेज़ श्रेणी रूटिंग' },
          caption: {
            en: 'Lightweight classifier built for real-time article tagging pipelines.',
            hi: 'रीयल-टाइम लेख टैगिंग पाइपलाइनों के लिए निर्मित हल्का क्लासिफ़ायर।',
          },
          variant: 'render',
          aspectRatio: '4/3',
          highlightMetric: 'MIT License',
          primaryToken: '--color-hologram-bottom',
          secondaryToken: '--color-accent-blue',
        },
      ],
    },
  },
];

/* ============================================================================
   Lab Experiments (Interactive Shader & System Models)
   ============================================================================ */

export interface LabExperiment {
  id: string;
  title: string;
  badge: string;
  category: ProjectCategory;
  description: LocalizedText;
  interactiveHint: LocalizedText;
  shaderKey: string;
  metricBadge: string;
  accentToken: PaletteToken;
  control: {
    uniformName: string;
    label: LocalizedText;
    min: number;
    max: number;
    defaultValue: number;
    unit: string;
  };
}

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'fresnel-hologram',
    title: 'Fresnel Hologram',
    badge: 'GLSL Fragment',
    category: 'Cloud & AI',
    description: {
      en: 'Custom hologram shader driving the 3D scene above with scanlines and rim glow.',
      hi: 'स्कैनलाइन और रिम ग्लो के साथ ऊपर 3D दृश्य को चलाने वाला कस्टम होलोग्राम शेडर।',
    },
    interactiveHint: {
      en: 'Move pointer across the hero to shift projection parallax.',
      hi: 'प्रोजेक्शन पैरेलैक्स बदलने के लिए पॉइंटर को हीरो पर घुमाएँ।',
    },
    shaderKey: 'fresnel-hologram',
    metricBadge: '60 FPS locked',
    accentToken: '--color-accent-blue',
    control: {
      uniformName: 'uRimIntensity',
      label: { en: 'Fresnel power', hi: 'फ्रेस्नेल तीव्रता' },
      min: 1.0,
      max: 4.5,
      defaultValue: 2.4,
      unit: 'x',
    },
  },
  {
    id: 'shard-pruning-sim',
    title: 'Shard Pruning Model',
    badge: 'Elasticsearch',
    category: 'ML & Systems',
    description: {
      en: 'Top-level query filtering routing lookups from 368 shards down to 4 targeted shards.',
      hi: '368 शार्ड से घटाकर केवल 4 लक्षित शार्ड तक लुकअप रूट करने वाली टॉप-लेवल क्वेरी फ़िल्टरिंग।',
    },
    interactiveHint: {
      en: 'Compare 480 ms baseline against 83 ms pruned lookup.',
      hi: '480 ms बेसलाइन की तुलना 83 ms प्रून्ड लुकअप से करें।',
    },
    shaderKey: 'shard-pruning',
    metricBadge: '83% faster',
    accentToken: '--color-accent-cyan',
    control: {
      uniformName: 'uShards',
      label: { en: 'Shards hit', hi: 'खोजे गए शार्ड' },
      min: 4,
      max: 368,
      defaultValue: 4,
      unit: 'shards',
    },
  },
  {
    id: 'dynamo-stream-guard',
    title: 'DynamoDB Stream Isolation',
    badge: 'AWS Lambda',
    category: 'Cloud & AI',
    description: {
      en: 'Per-record failure isolation preventing poison-pill retries and cutting S3 calls by 40%.',
      hi: 'प्रति-रिकॉर्ड विफलता आइसोलेशन जो अनावश्यक रीट्राई रोकता है और S3 कॉल 40% कम करता है।',
    },
    interactiveHint: {
      en: 'Eliminated 2 recurring CloudWatch production alarms.',
      hi: '2 आवर्ती CloudWatch प्रोडक्शन अलार्म समाप्त किए।',
    },
    shaderKey: 'dynamo-stream',
    metricBadge: '-40% S3 calls',
    accentToken: '--color-accent-green',
    control: {
      uniformName: 'uBatchSize',
      label: { en: 'Batch size', hi: 'बैच आकार' },
      min: 1,
      max: 100,
      defaultValue: 25,
      unit: 'rec',
    },
  },
  {
    id: 'friendsgram-social',
    title: 'FriendsGram & Full-Stack Apps',
    badge: 'Live Demos',
    category: 'Full-Stack',
    description: {
      en: 'Additional deployed web apps on GitHub including FriendsGram social platform and AJAX To-Do.',
      hi: 'GitHub पर FriendsGram सोशल प्लेटफॉर्म और AJAX To-Do सहित अन्य लाइव वेब एप्लिकेशन।',
    },
    interactiveHint: {
      en: 'Explore all 20 repositories on github.com/SupriyaDutta167.',
      hi: 'github.com/SupriyaDutta167 पर सभी 20 रिपॉज़िटरी देखें।',
    },
    shaderKey: 'friendsgram',
    metricBadge: '20 Repos',
    accentToken: '--color-hologram-bottom',
    control: {
      uniformName: 'uScale',
      label: { en: 'Public repos', hi: 'सार्वजनिक रेपो' },
      min: 1,
      max: 20,
      defaultValue: 20,
      unit: 'repos',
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
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/dsupriya167',
    href: 'https://www.linkedin.com/in/dsupriya167/',
    ariaLabel: {
      en: 'Connect with Supriya Dutta on LinkedIn (opens in new tab)',
      hi: 'LinkedIn पर सुप्रिया दत्ता से जुड़ें (नए टैब में खुलता है)',
    },
    external: true,
    placements: ['about', 'contact', 'footer'],
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@SupriyaDutta167',
    href: 'https://github.com/SupriyaDutta167',
    ariaLabel: {
      en: 'Visit Supriya Dutta on GitHub (opens in new tab)',
      hi: 'GitHub पर सुप्रिया दत्ता की प्रोफ़ाइल देखें (नए टैब में खुलता है)',
    },
    external: true,
    placements: ['about', 'contact', 'footer'],
  },
  {
    id: 'awwwards',
    label: 'Seat Booking (Live)',
    handle: 'seat-booking-system-beta',
    href: 'https://seat-booking-system-beta.vercel.app',
    ariaLabel: {
      en: 'Open Seat Booking System live demo on Vercel (opens in new tab)',
      hi: 'Vercel पर सीट बुकिंग सिस्टम लाइव डेमो खोलें (नए टैब में खुलता है)',
    },
    external: true,
    placements: ['contact', 'footer'],
  },
  {
    id: 'codepen',
    label: 'FriendsGram (Live)',
    handle: 'social-media-app',
    href: 'https://social-media-app-two-kappa.vercel.app',
    ariaLabel: {
      en: 'Open FriendsGram live web application (opens in new tab)',
      hi: 'FriendsGram लाइव वेब एप्लिकेशन खोलें (नए टैब में खुलता है)',
    },
    external: true,
    placements: ['contact', 'footer'],
  },
  {
    id: 'twitter',
    label: 'To-Do App (Live)',
    handle: 'to-do-app-gamma-ebon',
    href: 'https://to-do-app-gamma-ebon.vercel.app',
    ariaLabel: {
      en: 'Open To-Do App live web application (opens in new tab)',
      hi: 'To-Do App लाइव वेब एप्लिकेशन खोलें (नए टैब में खुलता है)',
    },
    external: true,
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
      value: 'cloud-sre' | 'search-finops' | 'ai-agents' | 'fullstack-web';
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
    hi: 'संपर्क शुरू करें',
  },
  heading: {
    en: 'Let us engineer reliable cloud & AI systems together.',
    hi: 'आइए साथ मिलकर विश्वसनीय क्लाउड और AI सिस्टम बनाएँ।',
  },
  description: {
    en: 'Interested in collaborating on AWS architectures, Elasticsearch optimization, AI SRE agents, or full-stack engineering? Send a brief note or connect via LinkedIn and GitHub.',
    hi: 'AWS आर्किटेक्चर, Elasticsearch अनुकूलन, AI SRE एजेंट या फुल-स्टैक इंजीनियरिंग पर सहयोग करना चाहते हैं? संक्षिप्त संदेश भेजें या LinkedIn व GitHub पर जुड़ें।',
  },
  fields: {
    nameLabel: { en: 'Your name', hi: 'आपका नाम' },
    namePlaceholder: { en: 'Aarav Sharma', hi: 'आरव शर्मा' },
    emailLabel: { en: 'Email address', hi: 'ईमेल पता' },
    emailPlaceholder: { en: 'aarav@company.example', hi: 'aarav@company.example' },
    scopeLabel: { en: 'Focus area', hi: 'मुख्य विषय' },
    scopeOptions: [
      {
        value: 'cloud-sre',
        label: { en: 'AWS Serverless & SRE Reliability', hi: 'AWS सर्वरलेस और SRE विश्वसनीयता' },
      },
      {
        value: 'search-finops',
        label: { en: 'Elasticsearch & Cloud FinOps', hi: 'Elasticsearch और क्लाउड FinOps' },
      },
      {
        value: 'ai-agents',
        label: { en: 'AI Agents & Automated RCA', hi: 'AI एजेंट और स्वचालित RCA' },
      },
      {
        value: 'fullstack-web',
        label: { en: 'Full-Stack / WebGL Engineering', hi: 'फुल-स्टैक / WebGL इंजीनियरिंग' },
      },
    ],
    messageLabel: { en: 'Project or role details', hi: 'प्रोजेक्ट या भूमिका का विवरण' },
    messagePlaceholder: {
      en: 'Share your team, technical stack, or problem statement.',
      hi: 'अपनी टीम, तकनीकी स्टैक या समस्या का संक्षिप्त विवरण साझा करें।',
    },
  },
  submitLabel: { en: 'Send inquiry', hi: 'संदेश भेजें' },
  submittingLabel: { en: 'Sending message…', hi: 'संदेश भेजा जा रहा है…' },
  successMessage: {
    en: 'Thanks for reaching out — your message has been queued and Supriya will reply shortly.',
    hi: 'संपर्क करने के लिए धन्यवाद — आपका संदेश प्राप्त हो गया है और सुप्रिया शीघ्र उत्तर देंगी।',
  },
  validationErrors: {
    nameRequired: {
      en: 'Please enter your name so I know who to reply to.',
      hi: 'कृपया अपना नाम दर्ज करें।',
    },
    emailInvalid: {
      en: 'Please enter a valid email address.',
      hi: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
    },
    messageTooShort: {
      en: 'Please share at least a short sentence about your inquiry.',
      hi: 'कृपया अपने संदेश के बारे में कम से कम एक छोटा वाक्य लिखें।',
    },
  },
};
