import type { Metadata } from "next";
import { spaceGrotesk, jetbrainsMono, notoThai, preloadFonts } from "./fonts";
import "./globals.css";
import { socialCard } from "../lib/social-card";

const SOCIAL_CARD = socialCard("https://real-estate.bookchaowalit.com");

export const metadata: Metadata = {
  title: "Rental Yield | Bookchaowalit",
  description: "Compare gross rental yield and payback for four sample Bangkok listings, and move the down payment. Synthetic data, not advice.",
  openGraph: { type: "website", url: "/", title: "Rental Yield | Bookchaowalit", description: "Compare gross rental yield and payback for four sample Bangkok listings, and move the down payment. Synthetic data, not advice.", ...SOCIAL_CARD.openGraph },
  twitter: SOCIAL_CARD.twitter,
  metadataBase: new URL("https://real-estate.bookchaowalit.com"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  preloadFonts(spaceGrotesk, jetbrainsMono, notoThai);
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoThai.variable}`}>
      <body>{children}</body>
    </html>
  );
}
