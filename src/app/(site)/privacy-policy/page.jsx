import LegalPage from "@/app/pages/LegalPage";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Learn how ${siteData.brand} collects, uses, and protects information when you visit our website or contact us.`,
  path: "/privacy-policy",
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy-policy" },
]);

const sections = [
  {
    heading: "Who we are and what this policy covers",
    paragraphs: [
      `${siteData.brand} ("we", "us", or "our") operates this website. This policy explains how we handle information when you browse the site, contact us, or submit a project enquiry.`,
      "It applies to this website and the enquiry process described here. If we enter into a separate agreement with you for a project, that agreement may include additional terms about information handled while delivering the work.",
    ],
  },
  {
    heading: "Information you provide",
    paragraphs: [
      "When you send a project enquiry, we receive the details you choose to provide so we can respond and assess your request.",
    ],
    items: [
      "Name and email address (required to submit the enquiry).",
      "Phone number, project type, approximate budget, timeline, and project details (some are optional).",
      "Any information you include in other messages you send us.",
    ],
  },
  {
    heading: "Information collected through the website",
    paragraphs: [
      "Our website uses Vercel Analytics to understand site usage and improve the experience. The hosting and analytics services may process technical information such as page visits, browser or device characteristics, and network information as part of delivering and measuring the site.",
      "The contact form loads hCaptcha to help prevent automated or abusive submissions. hCaptcha may process device and interaction information under its own privacy terms. If you follow an external link, such as WhatsApp, that service handles your activity under its own policy.",
    ],
  },
  {
    heading: "How we use information",
    paragraphs: ["We use information to:"],
    items: [
      "Reply to enquiries and discuss potential projects.",
      "Operate, secure, and improve this website and its forms.",
      "Prevent spam, fraud, and misuse of our services.",
      "Meet legal obligations and protect our rights.",
    ],
  },
  {
    heading: "Service providers and sharing",
    paragraphs: [
      "We do not sell your personal information. We share it only as needed with service providers that support this website and enquiry process, including our hosting/analytics provider, hCaptcha, and the form delivery provider Web3Forms. These providers process information under their own terms and privacy practices.",
      "We may also disclose information where required by law, to protect people or our legal rights, or as part of a business transfer. We do not control the privacy practices of external sites you choose to visit.",
    ],
  },
  {
    heading: "Retention and security",
    paragraphs: [
      "We keep enquiry information for as long as reasonably needed to respond, manage a potential or active business relationship, maintain appropriate records, and meet legal requirements. Retention periods may vary with the nature of the enquiry and our obligations.",
      "We use reasonable measures to protect information, but no internet transmission or storage method can be guaranteed completely secure.",
    ],
  },
  {
    heading: "Your choices and privacy requests",
    paragraphs: [
      "Depending on where you live, you may have rights to request access to, correction of, or deletion of your personal information, or to object to or restrict certain processing. You can also choose not to provide optional information, though this may limit how we can respond.",
      `To ask a question or make a privacy request, email ${siteData.email}. We may need to verify your identity before responding. You may also have the right to contact your local data protection authority.`,
    ],
  },
  {
    heading: "Changes and contact",
    paragraphs: [
      "We may update this policy when our practices or obligations change. The latest version will be posted on this page with its updated date.",
      `For privacy questions, contact ${siteData.brand} at ${siteData.email}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <LegalPage
        eyebrow="PRIVACY POLICY"
        title="Your information deserves thoughtful care."
        description={`A clear overview of the information ${siteData.brand} handles when you use our website or get in touch.`}
        sections={sections}
      />
    </>
  );
}
