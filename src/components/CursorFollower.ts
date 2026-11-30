/**
 * CursorFollower & Interactive Tilt Controller
 * Creates a smooth lerped pointer halo with contextual hover labels,
 * magnetic button pull, and 3D perspective card tilt + radial sheen.
 * Respects touch devices and prefers-reduced-motion.
 */

export interface CursorFollowerOptions {
  /** Optional callback when cursor enters an interactive target */
  onHoverTarget?: () => void;
}

export class CursorFollower {
  private readonly dotEl: HTMLDivElement;
  private readonly ringEl: HTMLDivElement;
  private readonly labelEl: HTMLSpanElement;

  private readonly enabled: boolean;
  private rafId: number | null = null;
  private targetX = -200;
  private targetY = -200;
  private currentX = -200;
  private currentY = -200;
  private ringX = -200;
  private ringY = -200;
  private visible = false;
  private pressed = false;
  private activeKind: 'default' | 'link' | 'card' | 'canvas' = 'default';
  private activeMagneticEl: HTMLElement | null = null;
  private activeTiltEl: HTMLElement | null = null;

  private readonly handleMoveBound = (e: PointerEvent) => this.onPointerMove(e);
  private readonly handleDownBound = () => this.onPointerDown();
  private readonly handleUpBound = () => this.onPointerUp();
  private readonly handleLeaveBound = () => this.onPointerLeave();

  constructor(container: HTMLElement, _options: CursorFollowerOptions = {}) {
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.enabled = !isCoarsePointer && !reducedMotion;

    this.dotEl = document.createElement('div');
    this.dotEl.className = 'cursor-dot';
    this.dotEl.setAttribute('aria-hidden', 'true');

    this.ringEl = document.createElement('div');
    this.ringEl.className = 'cursor-ring';
    this.ringEl.setAttribute('aria-hidden', 'true');

    this.labelEl = document.createElement('span');
    this.labelEl.className = 'cursor-ring__label';
    this.ringEl.appendChild(this.labelEl);

    if (!this.enabled) {
      this.dotEl.hidden = true;
      this.ringEl.hidden = true;
      return;
    }

    container.append(this.ringEl, this.dotEl);
    window.addEventListener('pointermove', this.handleMoveBound, { passive: true });
    window.addEventListener('pointerdown', this.handleDownBound, { passive: true });
    window.addEventListener('pointerup', this.handleUpBound, { passive: true });
    document.addEventListener('mouseleave', this.handleLeaveBound);

    this.tick();
  }

  private onPointerMove(e: PointerEvent): void {
    this.targetX = e.clientX;
    this.targetY = e.clientY;

    if (!this.visible) {
      this.visible = true;
      this.currentX = e.clientX;
      this.currentY = e.clientY;
      this.ringX = e.clientX;
      this.ringY = e.clientY;
      this.dotEl.classList.add('cursor-dot--visible');
      this.ringEl.classList.add('cursor-ring--visible');
    }

    // Update global CSS pointer vars for ambient page sheen
    const vw = Math.max(window.innerWidth, 1);
    const vh = Math.max(window.innerHeight, 1);
    document.documentElement.style.setProperty('--cursor-x', `${(e.clientX / vw) * 100}%`);
    document.documentElement.style.setProperty('--cursor-y', `${(e.clientY / vh) * 100}%`);

    const target = e.target as HTMLElement | null;
    this.updateHoverTarget(target, e.clientX, e.clientY);
  }

  private updateHoverTarget(target: HTMLElement | null, clientX: number, clientY: number): void {
    if (!target) {
      this.resetInteractiveEffects();
      return;
    }

    // 1. 3D Card Tilt ([data-tilt] or .project-card / .experience-card / .stat-card)
    const tiltCard = target.closest<HTMLElement>('.project-card, .experience-card, .stat-card, .about__emblem-card');
    if (this.activeTiltEl && this.activeTiltEl !== tiltCard) {
      this.clearCardTilt(this.activeTiltEl);
    }
    if (tiltCard) {
      this.activeTiltEl = tiltCard;
      const rect = tiltCard.getBoundingClientRect();
      const nx = (clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      const rotateY = (nx * 10).toFixed(2);
      const rotateX = (-ny * 10).toFixed(2);
      tiltCard.style.setProperty('--card-rx', `${rotateX}deg`);
      tiltCard.style.setProperty('--card-ry', `${rotateY}deg`);
      tiltCard.style.setProperty('--sheen-x', `${((nx + 0.5) * 100).toFixed(1)}%`);
      tiltCard.style.setProperty('--sheen-y', `${((ny + 0.5) * 100).toFixed(1)}%`);
      tiltCard.classList.add('is-tilting');
    } else {
      this.activeTiltEl = null;
    }

    // 2. Magnetic pull on primary/secondary buttons
    const magneticBtn = target.closest<HTMLElement>('.btn, .filter-pill, .skill-tabs__tab');
    if (this.activeMagneticEl && this.activeMagneticEl !== magneticBtn) {
      this.activeMagneticEl.style.removeProperty('--mag-x');
      this.activeMagneticEl.style.removeProperty('--mag-y');
    }
    if (magneticBtn && !magneticBtn.hasAttribute('disabled')) {
      this.activeMagneticEl = magneticBtn;
      const rect = magneticBtn.getBoundingClientRect();
      const dx = (clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (clientY - (rect.top + rect.height / 2)) * 0.22;
      magneticBtn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
      magneticBtn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
    } else {
      this.activeMagneticEl = null;
    }

    // 3. Cursor halo state & contextual label
    const projectCard = target.closest<HTMLElement>('.project-card__trigger');
    const heroCanvas = target.closest<HTMLElement>('.hero__canvas-layer, .hero');
    const interactive = target.closest<HTMLElement>('a, button, input, select, textarea');

    if (projectCard) {
      this.setCursorKind('card', 'OPEN');
    } else if (interactive) {
      this.setCursorKind('link', '');
    } else if (heroCanvas) {
      this.setCursorKind('canvas', 'DRAG');
    } else {
      this.setCursorKind('default', '');
    }
  }

  private setCursorKind(kind: 'default' | 'link' | 'card' | 'canvas', label: string): void {
    if (this.activeKind === kind && this.labelEl.textContent === label) return;
    this.activeKind = kind;
    this.ringEl.dataset.kind = kind;
    this.dotEl.dataset.kind = kind;
    this.labelEl.textContent = label;
  }

  private clearCardTilt(el: HTMLElement): void {
    el.classList.remove('is-tilting');
    el.style.removeProperty('--card-rx');
    el.style.removeProperty('--card-ry');
    el.style.removeProperty('--sheen-x');
    el.style.removeProperty('--sheen-y');
  }

  private resetInteractiveEffects(): void {
    if (this.activeTiltEl) {
      this.clearCardTilt(this.activeTiltEl);
      this.activeTiltEl = null;
    }
    if (this.activeMagneticEl) {
      this.activeMagneticEl.style.removeProperty('--mag-x');
      this.activeMagneticEl.style.removeProperty('--mag-y');
      this.activeMagneticEl = null;
    }
  }

  private onPointerDown(): void {
    this.pressed = true;
    this.ringEl.classList.add('cursor-ring--pressed');
    this.dotEl.classList.add('cursor-dot--pressed');
  }

  private onPointerUp(): void {
    this.pressed = false;
    this.ringEl.classList.remove('cursor-ring--pressed');
    this.dotEl.classList.remove('cursor-dot--pressed');
  }

  private onPointerLeave(): void {
    this.visible = false;
    this.dotEl.classList.remove('cursor-dot--visible');
    this.ringEl.classList.remove('cursor-ring--visible');
    this.resetInteractiveEffects();
  }

  private readonly tick = (): void => {
    if (!this.enabled) return;

    this.currentX += (this.targetX - this.currentX) * 0.45;
    this.currentY += (this.targetY - this.currentY) * 0.45;
    this.ringX += (this.targetX - this.ringX) * 0.16;
    this.ringY += (this.targetY - this.ringY) * 0.16;

    this.dotEl.style.transform = `translate3d(${this.currentX}px, ${this.currentY}px, 0) translate(-50%, -50%) scale(${this.pressed ? 0.75 : 1})`;
    this.ringEl.style.transform = `translate3d(${this.ringX}px, ${this.ringY}px, 0) translate(-50%, -50%) scale(${this.pressed ? 0.88 : 1})`;

    this.rafId = requestAnimationFrame(this.tick);
  };

  public dispose(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('pointermove', this.handleMoveBound);
    window.removeEventListener('pointerdown', this.handleDownBound);
    window.removeEventListener('pointerup', this.handleUpBound);
    document.removeEventListener('mouseleave', this.handleLeaveBound);
    this.resetInteractiveEffects();
    this.dotEl.remove();
    this.ringEl.remove();
  }
}
