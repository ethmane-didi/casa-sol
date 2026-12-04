import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { site } from "@/lib/site";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingProvider } from "@/components/booking/BookingProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Mallorca boutique hotel",
    "luxury hotel Mallorca",
    "Mediterranean retreat",
    "Valldemossa",
    "Balearic Islands",
    "slow living",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
  colorScheme: "light",
};

/**
 * Runs before first paint: flags that JS is available so below-the-fold
 * content can start in its pre-reveal state without a flash (see globals.css).
 */
const jsFlag = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body id="top" className="bg-ivory text-charcoal">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 bg-charcoal px-5 py-3 text-small text-ivory transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <BookingProvider>
            <Navbar />
            {children}
            <Footer />
          </BookingProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
