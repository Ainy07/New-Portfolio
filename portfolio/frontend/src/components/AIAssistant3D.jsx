import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext";

function FallbackBot({ state }) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 120 120"
        className={`w-24 h-24 transition-transform duration-300 ${state === "speaking" ? "scale-105" : ""
          }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="botGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#f28466" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="url(#botGrad)"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <rect
          x="28"
          y="32"
          width="64"
          height="54"
          rx="22"
          fill="#1f242d"
          stroke="url(#botGrad)"
          strokeWidth="2.5"
        />
        <rect x="37" y="46" width="46" height="22" rx="10" fill="#111216" />
        <circle cx="49" cy="57" r="4.5" fill="#c4b5fd" />
        <circle cx="71" cy="57" r="4.5" fill="#fb9278" />
        <path
          d="M50 75 Q60 80 70 75"
          fill="none"
          stroke="#fb9278"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function AIAssistant3D({ state = "idle", className = "", size = "md" }) {
  const containerRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const stateRef = useRef(state);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglError(true));
      return;
    }

    const width = container.clientWidth || 160;
    const height = container.clientHeight || 160;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0.15, 4.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Soft studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1eb, 1.3);
    keyLight.position.set(2.5, 3, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xa78bfa, 1.8, 10);
    rimLight.position.set(-2.5, 1.5, 2.5);
    scene.add(rimLight);

    const coralLight = new THREE.PointLight(0xf28466, 1.4, 10);
    coralLight.position.set(2.5, -1.2, 2);
    scene.add(coralLight);

    const botGroup = new THREE.Group();
    scene.add(botGroup);

    // Head shell (high-contrast pearl-lavender in dark mode, sleek graphite in light mode)
    const headGeo = new THREE.SphereGeometry(0.92, 32, 32);
    headGeo.scale(1.06, 0.94, 0.96);
    const headMat = new THREE.MeshStandardMaterial({
      color: themeRef.current === "dark" ? 0xe9e4f5 : 0x2f3241,
      emissive: themeRef.current === "dark" ? 0x241e38 : 0x0d0e14,
      emissiveIntensity: 0.45,
      roughness: 0.26,
      metalness: 0.25,
    });
    const headMesh = new THREE.Mesh(headGeo, headMat);
    botGroup.add(headMesh);

    // Visor face plate
    const visorGeo = new THREE.SphereGeometry(0.84, 28, 28);
    visorGeo.scale(0.95, 0.56, 0.55);
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x111218,
      roughness: 0.14,
      metalness: 0.75,
    });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.02, 0.44);
    botGroup.add(visorMesh);

    // Expressive glowing eyes (Left = Lavender, Right = Warm Coral)
    const eyeGeo = new THREE.SphereGeometry(0.115, 18, 18);
    const leftEyeMat = new THREE.MeshBasicMaterial({ color: 0xc4b5fd });
    const rightEyeMat = new THREE.MeshBasicMaterial({ color: 0xfb9278 });

    const leftEye = new THREE.Mesh(eyeGeo, leftEyeMat);
    leftEye.position.set(-0.26, 0.04, 0.88);
    botGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, rightEyeMat);
    rightEye.position.set(0.26, 0.04, 0.88);
    botGroup.add(rightEye);

    // Side ear pods
    const earGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.16, 20);
    earGeo.rotateZ(Math.PI / 2);
    const earMat = new THREE.MeshStandardMaterial({
      color: 0x8b7ec8,
      roughness: 0.3,
      metalness: 0.6,
    });
    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.position.set(-0.98, 0.02, 0);
    botGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, earMat);
    rightEar.position.set(0.98, 0.02, 0);
    botGroup.add(rightEar);

    // Floating halo ring
    const haloGeo = new THREE.TorusGeometry(1.22, 0.025, 14, 64);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf28466,
      transparent: true,
      opacity: 0.55,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2.2;
    halo.position.y = -0.75;
    botGroup.add(halo);

    // Two small orbiting data nodes
    const satGeo = new THREE.SphereGeometry(0.07, 14, 14);
    const sat1Mat = new THREE.MeshBasicMaterial({ color: 0xa78bfa });
    const sat2Mat = new THREE.MeshBasicMaterial({ color: 0xfb9278 });
    const sat1 = new THREE.Mesh(satGeo, sat1Mat);
    const sat2 = new THREE.Mesh(satGeo, sat2Mat);
    botGroup.add(sat1);
    botGroup.add(sat2);

    // Pointer tracking
    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = THREE.MathUtils.clamp((e.clientX - cx) / 320, -1, 1);
      const ny = THREE.MathUtils.clamp((e.clientY - cy) / 320, -1, 1);
      targetRotY = nx * 0.38;
      targetRotX = ny * 0.22;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 160;
      const h = container.clientHeight || 160;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const isDark = themeRef.current === "dark";
      headMat.color.setHex(isDark ? 0xe9e4f5 : 0x2f3241);
      headMat.emissive.setHex(isDark ? 0x241e38 : 0x0d0e14);

      if (!prefersReducedMotion) {
        const currentState = stateRef.current;

        // Gentle floating bob
        const bobSpeed = currentState === "speaking" ? 3.8 : 1.8;
        const bobAmp = currentState === "speaking" ? 0.08 : 0.055;
        botGroup.position.y = Math.sin(t * bobSpeed) * bobAmp;

        // Smooth cursor look
        botGroup.rotation.y += (targetRotY - botGroup.rotation.y) * 0.08;
        botGroup.rotation.x += (targetRotX - botGroup.rotation.x) * 0.08;

        // Natural periodic blink + speaking pulse
        const blinkCycle = t % 4.2;
        const isBlinking = blinkCycle > 4.05;
        const eyeScaleY = isBlinking
          ? 0.15
          : currentState === "speaking"
            ? 0.9 + Math.sin(t * 14) * 0.22
            : currentState === "thinking"
              ? 0.72
              : 1;

        leftEye.scale.y = eyeScaleY;
        rightEye.scale.y = eyeScaleY;

        // Orbiting data nodes
        const orbitSpeed = currentState === "thinking" ? 2.4 : 0.9;
        sat1.position.set(
          Math.cos(t * orbitSpeed) * 1.25,
          Math.sin(t * 1.4) * 0.35 + 0.2,
          Math.sin(t * orbitSpeed) * 0.9
        );
        sat2.position.set(
          Math.cos(t * orbitSpeed + Math.PI) * 1.25,
          Math.cos(t * 1.3) * 0.3 - 0.15,
          Math.sin(t * orbitSpeed + Math.PI) * 0.9
        );

        halo.rotation.z = t * 0.45;
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      headGeo.dispose();
      headMat.dispose();
      visorGeo.dispose();
      visorMat.dispose();
      eyeGeo.dispose();
      leftEyeMat.dispose();
      rightEyeMat.dispose();
      earGeo.dispose();
      earMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      satGeo.dispose();
      sat1Mat.dispose();
      sat2Mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className={className} data-cursor="bot">
        <FallbackBot state={state} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-cursor="bot"
      className={`relative select-none ${size === "sm" ? "w-16 h-16" : "w-full h-full"
        } ${className}`}
      aria-label="Interactive AI Portfolio Assistant"
    />
  );
}

export default AIAssistant3D;
