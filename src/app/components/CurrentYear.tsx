"use client";

import { useEffect, useState } from "react";

// Ano atual do rodapé, lido no navegador do visitante.
// Fica num componente cliente porque o Next.js 16 não permite
// ler a data atual durante a pré-renderização da página.
export default function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year ?? ""}</>;
}
