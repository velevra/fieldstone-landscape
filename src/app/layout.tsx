import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import ConceptBar from "@/components/ConceptBar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Fieldstone Landscape Co. | Landscape design & garden care",
    template: "%s | Fieldstone Landscape Co.",
  },
  description:
    "Concept website by Velevra for a fictional landscaping company: landscape design, stonework, planting and garden care.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} antialiased`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <ConceptBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
