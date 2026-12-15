"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

// Cabeçalho fixo: transparente no topo da página e sólido
// (fundo escuro com desfoque) assim que a página é rolada,
// no mesmo estilo do site da Loja da Eliane.
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/5 bg-[#1B1924]/90 shadow-lg shadow-black/20 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300 lg:px-10 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <a href="#inicio" className="flex items-center">
          <Image
            src="/brand/logo-rld-branco.svg"
            alt="RLD Code — Soluções Digitais"
            width={190}
            height={60}
            priority
            className="h-auto w-[160px] sm:w-[190px]"
          />
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-[#EFF2FC]/65 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="rounded-full border border-[#1B2BEF]/60 px-5 py-2.5 text-sm font-medium transition hover:bg-[#1B2BEF]"
        >
          Fale conosco ↗
        </a>
      </div>
    </header>
  );
}
