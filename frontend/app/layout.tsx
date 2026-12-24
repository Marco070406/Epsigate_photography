import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Outfit } from "next/font/google";
import "./globals.css";
import ThemeProvider, { themeInitScript } from "./components/ThemeProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { SITE_URL } from "@/lib/seo";
import { siteSettings, siteTexts } from "@/lib/server/site-content";

/** Longest time, in seconds, a page can stay behind the database (see site-content.ts). */
export const revalidate = 60;

// Loaded for devices without Century Gothic (see --font-main in globals.css)
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Photographe à Lomé, Togo | Epsigate Photography",
    template: "%s | Epsigate Photography",
  },
  description:
    "Studio de photographie à Lomé, Togo : mariage, portrait, événements, mode et publicité. Découvrez mon univers visuel, où chaque image est une histoire à raconter.",
  keywords: [
    "photographie",
    "studio photo",
    "photographe professionnel",
    "mariage",
    "mode",
    "portrait",
    "Epsigate",
  ],
  // Shared links: image in opengraph-image.png, title and description of each page
  openGraph: { type: "website", siteName: "Epsigate Photography", locale: "fr_FR" },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [settings, texts] = await Promise.all([siteSettings(), siteTexts()]);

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
          <Footer settings={settings} facebookUrl={texts.facebookUrl} instagramUrl={texts.instagramUrl} />
        </ThemeProvider>
      </body>
    </html>
  );
}
