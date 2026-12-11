import type { Metadata } from "next";
import { Geist, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { socialCard } from "../lib/social-card";

// The font variable sits on <html>: the Dashboard shell tokens live on :root and read it from there.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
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
    <html lang="en" className={`${geistSans.variable} ${notoThai.variable}`}>
      <body>{children}</body>
    </html>
  );
}
