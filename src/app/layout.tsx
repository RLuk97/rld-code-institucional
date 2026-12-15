
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Domínio oficial do site. Ao registrar um domínio próprio,
  // basta definir NEXT_PUBLIC_SITE_URL na Vercel (ou trocar o endereço abaixo).
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://rld-code-institucional-phi.vercel.app"
  ),

  title: {
    default: "RLD Code | Soluções Digitais e Desenvolvimento de Sistemas",
    template: "%s | RLD Code",
  },

  description:
    "A RLD Code desenvolve sites profissionais, sistemas personalizados, aplicativos e automações para empresas que buscam inovação e crescimento.",

  applicationName: "RLD Code",

  keywords: [
    "RLD Code",
    "desenvolvimento de sites",
    "criação de sites profissionais",
    "desenvolvimento de sistemas",
    "sistemas personalizados",
    "aplicativos",
    "automação de processos",
    "soluções digitais",
    "empresa de tecnologia em Manaus",
    "desenvolvimento de software em Manaus",
  ],

  authors: [{ name: "RLD Code" }],
  creator: "RLD Code",
  publisher: "RLD Code",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "RLD Code",
    title: "RLD Code | Desenvolvemos a tecnologia que escala o seu negócio",
    description:
      "Sites, sistemas, aplicativos e automações desenvolvidos para impulsionar empresas.",
    images: [
      {
        url: "/brand/og-rld-code.png",
        width: 1200,
        height: 630,
        alt: "RLD Code — Soluções Digitais",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "RLD Code | Soluções Digitais",
    description:
      "Desenvolvemos a tecnologia que escala o seu negócio.",
    images: ["/brand/og-rld-code.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
