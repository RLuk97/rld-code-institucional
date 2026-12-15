"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navigation = [
  { label: "Início", href: "#inicio", id: "inicio" },
  { label: "Sobre nós", href: "#sobre", id: "sobre" },
  { label: "Soluções", href: "#solucoes", id: "solucoes" },
  { label: "Processo", href: "#processo", id: "processo" },
  { label: "Projetos", href: "#projetos", id: "projetos" },
  { label: "Contato", href: "#contato", id: "contato" },
];

// Cabeçalho fixo: transparente no topo e sólido ao rolar,
// com o item do menu da seção atual destacado.
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    navigation.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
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

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`relative text-sm transition after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:rounded-full after:bg-[#5264FF] after:transition-all after:duration-300 ${
                active === item.id
                  ? "font-semibold text-white after:w-full"
                  : "text-[#EFF2FC]/65 after:w-0 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="https://www.instagram.com/rld_code"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram da RLD Code (@rld_code)"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#EFF2FC]/80 transition hover:border-[#5264FF] hover:bg-[#1B2BEF] hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </div>
    </header>
  );
}
