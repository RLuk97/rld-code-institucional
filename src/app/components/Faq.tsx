"use client";

import { useState } from "react";

const questions = [
  {
    question: "Quanto custa um projeto?",
    answer:
      "Depende do que você precisa: um site institucional, um sistema sob medida e um aplicativo têm escopos bem diferentes. Por isso, antes de qualquer valor, a gente conversa para entender o seu negócio e monta uma proposta clara, com escopo, prazo e investimento fechados — sem surpresa no meio do caminho.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "Também varia com o tamanho do projeto. O prazo é definido junto com a proposta, antes de começar, e você acompanha a evolução validando cada etapa — nada de ficar meses sem saber em que pé está.",
  },
  {
    question: "Vocês dão suporte depois da entrega?",
    answer:
      "Sim. Depois de colocar no ar, ensinamos você e sua equipe a usar a solução e seguimos por perto para ajustes, melhorias e evolução conforme o seu negócio cresce.",
  },
  {
    question: "Atendem fora de Manaus?",
    answer:
      "Atendemos. Somos de Manaus – AM, mas todo o processo — conversa, proposta, acompanhamento e entrega — funciona de forma remota, para clientes de qualquer lugar do Brasil.",
  },
  {
    question: "Já tenho um site ou sistema. Vocês melhoram?",
    answer:
      "Melhoramos. Avaliamos o que você já tem, apontamos o que está travando resultado ou performance e propomos a evolução — seja um redesenho, novas funcionalidades ou uma reconstrução completa, se for o caso.",
  },
  {
    question: "Como começo?",
    answer:
      "É só chamar no WhatsApp ou preencher o orçamento rápido aqui no site. A primeira conversa é para entender o seu desafio, sem compromisso — a partir dela montamos a proposta ideal para o seu momento.",
  },
];

// Perguntas frequentes com abertura suave, uma por vez.
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {questions.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border bg-white transition duration-300 ${
              isOpen
                ? "border-[#1B2BEF]/40 shadow-xl shadow-[#1B2BEF]/5"
                : "border-[#1B1924]/10 hover:border-[#1B2BEF]/25"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-8"
            >
              <span className="text-base font-semibold text-[#1B1924] sm:text-lg">
                {item.question}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg transition duration-300 ${
                  isOpen
                    ? "rotate-45 border-[#1B2BEF] bg-[#1B2BEF] text-white"
                    : "border-[#1B1924]/15 text-[#1B2BEF]"
                }`}
              >
                +
              </span>
            </button>

            <div
              className={`grid transition-all duration-500 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-sm leading-7 text-[#1B1924]/60 sm:px-8 sm:text-base sm:leading-8">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
