"use client";

import { useEffect, useRef } from "react";

// Chuva de código discreta no fundo da seção (canvas leve,
// pausa fora da tela e respeita "menos movimento").
export default function CodeRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const chars = "01<>/{}[]=+*#$RLDCODE";
    let columns: number[] = [];
    let raf = 0;
    let running = false;
    let last = 0;

    function resize() {
      canvas!.width = canvas!.offsetWidth;
      canvas!.height = canvas!.offsetHeight;
      const count = Math.floor(canvas!.width / 26);
      columns = Array.from({ length: count }, () =>
        Math.floor(Math.random() * (canvas!.height / 18))
      );
    }

    function draw(now: number) {
      if (!running) return;
      raf = requestAnimationFrame(draw);
      if (now - last < 70) return;
      last = now;

      ctx!.fillStyle = "rgba(27,25,36,0.16)";
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
      ctx!.font = "14px monospace";
      ctx!.fillStyle = "rgba(110,130,255,0.75)";

      columns.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx!.fillText(char, i * 26, y * 18);
        columns[i] =
          y * 18 > canvas!.height && Math.random() > 0.976 ? 0 : y + 1;
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !running) {
            running = true;
            raf = requestAnimationFrame(draw);
          } else if (!entry.isIntersecting) {
            running = false;
            cancelAnimationFrame(raf);
          }
        });
      },
      { threshold: 0.05 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_50%,black_35%,transparent_92%)]"
    />
  );
}
