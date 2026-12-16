import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const HeroScene3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0.4, isMobile ? 10 : 8.5);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x88ccff, 0.65);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 3.2, 25);
    cyanLight.position.set(4, 3, 5);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 2.8, 25);
    purpleLight.position.set(-4, -2, 4);
    scene.add(purpleLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 2.2, 20);
    blueLight.position.set(0, 5, -3);
    scene.add(blueLight);

    // Main hero group positioned slightly right on desktop, centered on mobile
    const coreGroup = new THREE.Group();
    coreGroup.position.set(isMobile ? 0 : 2.35, isMobile ? 1.5 : 0.1, 0);
    scene.add(coreGroup);

    // Inner glowing icosahedron
    const innerGeo = new THREE.IcosahedronGeometry(1.15, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: 0x082f49,
      emissiveIntensity: 0.7,
      roughness: 0.15,
      metalness: 0.35,
      transmission: 0.35,
      transparent: true,
      opacity: 0.85,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // Outer wireframe lattice
    const outerGeo = new THREE.IcosahedronGeometry(1.68, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const outerLattice = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerLattice);

    // Orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.25, 0.018, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.5,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.35;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.65, 0.014, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -0.5;
    coreGroup.add(ring2);

    // Floating glass cubes & octahedrons
    interface FloatingShape {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      speed: number;
      phase: number;
      rotSpeed: THREE.Vector3;
    }

    const floatingShapes: FloatingShape[] = [];
    const cubeGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
    const octaGeo = new THREE.OctahedronGeometry(0.35, 0);

    const glassCyanMat = new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      emissive: 0x083344,
      roughness: 0.15,
      metalness: 0.2,
      transparent: true,
      opacity: 0.55,
    });
    const glassPurpleMat = new THREE.MeshPhysicalMaterial({
      color: 0xa855f7,
      emissive: 0x2e1065,
      roughness: 0.2,
      metalness: 0.25,
      transparent: true,
      opacity: 0.5,
    });

    const shapeConfigs = isMobile
      ? [
          { x: -2.2, y: 2.3, z: -1.5, geo: cubeGeo, mat: glassCyanMat },
          { x: 2.1, y: -1.8, z: -1.2, geo: octaGeo, mat: glassPurpleMat },
          { x: -1.8, y: -2.1, z: -2.0, geo: cubeGeo, mat: glassPurpleMat },
        ]
      : [
          { x: -3.8, y: 2.0, z: -1.2, geo: cubeGeo, mat: glassCyanMat },
          { x: -4.8, y: -1.4, z: -2.4, geo: octaGeo, mat: glassPurpleMat },
          { x: 4.9, y: 2.4, z: -1.8, geo: octaGeo, mat: glassCyanMat },
          { x: 5.2, y: -2.0, z: -1.4, geo: cubeGeo, mat: glassPurpleMat },
          { x: -0.9, y: -2.3, z: -2.5, geo: cubeGeo, mat: glassCyanMat },
          { x: 0.4, y: 2.7, z: -2.2, geo: octaGeo, mat: glassPurpleMat },
        ];

    shapeConfigs.forEach((cfg, idx) => {
      const mesh = new THREE.Mesh(cfg.geo, cfg.mat);
      mesh.position.set(cfg.x, cfg.y, cfg.z);
      scene.add(mesh);
      floatingShapes.push({
        mesh,
        basePos: new THREE.Vector3(cfg.x, cfg.y, cfg.z),
        speed: 0.6 + idx * 0.14,
        phase: idx * 1.1,
        rotSpeed: new THREE.Vector3(
          0.004 + idx * 0.001,
          0.006 + idx * 0.001,
          0.003
        ),
      });
    });

    // Subtle perspective grid floor
    const grid = new THREE.GridHelper(32, 32, 0x06b6d4, 0x1e293b);
    grid.position.set(0, -3.4, -2);
    const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.16;
    });
    scene.add(grid);

    // Interactive 3D particle nebula
    const particleCount = isMobile ? 160 : 380;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x06b6d4),
      new THREE.Color(0x3b82f6),
      new THREE.Color(0xa855f7),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.06 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer parallax state
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Pause animation when hero is off-screen for battery/CPU efficiency
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || !renderer) return;

      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

      if (!prefersReducedMotion) {
        innerCore.rotation.x = elapsed * 0.32;
        innerCore.rotation.y = elapsed * 0.48;
        outerLattice.rotation.x = -elapsed * 0.16;
        outerLattice.rotation.y = -elapsed * 0.24;
        ring1.rotation.z = elapsed * 0.35;
        ring2.rotation.z = -elapsed * 0.28;

        coreGroup.position.y =
          (isMobile ? 1.5 : 0.1) + Math.sin(elapsed * 1.1) * 0.16;
        coreGroup.rotation.y = currentPointer.x * 0.35;
        coreGroup.rotation.x = -currentPointer.y * 0.25;

        floatingShapes.forEach((s) => {
          s.mesh.position.y =
            s.basePos.y + Math.sin(elapsed * s.speed + s.phase) * 0.25;
          s.mesh.rotation.x += s.rotSpeed.x;
          s.mesh.rotation.y += s.rotSpeed.y;
          s.mesh.rotation.z += s.rotSpeed.z;
        });

        particles.rotation.y = elapsed * 0.025 + currentPointer.x * 0.08;
        particles.rotation.x = currentPointer.y * 0.05;
      }

      camera.position.x = currentPointer.x * 0.35;
      camera.position.y = 0.4 - currentPointer.y * 0.25;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      cubeGeo.dispose();
      octaGeo.dispose();
      glassCyanMat.dispose();
      glassPurpleMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      grid.geometry.dispose();
      gridMaterials.forEach((m) => m.dispose());

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};

export default HeroScene3D;
