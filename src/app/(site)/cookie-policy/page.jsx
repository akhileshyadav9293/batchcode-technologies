import LegalPage from "@/app/pages/LegalPage";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Cookie Policy",
  description: `Understand how cookies and similar technologies may be used on the ${siteData.brand} website.`,
  path: "/cookie-policy",
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Cookie Policy", path: "/cookie-policy" },
]);

const sections = [
  {
    heading: "What cookies and similar technologies are",
    paragraphs: [
      "Cookies are small text files stored by a website in your browser. Similar technologies can store or access limited information on your device. They can support core site functions, security, preferences, or analytics.",
    ],
  },
  {
    heading: "How this website uses them",
    paragraphs: [
      "We do not currently use first-party advertising or marketing cookies on this website. The site includes Vercel Analytics to measure usage and hCaptcha on the contact form to help prevent automated submissions. These providers may use cookies or similar technologies, or process technical information, to provide their services.",
      "The hCaptcha service is loaded when the contact form is used. External services such as WhatsApp are opened only if you choose to follow their links. Their technologies and privacy practices are controlled by those providers.",
    ],
  },
  {
    heading: "Managing cookies",
    paragraphs: [
      "Most browsers let you review, block, or delete cookies through their settings. Blocking all cookies or similar storage may affect how third-party features such as hCaptcha work. The exact controls depend on your browser and device.",
      "Where a third-party service provides its own privacy or cookie controls, consult that provider directly for details about its technologies and available choices.",
    ],
  },
  {
    heading: "Changes and contact",
    paragraphs: [
      "We may revise this policy if the technologies used on the site change or if our obligations change. The current version and its update date will be available on this page.",
      `For questions about this policy, contact ${siteData.brand} at ${siteData.email}.`,
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <LegalPage
        eyebrow="COOKIE POLICY"
        title="A more transparent browsing experience."
        description="See what cookies and similar technologies may be used on our website, and how you can manage them."
        sections={sections}
      />
    </>
  );
}
