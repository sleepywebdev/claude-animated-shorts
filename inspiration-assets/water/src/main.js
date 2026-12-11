import * as THREE from "three";
import { createWaterSurface } from "./water.js";
import "./style.css";

const viewport = document.querySelector("#viewport");
const errorBox = document.querySelector("#error");

try {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setSize(viewport.clientWidth, viewport.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  viewport.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    43,
    viewport.clientWidth / viewport.clientHeight,
    0.1,
    500
  );
  camera.position.set(0, 13, 27);
  camera.lookAt(0, 0, -13);

  const skyMaterial = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color("#28649a") },
      horizonColor: { value: new THREE.Color("#b7d8e7") },
      groundColor: { value: new THREE.Color("#19394a") }
    },
    vertexShader: `
      varying vec3 vWorldDirection;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        vWorldDirection = normalize(p.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 groundColor;
      varying vec3 vWorldDirection;
      void main() {
        float h = normalize(vWorldDirection).y;
        vec3 sky = mix(horizonColor, topColor, smoothstep(-.02, .72, h));
        sky = mix(groundColor, sky, smoothstep(-.18, .02, h));
        gl_FragColor = vec4(sky, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(180, 48, 32), skyMaterial));

  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(1.55, 24, 16),
    new THREE.MeshBasicMaterial({ color: "#fff2cf" })
  );
  scene.add(sunDisc);

  const hemisphere = new THREE.HemisphereLight("#d9efff", "#52606a", 0.72);
  scene.add(hemisphere);

  const sun = new THREE.DirectionalLight("#fff1d5", 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -34, right: 34, top: 34, bottom: -34, near: 0.5, far: 150
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.00018;
  sun.shadow.normalBias = 0.025;
  sun.target.position.set(0, 0, -8);
  scene.add(sun, sun.target);

  const rockMaterial = new THREE.MeshStandardMaterial({
    color: "#66716c",
    roughness: 0.88
  });

  for (const [x, y, z, sx, sy, sz] of [
    [-7.8, 0.35, 3, 2.1, 0.8, 1.5],
    [7.1, 0.48, -1, 1.8, 1.05, 1.45],
    [-4.5, 0.24, -15, 1.2, 0.55, 0.9],
    [5, 0.3, -20, 1.4, 0.65, 1.1]
  ]) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), rockMaterial);
    rock.position.set(x, y, z);
    rock.scale.set(sx, sy, sz);
    rock.rotation.set(x * 0.08, z * 0.04, x * -0.03);
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  // Capture the actual sky, sun and nearby objects. The water is temporarily
  // hidden during capture so it cannot reflect itself.
  const reflectionTarget = new THREE.WebGLCubeRenderTarget(512, {
    type: THREE.HalfFloatType,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter
  });
  const reflectionCamera = new THREE.CubeCamera(0.1, 220, reflectionTarget);
  reflectionCamera.position.set(0, 0.18, -7);
  scene.add(reflectionCamera);

  const water = createWaterSurface({
    environmentMap: reflectionTarget.texture
  });
  scene.add(water.mesh);

  const presets = {
    day: {
      azimuth: 42, elevation: 39, sun: "#fff1d5", sunIntensity: 3.2,
      hemi: 0.72, top: "#28649a", horizon: "#b7d8e7", ground: "#19394a",
      exposure: 1.12
    },
    golden: {
      azimuth: 8, elevation: 8, sun: "#ffad69", sunIntensity: 4.4,
      hemi: 0.48, top: "#5b527e", horizon: "#f6bd91", ground: "#352f45",
      exposure: 1.08
    },
    overcast: {
      azimuth: 125, elevation: 58, sun: "#e5efff", sunIntensity: 0.75,
      hemi: 1.35, top: "#75899d", horizon: "#c0cbd2", ground: "#455b66",
      exposure: 1
    },
    night: {
      azimuth: 155, elevation: 32, sun: "#a9c9ff", sunIntensity: 0.34,
      hemi: 0.22, top: "#07152f", horizon: "#263b5c", ground: "#07111e",
      exposure: 1
    }
  };

  function applyPreset(name) {
    const preset = presets[name] ?? presets.day;
    const azimuth = THREE.MathUtils.degToRad(preset.azimuth);
    const elevation = THREE.MathUtils.degToRad(preset.elevation);
    const direction = new THREE.Vector3(
      Math.cos(elevation) * Math.sin(azimuth),
      Math.sin(elevation),
      Math.cos(elevation) * Math.cos(azimuth)
    ).normalize();

    // The same sun direction drives the visible sun, direct light and shadows.
    sun.position.copy(direction).multiplyScalar(70).add(sun.target.position);
    sun.color.set(preset.sun);
    sun.intensity = preset.sunIntensity;

    hemisphere.intensity = preset.hemi;
    hemisphere.color.set(preset.horizon);
    hemisphere.groundColor.set(preset.ground);

    skyMaterial.uniforms.topColor.value.set(preset.top);
    skyMaterial.uniforms.horizonColor.value.set(preset.horizon);
    skyMaterial.uniforms.groundColor.value.set(preset.ground);

    sunDisc.position.copy(direction).multiplyScalar(105);
    sunDisc.material.color.set(preset.sun);
    sunDisc.visible = name !== "overcast";

    // Lighting presets change illumination and the reflected environment,
    // never the water's underlying material or texture settings.
    renderer.toneMappingExposure = preset.exposure;
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let elapsed = 0;

  renderer.domElement.addEventListener("pointerdown", event => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObject(water.mesh, false)[0];
    if (hit) water.addRipple(hit.point, 1, elapsed);
  });

  const lighting = document.querySelector("#lighting");
  const wave = document.querySelector("#wave");
  const speed = document.querySelector("#speed");

  lighting.addEventListener("change", () => applyPreset(lighting.value));
  wave.addEventListener("input", () => {
    document.querySelector("#wave-value").value = `${wave.value}%`;
  });
  speed.addEventListener("input", () => {
    document.querySelector("#speed-value").value = `${speed.value}%`;
  });

  applyPreset("day");

  let previous = performance.now();
  let frame = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    elapsed += delta;

    water.update(elapsed, {
      waveIntensity: Number(wave.value) / 100,
      waveSpeed: Number(speed.value) / 100
    });

    // Keep the environment reflection live while avoiding six cube renders
    // on every animation frame.
    if (frame++ % 6 === 0) {
      water.mesh.visible = false;
      try {
        reflectionCamera.update(renderer, scene);
      } finally {
        water.mesh.visible = true;
      }
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);

  const resizeObserver = new ResizeObserver(() => {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
  resizeObserver.observe(viewport);

  window.addEventListener("beforeunload", () => {
    resizeObserver.disconnect();
    water.dispose();
    reflectionTarget.dispose();
    renderer.dispose();
  });
} catch (error) {
  console.error(error);
  errorBox.hidden = false;
  errorBox.textContent = `Unable to start the WebGL preview: ${error.message}`;
}
