import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "AG47 | Websites, Aplicações e Software à Medida em Lisboa",
  description:
    "Criação de websites, landing pages, aplicações web, SaaS e software à medida para empresas em Lisboa e Portugal. Consulte serviços, preços iniciais e peça orçamento.",
  metadataBase: new URL("https://www.ag47.pt"),
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Agência 47",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Agência 47 | Websites, SaaS & Marketing Digital",
    description:
      "Websites, SaaS, Social Media e Tráfego Pago. Experiência imersiva 3D que reflete a essência da tua marca.",
    url: "https://www.ag47.pt",
    siteName: "Agência 47",
    locale: "pt_PT",
    type: "website",
    images: [
      {
        url: "https://www.ag47.pt/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Agência 47 — Experiência Digital Imersiva",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agência 47 | Websites, SaaS & Marketing Digital",
    description:
      "Catapultamos o teu negócio para o próximo nível com websites, SaaS e marketing de performance.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  keywords: [
    "agência digital",
    "agência 47",
    "ag47",
    "ag47.pt",
    "Agencia 47 Portugal",
    "Agencia Digital Portugal",
    "Agencia de Marketing Digital",
    "Agencia de Marketing Digital Portugal",
    "websites Portugal",
    "SaaS",
    "marketing digital",
    "tráfego pago",
    "social media",
    "desenvolvimento web",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/favicon.ico",
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.ag47.pt/#organization',
  name: 'Agência 47',
  alternateName: 'AG47',
  url: 'https://www.ag47.pt',
  logo: 'https://www.ag47.pt/favicon.ico',
  description:
    'Desenvolvimento de websites, landing pages, aplicações web, SaaS, software à medida e automação para negócios em Lisboa e Portugal.',
  areaServed: [{ '@type': 'City', name: 'Lisboa' }, { '@type': 'Country', name: 'Portugal' }],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'PT',
  },
}

import { ThemeProvider } from "@/context/ThemeContext";
import { SupportChatboxWrapper } from "@/components/ui/SupportChatboxWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-PT"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-black">
        <ThemeProvider>
          {children}
          <SupportChatboxWrapper />
        </ThemeProvider>
      </body>
    </html>
  )
}
