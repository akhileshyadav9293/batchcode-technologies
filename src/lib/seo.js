import { services, siteData } from "@/data/siteData";

const DEFAULT_OG_IMAGE = {
  url: "/assets/logo/batchcode-app-icon-1024.png",
  width: 1024,
  height: 1024,
  alt: `${siteData.brand} emblem`,
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteData.siteUrl).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
}) {
  const fullTitle =
    absoluteTitle || title.includes(siteData.brand)
      ? title
      : `${title} | ${siteData.brand}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteData.brand,
      locale: "en_IN",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function getRootStructuredData() {
  const configuredSameAs = Object.values(siteData.socialLinks || {}).filter(
    (url) => typeof url === "string" && /^https?:\/\//i.test(url.trim()),
  );

  const organizationId = absoluteUrl("/#organization");
  const businessId = absoluteUrl("/#professional-service");
  const websiteId = absoluteUrl("/#website");
  const logoUrl = absoluteUrl("/assets/logo/batchcode-app-icon-1024.png");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteData.brand,
        url: absoluteUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
          width: 1024,
          height: 1024,
        },
        email: siteData.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: siteData.email,
            areaServed: ["IN", "Worldwide"],
            availableLanguage: ["English", "Hindi"],
          },
        ],
        ...(configuredSameAs.length ? { sameAs: configuredSameAs } : {}),
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: siteData.brand,
        url: absoluteUrl("/"),
        image: logoUrl,
        email: siteData.email,
        parentOrganization: { "@id": organizationId },
        areaServed: [
          { "@type": "City", name: "Indore" },
          { "@type": "Country", name: "India" },
          "Worldwide",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
        serviceType: [
          "Website Development Services",
          "React.js Development",
          "Frontend Development Services",
          "E-commerce Website Development",
          "Custom Web Application Development",
          "App Development",
          "SaaS Software Development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteData.brand,
        url: absoluteUrl("/"),
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
    ],
  };
}

export function getServicesStructuredData() {
  const organizationId = absoluteUrl("/#organization");

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteData.brand} Services`,
    url: absoluteUrl("/services"),
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": absoluteUrl(`/services#${service.slug}`),
        name: service.title,
        serviceType: service.tag,
        description: service.description,
        url: absoluteUrl(`/services#${service.slug}`),
        provider: { "@id": organizationId },
        areaServed: ["India", "Worldwide"],
      },
    })),
  };
}

export function getBreadcrumbStructuredData(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
