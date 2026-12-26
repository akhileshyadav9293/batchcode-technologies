import { Manrope, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";
import BackToTop from "@/components/ui/BackToTop";
import JsonLd from "@/components/seo/JsonLd";
import { getRootStructuredData } from "@/lib/seo";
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

export const metadata = {
  metadataBase: new URL(siteData.siteUrl),
  alternates: { canonical: "/" },
  verification: {
    google: "3Cx1RB_eee-ze1f3ES72bJ12Mf0do-gZ2yDZwB3XKgk",
  },
  icons: { icon: "/assets/logo/updated-brand/favicon.svg" },
  title: {
    default: `${siteData.brand} | Web Development Company in Indore`,
    template: `%s | ${siteData.brand}`,
  },
  description:
    "Web development company in Indore, India offering website development services, React.js frontend, e-commerce stores and custom web applications.",
  keywords: [
    "Web Development Company in Indore",
    "Website Development Services",
    "React.js Development",
    "E-commerce Website Development",
    "Custom Web Application Development",
    "Frontend Development Services",
    "SaaS Software Development",
    "App Development",
  ],
  openGraph: {
    title: `${siteData.brand} | Web Development Company in Indore`,
    description:
      "Website development services, React.js frontend, e-commerce stores and custom web applications from Indore, India.",
    url: siteData.siteUrl,
    type: "website",
    locale: "en_IN",
    siteName: siteData.brand,
    images: [
      {
        url: "/assets/logo/batchcode-app-icon-1024.png",
        width: 1024,
        height: 1024,
        alt: `${siteData.brand} emblem`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${siteData.brand} | Web Development Company in Indore`,
    description:
      "Website development services, React.js frontend, e-commerce stores and custom web applications from Indore, India.",
    images: ["/assets/logo/batchcode-app-icon-1024.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-T49WXC39"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
          }}
        />
      </head>
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T49WXC39"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <JsonLd data={getRootStructuredData()} />
        <ScrollEffects />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
