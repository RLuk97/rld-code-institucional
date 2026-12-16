
import Image from "next/image";
import ProjectCarousel from "./components/ProjectCarousel";
import CurrentYear from "./components/CurrentYear";
import Header from "./components/Header";
import HeroVisual from "./components/HeroVisual";
import RotatingWord from "./components/RotatingWord";
import Reveal from "./components/Reveal";
import TechMarquee from "./components/TechMarquee";
import GlowCard from "./components/GlowCard";
import Terminal from "./components/Terminal";
import ScrollProgress from "./components/ScrollProgress";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Faq from "./components/Faq";
import QuoteForm from "./components/QuoteForm";
import Intro from "./components/Intro";
import CursorGlow from "./components/CursorGlow";
import BrowserFrame from "./components/BrowserFrame";
import CodeRain from "./components/CodeRain";
import EasterEgg from "./components/EasterEgg";
import DemoPanel from "./components/DemoPanel";
import PointsGlobe from "./components/PointsGlobe";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Processo", href: "#processo" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

const values = [
  { number: "01", title: "Compromisso", description: "Foco em resultados reais para cada cliente." },
  { number: "02", title: "Transparência", description: "Comunicação clara e relações de confiança." },
  { number: "03", title: "Inovação", description: "Tecnologia útil para resolver desafios." },
  { number: "04", title: "Respeito", description: "Cada negócio e cliente merece atenção." },
  { number: "05", title: "Agilidade", description: "Flexibilidade para acompanhar mudanças." },
];

const services = [
  {
    number: "01",
    category: "Presença digital",
    title: "Sites e Landing Pages",
    description: "Criamos experiências digitais modernas, responsivas e estratégicas para fortalecer sua marca e transformar visitantes em oportunidades.",
    tags: ["Sites institucionais", "Landing pages", "Catálogos digitais"],
    icon: "M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5z M3 8h18 M7 5.5h.01 M10 5.5h.01",
  },
  {
    number: "02",
    category: "Desenvolvimento",
    title: "Sistemas Personalizados",
    description: "Desenvolvemos sistemas sob medida para organizar operações, centralizar informações e simplificar processos específicos do seu negócio.",
    tags: ["Sistemas web", "Painéis administrativos", "Gestão empresarial"],
    icon: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M8 9l-2 3 2 3 M16 9l2 3-2 3 M14 8l-4 8",
  },
  {
    number: "03",
    category: "Mobilidade",
    title: "Aplicativos Android",
    description: "Levamos sua solução para dispositivos móveis, criando aplicativos funcionais e intuitivos para aproximar sua empresa dos usuários.",
    tags: ["Aplicativos Android", "Experiência mobile", "Integrações"],
    icon: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M5 6h14 M10 18h4",
  },
  {
    number: "04",
    category: "Conectividade",
    title: "Integrações e APIs",
    description: "Conectamos plataformas, sistemas e serviços para permitir que suas ferramentas compartilhem informações e trabalhem em conjunto.",
    tags: ["APIs", "ERPs", "Integração de plataformas"],
    icon: "M8 7h8a4 4 0 0 1 0 8h-2 M16 17H8a4 4 0 0 1 0-8h2 M9 12h6",
  },
  {
    number: "05",
    category: "Produtividade",
    title: "Automação de Processos",
    description: "Automatizamos tarefas e fluxos de trabalho para reduzir atividades manuais, melhorar a produtividade e dar mais eficiência à operação.",
    tags: ["Fluxos automatizados", "Processos digitais", "Produtividade"],
    icon: "M13 2 4 14h7l-1 8 10-12h-7l1-8z",
  },
  {
    number: "06",
    category: "Estratégia tecnológica",
    title: "Consultoria e Suporte em TI",
    description: "Apoiamos empresas na identificação de necessidades tecnológicas, na resolução de desafios e na evolução de seus ambientes digitais.",
    tags: ["Consultoria em TI", "Suporte técnico", "Orientação estratégica"],
    icon: "M12 3a9 9 0 1 0 9 9 M12 7v5l3 2 M18 3v5h5",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "RLD Code",
  description: "Desenvolvimento de sites, sistemas personalizados, aplicativos Android, integrações e automações em Manaus, Amazonas.",
  url: "https://rld-code-institucional-phi.vercel.app/",
  email: "rld.code25@gmail.com",
  telephone: "+55 92 98492-4918",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manaus",
    addressRegion: "AM",
    addressCountry: "BR",
  },
  areaServed: "Brasil",
  sameAs: ["https://www.instagram.com/rld_code"],
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#1B1924] text-[#EFF2FC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Intro />
      <CursorGlow />
      <EasterEgg />
      <ScrollProgress />

      {/* CABEÇALHO */}
      <Header />

      {/* HERO */}
      <section id="inicio" className="relative flex scroll-mt-24 min-h-[92vh] items-center pt-24">
        <div className="tech-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-[#1B2BEF]/20 blur-[150px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div className="relative z-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#1B2BEF]" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8D9AFF]">
                RLD CODE — SOLUÇÕES DIGITAIS
              </span>
            </div>

            <h1 className="max-w-full break-words text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Desenvolvemos <RotatingWord />
              <br />
              que escalam o seu negócio.
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#EFF2FC]/60 sm:text-lg">
              Transformamos desafios empresariais em soluções digitais
              inteligentes, desenvolvendo sistemas, plataformas e
              automações que impulsionam resultados.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#solucoes"
                className="rounded-full bg-[#1B2BEF] px-7 py-4 text-sm font-semibold transition hover:bg-[#3545FF]"
              >
                Conheça nossas soluções ↗
              </a>
              <a
                href="#projetos"
                className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold transition hover:border-white/40"
              >
                Ver projetos
              </a>
            </div>

            <div className="mt-16 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#EFF2FC]/35 sm:mt-24">
              <span className="h-2 w-2 rounded-full bg-[#1B2BEF] shadow-[0_0_12px_#1B2BEF]" />
              Tecnologia pensada para evoluir negócios
            </div>
          </div>

          {/* Elemento visual tecnológico */}
          <HeroVisual />
        </div>
      </section>

      <TechMarquee />

      {/* SOBRE NÓS */}
      <section
        id="sobre"
        className="relative overflow-hidden scroll-mt-20 bg-[#EFF2FC] py-24 text-[#1B1924] sm:py-32"
      >
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#1B2BEF]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-10 bg-[#1B2BEF]" />
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1B2BEF]">
                  Sobre a RLD Code
                </span>
              </div>

              <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Tecnologia com propósito.
                <span className="text-[#1B2BEF]">
                  {" "}Resultados que evoluem negócios.
                </span>
              </h2>

              <p className="mt-8 max-w-xl text-base leading-8 text-[#1B1924]/65">
                A RLD Code é uma empresa de tecnologia dedicada ao
                desenvolvimento de soluções digitais práticas,
                inteligentes e alinhadas às necessidades de cada cliente.
              </p>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#1B1924]/65">
                Atuamos de forma estratégica e consultiva, transformando
                desafios empresariais em ferramentas digitais que
                simplificam processos, otimizam operações e apoiam o
                crescimento de cada negócio.
              </p>

              <div className="mt-10 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B2BEF]/10">
                  <Image
                    src="/brand/rld-icon-preto.svg"
                    alt="Ícone RLD Code"
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold">RLD Code</p>
                  <p className="text-xs text-[#1B1924]/50">
                    Soluções Digitais · Manaus, AM
                  </p>
                </div>
              </div>
            </div>

            {/* Painel institucional */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-3xl bg-[#1B2BEF]/10 blur-2xl" />

              <div className="relative rounded-3xl border border-white/70 bg-white/80 p-8 shadow-2xl shadow-[#1B1924]/5 backdrop-blur-xl sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#1B2BEF]">
                    Nossa essência
                  </span>
                  <Image
                    src="/brand/rld-icon-main-azul.svg"
                    alt="Ícone RLD Code"
                    width={100}
                    height={100}
                    priority
                    className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                  />
                </div>

                <div className="mt-10">
                  <span className="text-sm font-bold text-[#1B2BEF]">01 — MISSÃO</span>
                  <h3 className="mt-3 text-2xl font-semibold">
                    Desenvolver para transformar.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#1B1924]/60">
                    Desenvolver soluções digitais que traduzem os desafios
                    do cliente em ferramentas práticas, inteligentes e
                    escaláveis.
                  </p>
                </div>

                <div className="my-8 h-px bg-[#1B1924]/10" />

                <div>
                  <span className="text-sm font-bold text-[#1B2BEF]">02 — VISÃO</span>
                  <h3 className="mt-3 text-2xl font-semibold">Crescer inovando.</h3>
                  <p className="mt-3 text-sm leading-7 text-[#1B1924]/60">
                    Tornar-se referência nacional em desenvolvimento sob
                    medida, reconhecida pela eficiência, proximidade com
                    o cliente e inovação constante.
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap gap-2">
                  {["Inovação", "Transparência", "Compromisso", "Agilidade"].map((value) => (
                    <span
                      key={value}
                      className="rounded-full border border-[#1B2BEF]/15 bg-[#1B2BEF]/5 px-4 py-2 text-xs font-medium text-[#1B2BEF]"
                    >
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Valores */}
          <div className="mt-24 border-t border-[#1B1924]/10 pt-12">
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1B2BEF]">
                O que nos guia
              </span>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Nossos valores
              </h3>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {values.map((value, i) => (
                <Reveal key={value.number} delay={i * 90} className="h-full">
                <div
                  className="group h-full rounded-2xl border border-[#1B1924]/10 bg-white/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#1B2BEF]/40 hover:shadow-xl hover:shadow-[#1B2BEF]/5"
                >
                  <span className="text-sm font-bold text-[#1B2BEF]/60">
                    {value.number}
                  </span>
                  <h4 className="mt-6 text-lg font-semibold">{value.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-[#1B1924]/55">
                    {value.description}
                  </p>
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* SOLUÇÕES */}
      <section
        id="solucoes"
        className="relative overflow-hidden scroll-mt-20 bg-[#1B1924] py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#1B2BEF]/15 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#1B2BEF]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#5264FF]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#8D9AFF]">
                O que fazemos
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Soluções digitais para{" "}
              <span className="text-[#5264FF]">
                transformar possibilidades em resultados.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#EFF2FC]/55 sm:text-lg">
              Da ideia à implementação, desenvolvemos tecnologia alinhada
              aos objetivos da sua empresa. Soluções pensadas para resolver
              desafios reais e acompanhar o crescimento do seu negócio.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]">
            <PointsGlobe />
            <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#EFF2FC]/40">
              De Manaus para o Brasil
            </p>
          </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.number} delay={(i % 3) * 110} className="h-full">
              <GlowCard>
              <article
                className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 transition duration-500 hover:border-[#5264FF]/50 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_rgba(27,43,239,0.12)] sm:p-8"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#1B2BEF]/0 blur-[70px] transition duration-500 group-hover:bg-[#1B2BEF]/30" />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#5264FF]/20 bg-[#1B2BEF]/10 transition duration-300 group-hover:border-[#5264FF]/50 group-hover:bg-[#1B2BEF]/20">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-7 w-7 text-[#8190FF]"
                        aria-hidden="true"
                      >
                        <path d={service.icon} />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold tracking-widest text-white/20 transition group-hover:text-[#8190FF]/70">
                      {service.number}
                    </span>
                  </div>

                  <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.25em] text-[#8190FF]">
                    {service.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#EFF2FC]">
                    {service.title}
                  </h3>
                  <p className="mt-4 min-h-[96px] text-sm leading-7 text-[#EFF2FC]/50">
                    {service.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-medium text-[#EFF2FC]/55 transition group-hover:border-[#5264FF]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 h-px w-full bg-white/10 transition group-hover:bg-[#5264FF]/40" />

                  <a
                    href="#contato"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#EFF2FC]/70 transition group-hover:text-white"
                  >
                    Vamos conversar
                    <span className="text-[#5264FF] transition-transform group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                </div>
              </article>
              </GlowCard>
              </Reveal>
            ))}
          </div>

          {/* Chamada final */}
          <div className="relative mt-16 overflow-hidden rounded-3xl border border-[#5264FF]/20 bg-gradient-to-r from-[#1B2BEF]/20 via-[#252331] to-[#252331] p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#1B2BEF]/20 blur-[90px]" />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8D9AFF]">
                  Seu próximo projeto começa aqui
                </span>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Sua empresa tem um desafio.
                  <span className="text-[#8190FF]"> Nós temos a tecnologia.</span>
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#EFF2FC]/55">
                  Vamos conversar sobre suas necessidades e encontrar
                  a solução digital ideal para o seu negócio.
                </p>
              </div>
              <a
                href="#contato"
                className="shrink-0 rounded-full bg-[#1B2BEF] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#3545FF] hover:shadow-[0_0_30px_rgba(27,43,239,0.3)]"
              >
                Fale com a RLD Code ↗
              </a>
            </div>
          </div>
        </div>
      </section>



      {/* COMO TRABALHAMOS */}
      <section id="processo" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#1B2BEF]/15 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-10 bg-[#1B2BEF]" />
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#8D9AFF]">
                  Como trabalhamos
                </span>
              </div>

              <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Do primeiro papo
                <span className="text-[#5264FF]"> à entrega.</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#EFF2FC]/60">
                Sem caixa-preta: você sabe exatamente em que pé está o seu
                projeto, do entendimento inicial ao suporte depois da
                entrega.
              </p>

              <div className="mt-12 space-y-0">
                {[
                  {
                    number: "01",
                    title: "Conversa e entendimento",
                    description:
                      "Ouvimos o seu desafio e entendemos o que o seu negócio realmente precisa — sem empurrar tecnologia desnecessária.",
                  },
                  {
                    number: "02",
                    title: "Proposta clara",
                    description:
                      "Escopo, prazo e investimento fechados antes de começar. Sem surpresa no meio do caminho.",
                  },
                  {
                    number: "03",
                    title: "Desenvolvimento acompanhado",
                    description:
                      "Você acompanha a evolução e valida cada etapa, com ajustes enquanto o projeto toma forma.",
                  },
                  {
                    number: "04",
                    title: "Entrega e suporte",
                    description:
                      "Colocamos no ar, ensinamos a usar e seguimos por perto para evoluir a solução com o seu negócio.",
                  },
                ].map((step, i) => (
                  <Reveal key={step.number} delay={i * 110}>
                    <div className="relative flex gap-6 pb-10 last:pb-0">
                      {i < 3 && (
                        <span className="absolute left-[27px] top-14 h-[calc(100%-56px)] w-px bg-gradient-to-b from-[#5264FF]/50 to-transparent" />
                      )}
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#5264FF]/40 bg-[#1B2BEF]/10 text-sm font-bold text-[#8D9AFF]">
                        {step.number}
                      </span>
                      <div className="pt-1">
                        <h3 className="text-lg font-semibold">{step.title}</h3>
                        <p className="mt-2 max-w-md text-sm leading-7 text-[#EFF2FC]/55">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={150}>
              <Terminal />
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section
        id="projetos"
        className="relative overflow-hidden scroll-mt-20 bg-[#EFF2FC] py-24 text-[#1B1924] sm:py-32"
      >
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#1B2BEF]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          {/* Cabeçalho */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-10 bg-[#1B2BEF]" />
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1B2BEF]">
                  Nosso portfólio
                </span>
              </div>

              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Ideias que ganham vida.
                <span className="text-[#1B2BEF]"> Projetos que geram valor.</span>
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[#1B1924]/60 sm:text-lg">
                Conheça alguns projetos desenvolvidos pela RLD Code e veja
                como transformamos necessidades reais em experiências digitais.
              </p>
            </div>

            <span className="w-fit rounded-full border border-[#1B2BEF]/20 bg-white/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1B2BEF]">
              Projeto em destaque · 01
            </span>
          </div>

          {/* Projeto em destaque */}
          <article className="mt-16 grid overflow-hidden rounded-3xl border border-[#1B1924]/10 bg-white shadow-xl shadow-[#1B1924]/5 lg:grid-cols-2">
            {/* Prévia visual do site */}
            {/* Carrossel de imagens do projeto */}
            <BrowserFrame url="lojadaeliane.com.br">
              <ProjectCarousel />
            </BrowserFrame>

            {/* Informações do projeto */}
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#1B2BEF]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1B2BEF]">
                  E-commerce / Catálogo digital
                </span>
                <span className="text-xs text-[#1B1924]/40">01 / 01</span>
              </div>

              <h3 className="mt-7 text-3xl font-semibold tracking-tight sm:text-4xl">
                Loja da Eliane
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#1B1924]/65 sm:text-base">
                Uma vitrine digital desenvolvida para apresentar produtos,
                facilitar a navegação dos clientes e tornar o processo de
                pedidos mais prático por meio do WhatsApp.
              </p>

              <div className="mt-8">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B1924]/50">
                  Funcionalidades desenvolvidas
                </h4>

                <ul className="mt-5 space-y-3">
                  {[
                    "Catálogo digital de produtos",
                    "Filtros por categoria e marca",
                    "Carrinho de compras",
                    "Finalização de pedidos pelo WhatsApp",
                    "Painel administrativo para gerenciamento",
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-[#1B1924]/75">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1B2BEF]/10 text-[10px] font-bold text-[#1B2BEF]">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 border-t border-[#1B1924]/10 pt-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B1924]/40">
                  Desenvolvido por
                </p>
                <p className="mt-2 text-sm font-semibold text-[#1B2BEF]">
                  RLD Code — Soluções Digitais
                </p>
              </div>

              <a
                href="https://lojadaeliane.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#1B2BEF] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#3545FF] hover:shadow-lg hover:shadow-[#1B2BEF]/20"
              >
                Visitar projeto
                <span>↗</span>
              </a>
            </div>
          </article>

          {/* Chamada para novos projetos */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#1B2BEF]/15 bg-white/60 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="text-xl font-semibold sm:text-2xl">
                Seu projeto pode estar aqui.
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#1B1924]/55">
                Vamos transformar sua ideia em uma solução digital.
              </p>
            </div>

            <a
              href="#contato"
              className="shrink-0 rounded-full border border-[#1B2BEF]/30 px-6 py-3 text-sm font-semibold text-[#1B2BEF] transition hover:bg-[#1B2BEF] hover:text-white"
            >
              Iniciar um projeto ↗
            </a>
          </div>
        </div>
      </section>

      {/* DIVISOR FINAL */}
      



      {/* DEMONSTRAÇÃO INTERATIVA */}
      <section className="relative scroll-mt-20 bg-[#EFF2FC] text-[#1B1924]">
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#1B2BEF]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1B2BEF]">
                Sistema sob medida
              </span>
            </div>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Toque e veja como
              <span className="text-[#1B2BEF]"> um painel funciona.</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#1B1924]/60 sm:text-lg">
              Pedidos, estoque e relatório num lugar só, do jeito que a sua
              operação precisa. Mexa na demonstração ao lado: avance um
              pedido, ajuste o estoque e veja o relatório responder.
            </p>
          </div>
          <Reveal>
            <DemoPanel />
          </Reveal>
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES */}
      <section className="relative scroll-mt-20 bg-[#EFF2FC] py-24 text-[#1B1924] sm:py-32">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-7 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#1B2BEF]" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1B2BEF]">
                Perguntas frequentes
              </span>
              <span className="h-px w-10 bg-[#1B2BEF]" />
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Antes de chamar,
              <span className="text-[#1B2BEF]"> tire a dúvida.</span>
            </h2>
          </div>

          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className="relative overflow-hidden scroll-mt-20 bg-[#1B1924] py-24 sm:py-32"
      >
        <CodeRain />
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#1B2BEF]/20 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#1B2BEF]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-10 bg-[#5264FF]" />
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#8D9AFF]">
                  Entre em contato
                </span>
              </div>

              <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Vamos construir algo
                <span className="text-[#5264FF]"> extraordinário juntos.</span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-[#EFF2FC]/55 sm:text-lg">
                Tem uma ideia, um projeto ou um desafio tecnológico?
                Conte com a RLD Code para transformar suas necessidades
                em soluções digitais inteligentes.
              </p>

              <a
                href="https://wa.me/5592984924918?text=Ol%C3%A1%2C%20RLD%20Code!%20Gostaria%20de%20conversar%20sobre%20um%20projeto."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#1B2BEF] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#3545FF] hover:shadow-[0_0_35px_rgba(27,43,239,0.3)]"
              >
                Falar com a RLD Code
                <span>↗</span>
              </a>

            </div>

            {/* INFORMAÇÕES DE CONTATO */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-8 backdrop-blur-xl sm:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8D9AFF]">
                Canais de atendimento
              </span>

              <div className="mt-9 space-y-8">
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#5264FF]/20 bg-[#1B2BEF]/10 text-xl text-[#8190FF]">
                    ✉
                  </div>
                  <div>
                    <p className="text-sm text-white/45">E-mail comercial</p>
                    <a
                      href="mailto:rld.code25@gmail.com"
                      className="mt-2 block text-base font-medium text-white transition hover:text-[#8190FF]"
                    >
                      rld.code25@gmail.com
                    </a>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#5264FF]/20 bg-[#1B2BEF]/10 text-[#8190FF]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Instagram</p>
                    <a
                      href="https://www.instagram.com/rld_code"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-base font-medium text-white transition hover:text-[#8190FF]"
                    >
                      @rld_code
                    </a>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#5264FF]/20 bg-[#1B2BEF]/10 text-xl text-[#8190FF]">
                    ⌖
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Localização</p>
                    <p className="mt-2 text-base font-medium text-white">
                      Manaus – Amazonas, Brasil
                    </p>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#5264FF]/20 bg-[#1B2BEF]/10 text-xl text-[#8190FF]">
                    ↗
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Atendimento</p>
                    <p className="mt-2 text-base font-medium text-white">
                      Projetos e soluções sob medida
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 rounded-2xl border border-[#5264FF]/20 bg-[#1B2BEF]/10 p-5">
                <p className="text-sm font-semibold text-white">
                  Seu próximo projeto começa com uma conversa.
                </p>
                <p className="mt-2 text-xs leading-6 text-white/50">
                  Estamos prontos para entender seu negócio e encontrar
                  a solução tecnológica ideal.
                </p>
              </div>
            </div>
          </div>

          <Reveal className="mt-16">
            <QuoteForm />
          </Reveal>
        </div>
      </section>

      {/* RODAPÉ */}
      
      {/* RODAPÉ */}
      <footer className="relative overflow-hidden border-t border-[#1B1924]/10 bg-[#EFF2FC] text-[#1B1924]">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#1B2BEF]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

            {/* IDENTIDADE */}
            <div className="lg:col-span-1">
              <a href="#inicio" className="inline-flex items-center">
                <Image
                  src="/brand/logo-rld-main-azul.svg"
                  alt="RLD Code — Soluções Digitais"
                  width={190}
                  height={60}
                  className="h-auto w-[155px]"
                />
              </a>

              <p className="mt-6 max-w-xs text-sm leading-7 text-[#1B1924]/60">
                Desenvolvemos a tecnologia que escala o seu negócio.
                Soluções digitais inteligentes para empresas que querem evoluir.
              </p>

              <p className="mt-5 text-xs font-semibold text-[#1B2BEF]">
                Manaus – Amazonas, Brasil
              </p>
            </div>

            {/* NAVEGAÇÃO */}
            <div>
              <h3 className="text-sm font-bold text-[#1B1924]">
                Navegação
              </h3>

              <ul className="mt-6 space-y-4">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-[#1B1924]/60 transition hover:text-[#1B2BEF]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* SERVIÇOS */}
            <div>
              <h3 className="text-sm font-bold text-[#1B1924]">
                Nossas soluções
              </h3>

              <ul className="mt-6 space-y-4">
                {services.map((service) => (
                  <li key={service.number}>
                    <a
                      href="#solucoes"
                      className="text-sm text-[#1B1924]/60 transition hover:text-[#1B2BEF]"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTATO */}
            <div>
              <h3 className="text-sm font-bold text-[#1B1924]">
                Vamos conversar?
              </h3>

              <p className="mt-6 text-sm leading-7 text-[#1B1924]/60">
                Tem um projeto em mente? Entre em contato com nossa equipe.
              </p>

              <a
                href="mailto:rld.code25@gmail.com"
                className="mt-5 block break-all text-sm font-medium text-[#1B2BEF] transition hover:text-[#3545FF]"
              >
                rld.code25@gmail.com
              </a>

              <a
                href="https://wa.me/5592984924918"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1B1924] transition hover:text-[#1B2BEF]"
              >
                WhatsApp
                <span className="text-[#1B2BEF]">↗</span>
              </a>

              <a
                href="https://www.instagram.com/rld_code"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#1B1924] transition hover:text-[#1B2BEF]"
              >
                Instagram @rld_code
                <span className="text-[#1B2BEF]">↗</span>
              </a>
            </div>
          </div>

          {/* LINHA INFERIOR */}
          <div className="mt-16 flex flex-col gap-4 border-t border-[#1B1924]/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#1B1924]/45">
              © <CurrentYear /> RLD Code. Todos os direitos reservados.
            </p>

            <a
              href="#inicio"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B1924]/55 transition hover:text-[#1B2BEF]"
            >
              Voltar ao topo
              <span className="text-[#1B2BEF]">↑</span>
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppFloat />
    </main>
  );
}
