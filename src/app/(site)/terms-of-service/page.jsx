import LegalPage from "@/app/pages/LegalPage";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description: `Read the terms that apply when you access and use the ${siteData.brand} website.`,
  path: "/terms-of-service",
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Terms of Service", path: "/terms-of-service" },
]);

const sections = [
  {
    heading: "Acceptance and website use",
    paragraphs: [
      `These terms apply to your access to and use of the ${siteData.brand} website. By using the site, you agree to these terms. If you do not agree, please do not use the site.`,
      "You may use the site for lawful purposes only. Do not misuse it, interfere with its operation or security, attempt unauthorized access, or use it to transmit unlawful, harmful, or infringing material.",
    ],
  },
  {
    heading: "Website information and enquiries",
    paragraphs: [
      "The website describes our services and is provided for general information. Content may change and is not a binding offer, project proposal, or guarantee of availability or results.",
      "Submitting an enquiry does not create a client relationship or require either party to proceed with a project. Any project scope, fees, schedule, deliverables, support, and payment terms will be agreed separately in writing before work begins.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "Unless stated otherwise, the website and its original text, visual design, branding, and other materials belong to or are used with permission by us and are protected by applicable intellectual property laws.",
      "You may view and use the site for personal or internal business reference. You may not reproduce, distribute, modify, or commercially exploit its content without our prior written permission, except where applicable law allows.",
      "Ownership and permitted use of materials created for a client project are governed by the separate written agreement for that project.",
    ],
  },
  {
    heading: "Third-party services and links",
    paragraphs: [
      "The site may link to or use third-party services, including hCaptcha, Web3Forms, analytics, and messaging platforms. Those services are provided by others and are subject to their own terms and policies. We are not responsible for third-party content, availability, or practices.",
    ],
  },
  {
    heading: "Availability and disclaimers",
    paragraphs: [
      "We aim to keep the website useful and available, but we do not promise uninterrupted, error-free, or secure access. The site and its content are provided on an \"as available\" basis to the extent permitted by law.",
      "To the extent permitted by applicable law, we disclaim implied warranties relating to the website and do not guarantee that its information is complete, current, or suitable for a particular purpose.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the extent permitted by applicable law, we will not be liable for indirect, incidental, special, or consequential loss arising from your use of, or inability to use, this website. Nothing in these terms limits liability that cannot lawfully be limited or excluded.",
    ],
  },
  {
    heading: "Changes, governing law, and contact",
    paragraphs: [
      "We may update these terms by posting a revised version on this page. Your continued use of the site after an update means the revised terms apply to your subsequent use.",
      "These terms are governed by the laws of India, without limiting any mandatory consumer protections that apply to you. Courts with jurisdiction in Indore, Madhya Pradesh, India will have jurisdiction, subject to applicable law.",
      `Questions about these terms can be sent to ${siteData.email}.`,
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <LegalPage
        eyebrow="TERMS OF SERVICE"
        title="A clear foundation for using our site."
        description={`These terms explain the basic rules for using the ${siteData.brand} website. Project work is covered by a separate written agreement.`}
        sections={sections}
      />
    </>
  );
}
