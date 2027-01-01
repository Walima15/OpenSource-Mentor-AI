import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";

import { Banners } from "@/components/Banners";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });
const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "OSMA — Open Source Mentor",
  description:
    "A local-first mentor that helps developers, starting in Zambia and across Africa, contribute to Bitcoin and Lightning open source.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} flex min-h-screen flex-col font-sans text-ink antialiased`}>
        <LocaleProvider>
          <Nav />
          <Banners />
          <div className="flex-1">{children}</div>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
