import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext";

function NeuralGraph3D({ className = "" }) {
  const containerRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.2;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Create 3D vector/neural nodes
    const nodeCount = 44;
    const positions = new Float32Array(nodeCount * 3);
    const velocities = [];

    for (let i = 0; i < nodeCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 1.6 + Math.random() * 2.1;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      positions[i * 3 + 2] = radius * Math.cos(phi);

      velocities.push({
        x: (Math.random() - 0.5) * 0.0022,
        y: (Math.random() - 0.5) * 0.0022,
        z: (Math.random() - 0.5) * 0.0022,
      });
    }

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.095,
      transparent: true,
      opacity: 0.85,
      color: themeRef.current === "dark" ? 0xa78bfa : 0x8b7ec8,
    });

    const points = new THREE.Points(pointsGeometry, pointsMaterial);
    group.add(points);

    // Build connecting edges between nearby nodes
    const maxConnections = nodeCount * nodeCount;
    const linePositions = new Float32Array(maxConnections * 3);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );

    const lineMaterial = new THREE.LineBasicMaterial({
      color: themeRef.current === "dark" ? 0xfb9278 : 0xf28466,
      transparent: true,
      opacity: themeRef.current === "dark" ? 0.22 : 0.16,
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    group.add(lines);

    const updateConnections = () => {
      const posAttr = pointsGeometry.getAttribute("position");
      const lineAttr = lineGeometry.getAttribute("position");
      let vertexIndex = 0;
      const threshold = 1.85;

      for (let i = 0; i < nodeCount; i++) {
        const ax = posAttr.getX(i);
        const ay = posAttr.getY(i);
        const az = posAttr.getZ(i);

        for (let j = i + 1; j < nodeCount; j++) {
          const bx = posAttr.getX(j);
          const by = posAttr.getY(j);
          const bz = posAttr.getZ(j);

          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < threshold * threshold) {
            lineAttr.setXYZ(vertexIndex++, ax, ay, az);
            lineAttr.setXYZ(vertexIndex++, bx, by, bz);
          }
        }
      }

      lineGeometry.setDrawRange(0, vertexIndex);
      lineAttr.needsUpdate = true;
    };

    updateConnections();

    // Subtle mouse parallax
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = ny * 0.18;
      targetY = nx * 0.24;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 500;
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
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const isDark = themeRef.current === "dark";
      pointsMaterial.color.setHex(isDark ? 0xa78bfa : 0x8b7ec8);
      lineMaterial.color.setHex(isDark ? 0xfb9278 : 0xf28466);
      lineMaterial.opacity = isDark ? 0.22 : 0.16;

      if (!prefersReducedMotion) {
        const posAttr = pointsGeometry.getAttribute("position");
        for (let i = 0; i < nodeCount; i++) {
          let x = posAttr.getX(i) + velocities[i].x;
          let y = posAttr.getY(i) + velocities[i].y;
          let z = posAttr.getZ(i) + velocities[i].z;

          if (Math.abs(x) > 3.6) velocities[i].x *= -1;
          if (Math.abs(y) > 2.8) velocities[i].y *= -1;
          if (Math.abs(z) > 3.6) velocities[i].z *= -1;

          posAttr.setXYZ(i, x, y, z);
        }
        posAttr.needsUpdate = true;
        updateConnections();

        group.rotation.y += 0.0014;
        group.rotation.x += (targetX - group.rotation.x) * 0.03;
        group.rotation.y += (targetY - group.rotation.y) * 0.012;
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
      pointsGeometry.dispose();
      pointsMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

export default NeuralGraph3D;
