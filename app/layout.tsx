import type { Metadata } from "next";
import {
  Albert_Sans,
  Barlow_Condensed,
  Instrument_Serif,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-albert-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunflora Group — Architectural Construction & Turnkey Infrastructure",
  description:
    "Sunflora Group delivers architectural residences, commercial landmarks, and structural engineering with precision execution and turnkey reliability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${instrumentSerif.variable} ${barlowCondensed.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-concrete-50 text-charcoal-950 antialiased selection:bg-charcoal-950 selection:text-concrete-50">
        {children}
      </body>
    </html>
  );
}
