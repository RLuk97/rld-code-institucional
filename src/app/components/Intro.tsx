"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Tela de abertura: símbolo com brilho e a cortina desliza para cima.
// Aparece uma vez por sessão e nunca atrasa o conteúdo.
export default function Intro() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    if (
      sessionStorage.getItem("rld-intro") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("gone");
      return;
    }

    sessionStorage.setItem("rld-intro", "1");
    const leave = setTimeout(() => setPhase("leave"), 850);
    const gone = setTimeout(() => setPhase("gone"), 1500);
    return () => {
      clearTimeout(leave);
      clearTimeout(gone);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#1B1924] transition-transform duration-700 ease-in-out ${
        phase === "leave" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="intro-logo relative flex items-center justify-center">
        <div className="absolute h-48 w-48 rounded-full bg-[#1B2BEF]/35 blur-[70px]" />
        <Image
          src="/brand/rld-icon-branco.svg"
          alt=""
          width={120}
          height={120}
          priority
          className="relative h-24 w-24 object-contain"
        />
      </div>
    </div>
  );
}
