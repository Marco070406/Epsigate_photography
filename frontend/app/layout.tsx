import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Outfit } from "next/font/google";
import "./globals.css";
import ThemeProvider, { themeInitScript } from "./components/ThemeProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Loaded for devices without Century Gothic (see --font-main in globals.css)
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Epsigate Photography - Studio de photographie professionnelle",
    template: "%s | Epsigate Photography",
  },
  description:
    "Epsigate Photography est un studio haut de gamme spécialisé en photographie de mariage, mode, portrait, événementiel et commercial. Excellence visuelle et créativité à votre service.",
  keywords: [
    "photographie",
    "studio photo",
    "photographe professionnel",
    "mariage",
    "mode",
    "portrait",
    "Epsigate",
  ],
  openGraph: {
    title: "Epsigate Photography",
    description:
      "Studio de photographie professionnelle - Excellence visuelle & créativité",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${outfit.variable} antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <Header />
          <main className="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
