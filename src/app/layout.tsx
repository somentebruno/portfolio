import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bruno Lucas | Engenheiro de Computação & Desenvolvedor Full-Stack",
  description:
    "Bruno Lucas, engenheiro de Computação pela UFMT focado em aplicações web escaláveis, arquiteturas SaaS multi-tenant e plataformas de saúde digital.",
  keywords: [
    "Bruno Lucas",
    "Desenvolvedor Full-Stack",
    "Next.js",
    "Laravel",
    "TypeScript",
    "SaaS",
    "Saúde Digital",
  ],
};

export const viewport: Viewport = {
  themeColor: "#030014",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${inter.variable} ${outfit.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="grain min-h-dvh bg-background font-sans text-foreground antialiased">
        {children}
        <Toaster position="bottom-right" richColors theme="dark" />
      </body>
    </html>
  );
}
