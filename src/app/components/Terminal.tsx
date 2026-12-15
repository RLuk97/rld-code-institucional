"use client";

import { useEffect, useRef, useState } from "react";

const lines = [
  { text: "$ rld-code --criar-solucao", className: "text-[#EFF2FC]" },
  { text: "▸ Entendendo o seu negócio...", className: "text-[#8D9AFF]" },
  { text: "▸ Desenhando a solução ideal...", className: "text-[#8D9AFF]" },
  { text: "▸ Desenvolvendo com tecnologia moderna...", className: "text-[#8D9AFF]" },
  { text: "▸ Testando cada detalhe...", className: "text-[#8D9AFF]" },
  { text: "✓ Solução pronta para escalar o seu negócio!", className: "text-emerald-400" },
];

// Janela de terminal que digita as linhas quando entra na tela.
export default function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(lines.length);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || shown >= lines.length) return;
    const timer = setTimeout(
      () => setShown((current) => current + 1),
      shown === 0 ? 500 : 750
    );
    return () => clearTimeout(timer);
  }, [started, shown]);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#12101A] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-5 py-3.5">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-xs font-medium tracking-wide text-[#EFF2FC]/40">
          rld-code — terminal
        </span>
      </div>

      <div className="min-h-[228px] px-6 py-6 font-mono text-sm leading-8 sm:text-[15px]">
        {lines.slice(0, shown).map((line) => (
          <p key={line.text} className={line.className}>
            {line.text}
          </p>
        ))}
        <p className="text-[#5264FF]">
          <span className="typing-caret" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
