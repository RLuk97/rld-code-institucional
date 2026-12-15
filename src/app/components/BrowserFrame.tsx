"use client";

import { useRef } from "react";

// Moldura de navegador com inclinação 3D seguindo o mouse,
// para apresentar o projeto do portfólio como produto real.
export default function BrowserFrame({
  children,
  url,
}: {
  children: React.ReactNode;
  url: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  function onLeave() {
    const el = ref.current;
    if (el) el.style.transform = "";
  }

  return (
    <div className="flex items-center bg-gradient-to-br from-[#EFF2FC] to-[#DCE4FA] p-6 sm:p-10">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="w-full overflow-hidden rounded-2xl border border-[#1B1924]/10 bg-white shadow-[0_35px_80px_rgba(27,43,239,0.18)] transition-transform duration-300 ease-out"
      >
        <div className="flex items-center gap-3 border-b border-[#1B1924]/[0.07] bg-[#F7F9FF] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1B1924]/[0.05] px-4 py-1.5 text-[11px] font-medium text-[#1B1924]/55">
            <span className="text-emerald-600">🔒</span>
            {url}
          </div>
          <span className="w-10" />
        </div>
        {children}
      </div>
    </div>
  );
}
