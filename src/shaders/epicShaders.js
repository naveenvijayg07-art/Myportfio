// 1. CRIMSON ECLIPSE & VOLUMETRIC STORM SKY SHADER
export const crimsonSkyVertexShader = /* glsl */ `
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const crimsonSkyFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPosition;
  varying vec2 vUv;

  // Hash & 3D Value Noise for Volumetric FBM Clouds
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    vec3 shift = vec3(100.0);
    for (int i = 0; i < 5; ++i) {
      v += a * noise(p);
      p = p * 2.04 + shift;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldPosition);
    
    // Animated Storm Cloud Layers
    vec3 cloudCoord = dir * 3.2 + vec3(uTime * 0.03, -uTime * 0.015, uTime * 0.02);
    float n1 = fbm(cloudCoord);
    float n2 = fbm(cloudCoord * 2.1 - vec3(uTime * 0.04));
    float cloudDensity = smoothstep(0.32, 0.85, n1 * 0.65 + n2 * 0.35);

    // Eclipse Sun / Rift Position behind the Colossal Ruins
    vec3 eclipseCenter = normalize(vec3(0.0, 0.24, -1.0));
    float distToEclipse = distance(dir, eclipseCenter);
    
    // Eclipse Corona & Dark Core
    float eclipseHalo = smoothstep(0.45, 0.04, distToEclipse);
    float eclipseCore = smoothstep(0.085, 0.072, distToEclipse);

    // Dark Red & Obsidian Color Grading
    vec3 voidBlack = vec3(0.02, 0.012, 0.015);
    vec3 deepCrimson = vec3(0.42, 0.03, 0.04);
    vec3 burningRed = vec3(0.95, 0.14, 0.06);
    vec3 emberGold = vec3(1.5, 0.45, 0.12);

    vec3 skyColor = mix(voidBlack, deepCrimson, cloudDensity * 0.85);
    skyColor += burningRed * eclipseHalo * (1.1 - cloudDensity * 0.55);
    skyColor += emberGold * pow(eclipseHalo, 3.0) * 1.4;
    
    // Carve out the pitch-black Eclipse Void at center
    skyColor = mix(skyColor, vec3(0.008, 0.004, 0.005), eclipseCore);

    // Horizon Ground Fog Blend
    float horizonFade = smoothstep(-0.18, 0.12, dir.y);
    skyColor = mix(vec3(0.03, 0.015, 0.018), skyColor, horizonFade);

    gl_FragColor = vec4(skyColor, 1.0);
  }
`;

// 2. SHATTERED MONOLITH MOLTEN FRACTURE SHADER
export const monolithVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const monolithFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    // Procedural Cracked Basalt Pattern
    vec2 p = vWorldPos.xy * 0.45 + vWorldPos.z * 0.35;
    float n = noise2D(p * 3.0) * 0.6 + noise2D(p * 7.0) * 0.4;
    
    // Sharp ridge veins for molten cracks
    float vein = 1.0 - abs(n * 2.0 - 1.0);
    float crackMask = smoothstep(0.89, 0.985, vein);

    // Rim lighting from the Crimson Eclipse behind
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 backLightDir = normalize(vec3(0.0, 0.3, -1.0));
    float rim = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 3.0);
    float keyLight = max(dot(vNormal, normalize(vec3(0.4, 0.8, -0.6))), 0.0);

    vec3 obsidianStone = vec3(0.035, 0.028, 0.032) + vec3(0.08, 0.02, 0.02) * keyLight;
    vec3 crimsonRim = vec3(0.85, 0.1, 0.08) * rim * 1.4;
    
    // Pulsing Molten Ember Veins
    float pulse = 0.75 + 0.35 * sin(uTime * 2.2 + vWorldPos.y * 0.8);
    vec3 magmaGlow = vec3(2.2, 0.35, 0.08) * crackMask * pulse;

    vec3 finalColor = obsidianStone + crimsonRim + magmaGlow;
    float fogAmt = clamp(distance(cameraPosition, vWorldPos) / 70.0, 0.0, 1.0);
finalColor = mix(finalColor, vec3(0.035, 0.016, 0.02), fogAmt * 0.8);
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// 3. GPU TURBULENCE EMBER & ASH PARTICLE SHADERS
export const emberVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vHeat;

  void main() {
    vec3 pos = position;
    
    // Upward thermal draft with sinusoidal wind curl
    float age = mod(uTime * aSpeed + aPhase, 1.0);
    pos.y += age * 28.0 - 8.0;
    pos.x += sin(uTime * 1.3 + aPhase * 12.0 + pos.y * 0.25) * 1.8;
    pos.z += cos(uTime * 1.1 + aPhase * 9.0 + pos.y * 0.2) * 1.5;

    vHeat = (1.0 - age) * (0.5 + 0.5 * sin(uTime * 6.0 + aPhase * 20.0));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * uPixelRatio * (55.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const emberFragmentShader = /* glsl */ `
  varying float vHeat;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.05, dist);
    vec3 ashColor = vec3(0.25, 0.06, 0.06);
    vec3 emberCore = vec3(2.4, 0.55, 0.12);
    vec3 color = mix(ashColor, emberCore, vHeat);

    gl_FragColor = vec4(color, alpha * 0.9);
  }
`;

// 4. REAL-TIME GLSL WIND-RIPPLING CAPE SHADER
export const capeVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // uv.y = 1.0 at the shoulders (pinned), uv.y = 0.0 at the bottom hem (free-flowing)
    float pinFactor = pow(1.0 - uv.y, 1.6);

    // Multi-frequency storm gale waves rippling across the fabric
    float primaryWave = sin(uv.y * 8.0 - uTime * 6.5 + uv.x * 3.0) * 0.28;
    float secondaryRipple = cos(uv.y * 15.0 - uTime * 9.2 - uv.x * 5.0) * 0.11;
    float lateralGust = sin(uTime * 2.4 + uv.y * 4.0) * 0.35;

    // Billow backward (+Z) and whip sideways (+X)
    pos.z += (0.35 + primaryWave + secondaryRipple) * pinFactor;
    pos.x += (lateralGust + primaryWave * 0.6) * pinFactor;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const capeFragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    // Dark tattered obsidian-crimson cloak with backlit ember rim along edges
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float rim = pow(1.0 - abs(dot(viewDir, vNormal)), 2.5);

    vec3 baseFabric = vec3(0.03, 0.012, 0.015);
    vec3 crimsonEdge = vec3(0.95, 0.12, 0.06) * rim * 1.6;
    float hemTatter = smoothstep(0.0, 0.25, vUv.y);

    vec3 color = mix(vec3(0.18, 0.02, 0.02), baseFabric + crimsonEdge, hemTatter);
    gl_FragColor = vec4(color, 1.0);
  }
`;