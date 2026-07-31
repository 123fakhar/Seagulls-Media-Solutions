import * as THREE from "three";

export const GOLD = new THREE.Color("#C6A15B");
export const CHAMPAGNE = new THREE.Color("#E8D9A8");
export const WHITE_GOLD = new THREE.Color("#FFF6E8");

export const particleVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aOpacity;
  attribute float aHighlight;
  attribute float aPhase;

  uniform float uTime;
  uniform float uIntensity;
  uniform float uPixelRatio;

  varying float vOpacity;
  varying float vHighlight;
  varying vec3 vWorldPos;

  void main() {
    vHighlight = aHighlight;
    float breathe = 0.94 + 0.06 * sin(uTime * 0.45 + aPhase);
    vOpacity = aOpacity * breathe * uIntensity;

    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;

    float size = aSize * uPixelRatio * (320.0 / -mv.z);
    gl_PointSize = clamp(size, 1.0, 14.0);
  }
`;

export const particleFragmentShader = /* glsl */ `
  uniform vec3 uGold;
  uniform vec3 uChampagne;
  uniform vec3 uWhiteGold;

  varying float vOpacity;
  varying float vHighlight;
  varying vec3 vWorldPos;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);

    if (d > 0.5) discard;

    float core = 1.0 - smoothstep(0.0, 0.22, d);
    float glow = 1.0 - smoothstep(0.08, 0.5, d);
    glow = pow(glow, 2.2);

    vec3 base = mix(uGold, uChampagne, vHighlight * 0.65);
    vec3 col = mix(base, uWhiteGold, core * (0.35 + vHighlight * 0.45));

    float alpha = glow * vOpacity;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

export const arcVertexShader = /* glsl */ `
  attribute float aAlong;
  attribute float aSide;

  uniform float uTime;
  uniform float uPulse;
  uniform float uIntensity;
  uniform float uPhase;

  varying float vAlong;
  varying float vSide;
  varying float vGlow;

  void main() {
    vAlong = aAlong;
    vSide = aSide;

    float pulseDist = abs(aAlong - uPulse);
    pulseDist = min(pulseDist, 1.0 - pulseDist);
    vGlow = exp(-pulseDist * 28.0) * 0.85 + 0.12;

    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

export const arcFragmentShader = /* glsl */ `
  uniform vec3 uGold;
  uniform float uIntensity;

  varying float vAlong;
  varying float vSide;
  varying float vGlow;

  void main() {
    float edge = 1.0 - smoothstep(0.35, 0.5, abs(vSide));
    float alpha = edge * (0.08 + vGlow * 0.32) * uIntensity;
    vec3 col = mix(uGold * 0.75, uGold * 1.35, vGlow);
    gl_FragColor = vec4(col, alpha);
  }
`;

export const rimVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const rimFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.2);
    float alpha = fresnel * 0.22 * uIntensity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export function createParticleMaterial(intensity: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: intensity },
      uPixelRatio: { value: typeof window !== "undefined" ? window.devicePixelRatio : 1 },
      uGold: { value: GOLD.clone() },
      uChampagne: { value: CHAMPAGNE.clone() },
      uWhiteGold: { value: WHITE_GOLD.clone() },
    },
    vertexShader: particleVertexShader,
    fragmentShader: particleFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

export function createArcMaterial(intensity: number, phase: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uIntensity: { value: intensity },
      uPhase: { value: phase },
      uGold: { value: GOLD.clone() },
    },
    vertexShader: arcVertexShader,
    fragmentShader: arcFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

export function createRimMaterial(intensity: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: GOLD.clone() },
      uIntensity: { value: intensity },
    },
    vertexShader: rimVertexShader,
    fragmentShader: rimFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
  });
}
