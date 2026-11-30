import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  AMBIENT_PARTICLE_SHADER,
  HOLOGRAM_COLORS,
  HOLOGRAM_DISC_SHADER,
} from './shaders.ts';

export type PortfolioSection = 'hero' | 'about' | 'projects' | 'contact';

export interface HologramSceneOptions {
  /** Maximum device pixel ratio (capped at <= 2). Defaults to 2. */
  maxPixelRatio?: number;
  /** Number of ambient geometric particles. Defaults to 680. */
  particleCount?: number;
  /** Optional initial active section. Defaults to 'hero'. */
  initialSection?: PortfolioSection;
  /** Whether clicking the canvas triggers a holographic pulse. Defaults to true. */
  interactiveClick?: boolean;
  /** Callback invoked if WebGL context cannot be initialized. */
  onFallback?: (reason: string) => void;
  /** Callback invoked when the 3D character/studio is hovered or clicked. */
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
    rigOffset: new THREE.Vector3(1.52, -0.14, 0.15),
    rigRotation: new THREE.Euler(0.06, -0.26, 0.0),
    rigScale: 1.08,
    cameraOffset: new THREE.Vector3(0.0, 0.72, 5.75),
    lookAtOffset: new THREE.Vector3(0.55, 0.22, 0),
    ringSpread: 1.0,
    accentBias: 0.0,
  },
  about: {
    rigOffset: new THREE.Vector3(-1.15, -0.1, 0.15),
    rigRotation: new THREE.Euler(0.1, 0.34, -0.02),
    rigScale: 1.02,
    cameraOffset: new THREE.Vector3(-0.3, 0.85, 5.95),
    lookAtOffset: new THREE.Vector3(-0.35, 0.18, 0),
    ringSpread: 1.12,
    accentBias: 0.35,
  },
  projects: {
    rigOffset: new THREE.Vector3(1.1, -0.05, -0.15),
    rigRotation: new THREE.Euler(0.04, -0.42, 0.02),
    rigScale: 0.94,
    cameraOffset: new THREE.Vector3(0.35, 0.95, 6.4),
    lookAtOffset: new THREE.Vector3(0.25, 0.15, 0),
    ringSpread: 1.2,
    accentBias: 0.65,
  },
  contact: {
    rigOffset: new THREE.Vector3(0.0, -0.18, 0.15),
    rigRotation: new THREE.Euler(0.06, 0.1, 0.0),
    rigScale: 1.02,
    cameraOffset: new THREE.Vector3(0.0, 0.82, 6.0),
    lookAtOffset: new THREE.Vector3(0.0, 0.2, 0),
    ringSpread: 0.96,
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
  private controls: OrbitControls | null = null;
  private isOrbitDragging = false;
  private envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private lanternMaterials: THREE.MeshStandardMaterial[] = [];
  private fog: THREE.FogExp2 | null = null;

  private rigGroup: THREE.Group | null = null;
  private torsoGroup: THREE.Group | null = null;
  private headGroup: THREE.Group | null = null;
  private leftPupil: THREE.Mesh | null = null;
  private rightPupil: THREE.Mesh | null = null;
  private leftArmGroup: THREE.Group | null = null;
  private rightArmGroup: THREE.Group | null = null;
  private steamPuffs: THREE.Mesh[] = [];
  private orbitalRings: THREE.Mesh[] = [];
  private satellites: SatelliteNode[] = [];
  private hitProxy: THREE.Mesh | null = null;
  private pointerLight: THREE.PointLight | null = null;
  private hemiLight: THREE.HemisphereLight | null = null;
  private keyLight: THREE.DirectionalLight | null = null;

  private leftScreenCtx: CanvasRenderingContext2D | null = null;
  private leftScreenTex: THREE.CanvasTexture | null = null;
  private rightScreenCtx: CanvasRenderingContext2D | null = null;
  private rightScreenTex: THREE.CanvasTexture | null = null;
  private lastScreenDraw = 0;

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
  private readonly currentCamPos = new THREE.Vector3(0, 0.85, 6.25);
  private readonly currentLookAt = new THREE.Vector3(0.45, 0.12, 0);

  private rafId: number | null = null;
  private lastFrameTime = 0;
  private elapsedTime = 0;

  private fpsFrames = 0;
  private fpsLastSample = 0;
  private currentFps = 0;

  private resizeObserver: ResizeObserver | null = null;
  private motionMediaQuery: MediaQueryList | null = null;

  private readonly handleResizeBound = () => this.resize();
  private readonly handlePointerMoveBound = (e: PointerEvent) => this.onPointerMove(e);
  private readonly handlePointerLeaveBound = () => this.onPointerLeave();
  private readonly handleClickBound = (e: MouseEvent) => this.onCanvasClick(e);
  private readonly handleTouchGuardBound = (e: PointerEvent) => {
    if (e.pointerType === 'touch') {
      e.stopImmediatePropagation();
    }
  };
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
      particleCount: options.particleCount ?? 680,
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
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let roomEnv: RoomEnvironment | null = null;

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
      renderer.toneMappingExposure = 1.15;

      this.renderer = renderer;
      this.webglSupported = true;

      this.scene = new THREE.Scene();
      this.fog = new THREE.FogExp2(0xf6eedc, 0.022);
      this.scene.fog = this.fog;

      // Studio PBR environment reflections inspired by Three.js RoomEnvironment examples
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      roomEnv = new RoomEnvironment();
      this.envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      this.scene.environment = this.envRenderTarget.texture;
      this.scene.environmentIntensity = 0.72;
      roomEnv.dispose();
      roomEnv = null;
      pmremGenerator.dispose();
      pmremGenerator = null;

      const { width, height } = this.measureHost();
      this.camera = new THREE.PerspectiveCamera(40, width / Math.max(height, 1), 0.1, 100);

      const initialPreset = SECTION_PRESETS[this.activeSection];
      this.currentRigPos.copy(initialPreset.rigOffset);
      this.currentRigRot.copy(initialPreset.rigRotation);
      this.currentRigScale = initialPreset.rigScale;
      this.currentCamPos.copy(initialPreset.cameraOffset);
      this.currentLookAt.copy(initialPreset.lookAtOffset);
      this.sectionAccentBlend = initialPreset.accentBias;

      this.camera.position.copy(this.currentCamPos);
      this.camera.lookAt(this.currentLookAt);

      // Guard touch pointers before OrbitControls binds so vertical page scrolling stays native on mobile
      this.canvas.addEventListener('pointerdown', this.handleTouchGuardBound, { capture: true });

      // Interactive OrbitControls (mouse drag to inspect 3D Forest Studio diorama; touch scroll preserved)
      const controls = new OrbitControls(this.camera, this.canvas);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.minPolarAngle = 0.65;
      controls.maxPolarAngle = 1.48;
      controls.minAzimuthAngle = -0.85;
      controls.maxAzimuthAngle = 0.85;
      controls.target.copy(this.currentLookAt);
      controls.addEventListener('start', () => {
        this.isOrbitDragging = true;
      });
      controls.addEventListener('end', () => {
        this.isOrbitDragging = false;
      });
      controls.update();
      this.canvas.style.touchAction = 'pan-y';
      this.controls = controls;

      this.setupLighting();
      this.buildStudioAndPersonRig();
      this.buildAmbientParticles();
      this.resize(width, height);
      this.bindEvents();

      this.lastFrameTime = performance.now();
      this.fpsLastSample = this.lastFrameTime;
      this.startLoop();
    } catch (error) {
      this.canvas.removeEventListener('pointerdown', this.handleTouchGuardBound, { capture: true });
      roomEnv?.dispose();
      pmremGenerator?.dispose();
      this.controls?.dispose();
      this.controls = null;
      this.envRenderTarget?.dispose();
      this.envRenderTarget = null;
      for (const item of this.disposables) {
        item.dispose();
      }
      this.disposables.length = 0;
      this.scene?.clear();
      this.scene = null;
      this.camera = null;
      this.renderer?.dispose();
      this.renderer = null;

      const message = error instanceof Error ? error.message : 'WebGL initialization failed.';
      this.activateFallback(message);
    }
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

    const hemi = new THREE.HemisphereLight(0xf5efe6, 0x263e82, 1.45);
    this.hemiLight = hemi;
    this.scene.add(hemi);

    const warmKey = new THREE.DirectionalLight(0xfff1dc, 2.25);
    warmKey.position.set(3.5, 5.5, 5.5);
    this.keyLight = warmKey;
    this.scene.add(warmKey);

    const orangeFill = new THREE.PointLight(0xff8400, 3.2, 14, 1.6);
    orangeFill.position.set(-3.2, 2.0, 3.2);
    this.scene.add(orangeFill);

    const cyanRim = new THREE.PointLight(0x34bfff, 3.4, 14, 1.6);
    cyanRim.position.set(3.4, 1.2, -2.5);
    this.scene.add(cyanRim);

    const emeraldBounce = new THREE.PointLight(0x22904b, 1.6, 10, 1.8);
    emeraldBounce.position.set(-1.5, -1.5, 2.0);
    this.scene.add(emeraldBounce);

    const pointerLight = new THREE.PointLight(0xfec600, 2.2, 8.5, 1.7);
    pointerLight.position.set(0.8, 1.6, 3.0);
    this.pointerLight = pointerLight;
    this.scene.add(pointerLight);
  }

  private createMonitorTexture(kind: 'metrics' | 'terminal'): {
    ctx: CanvasRenderingContext2D;
    texture: THREE.CanvasTexture;
  } {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    this.disposables.push(texture);
    this.drawMonitorScreen(ctx, texture, kind, 0);
    return { ctx, texture };
  }

  private drawMonitorScreen(
    ctx: CanvasRenderingContext2D,
    texture: THREE.CanvasTexture,
    kind: 'metrics' | 'terminal',
    time: number,
  ): void {
    const w = 512;
    const h = 320;

    // Deep slate screen base
    ctx.fillStyle = '#16295e';
    ctx.fillRect(0, 0, w, h);

    // Top window dots
    const dotColors = ['#ff5350', '#fec600', '#22904b'];
    dotColors.forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(28 + idx * 22, 26, 7, 0, Math.PI * 2);
      ctx.fill();
    });

    if (kind === 'metrics') {
      // Live animated cost & latency sparklines
      ctx.fillStyle = '#e9edf6';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('ELASTICSEARCH // SHARD PRUNING', 28, 66);

      ctx.fillStyle = '#22904b';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('-60% COST   83 ms', 28, 112);

      // Animated bar chart
      const barColors = ['#34bfff', '#176cfe', '#22904b', '#fec600', '#ff8400', '#ff5350'];
      for (let i = 0; i < 12; i++) {
        const wave = Math.sin(time * 2.2 + i * 0.65) * 0.28 + 0.65;
        const barH = 26 + wave * 95;
        ctx.fillStyle = barColors[i % barColors.length];
        ctx.fillRect(32 + i * 38, 275 - barH, 24, barH);
      }
    } else {
      // AI SRE & AWS Lambda stream terminal
      ctx.fillStyle = '#34bfff';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('AI-SRE // AUTO-RCA AGENT', 28, 66);

      const lines = [
        { color: '#fec600', text: '> Sev-3 RCA: shard pruning 368 -> 4' },
        { color: '#22904b', text: '> DynamoDB Stream: -40% S3 requests' },
        { color: '#ff8400', text: '> gp3 migration: 12 nodes · -89% cost' },
        { color: '#34bfff', text: '> Locust: 1.8M req/mo · 0 diff' },
        { color: '#ff5350', text: '> TLS + CI/CD: 0 downtime deploy' },
      ];

      lines.forEach((line, idx) => {
        const y = 114 + idx * 38;
        ctx.fillStyle = line.color;
        ctx.font = '18px monospace';
        ctx.fillText(line.text, 28, y);
      });

      // Blinking cursor bar
      if (Math.floor(time * 2) % 2 === 0) {
        ctx.fillStyle = '#fec600';
        ctx.fillRect(28, 286, 16, 10);
      }
    }

    texture.needsUpdate = true;
  }

  private buildStudioAndPersonRig(): void {
    if (!this.scene) return;

    const rig = new THREE.Group();
    rig.position.copy(this.currentRigPos);
    rig.rotation.copy(this.currentRigRot);
    rig.scale.setScalar(this.currentRigScale);
    this.rigGroup = rig;
    this.scene.add(rig);

    const studio = new THREE.Group();
    rig.add(studio);

    // 1. Forest House Botanical Diorama Island & Rounded Desk Terrace (RoundedBoxGeometry)
    const islandGeo = new RoundedBoxGeometry(4.5, 0.28, 3.15, 4, 0.12);
    const islandMat = new THREE.MeshStandardMaterial({
      color: 0x5b8c5a,
      roughness: 0.72,
      metalness: 0.04,
    });
    const soilGeo = new RoundedBoxGeometry(4.32, 0.24, 2.98, 4, 0.1);
    const soilMat = new THREE.MeshStandardMaterial({
      color: 0x986b60,
      roughness: 0.8,
    });
    const pondGeo = new RoundedBoxGeometry(1.15, 0.05, 0.88, 3, 0.02);
    const pondMat = new THREE.MeshStandardMaterial({
      color: 0xbfe3dd,
      roughness: 0.12,
      metalness: 0.28,
    });
    const stoneGeo = new RoundedBoxGeometry(0.28, 0.05, 0.22, 2, 0.02);
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xf6eedc,
      roughness: 0.65,
    });
    this.disposables.push(
      islandGeo, islandMat, soilGeo, soilMat, pondGeo, pondMat, stoneGeo, stoneMat,
    );

    const islandGrass = new THREE.Mesh(islandGeo, islandMat);
    islandGrass.position.set(0, -0.76, -0.05);
    studio.add(islandGrass);

    const islandSoil = new THREE.Mesh(soilGeo, soilMat);
    islandSoil.position.set(0, -0.95, -0.05);
    studio.add(islandSoil);

    // Mint-aqua water pond on front-left terrace (inspired by webgl_loader_gltf_avif)
    const pond = new THREE.Mesh(pondGeo, pondMat);
    pond.position.set(-1.55, -0.61, 0.92);
    studio.add(pond);

    [
      [-1.08, 1.15],
      [-0.78, 1.24],
      [1.35, 1.1],
    ].forEach(([sx, sz]) => {
      const stone = new THREE.Mesh(stoneGeo, stoneMat);
      stone.position.set(sx, -0.61, sz);
      stone.rotation.y = sx * 0.4;
      studio.add(stone);
    });

    // Cozy Open-Front Forest Studio Cottage Frame behind the workstation
    const cottageWallGeo = new RoundedBoxGeometry(3.45, 1.75, 0.14, 3, 0.05);
    const cottageWallMat = new THREE.MeshStandardMaterial({
      color: 0xf6eedc,
      roughness: 0.65,
    });
    const beamGeo = new RoundedBoxGeometry(0.14, 1.9, 0.14, 2, 0.03);
    const beamMat = new THREE.MeshStandardMaterial({
      color: 0x7c5346,
      roughness: 0.62,
    });
    const roofSlopeGeo = new RoundedBoxGeometry(2.2, 0.14, 2.25, 3, 0.05);
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x986b60,
      roughness: 0.55,
      metalness: 0.08,
    });
    const windowRingGeo = new THREE.TorusGeometry(0.28, 0.04, 12, 28);
    const windowGlassGeo = new THREE.CircleGeometry(0.27, 24);
    const lanternGeo = new THREE.SphereGeometry(0.095, 16, 14);
    const lanternMat = new THREE.MeshStandardMaterial({
      color: 0xfec600,
      emissive: 0xff8400,
      emissiveIntensity: 0.95,
      roughness: 0.2,
    });
    this.lanternMaterials.push(lanternMat);
    this.disposables.push(
      cottageWallGeo, cottageWallMat, beamGeo, beamMat, roofSlopeGeo, roofMat,
      windowRingGeo, windowGlassGeo, lanternGeo, lanternMat,
    );

    const cottageBack = new THREE.Mesh(cottageWallGeo, cottageWallMat);
    cottageBack.position.set(0, 0.25, -1.08);
    studio.add(cottageBack);

    [-1.65, 1.65].forEach((bx) => {
      const post = new THREE.Mesh(beamGeo, beamMat);
      post.position.set(bx, 0.28, -0.96);
      studio.add(post);
    });

    const leftRoof = new THREE.Mesh(roofSlopeGeo, roofMat);
    leftRoof.position.set(-0.96, 1.48, -0.35);
    leftRoof.rotation.z = 0.42;
    const rightRoof = new THREE.Mesh(roofSlopeGeo, roofMat);
    rightRoof.position.set(0.96, 1.48, -0.35);
    rightRoof.rotation.z = -0.42;
    studio.add(leftRoof, rightRoof);

    // Glowing round attic window + hanging warm lanterns
    const windowFrame = new THREE.Mesh(windowRingGeo, beamMat);
    windowFrame.position.set(0, 1.24, -0.98);
    const windowPane = new THREE.Mesh(windowGlassGeo, lanternMat);
    windowPane.position.set(0, 1.24, -1.0);
    studio.add(windowFrame, windowPane);

    [-1.42, 1.42].forEach((lx) => {
      const lantern = new THREE.Mesh(lanternGeo, lanternMat);
      lantern.position.set(lx, 0.96, 0.56);
      studio.add(lantern);
    });

    // Stylized Forest Pines flanking the cottage
    const trunkGeo = new THREE.CylinderGeometry(0.07, 0.1, 0.42, 10);
    const pineConeGeo = new THREE.ConeGeometry(0.36, 0.62, 8);
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x22904b, roughness: 0.58 });
    const pineTopMat = new THREE.MeshStandardMaterial({ color: 0x5b8c5a, roughness: 0.55 });
    this.disposables.push(trunkGeo, pineConeGeo, pineMat, pineTopMat);

    const buildPineTree = (tx: number, tz: number, treeScale: number): void => {
      const tree = new THREE.Group();
      tree.position.set(tx, -0.42, tz);
      tree.scale.setScalar(treeScale);
      const trunk = new THREE.Mesh(trunkGeo, beamMat);
      trunk.position.y = 0.12;
      const tier1 = new THREE.Mesh(pineConeGeo, pineMat);
      tier1.position.y = 0.52;
      const tier2 = new THREE.Mesh(pineConeGeo, pineTopMat);
      tier2.position.y = 0.86;
      tier2.scale.setScalar(0.74);
      tree.add(trunk, tier1, tier2);
      studio.add(tree);
    };

    buildPineTree(-1.95, -0.82, 1.05);
    buildPineTree(1.98, -0.78, 0.95);
    buildPineTree(1.78, 0.88, 0.72);

    // Rounded Isometric Studio Desk
    const deskTopGeo = new RoundedBoxGeometry(3.1, 0.14, 1.72, 3, 0.05);
    const deskTopMat = new THREE.MeshStandardMaterial({
      color: 0xf1e5d5,
      roughness: 0.42,
      metalness: 0.08,
    });
    const deskBaseGeo = new RoundedBoxGeometry(2.88, 0.16, 1.52, 3, 0.05);
    const deskBaseMat = new THREE.MeshStandardMaterial({
      color: 0x263e82,
      roughness: 0.48,
      metalness: 0.2,
    });
    this.disposables.push(deskTopGeo, deskTopMat, deskBaseGeo, deskBaseMat);

    const deskTop = new THREE.Mesh(deskTopGeo, deskTopMat);
    deskTop.position.set(0, -0.42, 0.24);
    studio.add(deskTop);

    const deskBase = new THREE.Mesh(deskBaseGeo, deskBaseMat);
    deskBase.position.set(0, -0.56, 0.24);
    studio.add(deskBase);

    // Colorful Desk Mat
    const matGeo = new THREE.BoxGeometry(1.45, 0.02, 0.62);
    const matMat = new THREE.MeshStandardMaterial({
      color: 0x364e7c,
      roughness: 0.75,
    });
    this.disposables.push(matGeo, matMat);
    const deskMat = new THREE.Mesh(matGeo, matMat);
    deskMat.position.set(0, -0.34, 0.34);
    studio.add(deskMat);

    // Mechanical Keyboard with colorful keys (in front of character)
    const kbGeo = new THREE.BoxGeometry(0.84, 0.04, 0.28);
    const kbMat = new THREE.MeshStandardMaterial({
      color: 0x2d2a24,
      roughness: 0.4,
    });
    this.disposables.push(kbGeo, kbMat);
    const keyboard = new THREE.Mesh(kbGeo, kbMat);
    keyboard.position.set(0, -0.31, 0.28);
    studio.add(keyboard);

    const keyColors = [0xff8400, 0xfec600, 0x34bfff, 0x22904b, 0xff5350];
    const keyGeo = new THREE.BoxGeometry(0.11, 0.025, 0.09);
    this.disposables.push(keyGeo);
    for (let k = 0; k < 5; k++) {
      const kMat = new THREE.MeshStandardMaterial({
        color: keyColors[k],
        emissive: keyColors[k],
        emissiveIntensity: 0.42,
      });
      this.disposables.push(kMat);
      const keyMesh = new THREE.Mesh(keyGeo, kMat);
      keyMesh.position.set(-0.28 + k * 0.14, -0.28, 0.28);
      studio.add(keyMesh);
    }

    // 2. Dual Glowing Monitors Flanking Left & Right (angled cleanly so person is completely visible!)
    const monitorFrameGeo = new THREE.BoxGeometry(1.06, 0.68, 0.06);
    const monitorFrameMat = new THREE.MeshStandardMaterial({
      color: 0x2d2a24,
      roughness: 0.35,
      metalness: 0.3,
    });
    const standGeo = new THREE.CylinderGeometry(0.045, 0.065, 0.3, 16);
    const standMat = new THREE.MeshStandardMaterial({
      color: 0xdfd2bf,
      roughness: 0.4,
      metalness: 0.25,
    });
    const screenPlaneGeo = new THREE.PlaneGeometry(0.96, 0.58);
    this.disposables.push(monitorFrameGeo, monitorFrameMat, standGeo, standMat, screenPlaneGeo);

    const leftCanvas = this.createMonitorTexture('metrics');
    this.leftScreenCtx = leftCanvas.ctx;
    this.leftScreenTex = leftCanvas.texture;
    const leftScreenMat = new THREE.MeshBasicMaterial({ map: leftCanvas.texture });

    const rightCanvas = this.createMonitorTexture('terminal');
    this.rightScreenCtx = rightCanvas.ctx;
    this.rightScreenTex = rightCanvas.texture;
    const rightScreenMat = new THREE.MeshBasicMaterial({ map: rightCanvas.texture });
    this.disposables.push(leftScreenMat, rightScreenMat);

    const leftMonitor = new THREE.Group();
    leftMonitor.position.set(-1.18, 0.1, 0.08);
    leftMonitor.rotation.y = 0.52;
    const lmFrame = new THREE.Mesh(monitorFrameGeo, monitorFrameMat);
    const lmScreen = new THREE.Mesh(screenPlaneGeo, leftScreenMat);
    lmScreen.position.z = 0.032;
    const lmStand = new THREE.Mesh(standGeo, standMat);
    lmStand.position.set(0, -0.4, -0.02);
    leftMonitor.add(lmFrame, lmScreen, lmStand);
    studio.add(leftMonitor);

    const rightMonitor = new THREE.Group();
    rightMonitor.position.set(1.18, 0.1, 0.08);
    rightMonitor.rotation.y = -0.52;
    const rmFrame = new THREE.Mesh(monitorFrameGeo, monitorFrameMat);
    const rmScreen = new THREE.Mesh(screenPlaneGeo, rightScreenMat);
    rmScreen.position.z = 0.032;
    const rmStand = new THREE.Mesh(standGeo, standMat);
    rmStand.position.set(0, -0.4, -0.02);
    rightMonitor.add(rmFrame, rmScreen, rmStand);
    studio.add(rightMonitor);

    // 3. Colorful Desk Props: Orange Mug + Steam, Coral Potted Succulent
    const mugGeo = new THREE.CylinderGeometry(0.09, 0.08, 0.16, 20);
    const mugMat = new THREE.MeshStandardMaterial({
      color: 0xff8400,
      roughness: 0.3,
    });
    const coffeeGeo = new THREE.CircleGeometry(0.078, 16);
    const coffeeMat = new THREE.MeshStandardMaterial({ color: 0x2d2a24, roughness: 0.2 });
    this.disposables.push(mugGeo, mugMat, coffeeGeo, coffeeMat);

    const mug = new THREE.Mesh(mugGeo, mugMat);
    mug.position.set(0.95, -0.26, 0.78);
    const coffeeTop = new THREE.Mesh(coffeeGeo, coffeeMat);
    coffeeTop.rotation.x = -Math.PI / 2;
    coffeeTop.position.set(0.95, -0.178, 0.78);
    studio.add(mug, coffeeTop);

    const puffGeo = new THREE.SphereGeometry(0.03, 10, 10);
    const puffMat = new THREE.MeshBasicMaterial({
      color: 0xf5efe6,
      transparent: true,
      opacity: 0.65,
    });
    this.disposables.push(puffGeo, puffMat);
    for (let s = 0; s < 3; s++) {
      const puff = new THREE.Mesh(puffGeo, puffMat);
      puff.position.set(0.95, -0.08 + s * 0.08, 0.78);
      studio.add(puff);
      this.steamPuffs.push(puff);
    }

    // Coral planter + emerald succulent leaves
    const potGeo = new THREE.CylinderGeometry(0.12, 0.09, 0.17, 18);
    const potMat = new THREE.MeshStandardMaterial({ color: 0xff5350, roughness: 0.45 });
    const leafGeo = new THREE.ConeGeometry(0.06, 0.2, 8);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x22904b, roughness: 0.4 });
    this.disposables.push(potGeo, potMat, leafGeo, leafMat);

    const plantGroup = new THREE.Group();
    plantGroup.position.set(-0.98, -0.26, 0.78);
    plantGroup.add(new THREE.Mesh(potGeo, potMat));
    for (let l = 0; l < 6; l++) {
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      const ang = (l / 6) * Math.PI * 2;
      leaf.position.set(Math.cos(ang) * 0.05, 0.13, Math.sin(ang) * 0.05);
      leaf.rotation.z = -Math.cos(ang) * 0.45;
      leaf.rotation.x = Math.sin(ang) * 0.45;
      plantGroup.add(leaf);
    }
    studio.add(plantGroup);

    // 4. Stylized 3D Developer Person (Sitting behind desk, FACING +Z toward viewer!)
    const character = new THREE.Group();
    character.position.set(0, 0.02, -0.34);
    studio.add(character);

    // Chair backrest cleanly BEHIND the character (-Z) so it never blocks their face/chest
    const chairGeo = new THREE.BoxGeometry(0.76, 0.82, 0.09);
    const chairMat = new THREE.MeshStandardMaterial({
      color: 0x2b4169,
      roughness: 0.55,
    });
    this.disposables.push(chairGeo, chairMat);
    const chairBack = new THREE.Mesh(chairGeo, chairMat);
    chairBack.position.set(0, 0.18, -0.34);
    chairBack.rotation.x = 0.08;
    character.add(chairBack);

    // Torso (cobalt hoodie + orange collar + sunny gold chest accent facing +Z)
    const torsoGroup = new THREE.Group();
    this.torsoGroup = torsoGroup;
    character.add(torsoGroup);

    const hoodieGeo = new THREE.CapsuleGeometry(0.32, 0.36, 12, 24);
    const hoodieMat = new THREE.MeshStandardMaterial({
      color: 0x176cfe,
      roughness: 0.5,
    });
    const trimGeo = new THREE.TorusGeometry(0.23, 0.065, 12, 24);
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xff8400,
      roughness: 0.42,
    });
    const stripeGeo = new THREE.BoxGeometry(0.42, 0.16, 0.14);
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0xfec600,
      roughness: 0.42,
    });
    this.disposables.push(hoodieGeo, hoodieMat, trimGeo, trimMat, stripeGeo, stripeMat);

    const torsoMesh = new THREE.Mesh(hoodieGeo, hoodieMat);
    torsoMesh.position.set(0, 0.14, 0);
    torsoMesh.scale.set(1.14, 1.0, 0.8);
    torsoGroup.add(torsoMesh);

    const chestStripe = new THREE.Mesh(stripeGeo, stripeMat);
    chestStripe.position.set(0, 0.05, 0.2);
    torsoGroup.add(chestStripe);

    const hoodCollar = new THREE.Mesh(trimGeo, trimMat);
    hoodCollar.rotation.x = Math.PI / 2 + 0.12;
    hoodCollar.position.set(0, 0.43, -0.02);
    torsoGroup.add(hoodCollar);

    // Neck & Head Group (tracks pointer smoothly, facing +Z)
    const neckGeo = new THREE.CylinderGeometry(0.11, 0.12, 0.16, 16);
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xf3c6aa,
      roughness: 0.45,
    });
    this.disposables.push(neckGeo, skinMat);
    const neck = new THREE.Mesh(neckGeo, skinMat);
    neck.position.set(0, 0.5, 0);
    torsoGroup.add(neck);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.77, 0);
    this.headGroup = headGroup;
    torsoGroup.add(headGroup);

    const headGeo = new THREE.SphereGeometry(0.31, 28, 24);
    this.disposables.push(headGeo);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.scale.set(0.96, 1.04, 0.96);
    headGroup.add(headMesh);

    // Stylized dark hair + top bun (hair sits on top & back -Z)
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x2d2a24,
      roughness: 0.55,
    });
    const hairCapGeo = new THREE.SphereGeometry(0.325, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56);
    const bunGeo = new THREE.SphereGeometry(0.14, 18, 16);
    const hairBandGeo = new THREE.TorusGeometry(0.115, 0.024, 10, 20);
    const hairBandMat = new THREE.MeshStandardMaterial({
      color: 0xff5350,
      emissive: 0xff5350,
      emissiveIntensity: 0.25,
    });
    this.disposables.push(hairMat, hairCapGeo, bunGeo, hairBandGeo, hairBandMat);

    const hairCap = new THREE.Mesh(hairCapGeo, hairMat);
    hairCap.rotation.x = -0.28;
    hairCap.position.set(0, 0.04, -0.02);
    headGroup.add(hairCap);

    const hairBun = new THREE.Mesh(bunGeo, hairMat);
    hairBun.position.set(0, 0.35, -0.14);
    headGroup.add(hairBun);

    const hairBand = new THREE.Mesh(hairBandGeo, hairBandMat);
    hairBand.position.set(0, 0.28, -0.11);
    hairBand.rotation.x = Math.PI / 2 + 0.35;
    headGroup.add(hairBand);

    // Expressive eyes, gold glasses, cheeks & smile facing +Z (toward user!)
    const scleraGeo = new THREE.SphereGeometry(0.056, 16, 14);
    const scleraMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const pupilGeo = new THREE.SphereGeometry(0.03, 14, 12);
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x141614 });
    const glassesRingGeo = new THREE.TorusGeometry(0.074, 0.011, 10, 24);
    const glassesMat = new THREE.MeshStandardMaterial({
      color: 0xfec600,
      metalness: 0.45,
      roughness: 0.25,
    });
    const cheekGeo = new THREE.SphereGeometry(0.038, 12, 10);
    const cheekMat = new THREE.MeshBasicMaterial({ color: 0xff8a7a, transparent: true, opacity: 0.5 });
    const smileGeo = new THREE.TorusGeometry(0.055, 0.011, 10, 20, Math.PI * 0.78);
    const smileMat = new THREE.MeshBasicMaterial({ color: 0x7c3e2b });
    this.disposables.push(
      scleraGeo, scleraMat, pupilGeo, pupilMat, glassesRingGeo, glassesMat,
      cheekGeo, cheekMat, smileGeo, smileMat,
    );

    const buildEye = (xOffset: number): THREE.Mesh => {
      const eyeSocket = new THREE.Group();
      eyeSocket.position.set(xOffset, 0.02, 0.27);
      const sclera = new THREE.Mesh(scleraGeo, scleraMat);
      sclera.scale.set(1, 1.05, 0.65);
      const pupil = new THREE.Mesh(pupilGeo, pupilMat);
      pupil.position.set(0, 0, 0.026);
      const frame = new THREE.Mesh(glassesRingGeo, glassesMat);
      frame.position.set(0, 0, 0.036);
      eyeSocket.add(sclera, pupil, frame);
      headGroup.add(eyeSocket);
      return pupil;
    };

    this.leftPupil = buildEye(-0.105);
    this.rightPupil = buildEye(0.105);

    const bridgeGeo = new THREE.BoxGeometry(0.08, 0.014, 0.014);
    this.disposables.push(bridgeGeo);
    const bridge = new THREE.Mesh(bridgeGeo, glassesMat);
    bridge.position.set(0, 0.025, 0.305);
    headGroup.add(bridge);

    const leftCheek = new THREE.Mesh(cheekGeo, cheekMat);
    leftCheek.scale.set(1.2, 0.7, 0.5);
    leftCheek.position.set(-0.16, -0.06, 0.25);
    const rightCheek = new THREE.Mesh(cheekGeo, cheekMat);
    rightCheek.scale.set(1.2, 0.7, 0.5);
    rightCheek.position.set(0.16, -0.06, 0.25);
    const smile = new THREE.Mesh(smileGeo, smileMat);
    smile.rotation.z = Math.PI + Math.PI * 0.11;
    smile.position.set(0, -0.095, 0.285);
    headGroup.add(leftCheek, rightCheek, smile);

    // Wireless Studio Headphones with glowing cyan earcups
    const bandGeo = new THREE.TorusGeometry(0.325, 0.028, 12, 32, Math.PI);
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0x2d2a24,
      roughness: 0.35,
      metalness: 0.3,
    });
    const cupGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.06, 20);
    const cupGlowMat = new THREE.MeshStandardMaterial({
      color: 0x34bfff,
      emissive: 0x34bfff,
      emissiveIntensity: 0.6,
      roughness: 0.25,
    });
    this.disposables.push(bandGeo, bandMat, cupGeo, cupGlowMat);

    const headband = new THREE.Mesh(bandGeo, bandMat);
    headband.position.set(0, 0.04, 0);
    headGroup.add(headband);

    [-1, 1].forEach((side) => {
      const cup = new THREE.Mesh(cupGeo, bandMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 0.315, 0.02, 0);
      const ring = new THREE.Mesh(cupGeo, cupGlowMat);
      ring.rotation.z = Math.PI / 2;
      ring.scale.set(0.75, 1.15, 0.75);
      ring.position.set(side * 0.32, 0.02, 0);
      headGroup.add(cup, ring);
    });

    // Articulated Typing Arms & Hands reaching toward keyboard
    const armGeo = new THREE.CapsuleGeometry(0.085, 0.3, 8, 16);
    const handGeo = new THREE.SphereGeometry(0.075, 14, 12);
    this.disposables.push(armGeo, handGeo);

    const buildArm = (side: -1 | 1): THREE.Group => {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * 0.35, 0.22, 0.05);
      const sleeve = new THREE.Mesh(armGeo, hoodieMat);
      sleeve.rotation.x = Math.PI / 2 - 0.38;
      sleeve.rotation.z = -side * 0.2;
      sleeve.position.set(-side * 0.05, -0.08, 0.18);
      const hand = new THREE.Mesh(handGeo, skinMat);
      hand.position.set(-side * 0.11, -0.18, 0.38);
      armGroup.add(sleeve, hand);
      torsoGroup.add(armGroup);
      return armGroup;
    };

    this.leftArmGroup = buildArm(-1);
    this.rightArmGroup = buildArm(1);

    // 5. Holographic Base Emitter Disc + Colorful Orbital Rings under the studio
    const colorBlue = new THREE.Color(HOLOGRAM_COLORS.accentBlue);
    const colorCyan = new THREE.Color(HOLOGRAM_COLORS.accentCyan);

    const discGeo = new THREE.CircleGeometry(2.05, 64);
    this.disposables.push(discGeo);
    this.discMaterial = new THREE.ShaderMaterial({
      vertexShader: HOLOGRAM_DISC_SHADER.vertexShader,
      fragmentShader: HOLOGRAM_DISC_SHADER.fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uReducedMotion: { value: this.reducedMotion ? 1 : 0 },
        uColorInner: { value: colorBlue },
        uColorOuter: { value: colorCyan },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    this.disposables.push(this.discMaterial);

    const discMesh = new THREE.Mesh(discGeo, this.discMaterial);
    discMesh.rotation.x = -Math.PI / 2;
    discMesh.position.y = -0.62;
    rig.add(discMesh);

    const ringSpecs = [
      { radius: 2.18, tube: 0.018, color: 0xff8400, opacity: 0.68, tiltX: 1.48, tiltY: 0.12, tiltZ: 0.08 },
      { radius: 2.42, tube: 0.014, color: 0x34bfff, opacity: 0.56, tiltX: -1.42, tiltY: -0.18, tiltZ: 0.16 },
      { radius: 2.66, tube: 0.012, color: 0x22904b, opacity: 0.44, tiltX: 1.54, tiltY: 0.24, tiltZ: -0.1 },
    ];

    for (const spec of ringSpecs) {
      const torusGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 12, 96);
      const torusMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
      });
      this.disposables.push(torusGeo, torusMat);

      const ringMesh = new THREE.Mesh(torusGeo, torusMat);
      ringMesh.position.y = -0.56;
      ringMesh.rotation.set(spec.tiltX, spec.tiltY, spec.tiltZ);
      this.orbitalRings.push(ringMesh);
      rig.add(ringMesh);
    }

    // 6. Colorful Floating Tech Satellites (Orange, Gold, Coral, Green, Sky Cyan, Cobalt)
    const satGeos = [
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.BoxGeometry(0.14, 0.14, 0.14),
      new THREE.IcosahedronGeometry(0.1, 0),
      new THREE.TorusGeometry(0.09, 0.032, 10, 20),
    ];
    const satPalette = [0xff8400, 0xfec600, 0xff5350, 0x22904b, 0x34bfff, 0x176cfe];
    const satMats = satPalette.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.35,
          metalness: 0.25,
          roughness: 0.28,
        }),
    );
    this.disposables.push(...satGeos, ...satMats);

    const satelliteCount = 12;
    for (let i = 0; i < satelliteCount; i++) {
      const mesh = new THREE.Mesh(
        satGeos[i % satGeos.length],
        satMats[i % satMats.length],
      );
      const radius = 2.0 + (i % 4) * 0.28;
      const speed = (i % 2 === 0 ? 1 : -1) * (0.24 + (i % 4) * 0.07);
      const phase = (i / satelliteCount) * Math.PI * 2;
      const inclination = ((i % 3) - 1) * 0.32;
      const azimuthOffset = i * 0.55;
      const verticalAmp = 0.22 + (i % 3) * 0.12;

      rig.add(mesh);
      this.satellites.push({
        mesh,
        radius,
        speed,
        phase,
        inclination,
        azimuthOffset,
        verticalAmp,
        spinSpeed: new THREE.Vector3(0.7 + (i % 3) * 0.3, 1.0 + (i % 2) * 0.4, 0.5),
      });
    }

    // 7. Invisible Raycast Hit Proxy for crisp hover & click interaction
    const hitGeo = new THREE.SphereGeometry(2.15, 16, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    this.disposables.push(hitGeo, hitMat);

    this.hitProxy = new THREE.Mesh(hitGeo, hitMat);
    this.hitProxy.position.set(0, 0.15, 0.2);
    rig.add(this.hitProxy);
  }

  private buildAmbientParticles(): void {
    if (!this.scene) return;

    const count = this.reducedMotion
      ? Math.min(this.options.particleCount, 280)
      : this.options.particleCount;

    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);
    const shapes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color(HOLOGRAM_COLORS.accentOrange),
      new THREE.Color(HOLOGRAM_COLORS.accentGold),
      new THREE.Color(HOLOGRAM_COLORS.accentCoral),
      new THREE.Color(HOLOGRAM_COLORS.accentGreen),
      new THREE.Color(HOLOGRAM_COLORS.accentSky),
      new THREE.Color(HOLOGRAM_COLORS.accentBlue),
    ];

    // Deterministic Mulberry32 PRNG for visual particle layout
    let rngState = 0x6d2b79f5;
    const nextUnit = (): number => {
      rngState = (rngState + 0x6d2b79f5) | 0;
      let t = Math.imul(rngState ^ (rngState >>> 15), 1 | rngState);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      const theta = nextUnit() * Math.PI * 2;
      const phi = Math.acos(2 * nextUnit() - 1);
      const radius = 3.6 + nextUnit() * 11.0;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta) * 1.35;
      positions[i * 3 + 1] = (nextUnit() - 0.45) * 10.0;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 2.6;

      scales[i] = 0.75 + nextUnit() * 1.9;
      seeds[i] = nextUnit();
      shapes[i] = nextUnit();

      const color = palette[i % palette.length];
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
      blending: THREE.NormalBlending,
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

    this.triggerPulse(this.hovered ? 1.35 : 0.95);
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

  public setTheme(theme: 'light' | 'dark'): void {
    const isDark = theme === 'dark';
    if (this.fog) {
      this.fog.color.setHex(isDark ? 0x0d1322 : 0xf6eedc);
      this.fog.density = isDark ? 0.028 : 0.02;
    }
    if (this.scene) {
      this.scene.environmentIntensity = isDark ? 0.42 : 0.72;
    }
    if (this.hemiLight) {
      this.hemiLight.intensity = isDark ? 1.05 : 1.45;
    }
    if (this.keyLight) {
      this.keyLight.intensity = isDark ? 1.55 : 2.25;
    }
    if (this.pointerLight) {
      this.pointerLight.intensity = isDark ? 3.4 : 2.2;
    }
    for (const mat of this.lanternMaterials) {
      mat.emissiveIntensity = isDark ? 1.85 : 0.95;
    }
  }

  public setPointer(x: number, y: number): void {
    this.targetPointer.set(clamp(x, -1, 1), clamp(y, -1, 1));
  }

  public setScrollProgress(progress: number): void {
    this.scrollProgress = clamp(progress, 0, 1);
  }

  public setActiveSection(section: PortfolioSection): void {
    this.activeSection = section;
  }

  public setHovered(hovered: boolean): void {
    this.hovered = hovered;
    this.canvas.style.cursor = hovered ? 'pointer' : '';
  }

  public triggerPulse(intensity = 1): void {
    if (!this.webglSupported || this.disposed) return;
    const scale = this.reducedMotion ? 0.35 : 1.0;
    this.pulseIntensity = clamp(Math.max(this.pulseIntensity, intensity * scale), 0, 2.0);
  }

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

  public isWebGLAvailable(): boolean {
    return this.webglSupported;
  }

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

    this.fpsFrames++;
    const fpsElapsed = now - this.fpsLastSample;
    if (fpsElapsed >= 500) {
      this.currentFps = Math.round((this.fpsFrames * 1000) / fpsElapsed);
      this.fpsFrames = 0;
      this.fpsLastSample = now;
    }

    const motionRate = this.reducedMotion ? 0.16 : 1.0;
    this.elapsedTime += dt * motionRate;

    const smoothFactor = 1 - Math.exp(-dt * 8.0);
    this.currentPointer.lerp(this.targetPointer, smoothFactor);
    this.smoothedScroll = lerp(this.smoothedScroll, this.scrollProgress, smoothFactor);
    this.hoverBlend = lerp(this.hoverBlend, this.hovered ? 1 : 0, smoothFactor);
    this.pulseIntensity = Math.max(0, this.pulseIntensity - dt * 1.45);

    const preset = SECTION_PRESETS[this.activeSection];
    this.sectionAccentBlend = lerp(this.sectionAccentBlend, preset.accentBias, 1 - Math.exp(-dt * 3.5));

    // Redraw animated monitor textures at ~6 FPS to stay super lightweight
    if (!this.reducedMotion && now - this.lastScreenDraw > 160) {
      this.lastScreenDraw = now;
      if (this.leftScreenCtx && this.leftScreenTex) {
        this.drawMonitorScreen(this.leftScreenCtx, this.leftScreenTex, 'metrics', this.elapsedTime);
      }
      if (this.rightScreenCtx && this.rightScreenTex) {
        this.drawMonitorScreen(this.rightScreenCtx, this.rightScreenTex, 'terminal', this.elapsedTime);
      }
    }

    const scrollAngle = this.smoothedScroll * Math.PI * 0.85;
    const scrollLift = Math.sin(this.smoothedScroll * Math.PI) * 0.22;

    const parallaxStrength = this.reducedMotion ? 0.08 : 0.42;
    const targetRigX = preset.rigOffset.x + this.currentPointer.x * parallaxStrength * 0.55;
    const targetRigY =
      preset.rigOffset.y +
      scrollLift +
      this.currentPointer.y * parallaxStrength * 0.32 +
      Math.sin(this.elapsedTime * 1.4) * (this.reducedMotion ? 0.01 : 0.045);
    const targetRigZ = preset.rigOffset.z;

    const rigSmooth = 1 - Math.exp(-dt * 5.0);
    this.currentRigPos.x = lerp(this.currentRigPos.x, targetRigX, rigSmooth);
    this.currentRigPos.y = lerp(this.currentRigPos.y, targetRigY, rigSmooth);
    this.currentRigPos.z = lerp(this.currentRigPos.z, targetRigZ, rigSmooth);

    const targetRotX =
      preset.rigRotation.x - this.currentPointer.y * parallaxStrength * 0.28;
    const targetRotY =
      preset.rigRotation.y +
      scrollAngle * 0.35 +
      this.currentPointer.x * parallaxStrength * 0.55;
    const targetRotZ = preset.rigRotation.z - this.currentPointer.x * parallaxStrength * 0.08;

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

    // Stylized 3D Person Head, Eye & Breathing Tracking (facing +Z, follows cursor!)
    if (this.headGroup) {
      const headYaw = this.currentPointer.x * (this.reducedMotion ? 0.12 : 0.55);
      const headPitch = -this.currentPointer.y * (this.reducedMotion ? 0.08 : 0.32);
      const headRoll = -this.currentPointer.x * 0.09;
      this.headGroup.rotation.y = lerp(this.headGroup.rotation.y, headYaw, smoothFactor);
      this.headGroup.rotation.x = lerp(this.headGroup.rotation.x, headPitch, smoothFactor);
      this.headGroup.rotation.z = lerp(this.headGroup.rotation.z, headRoll, smoothFactor);
    }

    if (this.leftPupil && this.rightPupil) {
      const eyeOffsetX = this.currentPointer.x * 0.014;
      const eyeOffsetY = this.currentPointer.y * 0.012;
      this.leftPupil.position.x = eyeOffsetX;
      this.leftPupil.position.y = eyeOffsetY;
      this.rightPupil.position.x = eyeOffsetX;
      this.rightPupil.position.y = eyeOffsetY;
    }

    if (this.torsoGroup) {
      const breathe = Math.sin(this.elapsedTime * 2.1) * (this.reducedMotion ? 0.005 : 0.02);
      this.torsoGroup.position.y = breathe;
      this.torsoGroup.rotation.y = lerp(
        this.torsoGroup.rotation.y,
        this.currentPointer.x * 0.14,
        smoothFactor,
      );
    }

    // Typing arm micro-motion (speeds up joyfully on hover/click pulse)
    const typeSpeed = 6.5 + this.hoverBlend * 3.0 + this.pulseIntensity * 5.0;
    if (this.leftArmGroup && this.rightArmGroup) {
      const tapL = Math.sin(this.elapsedTime * typeSpeed) * (this.reducedMotion ? 0.01 : 0.045);
      const tapR = Math.cos(this.elapsedTime * typeSpeed + 1.1) * (this.reducedMotion ? 0.01 : 0.045);
      this.leftArmGroup.rotation.x = tapL;
      this.rightArmGroup.rotation.x = tapR;
    }

    // Rising coffee steam puffs above mug at (0.95, -0.18, 0.78)
    for (let s = 0; s < this.steamPuffs.length; s++) {
      const puff = this.steamPuffs[s];
      const cycle = ((this.elapsedTime * 0.55 + s * 0.33) % 1);
      puff.position.y = -0.08 + cycle * 0.28;
      puff.position.x = 0.95 + Math.sin(cycle * Math.PI * 2 + s) * 0.02;
      puff.scale.setScalar(0.6 + Math.sin(cycle * Math.PI) * 0.6);
    }

    // Cursor-tracked 3D spotlight
    if (this.pointerLight) {
      this.pointerLight.position.x = lerp(this.pointerLight.position.x, this.currentPointer.x * 3.2, smoothFactor);
      this.pointerLight.position.y = lerp(this.pointerLight.position.y, 1.4 + this.currentPointer.y * 1.8, smoothFactor);
    }

    // Orbital rings rotation
    const ringBoost = 1 + this.hoverBlend * 0.6 + this.pulseIntensity * 1.6;
    for (let i = 0; i < this.orbitalRings.length; i++) {
      const ring = this.orbitalRings[i];
      const dir = i % 2 === 0 ? 1 : -1;
      const baseSpeed = 0.2 + i * 0.08;
      ring.rotation.z += dt * baseSpeed * dir * ringBoost * motionRate;
      const ringScale = preset.ringSpread + this.pulseIntensity * 0.05 * (i + 1) * 0.35;
      ring.scale.setScalar(ringScale);
    }

    // Floating colorful tech satellites
    const satExpansion = 1 + this.hoverBlend * 0.08 + this.pulseIntensity * 0.22;
    for (let i = 0; i < this.satellites.length; i++) {
      const sat = this.satellites[i];
      const angle = this.elapsedTime * sat.speed + sat.phase + this.smoothedScroll * 1.1;
      const r = sat.radius * satExpansion;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y =
        0.25 +
        Math.sin(angle * 1.5 + sat.azimuthOffset) * sat.verticalAmp +
        Math.sin(angle) * sat.inclination;

      sat.mesh.position.set(x, y, z);
      sat.mesh.rotation.x += dt * sat.spinSpeed.x * motionRate;
      sat.mesh.rotation.y += dt * sat.spinSpeed.y * motionRate;
      sat.mesh.rotation.z += dt * sat.spinSpeed.z * motionRate;
    }

    // Camera choreography (yields gracefully while user orbits via OrbitControls)
    if (this.controls) {
      this.controls.target.lerp(preset.lookAtOffset, rigSmooth);
      if (!this.isOrbitDragging) {
        const targetCamX =
          preset.cameraOffset.x - this.currentPointer.x * (this.reducedMotion ? 0.08 : 0.4);
        const targetCamY =
          preset.cameraOffset.y -
          this.currentPointer.y * (this.reducedMotion ? 0.06 : 0.24) +
          this.smoothedScroll * 0.16;
        const targetCamZ = preset.cameraOffset.z;

        this.currentCamPos.x = lerp(this.currentCamPos.x, targetCamX, rigSmooth);
        this.currentCamPos.y = lerp(this.currentCamPos.y, targetCamY, rigSmooth);
        this.currentCamPos.z = lerp(this.currentCamPos.z, targetCamZ, rigSmooth);
        this.camera?.position.lerp(this.currentCamPos, rigSmooth);
      }
      this.controls.update();
    } else if (this.camera) {
      const targetCamX =
        preset.cameraOffset.x - this.currentPointer.x * (this.reducedMotion ? 0.08 : 0.45);
      const targetCamY =
        preset.cameraOffset.y -
        this.currentPointer.y * (this.reducedMotion ? 0.06 : 0.26) +
        this.smoothedScroll * 0.18;
      const targetCamZ = preset.cameraOffset.z;

      this.currentCamPos.x = lerp(this.currentCamPos.x, targetCamX, rigSmooth);
      this.currentCamPos.y = lerp(this.currentCamPos.y, targetCamY, rigSmooth);
      this.currentCamPos.z = lerp(this.currentCamPos.z, targetCamZ, rigSmooth);

      this.currentLookAt.lerp(preset.lookAtOffset, rigSmooth);

      this.camera.position.copy(this.currentCamPos);
      this.camera.lookAt(this.currentLookAt);
    }

    const effectivePulse = clamp(this.pulseIntensity + this.hoverBlend * 0.28, 0, 2);
    const reducedFlag = this.reducedMotion ? 1 : 0;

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

    this.canvas.removeEventListener('pointerdown', this.handleTouchGuardBound, { capture: true });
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

    if (this.controls) {
      this.controls.dispose();
      this.controls = null;
    }

    if (this.envRenderTarget) {
      this.envRenderTarget.dispose();
      this.envRenderTarget = null;
    }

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
    this.torsoGroup = null;
    this.headGroup = null;
    this.leftPupil = null;
    this.rightPupil = null;
    this.leftArmGroup = null;
    this.rightArmGroup = null;
    this.steamPuffs.length = 0;
    this.orbitalRings.length = 0;
    this.satellites.length = 0;
    this.hitProxy = null;
    this.pointerLight = null;
  }
}
