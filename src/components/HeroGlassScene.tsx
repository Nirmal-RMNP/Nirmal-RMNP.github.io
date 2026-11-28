import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

interface HeroGlassSceneProps {
  imageUrl: string;
}

function createRadialGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const center = size / 2;
    const grad = ctx.createRadialGradient(center, center, 0, center, center, center);
    grad.addColorStop(0, 'rgba(103, 232, 249, 0.5)');
    grad.addColorStop(0.35, 'rgba(56, 189, 248, 0.22)');
    grad.addColorStop(0.7, 'rgba(14, 165, 233, 0.05)');
    grad.addColorStop(1, 'rgba(8, 13, 25, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const center = size / 2;
    const grad = ctx.createRadialGradient(center, center, 0, center, center, center);
    grad.addColorStop(0, 'rgba(2, 6, 23, 0.9)');
    grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.38)');
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createParticleDotTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.38, 'rgba(103, 232, 249, 0.78)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function HeroGlassScene({ imageUrl }: HeroGlassSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const initWidth = Math.max(1, container.clientWidth);
    const initHeight = Math.max(1, container.clientHeight);
    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(initWidth, initHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080d19, 0.042);
    if (!isSoftwareGl) {
      scene.background = new THREE.Color(0x080d19);
    }

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const getCameraDistance = (aspect: number, width: number) =>
      width < 1024 ? (aspect < 0.85 ? 7.6 / Math.max(aspect, 0.65) : 6.7) : 7.4;
    const getDesktopCenterX = (w: number) => (w >= 1024 ? 0.56 : 0);

    const initialAspect = initWidth / initHeight;
    const camera = new THREE.PerspectiveCamera(36, initialAspect, 0.1, 60);
    camera.position.set(0, 0.08, getCameraDistance(initialAspect, initWidth));

    // OrbitControls: interactive constrained 3D tilt & orbit around the portrait module
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.55;
    controls.minPolarAngle = Math.PI * 0.36;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.minAzimuthAngle = -Math.PI * 0.24;
    controls.maxAzimuthAngle = Math.PI * 0.24;
    controls.target.set(getDesktopCenterX(initWidth), 0, 0);
    controls.update();

    let isUserDragging = false;
    const onControlStart = () => {
      isUserDragging = true;
    };
    const onControlEnd = () => {
      isUserDragging = false;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    // Balanced studio & mouse-reactive kinetic lighting
    const hemiLight = new THREE.HemisphereLight(0xbae6fd, 0x080d19, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.4);
    keyLight.position.set(4.5, 5.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 2.0, 18, 1.4);
    rimLight.position.set(-3.2, 1.4, 2.4);
    scene.add(rimLight);

    const cursorLight = new THREE.PointLight(0x67e8f9, 1.75, 12, 1.45);
    cursorLight.position.set(0.6, 0.6, 3.0);
    scene.add(cursorLight);

    const glowTexture = createRadialGlowTexture();
    const contactShadowTexture = createContactShadowTexture();
    const particleDotTexture = createParticleDotTexture();

    const cursorGlowMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.13,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cursorGlowSprite = new THREE.Sprite(cursorGlowMat);
    cursorGlowSprite.position.set(getDesktopCenterX(initWidth), 0.18, -1.0);
    cursorGlowSprite.scale.set(4.1, 4.2, 1);
    scene.add(cursorGlowSprite);

    const coreAuraMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreAuraSprite = new THREE.Sprite(coreAuraMat);
    coreAuraSprite.position.set(getDesktopCenterX(initWidth), 0.14, -0.58);
    coreAuraSprite.scale.set(3.1, 3.8, 1);
    scene.add(coreAuraSprite);

    // Centerpiece 3D Portrait Module Root Group
    const targetHeroScale = 0.98;
    const stageGroup = new THREE.Group();
    let stageCenterX = getDesktopCenterX(initWidth);
    stageGroup.position.set(stageCenterX, prefersReduced ? 0 : -1.15, 0);
    stageGroup.scale.setScalar(prefersReduced ? targetHeroScale : 0.6);
    scene.add(stageGroup);

    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];
    let rimPlaneMatRef: THREE.MeshBasicMaterial | null = null;
    let disposed = false;

    // Reusable pre-allocated Color helpers for zero-GC cyan <-> deep-blue data-processing pulse
    const pulseCyan = new THREE.Color(0x67e8f9);
    const pulseSky = new THREE.Color(0x38bdf8);
    const pulseDeepBlue = new THREE.Color(0x1d4ed8);
    const pulseDeepAura = new THREE.Color(0x1e3a8a);
    const liveGlowColor = new THREE.Color();
    const liveAuraColor = new THREE.Color();
    const liveEmissiveColor = new THREE.Color();

    // 1. Grounded Liquid-Glass Architectural Pedestal Ring beneath waist fade
    const shadowGeo = new THREE.PlaneGeometry(2.8, 2.0);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTexture,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.66, 0);
    stageGroup.add(shadowMesh);
    disposableGeos.push(shadowGeo);
    disposableMats.push(shadowMat);

    const plinthGeo = new THREE.CylinderGeometry(1.06, 1.18, 0.06, 64);
    const plinthMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f1d34,
      metalness: 0.65,
      roughness: 0.24,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.86,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.set(0, -1.62, 0);
    stageGroup.add(plinthMesh);
    disposableGeos.push(plinthGeo);
    disposableMats.push(plinthMat);

    const plinthRingGeo = new THREE.TorusGeometry(1.1, 0.014, 16, 96);
    const plinthRingMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.58,
      metalness: 0.82,
      roughness: 0.22,
    });
    const plinthRing = new THREE.Mesh(plinthRingGeo, plinthRingMat);
    plinthRing.rotation.x = Math.PI / 2;
    plinthRing.position.set(0, -1.585, 0);
    stageGroup.add(plinthRing);
    disposableGeos.push(plinthRingGeo);
    disposableMats.push(plinthRingMat);

    // 2. Counter-Rotating Machined Titanium Gimbal Arc & Instanced Telemetry Nodes behind torso
    const outerArcGeo = new THREE.TorusGeometry(1.52, 0.022, 18, 112, Math.PI * 1.5);
    const outerArcMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.6,
    });
    const outerGimbal = new THREE.Mesh(outerArcGeo, outerArcMat);
    outerGimbal.name = 'outer-gimbal';
    outerGimbal.position.set(0, 0.12, -0.46);
    outerGimbal.rotation.set(0.16, 0.18, -0.35);
    stageGroup.add(outerGimbal);
    disposableGeos.push(outerArcGeo);
    disposableMats.push(outerArcMat);

    const nodeCount = 10;
    const nodeGeo = new THREE.SphereGeometry(0.036, 14, 14);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.2,
    });
    const nodesInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 1.5;
      dummy.position.set(Math.cos(angle) * 1.52, Math.sin(angle) * 1.52, 0);
      dummy.scale.setScalar(i % 2 === 0 ? 1.15 : 0.78);
      dummy.updateMatrix();
      nodesInstanced.setMatrixAt(i, dummy.matrix);
    }
    nodesInstanced.instanceMatrix.needsUpdate = true;
    nodesInstanced.computeBoundingSphere();
    outerGimbal.add(nodesInstanced);
    disposableGeos.push(nodeGeo);
    disposableMats.push(nodeMat);

    const innerArcGeo = new THREE.TorusGeometry(1.26, 0.012, 14, 96);
    const innerArcMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.36,
      metalness: 0.8,
      roughness: 0.28,
    });
    const innerGimbal = new THREE.Mesh(innerArcGeo, innerArcMat);
    innerGimbal.name = 'inner-gimbal';
    innerGimbal.position.set(0, 0.12, -0.52);
    innerGimbal.rotation.set(-0.24, -0.14, 0.22);
    stageGroup.add(innerGimbal);
    disposableGeos.push(innerArcGeo);
    disposableMats.push(innerArcMat);

    // 3. Foreground Optical Glass Ribbon sweeping gently around lower waist fade
    const frontRibbonGeo = new THREE.TorusGeometry(1.18, 0.018, 16, 84, Math.PI * 0.78);
    const frontRibbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      metalness: 0.1,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 0.9,
      ior: 1.52,
      thickness: 0.6,
      clearcoat: 1.0,
      depthWrite: false,
    });
    const frontRibbon = new THREE.Mesh(frontRibbonGeo, frontRibbonMat);
    frontRibbon.name = 'front-ribbon';
    frontRibbon.position.set(0, -1.28, 0.05);
    frontRibbon.rotation.set(Math.PI * 0.44, 0.06, -Math.PI * 0.88);
    frontRibbon.renderOrder = 4;
    stageGroup.add(frontRibbon);
    disposableGeos.push(frontRibbonGeo);
    disposableMats.push(frontRibbonMat);

    // 4. Load User's Transparent Portrait Cutout onto Spatial Depth Planes
    const texLoader = new THREE.TextureLoader();
    texLoader.load(imageUrl, (texture) => {
      if (disposed) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      disposableTextures.push(texture);

      const img = texture.image as { width?: number; height?: number } | undefined;
      const imgAspect = img?.width && img?.height ? img.width / img.height : 1397 / 1744;
      const figureHeight = 3.22;
      const figureWidth = figureHeight * imgAspect;

      // Primary Hero Plane with smooth waist-fade and subtle edge-fringe decontamination
      const figureGeo = new THREE.PlaneGeometry(figureWidth, figureHeight);
      const figureMat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        toneMapped: false,
        alphaTest: 0.02,
        side: THREE.DoubleSide,
      });

      figureMat.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <map_fragment>',
          `
          #ifdef USE_MAP
            vec4 sampledDiffuseColor = texture2D( map, vMapUv );

            // Suppress any faint white cutout fringe along semi-transparent edges (e.g. hair)
            float minC = min(sampledDiffuseColor.r, min(sampledDiffuseColor.g, sampledDiffuseColor.b));
            float sat = max(sampledDiffuseColor.r, max(sampledDiffuseColor.g, sampledDiffuseColor.b)) - minC;
            float edgeDecon = (1.0 - smoothstep(0.35, 0.88, sampledDiffuseColor.a))
                            * smoothstep(0.65, 0.92, minC)
                            * (1.0 - smoothstep(0.05, 0.16, sat));
            vec3 navyEdge = vec3(0.031, 0.051, 0.098);
            sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, navyEdge, edgeDecon * 0.85);

            // Smoothly feather the waist edge into the Midnight Navy holographic pedestal zone
            sampledDiffuseColor.a *= smoothstep(0.0, 0.09, vMapUv.y);

            #ifdef DECODE_VIDEO_TEXTURE
              sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
            #endif
            diffuseColor *= sampledDiffuseColor;
          #endif
          `,
        );
      };

      const figureMesh = new THREE.Mesh(figureGeo, figureMat);
      figureMesh.name = 'hero-portrait-figure';
      figureMesh.position.set(0, 0.06, 0.05);
      figureMesh.renderOrder = 3;
      stageGroup.add(figureMesh);
      disposableGeos.push(figureGeo);
      disposableMats.push(figureMat);

      // Offset Cyan Rim Silhouette Plane for crisp 3D depth separation on drag/hover
      const rimPlaneGeo = new THREE.PlaneGeometry(figureWidth * 1.015, figureHeight * 1.015);
      const rimPlaneMat = new THREE.MeshBasicMaterial({
        map: texture,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.2,
        alphaTest: 0.05,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      rimPlaneMat.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <map_fragment>',
          `
          #ifdef USE_MAP
            vec4 sampledDiffuseColor = texture2D( map, vMapUv );
            sampledDiffuseColor.a *= smoothstep(0.0, 0.11, vMapUv.y);
            #ifdef DECODE_VIDEO_TEXTURE
              sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
            #endif
            diffuseColor *= sampledDiffuseColor;
          #endif
          `,
        );
      };

      const rimPlaneMesh = new THREE.Mesh(rimPlaneGeo, rimPlaneMat);
      rimPlaneMesh.name = 'hero-rim-silhouette';
      rimPlaneMesh.position.set(0, 0.06, -0.07);
      rimPlaneMesh.renderOrder = 1;
      stageGroup.add(rimPlaneMesh);
      rimPlaneMatRef = rimPlaneMat;
      disposableGeos.push(rimPlaneGeo);
      disposableMats.push(rimPlaneMat);
    });

    // 4b. Dynamic Mouse-Reactive Floating Dust & Embedded Data-Point Micro-Particles
    const dustCount = 108;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    const dustRadius = new Float32Array(dustCount);
    const dustAngle = new Float32Array(dustCount);
    const dustSpeed = new Float32Array(dustCount);
    const dustBaseY = new Float32Array(dustCount);
    const dustPhase = new Float32Array(dustCount);
    const dustOffsetX = new Float32Array(dustCount);
    const dustOffsetY = new Float32Array(dustCount);
    const dustOffsetZ = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      const r = 0.96 + ((i * 29) % 100) / 100 * 1.18;
      const angle = ((i * 137.5) % 360) * (Math.PI / 180);
      const y = (((i * 43) % 100) / 100 - 0.5) * 3.35;
      const speed = (i % 2 === 0 ? 1 : -1) * (0.075 + (i % 6) * 0.022);

      dustRadius[i] = r;
      dustAngle[i] = angle;
      dustSpeed[i] = speed;
      dustBaseY[i] = y;
      dustPhase[i] = (i * 0.61) % (Math.PI * 2);

      dustPositions[i * 3] = Math.cos(angle) * r;
      dustPositions[i * 3 + 1] = y;
      dustPositions[i * 3 + 2] = Math.sin(angle) * r * 0.62;

      dustColors[i * 3] = 0.4;
      dustColors[i * 3 + 1] = 0.85;
      dustColors[i * 3 + 2] = 0.98;
    }

    const dustGeo = new THREE.BufferGeometry();
    const dustPosAttr = new THREE.BufferAttribute(dustPositions, 3);
    dustPosAttr.setUsage(THREE.DynamicDrawUsage);
    const dustColAttr = new THREE.BufferAttribute(dustColors, 3);
    dustColAttr.setUsage(THREE.DynamicDrawUsage);
    dustGeo.setAttribute('position', dustPosAttr);
    dustGeo.setAttribute('color', dustColAttr);

    const dustMat = new THREE.PointsMaterial({
      size: 0.048,
      map: particleDotTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    dustPoints.renderOrder = 5;
    stageGroup.add(dustPoints);
    disposableGeos.push(dustGeo);
    disposableMats.push(dustMat);

    // 5. Embedded Logic Flow Background Particle System
    const logicCount = 168;
    const laneCount = 12;
    const logicSpanX = 11.6;
    const logicPositions = new Float32Array(logicCount * 3);
    const logicColors = new Float32Array(logicCount * 3);
    const logicBaseX = new Float32Array(logicCount);
    const logicBaseY = new Float32Array(logicCount);
    const logicBaseZ = new Float32Array(logicCount);
    const logicSpeed = new Float32Array(logicCount);
    const logicPhase = new Float32Array(logicCount);

    for (let i = 0; i < logicCount; i++) {
      const lane = i % laneCount;
      const dir = lane % 2 === 0 ? 1 : -1;
      const laneY = (lane / (laneCount - 1) - 0.5) * 4.6;
      const x = (((i * 37) % logicCount) / logicCount - 0.5) * logicSpanX;
      const z = -1.4 - (i % 5) * 0.55;

      logicBaseX[i] = x;
      logicBaseY[i] = laneY;
      logicBaseZ[i] = z;
      logicSpeed[i] = dir * (0.28 + (i % 4) * 0.09);
      logicPhase[i] = (i * 0.73) % (Math.PI * 2);

      logicPositions[i * 3] = x;
      logicPositions[i * 3 + 1] = laneY;
      logicPositions[i * 3 + 2] = z;

      logicColors[i * 3] = 0.22;
      logicColors[i * 3 + 1] = 0.74;
      logicColors[i * 3 + 2] = 0.97;
    }

    const logicGeo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(logicPositions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    const colAttr = new THREE.BufferAttribute(logicColors, 3);
    colAttr.setUsage(THREE.DynamicDrawUsage);
    logicGeo.setAttribute('position', posAttr);
    logicGeo.setAttribute('color', colAttr);

    const logicMat = new THREE.PointsMaterial({
      size: 0.11,
      map: particleDotTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.44,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const logicPoints = new THREE.Points(logicGeo, logicMat);
    scene.add(logicPoints);
    disposableGeos.push(logicGeo);
    disposableMats.push(logicMat);

    const traceSegmentCount = 60;
    const tracePositions = new Float32Array(traceSegmentCount * 6);
    const traceGeo = new THREE.BufferGeometry();
    const tracePosAttr = new THREE.BufferAttribute(tracePositions, 3);
    tracePosAttr.setUsage(THREE.DynamicDrawUsage);
    traceGeo.setAttribute('position', tracePosAttr);
    const traceMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
    });
    const traceLines = new THREE.LineSegments(traceGeo, traceMat);
    scene.add(traceLines);
    disposableGeos.push(traceGeo);
    disposableMats.push(traceMat);

    let composer: EffectComposer | null = null;
    let bloomPass: UnrealBloomPass | null = null;
    let outputPass: OutputPass | null = null;

    if (!isSoftwareGl) {
      composer = new EffectComposer(renderer);
      composer.setPixelRatio(pixelRatio);
      composer.setSize(initWidth, initHeight);
      composer.addPass(new RenderPass(scene, camera));

      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(Math.floor(initWidth / 2), Math.floor(initHeight / 2)),
        0.11,
        0.34,
        0.9,
      );
      composer.addPass(bloomPass);

      outputPass = new OutputPass();
      composer.addPass(outputPass);
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let pointerEnergy = 0;
    let dampedX = 0;
    let dampedY = 0;
    let dampedEnergy = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let dampedScrollVel = 0;
    let currentScale = prefersReduced ? targetHeroScale : 0.6;
    let currentPopupY = prefersReduced ? 0 : -1.15;
    let prevAzimuth = controls.getAzimuthalAngle();
    let prevPolar = controls.getPolarAngle();
    let dragAngularVelX = 0;
    let dragAngularVelY = 0;
    let dragPointerVelX = 0;
    let dragPointerVelY = 0;
    let hoverVelX = 0;
    let hoverVelY = 0;
    let dustSwirlOffset = 0;
    let dustDriftX = 0;
    let dustDriftY = 0;
    let lastTime = performance.now();
    let frameId = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      const dx = nx - lastPointerX;
      const dy = ny - lastPointerY;
      lastPointerX = nx;
      lastPointerY = ny;
      pointerX = nx;
      pointerY = ny;
      pointerEnergy = Math.min(1, pointerEnergy + Math.hypot(dx, dy) * 2.4);
      hoverVelX = THREE.MathUtils.clamp(hoverVelX + dx * 6.5, -3.2, 3.2);
      hoverVelY = THREE.MathUtils.clamp(hoverVelY - dy * 5.5, -2.8, 2.8);
      if (isUserDragging) {
        dragPointerVelX = THREE.MathUtils.clamp(dragPointerVelX + dx * 5.5, -2.5, 2.5);
        dragPointerVelY = THREE.MathUtils.clamp(dragPointerVelY - dy * 4.5, -2.0, 2.0);
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = THREE.MathUtils.clamp(scrollVelocity + delta * 0.045, -8, 8);
    };

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const aspect = w / h;
      stageCenterX = getDesktopCenterX(w);
      camera.aspect = aspect;
      camera.position.z = getCameraDistance(aspect, w);
      camera.updateProjectionMatrix();
      controls.target.set(stageCenterX, 0, 0);
      renderer.setSize(w, h);
      if (composer) {
        composer.setSize(w, h);
      }
      if (bloomPass) {
        bloomPass.resolution.set(Math.floor(w / 2), Math.floor(h / 2));
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => handleResize()) : null;
    resizeObserver?.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    let elapsed = 0;
    const halfSpan = logicSpanX * 0.5;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!prefersReduced && elapsed > 0.45) {
        currentScale = THREE.MathUtils.damp(currentScale, targetHeroScale, 4.1, dt);
        currentPopupY = THREE.MathUtils.damp(currentPopupY, 0, 4.3, dt);
        stageGroup.scale.setScalar(currentScale);
      }

      const dampFactor = 1 - Math.exp(-2.4 * dt);
      dampedX += (pointerX - dampedX) * dampFactor;
      dampedY += (pointerY - dampedY) * dampFactor;

      pointerEnergy = Math.max(0, pointerEnergy - dt * 1.45);
      dampedEnergy = THREE.MathUtils.damp(dampedEnergy, pointerEnergy, 4.2, dt);

      scrollVelocity = THREE.MathUtils.damp(scrollVelocity, 0, 5.2, dt);
      dampedScrollVel = THREE.MathUtils.damp(dampedScrollVel, scrollVelocity, 7.5, dt);
      const absScrollEnergy = Math.min(1, Math.abs(dampedScrollVel) * 0.28);

      const centerProximity = Math.max(0, 1 - Math.hypot(dampedX, dampedY) * 0.65);
      const kineticStrength = Math.min(1, centerProximity * 0.45 + dampedEnergy * 0.65);

      // Ambient live data-processing pulse shifting smoothly between deep blue and cyan
      const primaryCycle = 0.5 + 0.5 * Math.sin(elapsed * 1.05);
      const harmonicBeat = 0.5 + 0.5 * Math.sin(elapsed * 2.15 + 0.75);
      const dataPulse = THREE.MathUtils.clamp(primaryCycle * 0.78 + harmonicBeat * 0.22, 0, 1);

      liveGlowColor.lerpColors(pulseDeepBlue, pulseCyan, dataPulse);
      liveAuraColor.lerpColors(pulseDeepAura, pulseSky, dataPulse);
      liveEmissiveColor.lerpColors(pulseDeepBlue, pulseSky, dataPulse);

      rimLight.color.copy(liveGlowColor);
      rimLight.intensity = 1.75 + dataPulse * 0.7 + kineticStrength * 0.35;

      plinthRingMat.emissive.copy(liveEmissiveColor);
      plinthRingMat.emissiveIntensity = 0.42 + dataPulse * 0.36;
      innerArcMat.emissive.copy(liveEmissiveColor);
      innerArcMat.emissiveIntensity = 0.26 + dataPulse * 0.28;
      nodeMat.emissive.copy(liveEmissiveColor);
      nodeMat.emissiveIntensity = 0.34 + dataPulse * 0.34;

      if (rimPlaneMatRef) {
        rimPlaneMatRef.color.copy(liveGlowColor);
        rimPlaneMatRef.opacity = 0.16 + dataPulse * 0.14 + kineticStrength * 0.06;
      }

      cursorLight.position.set(stageCenterX + dampedX * 2.5, -dampedY * 1.8, 2.8);
      cursorLight.intensity = 1.65 + kineticStrength * 1.3;
      cursorLight.color.copy(liveGlowColor);

      cursorGlowSprite.position.set(stageCenterX + dampedX * 1.2, -dampedY * 0.9, -1.05);
      const cursorHaloScale = 3.8 + kineticStrength * 0.85;
      cursorGlowSprite.scale.set(cursorHaloScale, cursorHaloScale, 1);
      cursorGlowMat.color.copy(liveAuraColor);
      cursorGlowMat.opacity = 0.09 + kineticStrength * 0.08;

      coreAuraSprite.position.set(stageCenterX, 0.14, -0.58);
      const coreAuraScale = 2.9 + Math.sin(elapsed * 0.95) * 0.12 + dataPulse * 0.14 + kineticStrength * 0.22;
      coreAuraSprite.scale.set(coreAuraScale, coreAuraScale * 1.2, 1);
      coreAuraMat.color.copy(liveAuraColor);
      coreAuraMat.opacity = 0.13 + dataPulse * 0.09 + kineticStrength * 0.07;

      if (bloomPass) {
        bloomPass.strength = 0.09 + dataPulse * 0.04 + kineticStrength * 0.08;
      }

      const cursorWorldX = dampedX * 4.2;
      const cursorWorldY = -dampedY * 2.3;
      const scrollSurge = 1 + absScrollEnergy * 3.4;

      for (let i = 0; i < logicCount; i++) {
        const dir = logicSpeed[i] >= 0 ? 1 : -1;
        logicBaseX[i] += (logicSpeed[i] * scrollSurge + dampedScrollVel * 0.14 * dir) * dt;
        if (logicBaseX[i] > halfSpan) logicBaseX[i] -= logicSpanX;
        if (logicBaseX[i] < -halfSpan) logicBaseX[i] += logicSpanX;

        const baseX = logicBaseX[i];
        const baseY = logicBaseY[i];
        const dx = baseX - cursorWorldX;
        const dy = baseY - cursorWorldY;
        const distSq = dx * dx + dy * dy;
        let offsetY = Math.sin(elapsed * 1.3 + logicPhase[i]) * 0.025;
        let offsetX = 0;
        let boost = absScrollEnergy * 0.45;

        if (distSq < 3.6) {
          const dist = Math.sqrt(distSq) || 0.001;
          const force = (1 - dist / 1.9) * 0.28;
          offsetX = (dx / dist) * force;
          offsetY += (dy / dist) * force;
          boost = Math.min(1, boost + (1 - dist / 1.9) * 0.65);
        }

        const idx3 = i * 3;
        logicPositions[idx3] = baseX + offsetX;
        logicPositions[idx3 + 1] = baseY + offsetY;
        logicPositions[idx3 + 2] = logicBaseZ[i];

        logicColors[idx3] = 0.18 + boost * 0.34;
        logicColors[idx3 + 1] = 0.56 + boost * 0.34;
        logicColors[idx3 + 2] = 0.82 + boost * 0.18;
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      for (let s = 0; s < traceSegmentCount; s++) {
        const a = s;
        const b = (s + laneCount) % logicCount;
        const ax = logicPositions[a * 3];
        const ay = logicPositions[a * 3 + 1];
        const az = logicPositions[a * 3 + 2];
        const bx = logicPositions[b * 3];
        const by = logicPositions[b * 3 + 1];
        const bz = logicPositions[b * 3 + 2];

        const base = s * 6;
        if (Math.abs(ax - bx) < 2.2) {
          tracePositions[base] = ax;
          tracePositions[base + 1] = ay;
          tracePositions[base + 2] = az;
          tracePositions[base + 3] = bx;
          tracePositions[base + 4] = by;
          tracePositions[base + 5] = bz;
        } else {
          tracePositions[base] = 0;
          tracePositions[base + 1] = 0;
          tracePositions[base + 2] = -50;
          tracePositions[base + 3] = 0;
          tracePositions[base + 4] = 0;
          tracePositions[base + 5] = -50;
        }
      }
      tracePosAttr.needsUpdate = true;
      traceMat.opacity = 0.09 + absScrollEnergy * 0.14 + kineticStrength * 0.06;

      const scrollFactor = Math.min(window.scrollY / 900, 1);

      // Gentle 3D spatial float + mouse-reactive parallax tilt
      if (!isUserDragging) {
        stageGroup.rotation.y = Math.sin(elapsed * 0.38) * 0.14 + dampedX * 0.22;
        stageGroup.rotation.x =
          Math.sin(elapsed * 0.24) * 0.03 - dampedY * 0.09 + scrollFactor * 0.07;
      }
      stageGroup.position.x = stageCenterX;
      stageGroup.position.y =
        currentPopupY + Math.sin(elapsed * 0.52) * 0.045 - scrollFactor * 0.14;

      outerGimbal.rotation.z = -0.35 + elapsed * 0.05;
      innerGimbal.rotation.z = 0.22 - elapsed * 0.055;
      frontRibbon.rotation.z = -Math.PI * 0.88 + Math.sin(elapsed * 0.45) * 0.12;

      controls.update();

      // Track OrbitControls drag rotation direction & angular velocity for reactive dust drift
      const curAzimuth = controls.getAzimuthalAngle();
      const curPolar = controls.getPolarAngle();
      const dAzimuth = curAzimuth - prevAzimuth;
      const dPolar = curPolar - prevPolar;
      prevAzimuth = curAzimuth;
      prevPolar = curPolar;

      const safeDt = Math.max(dt, 0.008);
      const rawRotVelX = THREE.MathUtils.clamp(-dAzimuth / safeDt, -4.5, 4.5);
      const rawRotVelY = THREE.MathUtils.clamp(dPolar / safeDt, -3.5, 3.5);
      const velLambda = isUserDragging ? 7.5 : 3.2;
      dragAngularVelX = THREE.MathUtils.damp(dragAngularVelX, rawRotVelX, velLambda, dt);
      dragAngularVelY = THREE.MathUtils.damp(dragAngularVelY, rawRotVelY, velLambda, dt);
      dragPointerVelX = THREE.MathUtils.damp(dragPointerVelX, 0, 5.5, dt);
      dragPointerVelY = THREE.MathUtils.damp(dragPointerVelY, 0, 5.5, dt);
      hoverVelX = THREE.MathUtils.damp(hoverVelX, 0, 4.4, dt);
      hoverVelY = THREE.MathUtils.damp(hoverVelY, 0, 4.4, dt);

      const rotDirX = dragAngularVelX + dragPointerVelX * 0.4;
      const rotDirY = dragAngularVelY + dragPointerVelY * 0.4;
      const rotEnergy = Math.min(1, Math.hypot(rotDirX, rotDirY) * 0.42);

      dustSwirlOffset += (rotDirX * 0.72 + hoverVelX * 0.24) * dt;
      dustDriftX = THREE.MathUtils.damp(dustDriftX, rotDirX * 0.24 + hoverVelX * 0.12, 4.2, dt);
      dustDriftY = THREE.MathUtils.damp(dustDriftY, rotDirY * 0.18 + hoverVelY * 0.1, 4.2, dt);

      // Map damped cursor position into local stageGroup coordinates for per-particle field response
      const mouseLocalX = dampedX * 2.6 - stageCenterX * 0.55;
      const mouseLocalY = -dampedY * 2.15;
      const mouseFieldRadius = 1.75;
      const mouseFieldRadiusSq = mouseFieldRadius * mouseFieldRadius;

      // Update floating dust / data-point motes with fluid mouse vortex, wake drift & drag orbit
      for (let i = 0; i < dustCount; i++) {
        const parallaxWeight = 0.65 + (i % 5) * 0.16;
        const theta = dustAngle[i] + elapsed * dustSpeed[i] + dustSwirlOffset * parallaxWeight;
        const r = dustRadius[i];
        const bobY = Math.sin(elapsed * 0.9 + dustPhase[i]) * 0.11;

        const baseX = Math.cos(theta) * r + dustDriftX * parallaxWeight + dampedX * 0.18 * parallaxWeight;
        const baseY = dustBaseY[i] + bobY + dustDriftY * parallaxWeight - dampedY * 0.14 * parallaxWeight;
        const baseZ = Math.sin(theta) * r * 0.62;

        const mdx = baseX - mouseLocalX;
        const mdy = baseY - mouseLocalY;
        const mDistSq = mdx * mdx + mdy * mdy;

        let targetOffX = 0;
        let targetOffY = 0;
        let targetOffZ = 0;
        let mouseProximity = 0;

        if (mDistSq < mouseFieldRadiusSq) {
          const mDist = Math.sqrt(mDistSq) || 0.001;
          const falloff = 1 - mDist / mouseFieldRadius;
          const smoothFalloff = falloff * falloff;
          mouseProximity = smoothFalloff;

          const nx = mdx / mDist;
          const ny = mdy / mDist;
          const swirlSign = i % 2 === 0 ? 1 : -1;
          const radialPush = smoothFalloff * (0.28 + dampedEnergy * 0.34);
          const swirlPush = smoothFalloff * (0.16 + dampedEnergy * 0.24) * swirlSign;

          targetOffX = nx * radialPush - ny * swirlPush + hoverVelX * smoothFalloff * 0.22;
          targetOffY = ny * radialPush + nx * swirlPush + hoverVelY * smoothFalloff * 0.22;
          targetOffZ = smoothFalloff * (0.24 + dampedEnergy * 0.22) * (i % 3 === 0 ? 1 : -0.6);
        }

        const springLambda = mouseProximity > 0.01 ? 6.4 : 2.9;
        dustOffsetX[i] = THREE.MathUtils.damp(dustOffsetX[i], targetOffX, springLambda, dt);
        dustOffsetY[i] = THREE.MathUtils.damp(dustOffsetY[i], targetOffY, springLambda, dt);
        dustOffsetZ[i] = THREE.MathUtils.damp(dustOffsetZ[i], targetOffZ, springLambda, dt);

        const idx3 = i * 3;
        dustPositions[idx3] = baseX + dustOffsetX[i];
        dustPositions[idx3 + 1] = baseY + dustOffsetY[i];
        dustPositions[idx3 + 2] = baseZ + dustOffsetZ[i];

        const pulse =
          0.52 +
          0.42 * Math.sin(elapsed * 1.45 + dustPhase[i]) +
          kineticStrength * 0.2 +
          rotEnergy * 0.2;
        const boost = Math.min(1, mouseProximity * (0.85 + dampedEnergy * 0.65));

        dustColors[idx3] = Math.min(1, liveGlowColor.r * (0.68 + pulse * 0.32) + boost * 0.45);
        dustColors[idx3 + 1] = Math.min(1, liveGlowColor.g * (0.68 + pulse * 0.32) + boost * 0.35);
        dustColors[idx3 + 2] = Math.min(1, liveGlowColor.b * (0.76 + pulse * 0.24) + boost * 0.25);
      }
      dustPosAttr.needsUpdate = true;
      dustColAttr.needsUpdate = true;
      dustMat.size = 0.048 + dampedEnergy * 0.014 + rotEnergy * 0.008;
      dustMat.opacity = 0.36 + dataPulse * 0.08 + kineticStrength * 0.16 + rotEnergy * 0.12;

      if (composer && !isSoftwareGl) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }

      if (prefersReduced) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.dispose();

      glowTexture.dispose();
      contactShadowTexture.dispose();
      particleDotTexture.dispose();
      disposableTextures.forEach((t) => t.dispose());
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      envTarget.dispose();
      bloomPass?.dispose();
      outputPass?.dispose();
      composer?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [imageUrl]);

  return (
    <div
      ref={mountRef}
      data-cursor="DRAG"
      aria-label="Interactive 3D portrait centerpiece"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
