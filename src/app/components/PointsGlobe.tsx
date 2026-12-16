"use client";

import { useEffect, useRef } from "react";

// Globo de pontos leve em canvas (sem biblioteca): pontos numa esfera
// girando devagar, pausa fora da tela e com "menos movimento" mostra
// um quadro parado. Poucos pontos para não pesar no celular.
export default function PointsGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let size = 0;
    let raf = 0;
    let running = false;
    let angle = 0;
    let last = 0;

    // Pontos distribuídos na esfera (espiral de Fibonacci).
    const N = 420;
    const points = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * 2.399963;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });

    function resize() {
      size = canvas!.offsetWidth;
      canvas!.width = size * dpr;
      canvas!.height = size * dpr;
    }

    function draw() {
      if (!size) resize();
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, size, size);
      const c = size / 2;
      const radius = size * 0.42;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const tilt = 0.35;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      for (const p of points) {
        const x = p.x * cos + p.z * sin;
        const z = -p.x * sin + p.z * cos;
        const y = p.y * cosT - z * sinT;
        const depth = (z * cosT + p.y * sinT + 1) / 2; // 0 atrás, 1 na frente
        const px = c + x * radius;
        const py = c + y * radius;
        ctx!.beginPath();
        ctx!.arc(px, py, 0.8 + depth * 1.6, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(82,100,255,${0.12 + depth * 0.75})`;
        ctx!.fill();
      }
    }

    function loop(now: number) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30fps, leve no celular
      last = now;
      angle += 0.0035;
      draw();
    }

    resize();
    draw();
    if (reduced) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(loop);
        } else if (!entry.isIntersecting) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);
    const onResize = () => { resize(); draw(); };
    window.addEventListener("resize", onResize);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none mx-auto aspect-square w-full max-w-[420px] opacity-90"
    />
  );
}
