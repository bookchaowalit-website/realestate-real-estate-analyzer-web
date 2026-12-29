import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Sans_Thai, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { socialCard } from "../lib/social-card";

// The font variable sits on <html>: the Dashboard shell tokens live on :root and read it from there.
// Blueprint look (DESIGN.md): Space Grotesk for words, JetBrains Mono for the figures.
const spaceGrotesk = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });
// Thai glyphs (the baht sign and the Thai words) come from a self-hosted Noto Sans Thai, not a system fallback.
const notoThai = Noto_Sans_Thai({ variable: "--font-thai", subsets: ["thai", "latin"], display: "swap" });

const SOCIAL_CARD = socialCard("https://real-estate.bookchaowalit.com");

export const metadata: Metadata = {
  title: "Rental Yield | Bookchaowalit",
  description: "Compare gross rental yield and payback for four sample Bangkok listings, and move the down payment. Synthetic data, not advice.",
  openGraph: { type: "website", url: "/", title: "Rental Yield | Bookchaowalit", description: "Compare gross rental yield and payback for four sample Bangkok listings, and move the down payment. Synthetic data, not advice.", ...SOCIAL_CARD.openGraph },
  twitter: SOCIAL_CARD.twitter,
  metadataBase: new URL("https://real-estate.bookchaowalit.com"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoThai.variable}`}>
      <body>{children}</body>
    </html>
  );
}
