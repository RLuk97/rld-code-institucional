"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// Ícones de tecnologia em órbita ao redor do símbolo da RLD Code,
// com parallax seguindo o mouse. Os ícones são desenhados em SVG
// inline (sem imagens externas) no azul da marca.
const orbitIcons = [
  {
    label: "React",
    angle: 0,
    // átomo
    path: "M12 12h.01 M12 3c2.5 3 2.5 15 0 18 M12 3c-2.5 3-2.5 15 0 18 M3.5 7.5c3.8-1 14.2 5 17 9 M20.5 7.5c-3.8-1-14.2 5-17 9",
  },
  {
    label: "Next.js",
    angle: 60,
    path: "M5 19V5l14 14V5",
  },
  {
    label: "TypeScript",
    angle: 120,
    path: "M8 5h8 M12 5v14 M5 16c1.5 2 5.5 2 7 0",
  },
  {
    label: "Android",
    angle: 180,
    path: "M7 10h10v8a2 2 0 0 1-2 2h-1v-3 M7 10v8a2 2 0 0 0 2 2h1v-3 M7 10a5 5 0 0 1 10 0 M9 4l1.5 2.5 M15 4l-1.5 2.5 M10 13h.01 M14 13h.01",
  },
  {
    label: "Banco de dados",
    angle: 240,
    path: "M12 4c4.4 0 8 1.1 8 2.5S16.4 9 12 9 4 7.9 4 6.5 7.6 4 12 4z M4 6.5v11C4 18.9 7.6 20 12 20s8-1.1 8-2.5v-11 M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5",
  },
  {
    label: "APIs",
    angle: 300,
    path: "M8 7h8a4 4 0 0 1 0 8h-2 M16 17H8a4 4 0 0 1 0-8h2 M9 12h6",
  },
];

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function onMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el!.style.setProperty("--px", x.toFixed(3));
      el!.style.setProperty("--py", y.toFixed(3));
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="relative flex min-h-[380px] items-center justify-center sm:min-h-[480px] lg:min-h-[560px]"
      style={{ "--px": 0, "--py": 0 } as React.CSSProperties}
    >
      <div className="absolute h-64 w-64 rounded-full bg-[#1B2BEF]/25 blur-[90px] sm:h-96 sm:w-96" />

      <div
        className="relative flex h-72 w-72 items-center justify-center transition-transform duration-300 ease-out sm:h-96 sm:w-96"
        style={{
          transform:
            "translate(calc(var(--px) * 14px), calc(var(--py) * 14px))",
        }}
      >
        {/* Órbitas */}
        <div className="absolute inset-0 rounded-full border border-[#1B2BEF]/25" />
        <div className="absolute inset-6 rounded-full border border-[#1B2BEF]/30 [transform:rotateX(65deg)_rotateZ(-25deg)]" />
        <div className="absolute inset-0 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-[#5264FF]/50" />
        <div className="absolute inset-12 rounded-full border border-white/10 [transform:rotateX(65deg)_rotateZ(35deg)]" />

        {/* Ícones orbitando */}
        <div className="orbit-ring absolute inset-0">
          {orbitIcons.map((icon, i) => (
            <div
              key={icon.label}
              className="orbit-item"
              style={
                {
                  "--angle": `${icon.angle}deg`,
                  "--delay": `${i * 0.7}s`,
                } as React.CSSProperties
              }
              title={icon.label}
            >
              <div className="orbit-bob flex h-12 w-12 items-center justify-center rounded-2xl border border-[#5264FF]/40 bg-[#252331]/90 shadow-[0_0_25px_rgba(27,43,239,0.35)] backdrop-blur-md sm:h-14 sm:w-14">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-[#8190FF] sm:h-7 sm:w-7"
                  aria-hidden="true"
                >
                  <path d={icon.path} />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Núcleo com o símbolo */}
        <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#5264FF]/50 bg-gradient-to-br from-[#1B2BEF]/40 via-[#1B2BEF]/10 to-transparent shadow-[0_0_80px_rgba(27,43,239,0.35)] backdrop-blur-xl sm:h-44 sm:w-44">
          <div className="absolute inset-3 rounded-full border border-white/10" />
          <Image
            src="/brand/rld-icon-branco.svg"
            alt="Ícone RLD Code"
            width={100}
            height={100}
            priority
            className="h-16 w-16 object-contain sm:h-20 sm:w-20"
          />
        </div>

        {/* Cartões flutuantes */}
        <div className="absolute -right-4 top-4 animate-[bounce_5s_ease-in-out_infinite] rounded-xl border border-white/10 bg-[#252331]/90 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-10">
          <span className="text-xs text-gray-400">Desenvolvimento</span>
          <p className="mt-1 text-sm font-semibold text-[#EFF2FC]">Web & Apps</p>
        </div>

        <div className="absolute -bottom-2 -left-4 animate-[bounce_6s_ease-in-out_infinite] rounded-xl border border-white/10 bg-[#252331]/90 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-10">
          <span className="text-xs text-gray-400">Tecnologia</span>
          <p className="mt-1 text-sm font-semibold text-[#EFF2FC]">Automação</p>
        </div>

        <div className="absolute -left-2 top-14 h-3 w-3 rounded-full bg-[#5264FF] shadow-[0_0_20px_#5264FF]" />
        <div className="absolute -right-1 bottom-16 h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_15px_#93C5FD]" />
      </div>
    </div>
  );
}
