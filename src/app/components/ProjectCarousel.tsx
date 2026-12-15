
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  {
    src: "/projects/SiteElianeBanner.jpeg",
    alt: "Página inicial da Loja da Eliane",
    title: "Página inicial",
  },
  {
    src: "/projects/SiteElianeSobre.jpeg",
    alt: "Sobre Eliane",
    title: "Sobre Eliane",
  },
  {
    src: "/projects/SiteElianeNovi.jpeg",
    alt: "Catálogo digital da Loja da Eliane",
    title: "Catálogo digital",
  },
  {
    src: "/projects/SiteElianeCar.jpeg",
    alt: "Carrinho de compras",
    title: "Carrinho de compras",
  },
  {
    src: "/projects/SiteElianeAdm.jpeg",
    alt: "Administração do site da Loja da Eliane",
    title: "Administração",
  },
  
];

export default function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  function previousSlide() {
    setActiveIndex((current) =>
      (current - 1 + slides.length) % slides.length
    );
  }

  function nextSlide() {
    setActiveIndex((current) => (current + 1) % slides.length);
  }

  return (
    <div className="relative flex min-h-[320px] flex-col justify-center overflow-hidden bg-[#1B1924] p-5 sm:min-h-[480px] sm:p-8">
      {/* Carrossel */}
      <div className="relative overflow-hidden rounded-xl border border-white/10 shadow-2xl">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${activeIndex * 100}%)`,
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.src}
              className="relative min-w-full"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={1200}
                height={750}
                priority={slide.src === slides[0].src}
                className="h-auto w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Identificação do print */}
      <div className="mt-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8190FF]">
            Projeto em destaque
          </p>
          <p className="mt-1 text-sm font-medium text-white/80">
            {slides[activeIndex].title}
          </p>
        </div>

        {/* Navegação */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Imagem anterior"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#5264FF] hover:bg-[#1B2BEF]"
          >
            ←
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Próxima imagem"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#5264FF] hover:bg-[#1B2BEF]"
          >
            →
          </button>
        </div>
      </div>

      {/* Indicadores */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Mostrar imagem ${index + 1}`}
            aria-current={activeIndex === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-8 bg-[#5264FF]"
                : "w-3 bg-white/25 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
