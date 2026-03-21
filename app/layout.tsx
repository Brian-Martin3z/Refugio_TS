import type { Metadata } from "next";
import { Playfair_Display, Nunito } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Huellitas Felices",
  description: "Refugio de animales - Adopta y dona",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${playfair.variable} ${nunito.variable} min-h-screen bg-[var(--cream)] font-body text-[var(--charcoal)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
