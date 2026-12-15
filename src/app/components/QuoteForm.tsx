"use client";

import { useState } from "react";

const projectTypes = [
  "Site ou landing page",
  "Sistema personalizado",
  "Aplicativo Android",
  "Integrações e APIs",
  "Automação de processos",
  "Consultoria e suporte em TI",
  "Outro",
];

// Orçamento rápido: monta a mensagem e abre o WhatsApp já preenchido.
export default function QuoteForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState(projectTypes[0]);
  const [description, setDescription] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = [
      "Olá, RLD Code! Quero um orçamento.",
      "",
      `Nome: ${name.trim() || "—"}`,
      `Tipo de projeto: ${type}`,
      `Descrição: ${description.trim() || "—"}`,
    ].join("\n");

    window.open(
      `https://wa.me/5592984924918?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[#5264FF] focus:bg-white/[0.06]";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-white/10 bg-white/[0.035] p-8 backdrop-blur-xl sm:p-10"
    >
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8D9AFF]">
        Orçamento rápido
      </span>
      <h3 className="mt-4 text-2xl font-semibold">
        Conte o que você precisa
      </h3>
      <p className="mt-2 text-sm leading-6 text-white/50">
        Preencha em menos de um minuto e a conversa já começa no WhatsApp,
        com tudo organizado.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-white/70">
            Seu nome
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Como podemos te chamar?"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-white/70">
            Tipo de projeto
          </span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={`${fieldClass} [&>option]:bg-[#1B1924]`}
          >
            {projectTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-white/70">
          Descreva sua ideia ou desafio
        </span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          placeholder="Ex.: Preciso de um site para minha loja vender pelo WhatsApp..."
          className={`${fieldClass} resize-none`}
        />
      </label>

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(37,211,102,0.35)] sm:w-auto"
      >
        Enviar pelo WhatsApp
        <span>↗</span>
      </button>
    </form>
  );
}
