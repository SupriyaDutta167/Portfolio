/**
 * Custom GLSL shaders for the 3D Hologram Core, Projection Rig, and Ambient Particle Sky.
 * Palette aligned with design tokens in src/styles/tokens.css:
 * - --color-hologram-bottom: #005291
 * - --color-accent-cyan:     #0086BB
 * - --color-accent-blue:     #176CFE
 * - --color-accent-green:    #22904B
 * - --color-background-navy: #263E82
 */

export const HOLOGRAM_COLORS = {
  hologramBottom: '#005291',
  accentCyan: '#0086BB',
  accentSky: '#34BFFF',
  accentBlue: '#176CFE',
  accentGreen: '#22904B',
  accentOrange: '#FF8400',
  accentGold: '#FEC600',
  accentCoral: '#FF5350',
  backgroundNavy: '#263E82',
  highlightIce: '#E9EDF6',
} as const;

export const hologramCoreVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uGlitch;
  uniform float uReducedMotion;
  uniform float uWaveAmplitude;

  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;
  varying vec3 vLocalPosition;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  varying float vWaveSignal;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vUv = uv;
    float motionScale = mix(1.0, 0.15, uReducedMotion);
    float t = uTime * motionScale;

    vec3 pos = position;

    // Multi-harmonic holographic wave distortion along height and angle
    float primaryWave = sin(pos.y * 5.2 - t * 2.1 + pos.x * 2.4);
    float secondaryWave = cos(pos.y * 11.0 + t * 3.4 - pos.z * 3.1) * 0.45;
    float harmonic = (primaryWave + secondaryWave) * 0.5;

    // Pulse surge expands radially from vertical scan band
    float pulseBand = exp(-pow((pos.y - sin(t * 2.5) * 0.85) * 2.6, 2.0));
    float displacement =
      (harmonic * uWaveAmplitude + pulseBand * uPulse * 0.085) * motionScale;

    // Subtle horizontal slice jitter during high pulse or glitch bursts
    float sliceBand = floor(pos.y * 14.0 + t * 4.0);
    float sliceNoise = hash11(sliceBand + floor(t * 9.0)) - 0.5;
    float sliceTrigger = step(0.82, hash11(floor(t * 5.5) + sliceBand * 0.37));
    float glitchOffset =
      sliceNoise * sliceTrigger * (uGlitch + uPulse * 0.65) * 0.055 * (1.0 - uReducedMotion);

    pos += normal * displacement;
    pos.x += glitchOffset;
    pos.z += glitchOffset * 0.35;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPosition = worldPosition.xyz;
    vLocalPosition = pos;
    vWaveSignal = harmonic;

    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDirection = normalize(cameraPosition - worldPosition.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const hologramCoreFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uAlpha;
  uniform float uScanlineDensity;
  uniform float uReducedMotion;
  uniform float uSectionAccent;
  uniform vec3 uColorBottom;
  uniform vec3 uColorMid;
  uniform vec3 uColorTop;
  uniform vec3 uColorAccentGreen;

  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;
  varying vec3 vLocalPosition;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  varying float vWaveSignal;

  void main() {
    float motionScale = mix(1.0, 0.15, uReducedMotion);
    float t = uTime * motionScale;

    vec3 N = normalize(vNormalWorld);
    if (!gl_FrontFacing) {
      N = -N;
    }
    vec3 V = normalize(vViewDirection);

    // Fresnel rim glow
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.35);
    float innerCore = pow(ndotv, 1.5) * 0.24;

    // Height normalization (-1.1 .. 1.1 local space)
    float heightFactor = clamp((vLocalPosition.y + 1.05) / 2.15, 0.0, 1.0);

    // Color ramp: #005291 (bottom) -> #0086BB (cyan mid) -> #176CFE (blue top/rim)
    vec3 baseGradient = mix(uColorBottom, uColorMid, smoothstep(0.05, 0.58, heightFactor));
    baseGradient = mix(baseGradient, uColorTop, smoothstep(0.45, 0.98, heightFactor));

    // Subtle green-cyan energy accent when shifting sections or pulsing
    vec3 rimTint = mix(uColorTop, uColorAccentGreen, clamp(uSectionAccent * 0.35, 0.0, 0.35));
    vec3 color = mix(baseGradient, rimTint, clamp(fresnel * 0.85, 0.0, 1.0));

    // Dual-frequency horizontal scanlines
    float fineScan = sin(vWorldPosition.y * uScanlineDensity - t * 4.8) * 0.5 + 0.5;
    float crispScan = smoothstep(0.28, 0.88, fineScan);
    float macroBand = sin(vWorldPosition.y * 8.0 - t * 1.9) * 0.5 + 0.5;
    float scanMask = mix(0.58, 1.15, crispScan) * mix(0.84, 1.12, macroBand);

    // Traveling hologram sweep beam
    float sweepPos = fract(t * 0.24) * 2.6 - 1.3;
    float sweepBeam = exp(-pow((vLocalPosition.y - sweepPos) * 4.5, 2.0));

    // Vertical & edge alpha falloff so bottom projector blends smoothly
    float bottomFade = smoothstep(-1.15, -0.55, vLocalPosition.y);
    float topFade = 1.0 - smoothstep(1.05, 1.35, vLocalPosition.y) * 0.25;

    float pulseBoost = 1.0 + uPulse * 0.85;
    float energy = (fresnel * 1.35 + innerCore + sweepBeam * 0.45 + abs(vWaveSignal) * 0.12) * pulseBoost;

    color *= scanMask;
    color += uColorMid * sweepBeam * (0.45 + uPulse * 0.65);
    color += vec3(0.55, 0.82, 1.0) * pow(fresnel, 4.0) * (0.45 + uPulse * 0.55);

    float alpha = clamp(energy * scanMask * bottomFade * topFade * uAlpha, 0.0, 0.96);

    gl_FragColor = vec4(color, alpha);
  }
`;

export const ambientParticlesVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPulse;
  uniform float uReducedMotion;
  uniform vec2 uPointer;

  attribute float aScale;
  attribute float aSeed;
  attribute float aShape;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSeed;
  varying float vShape;
  varying float vRotation;

  void main() {
    float motionScale = mix(1.0, 0.12, uReducedMotion);
    float t = uTime * motionScale;

    vec3 pos = position;

    // Gentle orbital and vertical harmonic drift
    float speed = 0.28 + fract(aSeed * 7.13) * 0.42;
    pos.x += sin(t * speed + aSeed * 6.2831) * 0.35;
    pos.y += cos(t * speed * 0.85 + aSeed * 11.41) * 0.42;
    pos.z += sin(t * speed * 0.65 + aSeed * 4.73) * 0.30;

    // Subtle pointer parallax repulsion/attraction
    vec2 pointerDelta = pos.xy - uPointer * 3.5;
    float pointerDist = length(pointerDelta) + 0.001;
    float pointerInfluence = exp(-pointerDist * 0.45) * 0.22 * (1.0 - uReducedMotion);
    pos.xy += (pointerDelta / pointerDist) * pointerInfluence;

    // Radial pulse expansion when hologram surges
    vec3 radialDir = normalize(pos + vec3(0.0001));
    pos += radialDir * (uPulse * 0.35 * (0.4 + fract(aSeed * 3.7)));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depth = max(-mvPosition.z, 0.8);

    // Twinkle and depth fade
    float twinkle = 0.62 + 0.38 * sin(t * (1.1 + aSeed * 1.4) + aSeed * 18.0);
    float depthFade = smoothstep(26.0, 4.5, depth);

    vColor = aColor;
    vSeed = aSeed;
    vShape = aShape;
    vRotation = t * (0.4 + fract(aSeed * 5.3) * 0.8) + aSeed * 6.2831;
    vAlpha = twinkle * depthFade * (0.72 + uPulse * 0.28);

    float pulseScale = 1.0 + uPulse * 0.32;
    gl_PointSize = clamp(aScale * pulseScale * uPixelRatio * (54.0 / depth), 2.0, 42.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const ambientParticlesFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSeed;
  varying float vShape;
  varying float vRotation;

  float sdDiamond(vec2 p, float r) {
    vec2 q = abs(p);
    return (q.x + q.y) - r;
  }

  float sdHexagon(vec2 p, float r) {
    const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
    vec2 q = abs(p);
    q -= 2.0 * min(dot(k.xy, q), 0.0) * k.xy;
    q -= vec2(clamp(q.x, -k.z * r, k.z * r), r);
    return length(q) * sign(q.y);
  }

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float c = cos(vRotation);
    float s = sin(vRotation);
    vec2 rotated = mat2(c, -s, s, c) * uv;

    // Choose between soft circle (0), diamond (1), and hexagon (2)
    float dCircle = length(uv) - 0.28;
    float dDiamond = sdDiamond(rotated, 0.31);
    float dHex = sdHexagon(rotated, 0.26);

    float d = mix(dCircle, dDiamond, step(0.33, vShape));
    d = mix(d, dHex, step(0.67, vShape));

    float crispCore = 1.0 - smoothstep(-0.04, 0.06, d);
    float softGlow = exp(-length(uv) * 5.2) * 0.65;
    float alpha = clamp((crispCore * 0.85 + softGlow) * vAlpha, 0.0, 1.0);

    if (alpha < 0.01) {
      discard;
    }

    vec3 finalColor = mix(vColor, vec3(0.91, 0.93, 0.96), crispCore * 0.38);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const hologramConeVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDirection = normalize(cameraPosition - worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const hologramConeFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uReducedMotion;
  uniform vec3 uColorBottom;
  uniform vec3 uColorTop;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;

  void main() {
    float motionScale = mix(1.0, 0.15, uReducedMotion);
    float t = uTime * motionScale;

    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewDirection);

    // Soft side-edge falloff so cone borders dissolve cleanly
    float edgeFade = pow(clamp(abs(dot(N, V)), 0.0, 1.0), 1.35);

    // Strongest at emitter base (vUv.y == 0), fading upward (vUv.y == 1)
    float verticalFade = pow(1.0 - vUv.y, 1.65) * smoothstep(0.0, 0.08, vUv.y);

    // Subtle rising projection scan streaks
    float streaks = sin(vUv.x * 37.6991 + t * 0.8) * 0.5 + 0.5;
    float upwardFlow = sin(vUv.y * 28.0 - t * 3.2) * 0.5 + 0.5;
    float modulation = mix(0.65, 1.15, streaks * 0.5 + upwardFlow * 0.5);

    vec3 color = mix(uColorBottom, uColorTop, vUv.y);
    float alpha = verticalFade * edgeFade * modulation * (0.24 + uPulse * 0.22);

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.65));
  }
`;

export const hologramDiscVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const hologramDiscFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uReducedMotion;
  uniform vec3 uColorInner;
  uniform vec3 uColorOuter;

  varying vec2 vUv;

  void main() {
    float motionScale = mix(1.0, 0.15, uReducedMotion);
    float t = uTime * motionScale;

    vec2 centered = (vUv - 0.5) * 2.0;
    float r = length(centered);
    if (r > 1.0) {
      discard;
    }

    float angle = atan(centered.y, centered.x);

    // Concentric emitter rings
    float rings = smoothstep(0.75, 0.98, sin(r * 26.0 - t * 2.4) * 0.5 + 0.5);
    float outerRim = smoothstep(0.84, 0.93, r) * (1.0 - smoothstep(0.95, 1.0, r));
    float innerHub = exp(-r * 5.0);

    // Rotating radar sweep
    float sweepAngle = mod(angle - t * 1.4, 6.2831853);
    float sweep = exp(-sweepAngle * 2.4) * 0.45 * (1.0 - r);

    vec3 color = mix(uColorInner, uColorOuter, r);
    color += vec3(0.45, 0.85, 1.0) * (outerRim * 0.6 + innerHub * 0.5 + sweep);

    float radialMask = 1.0 - smoothstep(0.88, 1.0, r);
    float alpha = (rings * 0.28 + outerRim * 0.72 + innerHub * 0.65 + sweep) * radialMask * (0.65 + uPulse * 0.45);

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.9));
  }
`;

export const HOLOGRAM_CORE_SHADER = {
  vertexShader: hologramCoreVertexShader,
  fragmentShader: hologramCoreFragmentShader,
} as const;

export const AMBIENT_PARTICLE_SHADER = {
  vertexShader: ambientParticlesVertexShader,
  fragmentShader: ambientParticlesFragmentShader,
} as const;

export const HOLOGRAM_CONE_SHADER = {
  vertexShader: hologramConeVertexShader,
  fragmentShader: hologramConeFragmentShader,
} as const;

export const HOLOGRAM_DISC_SHADER = {
  vertexShader: hologramDiscVertexShader,
  fragmentShader: hologramDiscFragmentShader,
} as const;
