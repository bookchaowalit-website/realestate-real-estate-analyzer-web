import { preload } from "react-dom";
import "./fonts.css";

// The font files are in public/fonts, their CSS in fonts.css. The classes set the --font-* variables.
// The font variable sits on <html>: the Dashboard shell tokens live on :root and read it from there.
// Blueprint look (DESIGN.md): Space Grotesk for words, JetBrains Mono for the figures.
export const spaceGrotesk = {
  variable: "ff-space",
  preload: ["/fonts/space-grotesk-latin.a0d054c4.woff2"],
};

export const jetbrainsMono = {
  variable: "ff-mono",
  preload: ["/fonts/jetbrains-mono-latin.1e06740a.woff2"],
};

// Thai glyphs (the baht sign and the Thai words) come from a self-hosted Noto Sans Thai, not a system fallback.
export const notoThai = {
  variable: "ff-thai",
  preload: [
    "/fonts/noto-sans-thai-latin.65739977.woff2",
    "/fonts/noto-sans-thai-thai.0558c764.woff2",
  ],
};

/** Asks for the main files before the CSS is read. Call it in the layout with the fonts the page uses. */
export function preloadFonts(...fonts: { readonly preload: readonly string[] }[]) {
  for (const href of fonts.flatMap((font) => font.preload)) {
    preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
}
