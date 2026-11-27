import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Manrope, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { ClipPaths } from "@/components/art/ClipPaths";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { TransitionProvider } from "@/components/providers/TransitionProvider";
import { Preloader } from "@/components/providers/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RestaurantJsonLd } from "@/components/seo/RestaurantJsonLd";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  variable: "--font-pinyon",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.descriptor} | ${site.tagline}`,
    template: `%s | ${site.name} — ${site.descriptor}`,
  },
  description: site.description,
  keywords: [
    "Indian restaurant",
    "luxury Indian dining",
    "The Sial Kitchen",
    "contemporary Indian cuisine",
    "tandoor",
    "Hyderabadi biryani",
    "private dining",
  ],
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: `${site.name} — ${site.descriptor}`,
    title: `${site.name} — ${site.descriptor} | ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.descriptor}`,
    description: site.description,
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#A31632",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${cormorant.variable} ${manrope.variable} ${pinyon.variable}`}
    >
      <body>
        <RestaurantJsonLd />
        <ClipPaths />
        <div className="grain" aria-hidden="true" />
        <SmoothScroll />
        <Preloader />
        <TransitionProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
