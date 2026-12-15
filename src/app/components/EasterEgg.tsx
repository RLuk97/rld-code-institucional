"use client";

import { useEffect, useRef } from "react";

// Easter egg: digitar "rld" em qualquer lugar da página
// dispara uma explosão de partículas azuis.
export default function EasterEgg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let typed = "";
    let raf = 0;

    function burst() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;

      const particles = Array.from({ length: 140 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 7;
        return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          size: 2 + Math.random() * 4,
          life: 1,
          color: ["#1B2BEF", "#5264FF", "#8D9AFF", "#EFF2FC"][
            Math.floor(Math.random() * 4)
          ],
        };
      });

      function frame() {
        ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
        let alive = false;

        particles.forEach((p) => {
          if (p.life <= 0) return;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.12;
          p.vx *= 0.985;
          p.life -= 0.011;

          ctx!.globalAlpha = Math.max(p.life, 0);
          ctx!.fillStyle = p.color;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx!.fill();
        });

        ctx!.globalAlpha = 1;
        if (alive) {
          raf = requestAnimationFrame(frame);
        } else {
          ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
        }
      }

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    }

    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT"
      ) {
        return;
      }
      typed = (typed + e.key.toLowerCase()).slice(-3);
      if (typed === "rld") {
        typed = "";
        burst();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90]"
    />
  );
}
