// app/layout.tsx
import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import LuxuryHeader from "./components/LuxuryHeader";
import LuxuryFooter from "./components/LuxuryFooter";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raas Royal Creation | High-End Indian Bridal & Couture",
  description: "A sanctuary of high-end Indian bridal and traditional couture, curated by Rekha & Sangeeta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-[#120204] text-[#FBF9F5] font-sans antialiased selection:bg-[#D4AF37] selection:text-[#120204]">
        <LuxuryHeader />
        <main className="min-h-screen">{children}</main>
        <LuxuryFooter />
      </body>
    </html>
  );
}