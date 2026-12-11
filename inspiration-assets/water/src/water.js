import * as THREE from "three";

/**
 * Builds a seamless tangent-space normal map from overlapping directional
 * surface waves. This supplies the small-scale detail that the displaced mesh
 * cannot show on its own, and makes the environment reflection break and flow
 * across the surface instead of reading as a smooth coloured sheet.
 */
function createWaveNormalMap({
  size = 512,
  waves = [
    { x: 2, y: 1, frequency: 5, amplitude: 0.65, phase: 0.2 },
    { x: -1, y: 3, frequency: 8, amplitude: 0.3, phase: 1.4 },
    { x: 5, y: -2, frequency: 13, amplitude: 0.16, phase: 2.1 },
    { x: 7, y: 5, frequency: 21, amplitude: 0.08, phase: 0.7 }
  ],
  strength = 3.2
} = {}) {
  const heights = new Float32Array(size * size);
  const pixels = new Uint8Array(size * size * 4);
  const tau = Math.PI * 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      let height = 0;

      for (const wave of waves) {
        const phase = tau * wave.frequency * (wave.x * u + wave.y * v) + wave.phase;
        height += Math.sin(phase) * wave.amplitude;
      }
      heights[y * size + x] = height;
    }
  }

  const sample = (x, y) => {
    const wrappedX = (x + size) % size;
    const wrappedY = (y + size) % size;
    return heights[wrappedY * size + wrappedX];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (sample(x + 1, y) - sample(x - 1, y)) * strength;
      const dy = (sample(x, y + 1) - sample(x, y - 1)) * strength;
      const normal = new THREE.Vector3(-dx, -dy, 1).normalize();
      const index = (y * size + x) * 4;
      pixels[index] = Math.round((normal.x * 0.5 + 0.5) * 255);
      pixels[index + 1] = Math.round((normal.y * 0.5 + 0.5) * 255);
      pixels[index + 2] = Math.round((normal.z * 0.5 + 0.5) * 255);
      pixels[index + 3] = 255;
    }
  }

  const texture = new THREE.DataTexture(
    pixels,
    size,
    size,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Reusable procedural water surface.
 * Large waves are real, deterministic geometry; fine surface movement comes
 * from seamless normal maps; reflections come from the live scene environment.
 * The material remains separate from the lighting presets.
 */
export function createWaterSurface({
  size = 240,
  segments = 240,
  waveScale = 1,
  speedScale = 1,
  environmentMap = null
} = {}) {
  const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
  geometry.rotateX(-Math.PI / 2);

  const positions = geometry.attributes.position;
  const basePositions = positions.array.slice();
  const colours = [];
  const shallow = new THREE.Color("#285b59");
  const middle = new THREE.Color("#174858");
  const deep = new THREE.Color("#0a2d43");
  const colour = new THREE.Color();

  for (let i = 0; i < positions.count; i++) {
    const x = basePositions[i * 3];
    const z = basePositions[i * 3 + 2];
    const depth = THREE.MathUtils.clamp((size * 0.5 - z) / size, 0, 1);
    if (depth < 0.52) {
      colour.copy(shallow).lerp(middle, depth / 0.52);
    } else {
      colour.copy(middle).lerp(deep, (depth - 0.52) / 0.48);
    }

    // Very restrained natural variation prevents the base tint becoming a
    // perfectly uniform blue sheet without pretending to be reflected light.
    const variation = Math.sin(x * 0.035 + z * 0.021) * 0.018;
    colour.offsetHSL(0, 0, variation);
    colours.push(colour.r, colour.g, colour.b);
  }

  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colours, 3));

  const broadNormal = createWaveNormalMap({ strength: 3.2 });
  broadNormal.repeat.set(3.5, 3.5);

  const fineNormal = createWaveNormalMap({
    strength: 2.1,
    waves: [
      { x: 3, y: 2, frequency: 11, amplitude: 0.5, phase: 0.5 },
      { x: -2, y: 5, frequency: 17, amplitude: 0.27, phase: 2.2 },
      { x: 7, y: -3, frequency: 27, amplitude: 0.13, phase: 1.1 },
      { x: 9, y: 4, frequency: 35, amplitude: 0.06, phase: 0.1 }
    ]
  });
  fineNormal.repeat.set(6, 6);

  const material = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    vertexColors: true,
    roughness: 0.105,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.035,
    envMap: environmentMap,
    envMapIntensity: 2.15,
    normalMap: broadNormal,
    normalScale: new THREE.Vector2(0.72, 0.72),
    clearcoatNormalMap: fineNormal,
    clearcoatNormalScale: new THREE.Vector2(0.32, 0.32),
    side: THREE.DoubleSide
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "ReflectiveWaterSurface";
  mesh.receiveShadow = true;
  mesh.castShadow = false;

  const waves = [
    { x: 0.94, z: 0.34, wavelength: 22, amplitude: 0.28, speed: 0.62, steepness: 0.16 },
    { x: -0.38, z: 0.92, wavelength: 13, amplitude: 0.12, speed: 0.88, steepness: 0.12 },
    { x: 0.63, z: -0.78, wavelength: 7.2, amplitude: 0.052, speed: 1.17, steepness: 0.08 },
    { x: -0.88, z: -0.47, wavelength: 4.2, amplitude: 0.018, speed: 1.46, steepness: 0.045 }
  ];
  for (const wave of waves) {
    const length = Math.hypot(wave.x, wave.z);
    wave.x /= length;
    wave.z /= length;
  }

  const rippleGeometry = new THREE.RingGeometry(0.16, 0.22, 48);
  rippleGeometry.rotateX(-Math.PI / 2);
  const ripples = [];

  function addRipple(point, strength = 1, time = 0) {
    const rippleMaterial = new THREE.MeshBasicMaterial({
      color: "#e3ffff",
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const ring = new THREE.Mesh(rippleGeometry, rippleMaterial);
    ring.position.set(point.x, point.y + 0.035, point.z);
    ring.scale.setScalar(Math.max(0.65, strength));
    ring.userData = { startTime: time, strength };
    ring.renderOrder = 3;
    mesh.parent?.add(ring);
    ripples.push(ring);
    return ring;
  }

  function update(timeSeconds, {
    waveIntensity = waveScale,
    waveSpeed = speedScale
  } = {}) {
    const time = timeSeconds * waveSpeed;

    for (let i = 0; i < positions.count; i++) {
      const x = basePositions[i * 3];
      const z = basePositions[i * 3 + 2];
      let height = 0;
      let offsetX = 0;
      let offsetZ = 0;

      for (const wave of waves) {
        const k = Math.PI * 2 / wave.wavelength;
        const phase = (x * wave.x + z * wave.z) * k - time * wave.speed;
        const sine = Math.sin(phase);
        const cosine = Math.cos(phase);
        height += sine * wave.amplitude;
        offsetX += wave.x * cosine * wave.amplitude * wave.steepness;
        offsetZ += wave.z * cosine * wave.amplitude * wave.steepness;
      }

      positions.setXYZ(
        i,
        x + offsetX * waveIntensity,
        height * waveIntensity,
        z + offsetZ * waveIntensity
      );
    }

    positions.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();

    // Two independent layers of fine wave detail travel in different
    // directions and at different speeds to avoid a static repeating pattern.
    broadNormal.offset.x = (timeSeconds * 0.006) % 1;
    broadNormal.offset.y = (timeSeconds * 0.0035) % 1;
    fineNormal.offset.x = (-timeSeconds * 0.009) % 1;
    fineNormal.offset.y = (timeSeconds * 0.005) % 1;

    for (let i = ripples.length - 1; i >= 0; i--) {
      const ring = ripples[i];
      const age = Math.max(0, timeSeconds - ring.userData.startTime);
      const duration = 2.2;

      if (age >= duration) {
        ring.parent?.remove(ring);
        ring.material.dispose();
        ripples.splice(i, 1);
        continue;
      }

      const progress = age / duration;
      const scale = ring.userData.strength * (0.7 + progress * 5.2);
      ring.scale.set(scale, scale, scale);
      ring.material.opacity = 0.58 * (1 - progress) ** 1.5;
    }
  }

  function dispose() {
    for (const ring of ripples) {
      ring.parent?.remove(ring);
      ring.material.dispose();
    }
    ripples.length = 0;
    geometry.dispose();
    material.dispose();
    broadNormal.dispose();
    fineNormal.dispose();
    rippleGeometry.dispose();
  }

  return { mesh, material, update, addRipple, dispose };
}
