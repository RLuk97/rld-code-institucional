"use client";

import { useEffect, useRef } from "react";

// Halo azul suave que acompanha o cursor (só em telas com mouse).
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    let x = -400;
    let y = -400;
    let raf = 0;

    function onMove(e: MouseEvent) {
      x = e.clientX;
      y = e.clientY;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el!.style.transform = `translate(${x - 300}px, ${y - 300}px)`;
        el!.style.opacity = "1";
      });
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(circle, rgba(82,100,255,0.10) 0%, rgba(82,100,255,0.04) 40%, transparent 65%)",
      }}
    />
  );
}
