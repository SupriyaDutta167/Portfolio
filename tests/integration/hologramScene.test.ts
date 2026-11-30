import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mockControlsState = vi.hoisted(() => ({
  listeners: new Map<string, Set<() => void>>(),
  instance: null as null | {
    enableDamping: boolean;
    dampingFactor: number;
    enableZoom: boolean;
    enablePan: boolean;
    minPolarAngle: number;
    maxPolarAngle: number;
    minAzimuthAngle: number;
    maxAzimuthAngle: number;
    target: { copy: ReturnType<typeof vi.fn>; lerp: ReturnType<typeof vi.fn> };
    addEventListener: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    dispose: ReturnType<typeof vi.fn>;
  },
  pointerDownSpy: vi.fn(),
  pmremThrow: false,
  rendererDisposeSpy: vi.fn(),
  pmremDisposeSpy: vi.fn(),
  roomEnvDisposeSpy: vi.fn(),
  envTargetDisposeSpy: vi.fn(),
}));

vi.mock('three', async () => {
  const actual = await vi.importActual<typeof import('three')>('three');

  class MockWebGLRenderer {
    public domElement: HTMLCanvasElement;
    public outputColorSpace = '';
    public toneMapping = 0;
    public toneMappingExposure = 1;
    public info = {
      render: { calls: 4, triangles: 120 },
      memory: { geometries: 3, textures: 2 },
    };

    constructor(params: { canvas: HTMLCanvasElement }) {
      this.domElement = params.canvas;
    }

    getContext() {
      return {};
    }
    setPixelRatio() {}
    getPixelRatio() {
      return 1;
    }
    setSize() {}
    setClearColor() {}
    render() {}
    dispose() {
      mockControlsState.rendererDisposeSpy();
    }
  }

  class MockPMREMGenerator {
    fromScene() {
      if (mockControlsState.pmremThrow) {
        throw new Error('PMREM texture generation failed');
      }
      return {
        texture: { isTexture: true },
        dispose: mockControlsState.envTargetDisposeSpy,
      };
    }
    dispose() {
      mockControlsState.pmremDisposeSpy();
    }
  }

  return {
    ...actual,
    WebGLRenderer: MockWebGLRenderer,
    PMREMGenerator: MockPMREMGenerator,
  };
});

vi.mock('three/examples/jsm/environments/RoomEnvironment.js', () => {
  class MockRoomEnvironment {
    dispose() {
      mockControlsState.roomEnvDisposeSpy();
    }
  }
  return { RoomEnvironment: MockRoomEnvironment };
});

vi.mock('three/examples/jsm/controls/OrbitControls.js', () => {
  class MockOrbitControls {
    public enableDamping = false;
    public dampingFactor = 0.05;
    public enableZoom = true;
    public enablePan = true;
    public minPolarAngle = 0;
    public maxPolarAngle = Math.PI;
    public minAzimuthAngle = -Infinity;
    public maxAzimuthAngle = Infinity;
    public target = {
      copy: vi.fn(),
      lerp: vi.fn(),
    };
    private readonly domElement: HTMLElement;
    private readonly onPointerDownBound = () => {
      mockControlsState.pointerDownSpy();
    };

    constructor(_camera: unknown, domElement: HTMLElement) {
      this.domElement = domElement;
      // Mirror real Three.js OrbitControls setting touchAction to 'none'
      this.domElement.style.touchAction = 'none';
      this.domElement.addEventListener('pointerdown', this.onPointerDownBound);
      mockControlsState.instance = this;
    }

    addEventListener = vi.fn((type: string, cb: () => void) => {
      if (!mockControlsState.listeners.has(type)) {
        mockControlsState.listeners.set(type, new Set());
      }
      mockControlsState.listeners.get(type)!.add(cb);
    });

    update = vi.fn();

    dispose = vi.fn(() => {
      this.domElement.removeEventListener('pointerdown', this.onPointerDownBound);
    });
  }
  return { OrbitControls: MockOrbitControls };
});

import { HologramScene } from '../../src/webgl/HologramScene.ts';

describe('HologramScene OrbitControls, Touch Scroll & Fallback Guard', () => {
  let rafCallback: FrameRequestCallback | null = null;

  beforeEach(() => {
    mockControlsState.listeners.clear();
    mockControlsState.instance = null;
    mockControlsState.pointerDownSpy.mockClear();
    mockControlsState.pmremThrow = false;
    mockControlsState.rendererDisposeSpy.mockClear();
    mockControlsState.pmremDisposeSpy.mockClear();
    mockControlsState.roomEnvDisposeSpy.mockClear();
    mockControlsState.envTargetDisposeSpy.mockClear();

    document.body.innerHTML = '<div id="hero-canvas-host"></div>';

    // Stub 2D canvas context used by animated monitor CanvasTextures
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => {
      return {
        fillStyle: '',
        font: '',
        fillRect: vi.fn(),
        fillText: vi.fn(),
        beginPath: vi.fn(),
        arc: vi.fn(),
        fill: vi.fn(),
      } as unknown as CanvasRenderingContext2D;
    });

    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      rafCallback = cb;
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('configures OrbitControls, preserves vertical touch scrolling, tracks drag start/end, and disposes cleanly', () => {
    const host = document.getElementById('hero-canvas-host')!;
    const scene = new HologramScene(host);

    expect(scene.isWebGLAvailable()).toBe(true);
    expect(mockControlsState.instance).not.toBeNull();
    expect(mockControlsState.instance!.enableZoom).toBe(false);
    expect(mockControlsState.instance!.enablePan).toBe(false);

    const canvas = host.querySelector('canvas')!;
    expect(canvas).not.toBeNull();
    // Vertical touch scrolling must remain enabled even after OrbitControls initializes
    expect(canvas.style.touchAction).toBe('pan-y');

    // Touch pointerdown must be intercepted before OrbitControls captures it
    const touchDown = new Event('pointerdown', { bubbles: true }) as PointerEvent;
    Object.defineProperty(touchDown, 'pointerType', { value: 'touch' });
    canvas.dispatchEvent(touchDown);
    expect(mockControlsState.pointerDownSpy).not.toHaveBeenCalled();

    // Mouse pointerdown still reaches OrbitControls cleanly
    const mouseDown = new Event('pointerdown', { bubbles: true }) as PointerEvent;
    Object.defineProperty(mouseDown, 'pointerType', { value: 'mouse' });
    canvas.dispatchEvent(mouseDown);
    expect(mockControlsState.pointerDownSpy).toHaveBeenCalledTimes(1);

    // Trigger OrbitControls start/end drag events and tick RAF
    mockControlsState.listeners.get('start')?.forEach((fn) => fn());
    rafCallback?.(performance.now() + 16);
    mockControlsState.listeners.get('end')?.forEach((fn) => fn());
    rafCallback?.(performance.now() + 32);
    expect(mockControlsState.instance!.update).toHaveBeenCalled();

    // Clean disposal removes controls, envRenderTarget, renderer, and owned canvas
    scene.dispose();
    expect(mockControlsState.instance!.dispose).toHaveBeenCalledTimes(1);
    expect(mockControlsState.envTargetDisposeSpy).toHaveBeenCalledTimes(1);
    expect(mockControlsState.rendererDisposeSpy).toHaveBeenCalledTimes(1);
    expect(host.querySelector('canvas')).toBeNull();
  });

  it('cleans up renderer and activates WebGL fallback if PMREM environment setup throws', () => {
    mockControlsState.pmremThrow = true;
    const onFallback = vi.fn();
    const host = document.getElementById('hero-canvas-host')!;

    const scene = new HologramScene(host, { onFallback });

    expect(scene.isWebGLAvailable()).toBe(false);
    expect(host.getAttribute('data-webgl-fallback')).toBe('true');
    expect(onFallback).toHaveBeenCalledWith('PMREM texture generation failed');
    expect(mockControlsState.roomEnvDisposeSpy).toHaveBeenCalledTimes(1);
    expect(mockControlsState.pmremDisposeSpy).toHaveBeenCalledTimes(1);
    expect(mockControlsState.rendererDisposeSpy).toHaveBeenCalledTimes(1);
    expect(host.querySelector('canvas')).toBeNull();
  });
});
