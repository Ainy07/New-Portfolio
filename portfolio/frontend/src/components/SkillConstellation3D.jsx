import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const DOMAIN_NODES = [
  { id: "backend", label: "Backend APIs", pos: [-2.1, 1.0, 0.5] },
  { id: "ai-genai", label: "AI & GenAI", pos: [2.0, 1.1, 0.4] },
  { id: "databases", label: "Vector & DBs", pos: [-1.8, -1.05, 0.7] },
  { id: "ai-frameworks", label: "LangChain / Graph", pos: [1.9, -0.95, 0.6] },
  { id: "llmops", label: "LLMOps", pos: [0.0, 1.45, -0.6] },
  { id: "cloud-devops", label: "AWS & Docker", pos: [-0.2, -1.45, -0.7] },
  { id: "frontend", label: "Frontend", pos: [0.0, 0.1, 1.6] },
];

function SkillConstellation3D({ selectedCategory, onSelectCategory }) {
  const containerRef = useRef(null);
  const labelRefs = useRef([]);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const selectedRef = useRef(selectedCategory);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    selectedRef.current = selectedCategory;
  }, [selectedCategory]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.4;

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

    // Central core node
    const coreGeo = new THREE.SphereGeometry(0.18, 20, 20);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Subtle wireframe orbit ring
    const ringGeo = new THREE.TorusGeometry(1.75, 0.01, 12, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf28466,
      transparent: true,
      opacity: 0.24,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    group.add(ringMesh);

    // Domain nodes + spoke lines
    const nodeGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const nodeMeshes = [];
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.35,
    });
    const lineGeometries = [];

    DOMAIN_NODES.forEach((node) => {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        transparent: true,
        opacity: 0.85,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.set(node.pos[0], node.pos[1], node.pos[2]);
      group.add(mesh);
      nodeMeshes.push({ id: node.id, mesh, mat });

      const pts = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(node.pos[0], node.pos[1], node.pos[2]),
      ];
      const lGeo = new THREE.BufferGeometry().setFromPoints(pts);
      lineGeometries.push(lGeo);
      group.add(new THREE.Line(lGeo, lineMat));
    });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const tempVec = new THREE.Vector3();
    let animId = 0;

    const updateLabels = () => {
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 280;

      nodeMeshes.forEach((item, idx) => {
        const el = labelRefs.current[idx];
        if (!el) return;

        item.mesh.getWorldPosition(tempVec);
        tempVec.project(camera);

        const x = (tempVec.x * 0.5 + 0.5) * w;
        const y = (-tempVec.y * 0.5 + 0.5) * h;
        const depthScale = THREE.MathUtils.clamp(
          1 - (tempVec.z - 0.5) * 0.35,
          0.82,
          1.08
        );

        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${depthScale.toFixed(2)})`;
        el.style.zIndex = tempVec.z < 0.85 ? "20" : "10";
      });
    };

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const isDark = themeRef.current === "dark";
      coreMat.color.setHex(isDark ? 0xa78bfa : 0x8b7ec8);
      ringMat.color.setHex(isDark ? 0xfb9278 : 0xf28466);
      lineMat.color.setHex(isDark ? 0xa78bfa : 0x8b7ec8);
      lineMat.opacity = isDark ? 0.32 : 0.24;

      nodeMeshes.forEach((item) => {
        const isActive =
          selectedRef.current === "all" || selectedRef.current === item.id;
        item.mat.color.setHex(
          selectedRef.current === item.id
            ? isDark
              ? 0xfb9278
              : 0xf28466
            : isDark
              ? 0xa78bfa
              : 0x8b7ec8
        );
        item.mat.opacity = isActive ? 0.95 : 0.3;
      });

      if (!prefersReducedMotion) {
        group.rotation.y += 0.0028;
        group.rotation.x = Math.sin(Date.now() * 0.0004) * 0.14;
      }

      renderer.render(scene, camera);
      updateLabels();
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      updateLabels();
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      nodeGeo.dispose();
      nodeMeshes.forEach((m) => m.mat.dispose());
      lineGeometries.forEach((g) => g.dispose());
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div data-cursor="3d" className="glass-card rounded-2xl p-4 sm:p-6 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 relative z-20">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#5b4d9e] dark:text-[#c4b5fd] font-semibold">
            Interactive 3D Skill Constellation
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Click any domain node to filter the stack below
          </p>
        </div>
        {selectedCategory !== "all" && (
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className="text-xs font-semibold px-3 py-1 rounded-lg accent-badge cursor-pointer"
          >
            Reset Filter
          </button>
        )}
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-64 sm:h-72 overflow-hidden"
      >
        {DOMAIN_NODES.map((node, idx) => {
          const cat = SKILL_CATEGORIES.find((c) => c.id === node.id);
          const isSelected = selectedCategory === node.id;
          return (
            <button
              key={node.id}
              type="button"
              ref={(el) => {
                labelRefs.current[idx] = el;
              }}
              onClick={() =>
                onSelectCategory(isSelected ? "all" : node.id)
              }
              style={{ left: 0, top: 0 }}
              className={`absolute px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer backdrop-blur-md border ${
                isSelected
                  ? "accent-gradient text-white border-transparent shadow-md"
                  : "bg-white/85 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 border-slate-900/10 dark:border-white/15 hover:border-[#f28466]/50"
              }`}
              title={cat ? `${cat.title} (${cat.skills.length} skills)` : node.label}
            >
              {node.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SkillConstellation3D;
