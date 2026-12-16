"use client";

import { useState } from "react";

// Mini painel de demonstração: dados fictícios, só estado local.
// Mostra como um sistema sob medida organiza pedidos e estoque.
type Pedido = { id: string; cliente: string; itens: number; status: "Novo" | "Em preparo" | "Entregue" };
type Produto = { nome: string; estoque: number };

const pedidosIniciais: Pedido[] = [
  { id: "#1042", cliente: "Cliente A (exemplo)", itens: 3, status: "Novo" },
  { id: "#1041", cliente: "Cliente B (exemplo)", itens: 1, status: "Em preparo" },
  { id: "#1040", cliente: "Cliente C (exemplo)", itens: 2, status: "Entregue" },
];
const produtosIniciais: Produto[] = [
  { nome: "Produto exemplo 1", estoque: 12 },
  { nome: "Produto exemplo 2", estoque: 4 },
  { nome: "Produto exemplo 3", estoque: 27 },
];

const proximoStatus: Record<Pedido["status"], Pedido["status"]> = {
  Novo: "Em preparo",
  "Em preparo": "Entregue",
  Entregue: "Entregue",
};

export default function DemoPanel() {
  const [aba, setAba] = useState<"pedidos" | "estoque" | "relatorio">("pedidos");
  const [pedidos, setPedidos] = useState(pedidosIniciais);
  const [produtos, setProdutos] = useState(produtosIniciais);

  const avancar = (id: string) =>
    setPedidos((ps) => ps.map((p) => (p.id === id ? { ...p, status: proximoStatus[p.status] } : p)));
  const ajustar = (nome: string, delta: number) =>
    setProdutos((ps) => ps.map((p) => (p.nome === nome ? { ...p, estoque: Math.max(0, p.estoque + delta) } : p)));

  const entregues = pedidos.filter((p) => p.status === "Entregue").length;
  const estoqueBaixo = produtos.filter((p) => p.estoque <= 5).length;

  const abas = [
    { id: "pedidos" as const, label: "Pedidos" },
    { id: "estoque" as const, label: "Estoque" },
    { id: "relatorio" as const, label: "Relatório" },
  ];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#1B1924]/10 bg-white shadow-[0_30px_80px_rgba(27,43,239,0.12)]">
      <div className="flex items-center gap-2 bg-[#1B1924] px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5264FF]" />
        <span className="ml-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#EFF2FC]/70">
          Painel de demonstração
        </span>
      </div>

      <div className="flex gap-2 px-5 pt-5" role="tablist" aria-label="Abas da demonstração">
        {abas.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={aba === a.id}
            onClick={() => setAba(a.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              aba === a.id ? "bg-[#1B2BEF] text-white" : "bg-[#EFF2FC] text-[#1B1924]/60 hover:text-[#1B1924]"
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div className="min-h-[240px] p-5">
        {aba === "pedidos" && (
          <ul className="space-y-3">
            {pedidos.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EFF2FC] px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-[#1B1924]">Pedido {p.id}</p>
                  <p className="text-xs text-[#1B1924]/55">{p.cliente} · {p.itens} {p.itens === 1 ? "item" : "itens"}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${p.status === "Entregue" ? "bg-emerald-100 text-emerald-700" : p.status === "Em preparo" ? "bg-amber-100 text-amber-700" : "bg-[#1B2BEF]/10 text-[#1B2BEF]"}`}>
                    {p.status}
                  </span>
                  {p.status !== "Entregue" && (
                    <button type="button" onClick={() => avancar(p.id)} className="rounded-full bg-[#1B1924] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1B2BEF]">
                      Avançar
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {aba === "estoque" && (
          <ul className="space-y-3">
            {produtos.map((p) => (
              <li key={p.nome} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#EFF2FC] px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-[#1B1924]">{p.nome}</p>
                  <p className={`text-xs ${p.estoque <= 5 ? "font-bold text-amber-600" : "text-[#1B1924]/55"}`}>
                    {p.estoque} un. em estoque{p.estoque <= 5 ? " · estoque baixo" : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label={`Diminuir estoque de ${p.nome}`} onClick={() => ajustar(p.nome, -1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-[#1B1924] shadow-sm transition hover:bg-[#1B2BEF] hover:text-white">−</button>
                  <button type="button" aria-label={`Aumentar estoque de ${p.nome}`} onClick={() => ajustar(p.nome, 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-bold text-[#1B1924] shadow-sm transition hover:bg-[#1B2BEF] hover:text-white">+</button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {aba === "relatorio" && (
          <div className="grid grid-cols-3 gap-3">
            {[
              { valor: String(pedidos.length), rotulo: "Pedidos na tela" },
              { valor: String(entregues), rotulo: "Entregues" },
              { valor: String(estoqueBaixo), rotulo: "Estoque baixo" },
            ].map((c) => (
              <div key={c.rotulo} className="flex min-h-[110px] flex-col items-center justify-center rounded-2xl bg-[#EFF2FC] px-2 py-4 text-center">
                <span className="text-3xl font-bold text-[#1B2BEF]">{c.valor}</span>
                <span className="mt-1 text-xs font-semibold text-[#1B1924]/55">{c.rotulo}</span>
              </div>
            ))}
            <p className="col-span-3 text-center text-xs text-[#1B1924]/45">
              Os números mudam conforme você mexe nas abas Pedidos e Estoque.
            </p>
          </div>
        )}
      </div>

      <p className="px-5 pb-5 text-center text-xs text-[#1B1924]/45">
        Demonstração interativa com dados fictícios — toque nas abas e nos botões.
        O sistema real é feito sob medida para a sua operação.
      </p>
    </div>
  );
}
