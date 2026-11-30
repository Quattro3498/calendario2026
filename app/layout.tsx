import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Mountains_of_Christmas } from "next/font/google";
import Neve from "@/components/Neve";
import "./globals.css";

const fontTitoli = Mountains_of_Christmas({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mountains",
  display: "swap",
});

const fontTesti = Cormorant_Garamond({
  weight: ["500", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Calendario dell'Avvento 2026",
  description: "Un regalino al giorno, fino a Natale.",
  // è un regalo privato: niente indicizzazione nei motori di ricerca
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f2a1d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${fontTitoli.variable} ${fontTesti.variable}`}>
      <body>
        <Neve />
        {children}
      </body>
    </html>
  );
}
