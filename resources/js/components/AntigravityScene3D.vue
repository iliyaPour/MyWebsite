<template>
  <div
    ref="containerRef"
    class="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    aria-hidden="true"
  >
    <canvas ref="canvasRef" class="block w-full h-full opacity-90"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  BufferGeometry,
  Float32BufferAttribute,
  PointsMaterial,
  Points,
  CanvasTexture,
  IcosahedronGeometry,
  OctahedronGeometry,
  TorusGeometry,
  MeshStandardMaterial,
  MeshBasicMaterial,
  Mesh,
  AmbientLight,
  PointLight,
  Group,
  AdditiveBlending,
  MathUtils,
  Color,
} from 'three';

const containerRef = ref(null);
const canvasRef = ref(null);

let animationFrameId = null;
let renderer = null;
let scene = null;
let camera = null;
let particleTexture = null;

const mouseTarget = { x: 0, y: 0 };
const mouseCurrent = { x: 0, y: 0 };
let scrollRatioTarget = 0;
let scrollRatioCurrent = 0;

const createGlowTexture = () => {
  const size = 64;
  const offscreen = document.createElement('canvas');
  offscreen.width = size;
  offscreen.height = size;
  const ctx = offscreen.getContext('2d');
  if (!ctx) {
    return null;
  }

  const center = size / 2;
  const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.28, 'rgba(224, 242, 254, 0.85)');
  gradient.addColorStop(0.65, 'rgba(56, 189, 248, 0.25)');
  gradient.addColorStop(1, 'rgba(56, 189, 248, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new CanvasTexture(offscreen);
  texture.needsUpdate = true;
  return texture;
};

const handlePointerMove = (e) => {
  const nx = (e.clientX / window.innerWidth) * 2 - 1;
  const ny = -(e.clientY / window.innerHeight) * 2 + 1;
  mouseTarget.x = nx;
  mouseTarget.y = ny;
};

const handleScroll = () => {
  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  scrollRatioTarget = MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
};

const handleResize = () => {
  if (!renderer || !camera) {
    return;
  }
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
};

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas || typeof window === 'undefined') {
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompactScreen = window.innerWidth < 768;

  try {
    scene = new Scene();

    camera = new PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 13);

    renderer = new WebGLRenderer({
      canvas,
      antialias: !isCompactScreen,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 0);

    // Subtle Cosmic Lighting
    const ambientLight = new AmbientLight(0xbbe6ff, 0.75);
    scene.add(ambientLight);

    const cyanLight = new PointLight(0x38bdf8, 16, 35, 1.4);
    cyanLight.position.set(6, 5, 7);
    scene.add(cyanLight);

    const indigoLight = new PointLight(0x818cf8, 14, 35, 1.4);
    indigoLight.position.set(-7, -4, 6);
    scene.add(indigoLight);

    const violetLight = new PointLight(0xa855f7, 9, 30, 1.4);
    violetLight.position.set(0, 6, -5);
    scene.add(violetLight);

    // 1. Deep Cosmic Starfield
    const particleCount = isCompactScreen ? 420 : 820;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new Color('#38bdf8'), // Cosmic cyan
      new Color('#818cf8'), // Electric indigo
      new Color('#c4b5fd'), // Soft violet
      new Color('#f8fafc'), // Starlight white
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 34;
      positions[i3 + 1] = (Math.random() - 0.5) * 26;
      positions[i3 + 2] = (Math.random() - 0.5) * 24 - 2;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const starGeometry = new BufferGeometry();
    starGeometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
    starGeometry.setAttribute('color', new Float32BufferAttribute(colors, 3));

    particleTexture = createGlowTexture();
    const starMaterial = new PointsMaterial({
      size: isCompactScreen ? 0.125 : 0.1,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: AdditiveBlending,
    });

    const starField = new Points(starGeometry, starMaterial);
    scene.add(starField);

    // 2. Primary Orbital Glass & Wireframe Cluster (Right-upper side for clean hero typography)
    const primaryCluster = new Group();
    const primaryBaseX = isCompactScreen ? 2.2 : 5.1;
    const primaryBaseY = isCompactScreen ? 2.6 : 1.45;
    primaryCluster.position.set(primaryBaseX, primaryBaseY, -2.4);

    const coreIcoGeo = new IcosahedronGeometry(1.35, 0);
    const coreIcoMat = new MeshStandardMaterial({
      color: 0x0b162c,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.18,
      roughness: 0.18,
      metalness: 0.82,
      flatShading: true,
      transparent: true,
      opacity: 0.72,
    });
    const coreIco = new Mesh(coreIcoGeo, coreIcoMat);
    primaryCluster.add(coreIco);

    const wireIcoGeo = new IcosahedronGeometry(1.62, 1);
    const wireIcoMat = new MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireIco = new Mesh(wireIcoGeo, wireIcoMat);
    primaryCluster.add(wireIco);

    const ringOneGeo = new TorusGeometry(2.35, 0.022, 16, 96);
    const ringOneMat = new MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.32,
    });
    const ringOne = new Mesh(ringOneGeo, ringOneMat);
    ringOne.rotation.set(Math.PI / 3, Math.PI / 5, 0);
    primaryCluster.add(ringOne);

    const ringTwoGeo = new TorusGeometry(2.85, 0.016, 12, 96);
    const ringTwoMat = new MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.24,
    });
    const ringTwo = new Mesh(ringTwoGeo, ringTwoMat);
    ringTwo.rotation.set(-Math.PI / 2.6, Math.PI / 4, 0);
    primaryCluster.add(ringTwo);

    scene.add(primaryCluster);

    // 3. Secondary Floating Octahedron Cluster (Left-lower depth balance)
    const secondaryCluster = new Group();
    const secondaryBaseX = isCompactScreen ? -2.2 : -5.1;
    const secondaryBaseY = isCompactScreen ? -2.7 : -1.9;
    secondaryCluster.position.set(secondaryBaseX, secondaryBaseY, -3.2);

    const octCoreGeo = new OctahedronGeometry(1.05, 0);
    const octCoreMat = new MeshStandardMaterial({
      color: 0x111834,
      emissive: 0x6366f1,
      emissiveIntensity: 0.26,
      roughness: 0.22,
      metalness: 0.78,
      flatShading: true,
      transparent: true,
      opacity: 0.76,
    });
    const octCore = new Mesh(octCoreGeo, octCoreMat);
    secondaryCluster.add(octCore);

    const octWireGeo = new OctahedronGeometry(1.36, 0);
    const octWireMat = new MeshBasicMaterial({
      color: 0xa78bfa,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    });
    const octWire = new Mesh(octWireGeo, octWireMat);
    secondaryCluster.add(octWire);

    const octRingGeo = new TorusGeometry(1.85, 0.016, 12, 80);
    const octRingMat = new MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.26,
    });
    const octRing = new Mesh(octRingGeo, octRingMat);
    octRing.rotation.set(Math.PI / 2.4, -Math.PI / 6, 0);
    secondaryCluster.add(octRing);

    scene.add(secondaryCluster);

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (reducedMotion) {
      renderer.render(scene, camera);
      return;
    }

    const startTime = performance.now();

    const animate = (now) => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsed = (now - startTime) * 0.001;

      mouseCurrent.x = MathUtils.lerp(mouseCurrent.x, mouseTarget.x, 0.045);
      mouseCurrent.y = MathUtils.lerp(mouseCurrent.y, mouseTarget.y, 0.045);
      scrollRatioCurrent = MathUtils.lerp(scrollRatioCurrent, scrollRatioTarget, 0.06);

      // Gentle camera parallax driven by pointer + scroll depth
      camera.position.x = mouseCurrent.x * 0.55;
      camera.position.y = mouseCurrent.y * 0.42 - scrollRatioCurrent * 1.4;
      camera.position.z = 13 - scrollRatioCurrent * 1.1;
      camera.lookAt(0, -scrollRatioCurrent * 0.65, 0);

      // Rotate starfield subtly
      starField.rotation.y = elapsed * 0.025 + mouseCurrent.x * 0.08;
      starField.rotation.x = Math.sin(elapsed * 0.12) * 0.05 + mouseCurrent.y * 0.05;

      // Animate primary orbital cluster
      primaryCluster.position.y = primaryBaseY + Math.sin(elapsed * 0.75) * 0.28 + scrollRatioCurrent * 1.1;
      primaryCluster.rotation.y = elapsed * 0.18 + mouseCurrent.x * 0.22;
      primaryCluster.rotation.x = mouseCurrent.y * 0.16 + scrollRatioCurrent * 0.45;
      coreIco.rotation.x = elapsed * 0.26;
      coreIco.rotation.y = elapsed * 0.34;
      wireIco.rotation.y = -elapsed * 0.18;
      wireIco.rotation.z = elapsed * 0.12;
      ringOne.rotation.z = elapsed * 0.35;
      ringTwo.rotation.z = -elapsed * 0.28;

      // Animate secondary floating cluster
      secondaryCluster.position.y = secondaryBaseY + Math.cos(elapsed * 0.68) * 0.3 - scrollRatioCurrent * 0.85;
      secondaryCluster.rotation.y = -elapsed * 0.16 + mouseCurrent.x * 0.18;
      secondaryCluster.rotation.z = scrollRatioCurrent * 0.55;
      octCore.rotation.x = -elapsed * 0.28;
      octCore.rotation.y = elapsed * 0.24;
      octWire.rotation.y = -elapsed * 0.2;
      octRing.rotation.z = elapsed * 0.32;

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);
  } catch (err) {
    // Graceful silent fallback if WebGL is unavailable on the device
    console.warn('WebGL 3D background skipped:', err);
  }
});

onUnmounted(() => {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  window.removeEventListener('resize', handleResize);
  window.removeEventListener('pointermove', handlePointerMove);
  window.removeEventListener('scroll', handleScroll);

  if (scene) {
    scene.traverse((obj) => {
      if (obj.geometry) {
        obj.geometry.dispose();
      }
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((mat) => mat.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }

  if (particleTexture) {
    particleTexture.dispose();
    particleTexture = null;
  }

  if (renderer) {
    renderer.dispose();
    renderer = null;
  }
});
</script>
