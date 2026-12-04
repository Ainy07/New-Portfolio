import { useEffect, useRef, useState } from "react";

const TRAIL_COUNT = 5;

function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return !isCoarse && !reducedMotion;
  });
  const [cursorMode, setCursorMode] = useState("default");
  const [visible, setVisible] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -100,
      y: -100,
    }));

    let magneticTarget = null;

    const resetMagnetic = () => {
      if (magneticTarget) {
        magneticTarget.style.transform = "";
        magneticTarget = null;
      }
    };

    const onPointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) {
        setCursorMode("default");
        resetMagnetic();
        return;
      }

      const botEl = target.closest('[data-cursor="bot"]');
      const projectEl = target.closest('[data-cursor="project"]');
      const threeEl = target.closest('[data-cursor="3d"]');
      const interactiveEl = target.closest(
        'a, button, [data-cursor="button"], [data-cursor="link"]'
      );

      if (botEl) {
        setCursorMode("bot");
      } else if (projectEl) {
        setCursorMode("project");
      } else if (threeEl) {
        setCursorMode("3d");
      } else if (interactiveEl) {
        setCursorMode("pointer");
      } else {
        setCursorMode("default");
      }

      // Subtle magnetic pull on buttons & nav links (only elements marked data-cursor="button" or "link")
      const magEl = target.closest('[data-cursor="button"], [data-cursor="link"]');
      if (magEl && magEl instanceof HTMLElement) {
        if (magneticTarget && magneticTarget !== magEl) {
          magneticTarget.style.transform = "";
        }
        magneticTarget = magEl;
        const rect = magEl.getBoundingClientRect();
        const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 7;
        const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 7;
        magEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      } else {
        resetMagnetic();
      }
    };

    const onPointerLeave = () => {
      setVisible(false);
      resetMagnetic();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      // Smooth light-trail dots
      let prevX = mouseX;
      let prevY = mouseY;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        trail[i].x += (prevX - trail[i].x) * 0.34;
        trail[i].y += (prevY - trail[i].y) * 0.34;
        prevX = trail[i].x;
        prevY = trail[i].y;

        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${trail[i].x}px, ${trail[i].y}px, 0)`;
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resetMagnetic();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSize =
    cursorMode === "bot"
      ? "w-16 h-16 border-[#f28466] bg-[#f28466]/10"
      : cursorMode === "project"
        ? "w-14 h-14 border-[#a78bfa] bg-[#a78bfa]/10"
        : cursorMode === "3d"
          ? "w-12 h-12 border-[#a78bfa]/70 bg-[#a78bfa]/10"
          : cursorMode === "pointer"
            ? "w-11 h-11 border-[#f28466]/75 bg-[#f28466]/5"
            : "w-8 h-8 border-[#8b7ec8]/45 dark:border-[#a78bfa]/45";

  const label =
    cursorMode === "bot"
      ? "Ask AI"
      : cursorMode === "project"
        ? "View"
        : cursorMode === "3d"
          ? "3D"
          : null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Subtle Light Trail */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          style={{
            left: 0,
            top: 0,
            marginLeft: "-2.5px",
            marginTop: "-2.5px",
            opacity: (TRAIL_COUNT - i) * 0.08,
          }}
          className="fixed w-1.5 h-1.5 rounded-full bg-[#a78bfa] dark:bg-[#fb9278]"
        />
      ))}

      {/* Outer Glow Ring */}
      <div
        ref={ringRef}
        style={{ left: 0, top: 0 }}
        className={`fixed -translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[1px] flex items-center justify-center transition-[width,height,border-color,background-color] duration-200 shadow-[0_0_20px_rgba(167,139,250,0.18)] ${ringSize}`}
      >
        {label && (
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-stone-900 dark:text-white">
            {label}
          </span>
        )}
      </div>

      {/* Inner Precision Dot */}
      <div
        ref={dotRef}
        style={{ left: 0, top: 0 }}
        className={`fixed -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150 ${
          label
            ? "w-0 h-0 opacity-0"
            : "w-2 h-2 bg-[#f28466] dark:bg-[#fb9278]"
        }`}
      />
    </div>
  );
}

export default CustomCursor;
