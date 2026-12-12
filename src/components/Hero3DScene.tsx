import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useReducedMotion } from 'motion/react';

interface Hero3DSceneProps {
  activeDiscipline: number;
}

const _pointerNdc = new THREE.Vector2();
const _raycaster = new THREE.Raycaster();
const _dummy = new THREE.Object3D();
const _colorA = new THREE.Color();
const _colorB = new THREE.Color();
const _colorC = new THREE.Color();

function readCssHslColor(varName: string, fallbackHsl: string): THREE.Color {
  if (typeof window === 'undefined') {
    return new THREE.Color().setStyle(`hsl(${fallbackHsl})`);
  }
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  const value = raw || fallbackHsl;
  const parts = value.split(/\s+/);
  if (parts.length >= 3) {
    const h = parseFloat(parts[0]) / 360;
    const s = parseFloat(parts[1]) / 100;
    const l = parseFloat(parts[2]) / 100;
    return new THREE.Color().setHSL(h, s, l);
  }
  return new THREE.Color().setStyle(`hsl(${fallbackHsl})`);
}

function createEditorialCardTexture(
  primaryCss: string,
  accentCss: string,
  foregroundCss: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Ink base card surface with subtle Navy depth gradient
    const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bgGrad.addColorStop(0, '#0B1A5C');
    bgGrad.addColorStop(0.55, '#0B0F14');
    bgGrad.addColorStop(1, '#0B0F14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle baseline & margin grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1.5;
    for (let x = 48; x < canvas.width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 36);
      ctx.lineTo(x, canvas.height - 36);
      ctx.stroke();
    }
    for (let y = 48; y < canvas.height; y += 64) {
      ctx.beginPath();
      ctx.moveTo(36, y);
      ctx.lineTo(canvas.width - 36, y);
      ctx.stroke();
    }

    // Outer hairline frame
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

    // Top studio specimen label
    ctx.fillStyle = accentCss;
    ctx.font = '600 18px monospace';
    ctx.fillText('TYPE & GRID SPECIMEN  01', 52, 74);

    // Large typographic "Aa" glyph specimen
    ctx.fillStyle = foregroundCss;
    ctx.font = 'italic 400 220px Georgia, serif';
    ctx.fillText('Aa', 52, 310);

    // Subtle Bézier guideline circle behind "Aa"
    ctx.strokeStyle = primaryCss;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(360, 210, 82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Stacked 5-color palette swatch strip at bottom (Ink, Navy, Royal, Lime, White)
    const swatches = ['#0B0F14', '#0B1A5C', primaryCss, accentCss, '#FFFFFF'];
    const swatchW = 74;
    const swatchH = 92;
    const startX = 52;
    const startY = 470;
    swatches.forEach((col, i) => {
      const sx = startX + i * (swatchW + 9);
      ctx.fillStyle = col;
      ctx.fillRect(sx, startY, swatchW, swatchH);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(sx, startY, swatchW, swatchH);
    });

    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.font = '500 13px monospace';
    ctx.fillText('INK   NAVY   ROYAL #2F5BFF   LIME #D4F53C   WHITE', 52, 590);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const DISCIPLINE_POSES: Array<{
  rx: number;
  ry: number;
  fanSpread: number;
  nibTilt: number;
}> = [
  { rx: 0.14, ry: -0.25, fanSpread: 1.0, nibTilt: 0.36 }, // Brand Identity
  { rx: -0.1, ry: 0.45, fanSpread: 1.35, nibTilt: 0.18 }, // Graphics Designer
  { rx: 0.24, ry: -0.68, fanSpread: 1.18, nibTilt: 0.52 }, // Art Direction
  { rx: -0.16, ry: 0.85, fanSpread: 1.48, nibTilt: 0.28 }, // Digital Design
];

export function Hero3DScene({ activeDiscipline }: Hero3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const disciplineRef = useRef(activeDiscipline);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    disciplineRef.current = activeDiscipline;
  }, [activeDiscipline]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const primaryColor = readCssHslColor('--primary', '227 100% 59%');
    const accentColor = readCssHslColor('--lime', '71 90% 60%');
    const foregroundColor = readCssHslColor('--foreground', '213 29% 6%');

    const primaryCss = `#${primaryColor.getHexString()}`;
    const accentCss = `#${accentColor.getHexString()}`;
    const foregroundCss = `#${foregroundColor.getHexString()}`;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0.1, 6.4);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRenderTarget = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    );
    scene.environment = envRenderTarget.texture;
    pmremGenerator.dispose();

    // 3-Point Cool/Warm Studio Lighting calibrated for light backdrop
    const hemiLight = new THREE.HemisphereLight(
      primaryColor.clone().lerp(new THREE.Color(0xffffff), 0.65),
      new THREE.Color(0xdce4ff),
      1.15,
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4ea, 2.2);
    keyLight.position.set(4.5, 5.5, 4.5);
    scene.add(keyLight);

    const violetFillLight = new THREE.PointLight(primaryColor, 6.5, 16, 1.8);
    violetFillLight.position.set(-3.8, 1.8, 3.2);
    scene.add(violetFillLight);

    const mintRimLight = new THREE.PointLight(accentColor, 6.0, 16, 1.8);
    mintRimLight.position.set(3.4, -2.2, 2.8);
    scene.add(mintRimLight);

    // --- Graphic Design Atelier Composite Sculpture ---
    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    const hitTargets: THREE.Object3D[] = [];

    // Materials
    const brushedMetalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xc7d4f8),
      metalness: 0.9,
      roughness: 0.2,
      anisotropy: 0.8,
      clearcoat: 0.7,
    });

    const obsidianBarrelMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x0b1a5c),
      metalness: 0.78,
      roughness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    const violetGlassMat = new THREE.MeshPhysicalMaterial({
      color: primaryColor,
      metalness: 0.18,
      roughness: 0.14,
      clearcoat: 1.0,
      transparent: true,
      opacity: isSoftwareGl ? 0.45 : 0.72,
      transmission: isSoftwareGl ? 0 : 0.58,
      thickness: 0.6,
      ior: 1.48,
    });

    const mintAccentMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.55,
      metalness: 0.75,
      roughness: 0.2,
    });

    const violetMetalMat = new THREE.MeshStandardMaterial({
      color: primaryColor,
      emissive: primaryColor,
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.22,
    });

    const specimenTexture = createEditorialCardTexture(
      primaryCss,
      accentCss,
      '#FFFFFF',
    );
    specimenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const specimenCardMat = new THREE.MeshStandardMaterial({
      map: specimenTexture,
      roughness: 0.35,
      metalness: 0.15,
    });

    // 1. Sculpted Vector Pen Nib Assembly (Primary Graphic Design Hero)
    const nibAssembly = new THREE.Group();
    nibAssembly.position.set(0.15, 0.12, 0.35);
    nibAssembly.rotation.set(0.15, -0.2, -0.42);
    sculptureRoot.add(nibAssembly);

    // Nib blade shape with carved breather hole
    const nibShape = new THREE.Shape();
    nibShape.moveTo(0, 1.38); // Sharp nib tip
    nibShape.bezierCurveTo(0.24, 0.75, 0.56, 0.28, 0.54, -0.28);
    nibShape.lineTo(0.32, -0.58);
    nibShape.lineTo(-0.32, -0.58);
    nibShape.lineTo(-0.54, -0.28);
    nibShape.bezierCurveTo(-0.56, 0.28, -0.24, 0.75, 0, 1.38);

    // Breather hole inside nib
    const breatherHole = new THREE.Path();
    breatherHole.absarc(0, 0.18, 0.11, 0, Math.PI * 2, true);
    nibShape.holes.push(breatherHole);

    const rawNibGeo = new THREE.ExtrudeGeometry(nibShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 4,
    });
    const nibGeo = mergeVertices(rawNibGeo);
    rawNibGeo.dispose();
    nibGeo.center();
    nibGeo.computeTangents();
    const nibMesh = new THREE.Mesh(nibGeo, brushedMetalMat);
    nibMesh.position.set(0, 0.52, 0);
    nibMesh.layers.enable(1);
    nibAssembly.add(nibMesh);
    hitTargets.push(nibMesh);

    // Central slit channel & glowing breather jewel
    const slitGeo = new THREE.BoxGeometry(0.022, 0.96, 0.17);
    const slitMesh = new THREE.Mesh(slitGeo, obsidianBarrelMat);
    slitMesh.position.set(0, 0.95, 0);
    nibAssembly.add(slitMesh);

    const jewelGeo = new THREE.OctahedronGeometry(0.085, 0);
    const jewelMesh = new THREE.Mesh(jewelGeo, mintAccentMat);
    jewelMesh.position.set(0, 0.32, 0);
    nibAssembly.add(jewelMesh);

    // Turned stepped collar & tapered stylus barrel (LatheGeometry)
    const latheProfile = [
      new THREE.Vector2(0.01, -1.65),
      new THREE.Vector2(0.18, -1.55),
      new THREE.Vector2(0.3, -0.82),
      new THREE.Vector2(0.36, -0.58),
      new THREE.Vector2(0.41, -0.52),
      new THREE.Vector2(0.36, -0.45),
      new THREE.Vector2(0.33, -0.35),
      new THREE.Vector2(0.01, -0.35),
    ];
    const barrelGeo = new THREE.LatheGeometry(latheProfile, 36);
    barrelGeo.computeTangents();
    const barrelMesh = new THREE.Mesh(barrelGeo, obsidianBarrelMat);
    barrelMesh.layers.enable(1);
    nibAssembly.add(barrelMesh);
    hitTargets.push(barrelMesh);

    // Metallic accent collar ring on stylus
    const collarRingGeo = new THREE.TorusGeometry(0.385, 0.024, 16, 48);
    collarRingGeo.rotateX(Math.PI / 2);
    const collarRing = new THREE.Mesh(collarRingGeo, mintAccentMat);
    collarRing.position.set(0, -0.52, 0);
    nibAssembly.add(collarRing);

    // 2. Floating Editorial Type & Swatch Card Layers (Secondary Silhouette)
    const cardsGroup = new THREE.Group();
    cardsGroup.position.set(-0.28, -0.05, -0.45);
    sculptureRoot.add(cardsGroup);

    // Card A: Main "Aa" Type & Color Specimen Card
    const cardGeo = new THREE.BoxGeometry(1.42, 1.78, 0.045);
    const mainCard = new THREE.Mesh(cardGeo, [
      obsidianBarrelMat,
      obsidianBarrelMat,
      obsidianBarrelMat,
      obsidianBarrelMat,
      specimenCardMat,
      obsidianBarrelMat,
    ]);
    mainCard.position.set(-0.2, 0, -0.15);
    mainCard.rotation.set(0.06, 0.24, 0.08);
    mainCard.layers.enable(1);
    cardsGroup.add(mainCard);
    hitTargets.push(mainCard);

    // Card B: Translucent Frosted Violet Glass Composition Layer
    const glassLayerGeo = new THREE.BoxGeometry(1.36, 1.7, 0.035);
    const glassLayer = new THREE.Mesh(glassLayerGeo, violetGlassMat);
    glassLayer.position.set(0.06, -0.08, -0.46);
    glassLayer.rotation.set(-0.08, 0.14, -0.12);
    cardsGroup.add(glassLayer);

    // Card C: Floating Mint Wireframe Margin Guide
    const guideEdgesGeo = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(1.5, 1.88, 0.02),
    );
    const guideMat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.45,
    });
    const guideFrame = new THREE.LineSegments(guideEdgesGeo, guideMat);
    guideFrame.position.set(0.24, 0.12, -0.75);
    guideFrame.rotation.set(0.04, 0.05, -0.18);
    cardsGroup.add(guideFrame);

    // 3. 3D Cubic Bézier Spline Curve with Anchor Squares & Tangent Handles
    const bezierGroup = new THREE.Group();
    sculptureRoot.add(bezierGroup);

    const p0 = new THREE.Vector3(-1.55, -0.95, 0.65);
    const c0 = new THREE.Vector3(-1.25, 1.15, 0.95);
    const c1 = new THREE.Vector3(1.15, -1.25, 0.95);
    const p1 = new THREE.Vector3(1.55, 1.05, 0.45);

    const bezierCurve = new THREE.CubicBezierCurve3(p0, c0, c1, p1);
    const curveGeo = new THREE.TubeGeometry(bezierCurve, 72, 0.022, 12, false);
    const curveMesh = new THREE.Mesh(curveGeo, violetMetalMat);
    bezierGroup.add(curveMesh);

    // Tangent handle connector lines (p0->c0 and p1->c1)
    const handleLineGeo = new THREE.BufferGeometry().setFromPoints([
      p0,
      c0,
      p1,
      c1,
    ]);
    const handleLineMat = new THREE.LineBasicMaterial({
      color: foregroundColor,
      transparent: true,
      opacity: 0.5,
    });
    const handleLines = new THREE.LineSegments(handleLineGeo, handleLineMat);
    bezierGroup.add(handleLines);

    // Anchor point squares (p0, p1)
    const anchorGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
    const anchor0 = new THREE.Mesh(anchorGeo, mintAccentMat);
    anchor0.position.copy(p0);
    anchor0.layers.enable(1);
    const anchor1 = new THREE.Mesh(anchorGeo, mintAccentMat);
    anchor1.position.copy(p1);
    anchor1.layers.enable(1);
    bezierGroup.add(anchor0, anchor1);
    hitTargets.push(anchor0, anchor1);

    // Control handle spheres (c0, c1)
    const handleSphereGeo = new THREE.SphereGeometry(0.085, 20, 20);
    const handle0 = new THREE.Mesh(handleSphereGeo, brushedMetalMat);
    handle0.position.copy(c0);
    const handle1 = new THREE.Mesh(handleSphereGeo, brushedMetalMat);
    handle1.position.copy(c1);
    bezierGroup.add(handle0, handle1);

    // 4. Outer Calibrated Ruler / Proportion Gimbal Ring + 24 Instanced Tick Marks
    const rulerRingGroup = new THREE.Group();
    rulerRingGroup.rotation.set(0.32, -0.18, 0.1);
    sculptureRoot.add(rulerRingGroup);

    const rulerRingGeo = new THREE.TorusGeometry(2.05, 0.024, 16, 96);
    const rulerRing = new THREE.Mesh(rulerRingGeo, obsidianBarrelMat);
    rulerRingGroup.add(rulerRing);

    const tickGeo = new THREE.BoxGeometry(0.02, 0.1, 0.035);
    const tickCount = 24;
    const ticksMesh = new THREE.InstancedMesh(tickGeo, mintAccentMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      _dummy.position.set(
        Math.cos(angle) * 2.05,
        Math.sin(angle) * 2.05,
        0,
      );
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      _dummy.scale.set(1, i % 3 === 0 ? 1.4 : 0.75, 1);
      _dummy.updateMatrix();
      ticksMesh.setMatrixAt(i, _dummy.matrix);
    }
    ticksMesh.instanceMatrix.needsUpdate = true;
    ticksMesh.computeBoundingSphere();
    rulerRingGroup.add(ticksMesh);

    // 5. Instanced Ambient Anchor-Diamond Motes
    const sparkCount = 36;
    const sparkGeo = new THREE.OctahedronGeometry(0.03, 0);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.78,
    });
    const sparksMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, sparkCount);
    sparksMesh.frustumCulled = false;

    const sparkSeeds = Array.from({ length: sparkCount }, (_, i) => ({
      radius: 2.15 + (i % 5) * 0.24 + Math.random() * 0.2,
      theta: Math.random() * Math.PI * 2,
      phi: Math.acos(2 * Math.random() - 1),
      speed: (0.12 + Math.random() * 0.18) * (i % 2 === 0 ? 1 : -1),
      scale: 0.6 + Math.random() * 0.8,
    }));

    _colorA.copy(primaryColor);
    _colorB.copy(accentColor);
    _colorC.copy(foregroundColor);

    for (let i = 0; i < sparkCount; i++) {
      const c = i % 3 === 0 ? _colorB : i % 3 === 1 ? _colorA : _colorC;
      sparksMesh.setColorAt(i, c);
    }
    if (sparksMesh.instanceColor) sparksMesh.instanceColor.needsUpdate = true;
    scene.add(sparksMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // --- Interactive Controls & Animation State ---
    const interaction = {
      pointerX: 0,
      pointerY: 0,
      isDragging: false,
      lastClientX: 0,
      lastClientY: 0,
      dragRotX: 0,
      dragRotY: 0,
      velX: 0,
      velY: 0,
      pulse: 0,
      hoverScale: 1,
      hovered: false,
    };

    let lastRaycastTime = 0;

    const handleWindowPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;

      interaction.pointerX = THREE.MathUtils.clamp(nx, -1.5, 1.5);
      interaction.pointerY = THREE.MathUtils.clamp(ny, -1.5, 1.5);

      if (interaction.isDragging) {
        const dx = event.clientX - interaction.lastClientX;
        const dy = event.clientY - interaction.lastClientY;
        interaction.lastClientX = event.clientX;
        interaction.lastClientY = event.clientY;
        interaction.velY = dx * 0.008;
        interaction.velX = dy * 0.008;
        interaction.dragRotY += interaction.velY;
        interaction.dragRotX = THREE.MathUtils.clamp(
          interaction.dragRotX + interaction.velX,
          -1.05,
          1.05,
        );
        return;
      }

      const now = performance.now();
      if (now - lastRaycastTime > 48) {
        lastRaycastTime = now;
        if (nx >= -1 && nx <= 1 && ny >= -1 && ny <= 1) {
          _pointerNdc.set(nx, ny);
          _raycaster.layers.set(1);
          _raycaster.setFromCamera(_pointerNdc, camera);
          const hits = _raycaster.intersectObjects(hitTargets, false);
          interaction.hovered = hits.length > 0;
        } else {
          interaction.hovered = false;
        }
      }
    };

    const handleCanvasPointerDown = (event: PointerEvent) => {
      interaction.isDragging = true;
      interaction.lastClientX = event.clientX;
      interaction.lastClientY = event.clientY;
      setIsDragging(true);
    };

    const handleWindowPointerUp = (event: PointerEvent) => {
      if (!interaction.isDragging) return;
      const moved =
        Math.abs(event.clientX - interaction.lastClientX) +
        Math.abs(event.clientY - interaction.lastClientY);
      interaction.isDragging = false;
      setIsDragging(false);

      if (moved < 6) {
        interaction.pulse = 1;
        interaction.velY += 0.05;
      }
    };

    const handleResize = () => {
      const nextW = Math.max(1, container.clientWidth);
      const nextH = Math.max(1, container.clientHeight);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
      );
      renderer.setSize(nextW, nextH);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const domElem = renderer.domElement;
    domElem.addEventListener('pointerdown', handleCanvasPointerDown);
    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', handleWindowPointerUp, { passive: true });

    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentFan = 1;
    let currentNibTilt = 0.36;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updateScene = (delta: number) => {
      if (!prefersReducedMotion) {
        elapsed += delta;
      }

      if (!interaction.isDragging) {
        interaction.dragRotY += interaction.velY;
        interaction.dragRotX = THREE.MathUtils.clamp(
          interaction.dragRotX + interaction.velX,
          -1.05,
          1.05,
        );
        interaction.velX *= Math.exp(-5 * delta);
        interaction.velY *= Math.exp(-4 * delta);
      }

      interaction.pulse = THREE.MathUtils.damp(interaction.pulse, 0, 3.6, delta);

      const preset =
        DISCIPLINE_POSES[disciplineRef.current] ?? DISCIPLINE_POSES[0];

      currentFan = THREE.MathUtils.damp(
        currentFan,
        preset.fanSpread + interaction.pulse * 0.25,
        4.5,
        delta,
      );
      currentNibTilt = THREE.MathUtils.damp(
        currentNibTilt,
        preset.nibTilt,
        4.5,
        delta,
      );

      const targetRootRotX =
        preset.rx + interaction.dragRotX - interaction.pointerY * 0.16;
      const targetRootRotY =
        preset.ry +
        interaction.dragRotY +
        interaction.pointerX * 0.2 +
        Math.sin(elapsed * 0.32) * 0.18;

      sculptureRoot.rotation.x = THREE.MathUtils.damp(
        sculptureRoot.rotation.x,
        targetRootRotX,
        5,
        delta,
      );
      sculptureRoot.rotation.y = THREE.MathUtils.damp(
        sculptureRoot.rotation.y,
        targetRootRotY,
        5,
        delta,
      );

      const targetScale =
        (interaction.hovered ? 1.04 : 1) + interaction.pulse * 0.06;
      interaction.hoverScale = THREE.MathUtils.damp(
        interaction.hoverScale,
        targetScale,
        7,
        delta,
      );
      sculptureRoot.scale.setScalar(interaction.hoverScale);
      sculptureRoot.position.y = Math.sin(elapsed * 1.1) * 0.08;

      // Vector Pen Nib gentle drafting arc & spin
      nibAssembly.rotation.z =
        -currentNibTilt + Math.sin(elapsed * 0.9) * 0.07;
      nibAssembly.rotation.y =
        -0.2 + Math.cos(elapsed * 0.65) * 0.16 + interaction.pulse * 1.2;
      nibAssembly.position.y = 0.12 + Math.sin(elapsed * 1.4) * 0.06;

      // Jewels & anchor handles pulse
      mintAccentMat.emissiveIntensity =
        0.5 + Math.sin(elapsed * 2.1) * 0.18 + interaction.pulse * 0.85;
      jewelMesh.rotation.y = elapsed * 1.4;

      // Layered editorial swatch cards breathe apart
      mainCard.position.z = -0.15 + (currentFan - 1) * 0.22;
      glassLayer.position.z = -0.46 - (currentFan - 1) * 0.14;
      glassLayer.rotation.z = -0.12 - (currentFan - 1) * 0.12;
      guideFrame.position.z = -0.75 - (currentFan - 1) * 0.28;
      guideFrame.rotation.z = -0.18 - (currentFan - 1) * 0.18;

      // Bézier curve gentle oscillation & anchor micro-spin
      bezierGroup.rotation.z = Math.sin(elapsed * 0.5) * 0.06;
      anchor0.rotation.set(elapsed * 0.8, elapsed * 0.9, 0);
      anchor1.rotation.set(-elapsed * 0.8, elapsed * 0.7, 0);

      // Calibrated outer ruler gimbal slow rotation
      rulerRingGroup.rotation.z = 0.1 + elapsed * 0.14;
      rulerRingGroup.rotation.x = 0.32 + Math.sin(elapsed * 0.4) * 0.08;

      // Ambient anchor-diamond motes
      for (let i = 0; i < sparkCount; i++) {
        const s = sparkSeeds[i];
        const angle = s.theta + elapsed * s.speed;
        const r = s.radius + interaction.pulse * 0.28;
        const sinPhi = Math.sin(s.phi);
        _dummy.position.set(
          r * sinPhi * Math.cos(angle),
          r * Math.cos(s.phi) + Math.sin(elapsed * 1.3 + i) * 0.07,
          r * sinPhi * Math.sin(angle),
        );
        _dummy.rotation.set(elapsed + i, elapsed * 0.6, 0);
        _dummy.scale.setScalar(s.scale * (1 + interaction.pulse * 0.35));
        _dummy.updateMatrix();
        sparksMesh.setMatrixAt(i, _dummy.matrix);
      }
      sparksMesh.instanceMatrix.needsUpdate = true;

      // Pointer-tracked lighting
      violetFillLight.position.x = -3.8 + interaction.pointerX * 1.2;
      violetFillLight.position.y = 1.8 + interaction.pointerY * 1.1;
      mintRimLight.position.x = 3.4 - interaction.pointerX * 1.0;
    };

    const tick = () => {
      const now = performance.now();
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      updateScene(delta);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      updateScene(0.016);
      renderer.render(scene, camera);
    } else {
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      domElem.removeEventListener('pointerdown', handleCanvasPointerDown);
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);

      scene.traverse((obj) => {
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.LineSegments ||
          obj instanceof THREE.InstancedMesh
        ) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      specimenTexture.dispose();
      envRenderTarget.dispose();
      renderer.dispose();
      if (domElem.parentNode === container) {
        container.removeChild(domElem);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px] select-none lg:ml-auto lg:mr-0">
      <div
        ref={mountRef}
        aria-label="Interactive 3D graphic design sculpture featuring a vector pen nib, Bezier control handles, and editorial color specimen layers. Drag to rotate or click to pulse."
        role="img"
        className={`h-full w-full touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      />
      <p className="pointer-events-none mt-1 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/75">
        Drag to orbit <span aria-hidden="true" className="mx-1.5 text-accent">✦</span> Click to pulse
      </p>
    </div>
  );
}
