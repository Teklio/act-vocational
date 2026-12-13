import type { Metadata } from "next";
import { Poppins, Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyContact from "@/components/StickyContact";
import { site } from "@/data/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const malayalam = Noto_Sans_Malayalam({
  variable: "--font-malayalam",
  subsets: ["malayalam", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Edathanattukara, Palakkad`,
    template: `%s | ${site.shortName}`,
  },
  description:
    "ACT Vocational Rehabilitation Training Centre, run by Abhayam Charitable Trust in Edathanattukara, Palakkad, trains and supports differently abled people with vocational skills, dignity and care.",
  keywords: [
    "ACT Vocational Rehabilitation Training Centre",
    "Abhayam Charitable Trust",
    "Edathanattukara",
    "Palakkad",
    "differently abled",
    "charity Kerala",
  ],
  openGraph: {
    title: site.name,
    description: "Skills, dignity and care for differently abled people in Palakkad, Kerala.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${malayalam.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyContact />
      </body>
    </html>
  );
}
