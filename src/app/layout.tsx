import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";
import BackToTop from "@/components/ui/BackToTop";
import { siteData } from "@/data/siteData";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteData.siteUrl),
  alternates: { canonical: "/" },
  verification: {
    google: "3Cx1RB_eee-ze1f3ES72bJ12Mf0do-gZ2yDZwB3XKgk",
  },
  icons: { icon: "/assets/logo/batchcode-favicon.ico" },
  title: {
    default: `${siteData.brand} | Web & Software Development`,
    template: `%s | ${siteData.brand}`,
  },
  description:
    "BatchCode Technologies designs and builds high-performance websites, e-commerce stores and custom software for growing businesses.",
  keywords: [
    "web development",
    "software development",
    "custom web applications",
    "e-commerce development",
    "website design",
    "technology company India",
  ],
  openGraph: {
    title: siteData.brand,
    description:
      "Websites, e-commerce and custom software engineered for growing businesses.",
    type: "website",
    locale: "en_IN",
    siteName: siteData.brand,
  },
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteData.brand,
  url: siteData.siteUrl,
  email: siteData.email,
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Indore",
    addressCountry: "IN",
  },
  serviceType: [
    "Website design",
    "Web development",
    "Software development",
    "E-commerce development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <ScrollEffects />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
