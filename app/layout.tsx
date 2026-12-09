import type { Metadata } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/site-config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { ScrollExperience } from "@/components/ScrollExperience";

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
  title: {
    default: `${COMPANY.name} | 2BHK, 3BHK, 4BHK Apartments & Villas in ${COMPANY.cityState}`,
    template: `%s | ${COMPANY.name}`,
  },
  description: `RERA-registered residential builder crafting 2BHK, 3BHK & 4BHK apartments and luxury villas across ${COMPANY.serviceArea}. Book a site visit or request floor plans today.`,
  keywords: [
    "2BHK apartments",
    "3BHK apartments",
    "4BHK apartments",
    "luxury villas",
    "residential builder",
    "gated community villas",
    COMPANY.cityState,
    COMPANY.name,
  ],
  openGraph: {
    title: `${COMPANY.name} — 2BHK, 3BHK & 4BHK Apartments and Luxury Villas`,
    description: `Trusted residential builder in ${COMPANY.cityState}. Explore 2BHK, 3BHK, 4BHK apartments and villas and book a site visit.`,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-charcoal-900 antialiased">
        <ScrollExperience />
        <Navbar />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
