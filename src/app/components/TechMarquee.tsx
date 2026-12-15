const techs = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Android",
  "APIs & Integrações",
  "Banco de dados",
  "Automação",
  "E-commerce",
  "Painéis administrativos",
];

// Faixa infinita de tecnologias entre o banner e a seção Sobre.
export default function TechMarquee() {
  const row = [...techs, ...techs];

  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-[#17151F] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#1B1924] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#1B1924] to-transparent" />
      <div className="marquee-track flex w-max items-center gap-10 pr-10">
        {row.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em] text-[#EFF2FC]/40"
          >
            {tech}
            <span className="h-1.5 w-1.5 rounded-full bg-[#5264FF]" />
          </span>
        ))}
      </div>
    </div>
  );
}
