/**
 * Lightweight procedural Web Audio API sound synthesizer.
 * Zero external audio assets — generates a subtle filtered ambient pad chord
 * and crisp tactile UI micro-sounds for hover, click, and success feedback.
 * Starts muted by default to respect browser autoplay policies.
 */

export interface SoundEngineOptions {
  /** Master output volume in [0, 1]. Defaults to 0.75. */
  masterVolume?: number;
  /** Ambient pad volume relative to master in [0, 1]. Defaults to 0.055. */
  padVolume?: number;
}

interface PadVoice {
  oscillator: OscillatorNode;
  gain: GainNode;
}

export class SoundEngine {
  private readonly masterVolume: number;
  private readonly padVolume: number;

  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padGain: GainNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private padLfo: OscillatorNode | null = null;
  private padLfoGain: GainNode | null = null;
  private padVoices: PadVoice[] = [];

  private muted = true;
  private disposed = false;
  private lastHoverAt = 0;

  private readonly handleVisibilityBound = () => this.onVisibilityChange();

  constructor(options: SoundEngineOptions = {}) {
    this.masterVolume = Math.min(1, Math.max(0, options.masterVolume ?? 0.75));
    this.padVolume = Math.min(1, Math.max(0, options.padVolume ?? 0.055));

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityBound);
    }
  }

  /** Returns true when audio output is muted. */
  public isMuted(): boolean {
    return this.muted;
  }

  /**
   * Toggles audio output between muted and active.
   * Must be called from a user gesture on first unmute to satisfy autoplay policy.
   * @returns true when audio is now active (unmuted), false when muted.
   */
  public toggle(): boolean {
    this.setMuted(!this.muted);
    return !this.muted;
  }

  /** Explicitly mute or unmute audio output. */
  public setMuted(muted: boolean): void {
    if (this.disposed || this.muted === muted) return;
    this.muted = muted;

    if (!muted) {
      this.ensureContext();
      if (!this.ctx || !this.masterGain || !this.padGain) {
        // Web Audio API unavailable — remain safely muted
        this.muted = true;
        return;
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          // Ignore autoplay rejection if invoked outside a user gesture
        });
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.masterVolume, now, 0.06);

      this.padGain.gain.cancelScheduledValues(now);
      this.padGain.gain.setTargetAtTime(this.padVolume, now, 0.45);
    } else if (this.ctx && this.masterGain && this.padGain) {
      const now = this.ctx.currentTime;
      this.padGain.gain.cancelScheduledValues(now);
      this.padGain.gain.setTargetAtTime(0.0001, now, 0.14);

      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
    }
  }

  /** Subtle crystalline micro-tick for hover states. */
  public playHover(): void {
    if (this.muted || this.disposed) return;

    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 45) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ensureActiveContext();
    if (!ctx || !this.masterGain) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(980, t);
    osc.frequency.exponentialRampToValueAtTime(1340, t + 0.032);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.028, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.048);
  }

  /** Crisp dual-layer tactile UI click micro-sound. */
  public playClick(): void {
    if (this.muted || this.disposed) return;

    const ctx = this.ensureActiveContext();
    if (!ctx || !this.masterGain) return;

    const t = ctx.currentTime;

    // Low tactile body pop
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(280, t);
    bodyOsc.frequency.exponentialRampToValueAtTime(92, t + 0.048);

    bodyGain.gain.setValueAtTime(0.0001, t);
    bodyGain.gain.linearRampToValueAtTime(0.065, t + 0.004);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.056);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(this.masterGain);
    bodyOsc.start(t);
    bodyOsc.stop(t + 0.062);

    // High digital transient click
    const tickOsc = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tickOsc.type = 'sine';
    tickOsc.frequency.setValueAtTime(1620, t);
    tickOsc.frequency.exponentialRampToValueAtTime(740, t + 0.018);

    tickGain.gain.setValueAtTime(0.0001, t);
    tickGain.gain.linearRampToValueAtTime(0.032, t + 0.002);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);

    tickOsc.connect(tickGain);
    tickGain.connect(this.masterGain);
    tickOsc.start(t);
    tickOsc.stop(t + 0.026);
  }

  /** Uplifting harmonic chime for confirmed actions / form submission. */
  public playSuccess(): void {
    if (this.muted || this.disposed) return;

    const ctx = this.ensureActiveContext();
    if (!ctx || !this.masterGain) return;

    const t = ctx.currentTime;
    // D5 - F#5 - A5 - E6 harmonic bloom
    const notes = [587.33, 739.99, 880.0, 1318.51];

    notes.forEach((freq, idx) => {
      const start = t + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.042 / (1 + idx * 0.18), start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  }

  private ensureActiveContext(): AudioContext | null {
    this.ensureContext();
    if (!this.ctx) return null;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Safe ignore if outside user gesture
      });
    }
    return this.ctx;
  }

  private ensureContext(): void {
    if (this.ctx || this.disposed || typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-18, now);
      compressor.knee.setValueAtTime(12, now);
      compressor.ratio.setValueAtTime(4, now);
      compressor.attack.setValueAtTime(0.005, now);
      compressor.release.setValueAtTime(0.15, now);
      compressor.connect(ctx.destination);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.connect(compressor);

      // Warm low-pass filtered ambient pad chord (Dmaj9)
      const padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.setValueAtTime(420, now);
      padFilter.Q.setValueAtTime(0.85, now);

      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.0001, now);
      padFilter.connect(padGain);
      padGain.connect(masterGain);

      // Slow breathing LFO on filter cutoff
      const padLfo = ctx.createOscillator();
      const padLfoGain = ctx.createGain();
      padLfo.type = 'sine';
      padLfo.frequency.setValueAtTime(0.11, now);
      padLfoGain.gain.setValueAtTime(110, now);
      padLfo.connect(padLfoGain);
      padLfoGain.connect(padFilter.frequency);
      padLfo.start(now);

      const chordSpec: Array<{ freq: number; type: OscillatorType; detune: number; level: number }> = [
        { freq: 146.83, type: 'sine', detune: 0, level: 0.42 }, // D3
        { freq: 220.0, type: 'triangle', detune: -4, level: 0.24 }, // A3
        { freq: 329.63, type: 'sine', detune: 3, level: 0.2 }, // E4
        { freq: 369.99, type: 'sine', detune: -2, level: 0.14 }, // F#4
      ];

      const voices: PadVoice[] = chordSpec.map((spec) => {
        const osc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        osc.type = spec.type;
        osc.frequency.setValueAtTime(spec.freq, now);
        osc.detune.setValueAtTime(spec.detune, now);
        voiceGain.gain.setValueAtTime(spec.level, now);

        osc.connect(voiceGain);
        voiceGain.connect(padFilter);
        osc.start(now);

        return { oscillator: osc, gain: voiceGain };
      });

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.padGain = padGain;
      this.padFilter = padFilter;
      this.padLfo = padLfo;
      this.padLfoGain = padLfoGain;
      this.padVoices = voices;
    } catch {
      this.ctx = null;
    }
  }

  private onVisibilityChange(): void {
    if (!this.ctx || !this.padGain || this.muted || this.disposed) return;

    const now = this.ctx.currentTime;
    if (document.hidden) {
      this.padGain.gain.cancelScheduledValues(now);
      this.padGain.gain.setTargetAtTime(0.0001, now, 0.15);
    } else {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      this.padGain.gain.cancelScheduledValues(now);
      this.padGain.gain.setTargetAtTime(this.padVolume, now, 0.45);
    }
  }

  /** Cleanly stop oscillators and close the Web Audio context. */
  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.muted = true;

    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.handleVisibilityBound);
    }

    for (const voice of this.padVoices) {
      try {
        voice.oscillator.stop();
        voice.oscillator.disconnect();
        voice.gain.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.padVoices = [];

    try {
      this.padLfo?.stop();
      this.padLfo?.disconnect();
      this.padLfoGain?.disconnect();
      this.padFilter?.disconnect();
      this.padGain?.disconnect();
      this.masterGain?.disconnect();
    } catch {
      // Ignore disconnect errors during teardown
    }

    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }

    this.masterGain = null;
    this.padGain = null;
    this.padFilter = null;
    this.padLfo = null;
    this.padLfoGain = null;
  }
}
