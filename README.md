<p align="center">
  <img src="public/brand/logo-rld-main-azul.svg" alt="RLD Code — Soluções Digitais" width="280" />
</p>

<h1 align="center">RLD Code — Site Institucional</h1>

<p align="center">
  <strong>Desenvolvemos a tecnologia que escala o seu negócio.</strong>
</p>

Site institucional oficial da **RLD Code**, empresa de tecnologia de Manaus (AM) dedicada ao desenvolvimento de soluções digitais práticas, inteligentes e alinhadas às necessidades de cada cliente.

A página apresenta a empresa, suas soluções e seu portfólio, com canais diretos de contato por WhatsApp e e-mail para novos projetos.

## Sobre a RLD Code

A RLD Code atua de forma estratégica e consultiva, transformando desafios empresariais em ferramentas digitais que simplificam processos, otimizam operações e apoiam o crescimento de cada negócio.

- **Missão:** desenvolver soluções digitais que traduzem os desafios do cliente em ferramentas práticas, inteligentes e escaláveis.
- **Visão:** tornar-se referência nacional em desenvolvimento sob medida, reconhecida pela eficiência, proximidade com o cliente e inovação constante.
- **Valores:** compromisso, transparência, inovação, respeito e agilidade.

## O que o site apresenta

- **Início** — apresentação da empresa e chamada para conhecer as soluções e os projetos.
- **Sobre nós** — missão, visão e valores da RLD Code.
- **Soluções** — serviços oferecidos, com descrição e áreas de atuação de cada um.
- **Projetos** — portfólio com projeto em destaque e carrossel de imagens.
- **Contato** — canais de atendimento com chamada direta para o WhatsApp e e-mail comercial.

## Soluções oferecidas

| Área | Solução |
| --- | --- |
| Presença digital | Sites e landing pages — sites institucionais, landing pages e catálogos digitais |
| Desenvolvimento | Sistemas personalizados — sistemas web, painéis administrativos e gestão empresarial |
| Mobilidade | Aplicativos Android — experiência mobile e integrações |
| Conectividade | Integrações e APIs — APIs, ERPs e integração de plataformas |
| Produtividade | Automação de processos — fluxos automatizados e processos digitais |
| Estratégia tecnológica | Consultoria e suporte em TI — consultoria, suporte técnico e orientação estratégica |

## Projeto em destaque

### Loja da Eliane

Vitrine digital desenvolvida para apresentar produtos, facilitar a navegação dos clientes e tornar o processo de pedidos mais prático por meio do WhatsApp.

Funcionalidades desenvolvidas:

- Catálogo digital de produtos
- Filtros por categoria e marca
- Carrinho de compras
- Finalização de pedidos pelo WhatsApp
- Painel administrativo para gerenciamento

🔗 [Visitar o projeto](https://site-aninha-sandy.vercel.app/)

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [ESLint](https://eslint.org)
- Fonte [Montserrat](https://fonts.google.com/specimen/Montserrat), via `next/font`

O site também conta com metadados de SEO e compartilhamento (Open Graph e Twitter Card) configurados em `src/app/layout.tsx`.

## Estrutura do projeto

```text
rld-code-institucional/
├── public/
│   ├── brand/              # Logos e ícones da RLD Code (versões azul, branco, preto e cinza)
│   └── projects/           # Imagens dos projetos do portfólio
├── src/
│   └── app/
│       ├── components/
│       │   └── ProjectCarousel.tsx   # Carrossel de imagens do projeto em destaque
│       ├── favicon.ico
│       ├── globals.css     # Estilos globais
│       ├── layout.tsx      # Layout raiz, fonte e metadados de SEO
│       └── page.tsx        # Página institucional (todas as seções)
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org) instalado.

```bash
# Instalar as dependências
npm install

# Rodar o servidor de desenvolvimento
npm run dev
```

Depois, abra [http://localhost:3000](http://localhost:3000) no navegador. A página atualiza automaticamente conforme os arquivos são editados.

Outros comandos disponíveis:

```bash
npm run build   # Gera a versão de produção
npm run start   # Roda a versão de produção gerada
npm run lint    # Verifica o código com o ESLint
```

## Deploy

O site é publicado na [Vercel](https://vercel.com), importando este repositório do GitHub. A Vercel detecta o Next.js automaticamente, sem configuração adicional, e cada push na branch `main` gera um novo deploy.

## Contato

- **WhatsApp:** [Falar com a RLD Code](https://wa.me/5592984924918?text=Ol%C3%A1%2C%20RLD%20Code!%20Gostaria%20de%20conversar%20sobre%20um%20projeto.)
- **E-mail comercial:** rld.code25@gmail.com
- **Localização:** Manaus – Amazonas, Brasil

---

<p align="center">
  © RLD Code — Soluções Digitais. Todos os direitos reservados.
</p>
