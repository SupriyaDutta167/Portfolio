import * as THREE from 'three';
import {
  AMBIENT_PARTICLE_SHADER,
  HOLOGRAM_COLORS,
  HOLOGRAM_CONE_SHADER,
  HOLOGRAM_CORE_SHADER,
  HOLOGRAM_DISC_SHADER,
} from './shaders.ts';

export type PortfolioSection = 'hero' | 'about' | 'projects' | 'contact';

export interface HologramSceneOptions {
  /** Maximum device pixel ratio (capped at <= 2). Defaults to 2. */
  maxPixelRatio?: number;
  /** Number of ambient geometric particles. Defaults to 720. */
  particleCount?: number;
  /** Optional initial active section. Defaults to 'hero'. */
  initialSection?: PortfolioSection;
  /** Whether clicking the canvas triggers a holographic pulse. Defaults to true. */
  interactiveClick?: boolean;
  /** Callback invoked if WebGL context cannot be initialized. */
  onFallback?: (reason: string) => void;
  /** Callback invoked when the hologram core is hovered or clicked. */
  onInteract?: (type: 'hover' | 'click') => void;
}

export interface HologramSceneStats {
  fps: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  webglAvailable: boolean;
  paused: boolean;
  activeSection: PortfolioSection;
}

interface SatelliteNode {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  phase: number;
  inclination: number;
  azimuthOffset: number;
  verticalAmp: number;
  spinSpeed: THREE.Vector3;
}

interface SectionPreset {
  rigOffset: THREE.Vector3;
  rigRotation: THREE.Euler;
  rigScale: number;
  cameraOffset: THREE.Vector3;
  lookAtOffset: THREE.Vector3;
  ringSpread: number;
  accentBias: number;
}

const SECTION_PRESETS: Record<PortfolioSection, SectionPreset> = {
  hero: {
    rigOffset: new THREE.Vector3(0.45, -0.05, 0),
    rigRotation: new THREE.Euler(0.05, -0.22, 0.02),
    rigScale: 1.0,
    cameraOffset: new THREE.Vector3(0, 0.15, 6.2),
    lookAtOffset: new THREE.Vector3(0.15, 0.05, 0),
    ringSpread: 1.0,
    accentBias: 0.0,
  },
  about: {
    rigOffset: new THREE.Vector3(-0.95, 0.08, 0.2),
    rigRotation: new THREE.Euler(0.12, 0.35, -0.05),
    rigScale: 1.06,
    cameraOffset: new THREE.Vector3(-0.35, 0.35, 5.75),
    lookAtOffset: new THREE.Vector3(-0.35, 0.12, 0),
    ringSpread: 1.12,
    accentBias: 0.35,
  },
  projects: {
    rigOffset: new THREE.Vector3(0.85, 0.15, -0.15),
    rigRotation: new THREE.Euler(-0.08, -0.52, 0.06),
    rigScale: 0.94,
    cameraOffset: new THREE.Vector3(0.45, 0.42, 6.55),
    lookAtOffset: new THREE.Vector3(0.25, 0.1, 0),
    ringSpread: 1.24,
    accentBias: 0.65,
  },
  contact: {
    rigOffset: new THREE.Vector3(0.0, -0.1, 0.15),
    rigRotation: new THREE.Euler(0.08, 0.1, 0.0),
    rigScale: 1.02,
    cameraOffset: new THREE.Vector3(0.0, 0.28, 5.9),
    lookAtOffset: new THREE.Vector3(0.0, 0.15, 0),
    ringSpread: 0.94,
    accentBias: 0.9,
  },
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export class HologramScene {
  private readonly hostElement: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ownsCanvas: boolean;
  private readonly options: Required<
    Pick<HologramSceneOptions, 'maxPixelRatio' | 'particleCount' | 'initialSection' | 'interactiveClick'>
  > &
    Pick<HologramSceneOptions, 'onFallback' | 'onInteract'>;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;

  private rigGroup: THREE.Group | null = null;
  private bustGroup: THREE.Group | null = null;
  private orbitalRings: THREE.Mesh[] = [];
  private wireframeCage: THREE.LineSegments | null = null;
  private satellites: SatelliteNode[] = [];
  private hitProxy: THREE.Mesh | null = null;

  private coreMaterial: THREE.ShaderMaterial | null = null;
  private innerCoreMaterial: THREE.ShaderMaterial | null = null;
  private coneMaterial: THREE.ShaderMaterial | null = null;
  private discMaterial: THREE.ShaderMaterial | null = null;
  private particleMaterial: THREE.ShaderMaterial | null = null;

  private readonly disposables: Array<{ dispose: () => void }> = [];

  private webglSupported = false;
  private disposed = false;
  private paused = false;
  private reducedMotion = false;

  private activeSection: PortfolioSection;
  private scrollProgress = 0;
  private smoothedScroll = 0;

  private readonly targetPointer = new THREE.Vector2(0, 0);
  private readonly currentPointer = new THREE.Vector2(0, 0);
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2(99, 99);

  private hovered = false;
  private hoverBlend = 0;
  private pulseIntensity = 0;
  private sectionAccentBlend = 0;

  private readonly currentRigPos = new THREE.Vector3();
  private readonly currentRigRot = new THREE.Euler();
  private currentRigScale = 1;
  private readonly currentCamPos = new THREE.Vector3(0, 0.15, 6.2);
  private readonly currentLookAt = new THREE.Vector3(0.15, 0.05, 0);

  private rafId: number | null = null;
  private lastFrameTime = 0;
  private elapsedTime = 0;

  // FPS telemetry tracking
  private fpsFrames = 0;
  private fpsLastSample = 0;
  private currentFps = 0;

  private resizeObserver: ResizeObserver | null = null;
  private motionMediaQuery: MediaQueryList | null = null;

  private readonly handleResizeBound = () => this.resize();
  private readonly handlePointerMoveBound = (e: PointerEvent) => this.onPointerMove(e);
  private readonly handlePointerLeaveBound = () => this.onPointerLeave();
  private readonly handleClickBound = (e: MouseEvent) => this.onCanvasClick(e);
  private readonly handleMotionChangeBound = (e: MediaQueryListEvent) => {
    this.reducedMotion = e.matches;
  };
  private readonly handleContextLostBound = (e: Event) => {
    e.preventDefault();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  };
  private readonly handleContextRestoredBound = () => {
    if (!this.paused && !this.disposed && this.webglSupported) {
      this.lastFrameTime = performance.now();
      this.startLoop();
    }
  };

  constructor(containerOrCanvas: HTMLElement | HTMLCanvasElement, options: HologramSceneOptions = {}) {
    this.options = {
      maxPixelRatio: Math.min(options.maxPixelRatio ?? 2, 2),
      particleCount: options.particleCount ?? 720,
      initialSection: options.initialSection ?? 'hero',
      interactiveClick: options.interactiveClick ?? true,
      onFallback: options.onFallback,
      onInteract: options.onInteract,
    };

    this.activeSection = this.options.initialSection;

    if (containerOrCanvas instanceof HTMLCanvasElement) {
      this.canvas = containerOrCanvas;
      this.hostElement = containerOrCanvas.parentElement ?? containerOrCanvas;
      this.ownsCanvas = false;
    } else {
      this.hostElement = containerOrCanvas;
      this.canvas = document.createElement('canvas');
      this.canvas.style.width = '100%';
      this.canvas.style.height = '100%';
      this.canvas.style.display = 'block';
      this.canvas.setAttribute('aria-hidden', 'true');
      this.hostElement.appendChild(this.canvas);
      this.ownsCanvas = true;
    }

    this.detectReducedMotion();
    this.initRendererAndScene();
  }

  private detectReducedMotion(): void {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      this.reducedMotion = false;
      return;
    }
    this.motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.motionMediaQuery.matches;
    if (typeof this.motionMediaQuery.addEventListener === 'function') {
      this.motionMediaQuery.addEventListener('change', this.handleMotionChangeBound);
    }
  }

  private initRendererAndScene(): void {
    try {
      const renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });

      const gl = renderer.getContext();
      if (!gl) {
        renderer.dispose();
        this.activateFallback('WebGL context returned null.');
        return;
      }

      const pixelRatio = Math.min(window.devicePixelRatio || 1, this.options.maxPixelRatio);
      renderer.setPixelRatio(pixelRatio);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;

      this.renderer = renderer;
      this.webglSupported = true;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'WebGL initialization failed.';
      this.activateFallback(message);
      return;
    }

    this.scene = new THREE.Scene();

    const { width, height } = this.measureHost();
    this.camera = new THREE.PerspectiveCamera(42, width / Math.max(height, 1), 0.1, 100);

    const initialPreset = SECTION_PRESETS[this.activeSection];
    this.currentRigPos.copy(initialPreset.rigOffset);
    this.currentRigRot.copy(initialPreset.rigRotation);
    this.currentRigScale = initialPreset.rigScale;
    this.currentCamPos.copy(initialPreset.cameraOffset);
    this.currentLookAt.copy(initialPreset.lookAtOffset);
    this.sectionAccentBlend = initialPreset.accentBias;

    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);

    this.setupLighting();
    this.buildHologramRig();
    this.buildAmbientParticles();
    this.resize(width, height);
    this.bindEvents();

    this.lastFrameTime = performance.now();
    this.fpsLastSample = this.lastFrameTime;
    this.startLoop();
  }

  private activateFallback(reason: string): void {
    this.webglSupported = false;
    this.hostElement.setAttribute('data-webgl-fallback', 'true');
    if (this.ownsCanvas && this.canvas.parentElement) {
      this.canvas.parentElement.removeChild(this.canvas);
    }
    this.options.onFallback?.(reason);
  }

  private measureHost(): { width: number; height: number } {
    const target = !this.ownsCanvas ? this.canvas : this.hostElement;
    const rect = target.getBoundingClientRect();
    const fallbackRect = this.hostElement.getBoundingClientRect();
    const width = Math.max(
      1,
      Math.round(rect.width || fallbackRect.width || target.clientWidth || window.innerWidth),
    );
    const height = Math.max(
      1,
      Math.round(rect.height || fallbackRect.height || target.clientHeight || window.innerHeight),
    );
    return { width, height };
  }

  private setupLighting(): void {
    if (!this.scene) return;

    const ambient = new THREE.AmbientLight(0xe9edf6, 0.75);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x176cfe, 2.2);
    keyLight.position.set(3.5, 4.5, 4.0);
    this.scene.add(keyLight);

    const cyanFill = new THREE.PointLight(0x0086bb, 3.2, 14, 1.8);
    cyanFill.position.set(-2.6, -0.8, 2.5);
    this.scene.add(cyanFill);

    const emeraldRim = new THREE.PointLight(0x22904b, 1.5, 12, 2.0);
    emeraldRim.position.set(2.4, 1.8, -2.5);
    this.scene.add(emeraldRim);
  }

  private buildHologramRig(): void {
    if (!this.scene) return;

    const rig = new THREE.Group();
    rig.position.copy(this.currentRigPos);
    rig.rotation.copy(this.currentRigRot);
    rig.scale.setScalar(this.currentRigScale);
    this.rigGroup = rig;
    this.scene.add(rig);

    const colorBottom = new THREE.Color(HOLOGRAM_COLORS.hologramBottom);
    const colorCyan = new THREE.Color(HOLOGRAM_COLORS.accentCyan);
    const colorBlue = new THREE.Color(HOLOGRAM_COLORS.accentBlue);
    const colorGreen = new THREE.Color(HOLOGRAM_COLORS.accentGreen);

    // 1. Sculpted Holographic Bust / Core Assembly
    const bustGroup = new THREE.Group();
    this.bustGroup = bustGroup;
    rig.add(bustGroup);

    // Stylized geometric bust profile via LatheGeometry (pedestal -> shoulders -> neck -> head)
    const bustProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -0.92),
      new THREE.Vector2(0.46, -0.9),
      new THREE.Vector2(0.58, -0.74),
      new THREE.Vector2(0.68, -0.45),
      new THREE.Vector2(0.62, -0.2),
      new THREE.Vector2(0.24, -0.06),
      new THREE.Vector2(0.18, 0.08),
      new THREE.Vector2(0.28, 0.22),
      new THREE.Vector2(0.37, 0.42),
      new THREE.Vector2(0.36, 0.68),
      new THREE.Vector2(0.26, 0.88),
      new THREE.Vector2(0.11, 0.99),
      new THREE.Vector2(0.005, 1.02),
    ];

    const bustGeometry = new THREE.LatheGeometry(bustProfile, 36);
    this.disposables.push(bustGeometry);

    this.coreMaterial = new THREE.ShaderMaterial({
      vertexShader: HOLOGRAM_CORE_SHADER.vertexShader,
      fragmentShader: HOLOGRAM_CORE_SHADER.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uGlitch: { value: 0.14 },
        uReducedMotion: { value: this.reducedMotion ? 1 : 0 },
        uWaveAmplitude: { value: 0.028 },
        uAlpha: { value: 0.92 },
        uScanlineDensity: { value: 44.0 },
        uSectionAccent: { value: this.sectionAccentBlend },
        uColorBottom: { value: colorBottom },
        uColorMid: { value: colorCyan },
        uColorTop: { value: colorBlue },
        uColorAccentGreen: { value: colorGreen },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.disposables.push(this.coreMaterial);

    const bustMesh = new THREE.Mesh(bustGeometry, this.coreMaterial);
    bustGroup.add(bustMesh);

    // Inner faceted core crystal for depth inside the bust silhouette
    const innerCoreGeometry = new THREE.IcosahedronGeometry(0.38, 1);
    this.disposables.push(innerCoreGeometry);

    this.innerCoreMaterial = new THREE.ShaderMaterial({
      vertexShader: HOLOGRAM_CORE_SHADER.vertexShader,
      fragmentShader: HOLOGRAM_CORE_SHADER.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uGlitch: { value: 0.06 },
        uReducedMotion: { value: this.reducedMotion ? 1 : 0 },
        uWaveAmplitude: { value: 0.015 },
        uAlpha: { value: 0.65 },
        uScanlineDensity: { value: 26.0 },
        uSectionAccent: { value: this.sectionAccentBlend },
        uColorBottom: { value: colorCyan },
        uColorMid: { value: colorBlue },
        uColorTop: { value: new THREE.Color(HOLOGRAM_COLORS.highlightIce) },
        uColorAccentGreen: { value: colorGreen },
      },
      transparent: true,
      depthWrite: false,
      wireframe: true,
      blending: THREE.AdditiveBlending,
    });
    this.disposables.push(this.innerCoreMaterial);

    const innerCoreMesh = new THREE.Mesh(innerCoreGeometry, this.innerCoreMaterial);
    innerCoreMesh.position.set(0, -0.42, 0);
    bustGroup.add(innerCoreMesh);

    // 2. Floating Wireframe Icosahedron Cage
    const icoBase = new THREE.IcosahedronGeometry(1.38, 1);
    const icoEdges = new THREE.EdgesGeometry(icoBase);
    icoBase.dispose();
    this.disposables.push(icoEdges);

    const cageMaterial = new THREE.LineBasicMaterial({
      color: 0x0086bb,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.disposables.push(cageMaterial);

    const cage = new THREE.LineSegments(icoEdges, cageMaterial);
    this.wireframeCage = cage;
    rig.add(cage);

    // 3. Rotating Orbital Rings
    const ringSpecs = [
      { radius: 1.52, tube: 0.013, color: 0x176cfe, opacity: 0.72, tiltX: 1.18, tiltY: 0.34, tiltZ: 0.2 },
      { radius: 1.78, tube: 0.01, color: 0x0086bb, opacity: 0.58, tiltX: -0.92, tiltY: 0.65, tiltZ: -0.4 },
      { radius: 2.04, tube: 0.008, color: 0xe9edf6, opacity: 0.36, tiltX: 0.48, tiltY: -1.05, tiltZ: 0.85 },
    ];

    for (const spec of ringSpecs) {
      const torusGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 12, 96);
      const torusMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.disposables.push(torusGeo, torusMat);

      const ringMesh = new THREE.Mesh(torusGeo, torusMat);
      ringMesh.rotation.set(spec.tiltX, spec.tiltY, spec.tiltZ);
      this.orbitalRings.push(ringMesh);
      rig.add(ringMesh);
    }

    // 4. Volumetric Projection Cone
    const coneGeo = new THREE.CylinderGeometry(1.55, 0.36, 2.5, 48, 1, true);
    this.disposables.push(coneGeo);

    this.coneMaterial = new THREE.ShaderMaterial({
      vertexShader: HOLOGRAM_CONE_SHADER.vertexShader,
      fragmentShader: HOLOGRAM_CONE_SHADER.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uReducedMotion: { value: this.reducedMotion ? 1 : 0 },
        uColorBottom: { value: colorBottom },
        uColorTop: { value: colorCyan },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.disposables.push(this.coneMaterial);

    const coneMesh = new THREE.Mesh(coneGeo, this.coneMaterial);
    coneMesh.position.set(0, -0.05, 0);
    rig.add(coneMesh);

    // 5. Holographic Base Emitter Disc + Precision Outer Bezel
    const discGeo = new THREE.CircleGeometry(1.36, 64);
    this.disposables.push(discGeo);

    this.discMaterial = new THREE.ShaderMaterial({
      vertexShader: HOLOGRAM_DISC_SHADER.vertexShader,
      fragmentShader: HOLOGRAM_DISC_SHADER.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uReducedMotion: { value: this.reducedMotion ? 1 : 0 },
        uColorInner: { value: colorBlue },
        uColorOuter: { value: colorBottom },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.disposables.push(this.discMaterial);

    const discMesh = new THREE.Mesh(discGeo, this.discMaterial);
    discMesh.rotation.x = -Math.PI / 2;
    discMesh.position.y = -1.3;
    rig.add(discMesh);

    const bezelGeo = new THREE.RingGeometry(1.35, 1.41, 64);
    const bezelMat = new THREE.MeshBasicMaterial({
      color: 0x0086bb,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.disposables.push(bezelGeo, bezelMat);

    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.rotation.x = -Math.PI / 2;
    bezelMesh.position.y = -1.295;
    rig.add(bezelMesh);

    // 6. Floating Code / Node Satellites
    const satelliteGeometries = [
      new THREE.OctahedronGeometry(0.068, 0),
      new THREE.BoxGeometry(0.088, 0.088, 0.088),
      new THREE.TetrahedronGeometry(0.072, 0),
    ];
    const satellitePalette = [0x176cfe, 0x0086bb, 0x22904b];
    const satelliteMaterials = satellitePalette.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.75,
          metalness: 0.35,
          roughness: 0.25,
          transparent: true,
          opacity: 0.9,
        }),
    );

    this.disposables.push(...satelliteGeometries, ...satelliteMaterials);

    const satelliteCount = 10;
    for (let i = 0; i < satelliteCount; i++) {
      const geo = satelliteGeometries[i % satelliteGeometries.length];
      const mat = satelliteMaterials[i % satelliteMaterials.length];
      const mesh = new THREE.Mesh(geo, mat);

      const radius = 1.55 + (i % 4) * 0.24;
      const speed = (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 5) * 0.08);
      const phase = (i / satelliteCount) * Math.PI * 2;
      const inclination = ((i % 3) - 1) * 0.42;
      const azimuthOffset = i * 0.62;
      const verticalAmp = 0.16 + (i % 3) * 0.1;

      rig.add(mesh);
      this.satellites.push({
        mesh,
        radius,
        speed,
        phase,
        inclination,
        azimuthOffset,
        verticalAmp,
        spinSpeed: new THREE.Vector3(0.6 + (i % 3) * 0.3, 0.9 + (i % 2) * 0.4, 0.4),
      });
    }

    // 7. Invisible Raycast Hit Proxy for crisp hover & click interaction
    const hitGeo = new THREE.SphereGeometry(1.65, 16, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    this.disposables.push(hitGeo, hitMat);

    this.hitProxy = new THREE.Mesh(hitGeo, hitMat);
    rig.add(this.hitProxy);
  }

  private buildAmbientParticles(): void {
    if (!this.scene) return;

    const count = this.reducedMotion
      ? Math.min(this.options.particleCount, 320)
      : this.options.particleCount;

    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);
    const shapes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color(HOLOGRAM_COLORS.accentBlue),
      new THREE.Color(HOLOGRAM_COLORS.accentCyan),
      new THREE.Color(HOLOGRAM_COLORS.accentGreen),
      new THREE.Color(HOLOGRAM_COLORS.backgroundNavy),
    ];

    for (let i = 0; i < count; i++) {
      // Distribute in an atmospheric sky volume around and behind the hologram
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 3.2 + Math.random() * 11.5;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta) * 1.35;
      positions[i * 3 + 1] = (Math.random() - 0.46) * 10.5;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 2.4;

      scales[i] = 0.65 + Math.random() * 1.85;
      seeds[i] = Math.random();
      shapes[i] = Math.random();

      // Bias toward cyan & blue with green and navy accents
      const r = Math.random();
      const color =
        r < 0.36 ? palette[0] : r < 0.7 ? palette[1] : r < 0.86 ? palette[2] : palette[3];

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute('aShape', new THREE.BufferAttribute(shapes, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    this.disposables.push(geometry);

    const pixelRatio = this.renderer?.getPixelRatio() ?? 1;
    this.particleMaterial = new THREE.ShaderMaterial({
      vertexShader: AMBIENT_PARTICLE_SHADER.vertexShader,
      fragmentShader: AMBIENT_PARTICLE_SHADER.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uPulse: { value: 0 },
        uReducedMotion: { value: this.reducedMotion ? 1 : 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.disposables.push(this.particleMaterial);

    const points = new THREE.Points(geometry, this.particleMaterial);
    points.frustumCulled = false;
    this.scene.add(points);
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResizeBound, { passive: true });
    window.addEventListener('pointermove', this.handlePointerMoveBound, { passive: true });
    window.addEventListener('pointerleave', this.handlePointerLeaveBound, { passive: true });

    this.canvas.addEventListener('webglcontextlost', this.handleContextLostBound);
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestoredBound);

    if (this.options.interactiveClick) {
      this.canvas.addEventListener('click', this.handleClickBound);
    }

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.hostElement);
    }
  }

  private onPointerMove(event: PointerEvent): void {
    const width = Math.max(window.innerWidth, 1);
    const height = Math.max(window.innerHeight, 1);

    const nx = (event.clientX / width) * 2 - 1;
    const ny = -(event.clientY / height) * 2 + 1;
    this.targetPointer.set(clamp(nx, -1, 1), clamp(ny, -1, 1));

    const rect = this.canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const cx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const cy = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      this.pointerNdc.set(cx, cy);
      this.updateHoverRaycast();
    }
  }

  private onPointerLeave(): void {
    this.targetPointer.set(0, 0);
    this.pointerNdc.set(99, 99);
    this.setHovered(false);
  }

  private onCanvasClick(event: MouseEvent): void {
    if (!this.webglSupported || this.disposed) return;

    const rect = this.canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      this.pointerNdc.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      this.updateHoverRaycast();
    }

    this.triggerPulse(this.hovered ? 1.25 : 0.9);
    this.options.onInteract?.('click');
  }

  private updateHoverRaycast(): void {
    if (!this.camera || !this.hitProxy) return;

    if (Math.abs(this.pointerNdc.x) > 1 || Math.abs(this.pointerNdc.y) > 1) {
      this.setHovered(false);
      return;
    }

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObject(this.hitProxy, false);
    const isHit = hits.length > 0;
    if (isHit && !this.hovered) {
      this.options.onInteract?.('hover');
    }
    this.setHovered(isHit);
  }

  /** Set normalized pointer parallax coordinates in [-1, 1]. */
  public setPointer(x: number, y: number): void {
    this.targetPointer.set(clamp(x, -1, 1), clamp(y, -1, 1));
  }

  /** Set scroll progress in [0, 1] to drive camera & rig choreography. */
  public setScrollProgress(progress: number): void {
    this.scrollProgress = clamp(progress, 0, 1);
  }

  /** Transition hologram framing and accent energy to a portfolio section. */
  public setActiveSection(section: PortfolioSection): void {
    this.activeSection = section;
  }

  /** Programmatically toggle hover state (amplifies rim energy & ring speed). */
  public setHovered(hovered: boolean): void {
    this.hovered = hovered;
    this.canvas.style.cursor = hovered ? 'pointer' : '';
  }

  /** Trigger a radial holographic pulse burst. */
  public triggerPulse(intensity = 1): void {
    if (!this.webglSupported || this.disposed) return;
    const scale = this.reducedMotion ? 0.35 : 1.0;
    this.pulseIntensity = clamp(Math.max(this.pulseIntensity, intensity * scale), 0, 2.0);
  }

  /** Pause or resume the render loop. */
  public setPaused(paused: boolean): void {
    if (this.paused === paused) return;
    this.paused = paused;

    if (paused) {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    } else if (this.webglSupported && !this.disposed) {
      this.lastFrameTime = performance.now();
      this.fpsLastSample = this.lastFrameTime;
      this.fpsFrames = 0;
      this.startLoop();
    }
  }

  /** Update viewport and renderer dimensions. */
  public resize(width?: number, height?: number): void {
    if (!this.renderer || !this.camera || this.disposed) return;

    const measured = this.measureHost();
    const w = Math.max(1, width ?? measured.width);
    const h = Math.max(1, height ?? measured.height);

    const pixelRatio = Math.min(window.devicePixelRatio || 1, this.options.maxPixelRatio);
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(w, h, false);

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    if (this.particleMaterial) {
      this.particleMaterial.uniforms.uPixelRatio.value = pixelRatio;
    }
  }

  /** Whether WebGL initialized successfully. */
  public isWebGLAvailable(): boolean {
    return this.webglSupported;
  }

  /** Live telemetry snapshot for HUD display. */
  public getStats(): HologramSceneStats {
    const info = this.renderer?.info.render;
    const memory = this.renderer?.info.memory;

    return {
      fps: this.paused ? 0 : this.currentFps,
      drawCalls: info?.calls ?? 0,
      triangles: info?.triangles ?? 0,
      geometries: memory?.geometries ?? 0,
      textures: memory?.textures ?? 0,
      webglAvailable: this.webglSupported,
      paused: this.paused,
      activeSection: this.activeSection,
    };
  }

  private startLoop(): void {
    if (this.rafId !== null || this.paused || this.disposed) return;
    const tick = (now: number) => {
      if (this.paused || this.disposed) {
        this.rafId = null;
        return;
      }
      this.update(now);
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private update(now: number): void {
    const rawDelta = (now - this.lastFrameTime) / 1000;
    const dt = clamp(rawDelta, 0.0001, 0.1);
    this.lastFrameTime = now;

    // FPS measurement every 500ms
    this.fpsFrames++;
    const fpsElapsed = now - this.fpsLastSample;
    if (fpsElapsed >= 500) {
      this.currentFps = Math.round((this.fpsFrames * 1000) / fpsElapsed);
      this.fpsFrames = 0;
      this.fpsLastSample = now;
    }

    const motionRate = this.reducedMotion ? 0.16 : 1.0;
    this.elapsedTime += dt * motionRate;

    // Smooth input & decay states
    const smoothFactor = 1 - Math.exp(-dt * 6.5);
    this.currentPointer.lerp(this.targetPointer, smoothFactor);
    this.smoothedScroll = lerp(this.smoothedScroll, this.scrollProgress, smoothFactor);
    this.hoverBlend = lerp(this.hoverBlend, this.hovered ? 1 : 0, smoothFactor);
    this.pulseIntensity = Math.max(0, this.pulseIntensity - dt * 1.45);

    const preset = SECTION_PRESETS[this.activeSection];
    this.sectionAccentBlend = lerp(this.sectionAccentBlend, preset.accentBias, 1 - Math.exp(-dt * 3.5));

    // Scroll-driven choreography layered atop section preset
    const scrollAngle = this.smoothedScroll * Math.PI * 1.35;
    const scrollLift = Math.sin(this.smoothedScroll * Math.PI) * 0.25;
    const scrollDepth = Math.sin(this.smoothedScroll * Math.PI * 2) * 0.35;

    const parallaxStrength = this.reducedMotion ? 0.08 : 0.28;
    const targetRigX = preset.rigOffset.x + this.currentPointer.x * parallaxStrength * 0.55;
    const targetRigY =
      preset.rigOffset.y +
      scrollLift +
      this.currentPointer.y * parallaxStrength * 0.4 +
      Math.sin(this.elapsedTime * 1.35) * (this.reducedMotion ? 0.015 : 0.065);
    const targetRigZ = preset.rigOffset.z;

    const rigSmooth = 1 - Math.exp(-dt * 4.2);
    this.currentRigPos.x = lerp(this.currentRigPos.x, targetRigX, rigSmooth);
    this.currentRigPos.y = lerp(this.currentRigPos.y, targetRigY, rigSmooth);
    this.currentRigPos.z = lerp(this.currentRigPos.z, targetRigZ, rigSmooth);

    const targetRotX =
      preset.rigRotation.x - this.currentPointer.y * parallaxStrength * 0.45;
    const targetRotY =
      preset.rigRotation.y +
      scrollAngle * 0.45 +
      this.currentPointer.x * parallaxStrength * 0.85;
    const targetRotZ = preset.rigRotation.z - this.currentPointer.x * parallaxStrength * 0.15;

    this.currentRigRot.x = lerp(this.currentRigRot.x, targetRotX, rigSmooth);
    this.currentRigRot.y = lerp(this.currentRigRot.y, targetRotY, rigSmooth);
    this.currentRigRot.z = lerp(this.currentRigRot.z, targetRotZ, rigSmooth);

    const targetScale = preset.rigScale * (1 + this.hoverBlend * 0.03 + this.pulseIntensity * 0.04);
    this.currentRigScale = lerp(this.currentRigScale, targetScale, rigSmooth);

    if (this.rigGroup) {
      this.rigGroup.position.copy(this.currentRigPos);
      this.rigGroup.rotation.copy(this.currentRigRot);
      this.rigGroup.scale.setScalar(this.currentRigScale);
    }

    // Subtle bust levitation & slow idle rotation
    if (this.bustGroup) {
      this.bustGroup.rotation.y = Math.sin(this.elapsedTime * 0.55) * 0.25;
      this.bustGroup.position.y = Math.sin(this.elapsedTime * 1.6) * (this.reducedMotion ? 0.01 : 0.045);
    }

    // Wireframe cage counter-rotation & breath
    if (this.wireframeCage) {
      this.wireframeCage.rotation.y -= dt * 0.24 * motionRate;
      this.wireframeCage.rotation.x += dt * 0.11 * motionRate;
      const cageScale =
        preset.ringSpread * (1 + Math.sin(this.elapsedTime * 1.1) * 0.025 + this.pulseIntensity * 0.08);
      this.wireframeCage.scale.setScalar(cageScale);
    }

    // Orbital rings rotation
    const ringBoost = 1 + this.hoverBlend * 0.65 + this.pulseIntensity * 1.8;
    for (let i = 0; i < this.orbitalRings.length; i++) {
      const ring = this.orbitalRings[i];
      const dir = i % 2 === 0 ? 1 : -1;
      const baseSpeed = 0.22 + i * 0.09;
      ring.rotation.z += dt * baseSpeed * dir * ringBoost * motionRate;
      ring.rotation.x += dt * 0.06 * dir * motionRate;
      const ringScale = preset.ringSpread + this.pulseIntensity * 0.06 * (i + 1) * 0.35;
      ring.scale.setScalar(ringScale);
    }

    // Floating code/node satellites
    const satExpansion = 1 + this.hoverBlend * 0.08 + this.pulseIntensity * 0.22;
    for (let i = 0; i < this.satellites.length; i++) {
      const sat = this.satellites[i];
      const angle = this.elapsedTime * sat.speed + sat.phase + this.smoothedScroll * 1.2;
      const r = sat.radius * satExpansion;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y =
        Math.sin(angle * 1.5 + sat.azimuthOffset) * sat.verticalAmp +
        Math.sin(angle) * sat.inclination;

      sat.mesh.position.set(x, y, z);
      sat.mesh.rotation.x += dt * sat.spinSpeed.x * motionRate;
      sat.mesh.rotation.y += dt * sat.spinSpeed.y * motionRate;
      sat.mesh.rotation.z += dt * sat.spinSpeed.z * motionRate;
    }

    // Camera choreography
    if (this.camera) {
      const targetCamX =
        preset.cameraOffset.x - this.currentPointer.x * (this.reducedMotion ? 0.08 : 0.38);
      const targetCamY =
        preset.cameraOffset.y -
        this.currentPointer.y * (this.reducedMotion ? 0.06 : 0.24) +
        this.smoothedScroll * 0.25;
      const targetCamZ = preset.cameraOffset.z + scrollDepth;

      this.currentCamPos.x = lerp(this.currentCamPos.x, targetCamX, rigSmooth);
      this.currentCamPos.y = lerp(this.currentCamPos.y, targetCamY, rigSmooth);
      this.currentCamPos.z = lerp(this.currentCamPos.z, targetCamZ, rigSmooth);

      this.currentLookAt.lerp(preset.lookAtOffset, rigSmooth);

      this.camera.position.copy(this.currentCamPos);
      this.camera.lookAt(this.currentLookAt);
    }

    // Update shader uniforms
    const effectivePulse = clamp(this.pulseIntensity + this.hoverBlend * 0.28, 0, 2);
    const reducedFlag = this.reducedMotion ? 1 : 0;

    if (this.coreMaterial) {
      this.coreMaterial.uniforms.uTime.value = this.elapsedTime;
      this.coreMaterial.uniforms.uPulse.value = effectivePulse;
      this.coreMaterial.uniforms.uReducedMotion.value = reducedFlag;
      this.coreMaterial.uniforms.uSectionAccent.value = this.sectionAccentBlend;
    }

    if (this.innerCoreMaterial) {
      this.innerCoreMaterial.uniforms.uTime.value = this.elapsedTime;
      this.innerCoreMaterial.uniforms.uPulse.value = effectivePulse;
      this.innerCoreMaterial.uniforms.uReducedMotion.value = reducedFlag;
      this.innerCoreMaterial.uniforms.uSectionAccent.value = this.sectionAccentBlend;
    }

    if (this.coneMaterial) {
      this.coneMaterial.uniforms.uTime.value = this.elapsedTime;
      this.coneMaterial.uniforms.uPulse.value = effectivePulse;
      this.coneMaterial.uniforms.uReducedMotion.value = reducedFlag;
    }

    if (this.discMaterial) {
      this.discMaterial.uniforms.uTime.value = this.elapsedTime;
      this.discMaterial.uniforms.uPulse.value = effectivePulse;
      this.discMaterial.uniforms.uReducedMotion.value = reducedFlag;
    }

    if (this.particleMaterial) {
      this.particleMaterial.uniforms.uTime.value = this.elapsedTime;
      this.particleMaterial.uniforms.uPulse.value = effectivePulse;
      this.particleMaterial.uniforms.uReducedMotion.value = reducedFlag;
      (this.particleMaterial.uniforms.uPointer.value as THREE.Vector2).copy(this.currentPointer);
    }
  }

  private render(): void {
    if (!this.renderer || !this.scene || !this.camera) return;
    this.renderer.render(this.scene, this.camera);
  }

  /** Cleanly dispose all GPU resources, observers, listeners, and owned DOM nodes. */
  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.paused = true;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    window.removeEventListener('resize', this.handleResizeBound);
    window.removeEventListener('pointermove', this.handlePointerMoveBound);
    window.removeEventListener('pointerleave', this.handlePointerLeaveBound);

    this.canvas.removeEventListener('webglcontextlost', this.handleContextLostBound);
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestoredBound);

    if (this.options.interactiveClick) {
      this.canvas.removeEventListener('click', this.handleClickBound);
    }

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    if (this.motionMediaQuery && typeof this.motionMediaQuery.removeEventListener === 'function') {
      this.motionMediaQuery.removeEventListener('change', this.handleMotionChangeBound);
    }

    for (const item of this.disposables) {
      item.dispose();
    }
    this.disposables.length = 0;

    this.scene?.clear();

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }

    if (this.ownsCanvas && this.canvas.parentElement) {
      this.canvas.parentElement.removeChild(this.canvas);
    }

    this.scene = null;
    this.camera = null;
    this.rigGroup = null;
    this.bustGroup = null;
    this.orbitalRings.length = 0;
    this.satellites.length = 0;
    this.wireframeCage = null;
    this.hitProxy = null;
  }
}
