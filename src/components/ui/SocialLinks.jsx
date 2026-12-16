import {
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteData } from "@/data/siteData";

function isExternalUrl(value) {
  return typeof value === "string" && /^https?:\/\//i.test(value.trim());
}

function isPlaceholderUrl(value) {
  return typeof value === "string" && value.trim() === "#";
}

function isConfiguredLink(value) {
  return isExternalUrl(value) || isPlaceholderUrl(value);
}

export default function SocialLinks() {
  const links = [
    ...(isConfiguredLink(siteData.socialLinks.telegram)
      ? [
        {
          label: "Telegram",
          href: siteData.socialLinks.telegram.trim(),
          Icon: Send,
        },
      ]
      : []),
    ...(isConfiguredLink(siteData.socialLinks.linkedin)
      ? [
        {
          label: "LinkedIn",
          href: siteData.socialLinks.linkedin.trim(),
          Icon: Linkedin,
        },
      ]
      : []),
    ...(isConfiguredLink(siteData.socialLinks.instagram)
      ? [
        {
          label: "Instagram",
          href: siteData.socialLinks.instagram.trim(),
          Icon: Instagram,
        },
      ]
      : []),
    ...(isConfiguredLink(siteData.socialLinks.facebook)
      ? [
        {
          label: "Facebook",
          href: siteData.socialLinks.facebook.trim(),
          Icon: Facebook,
        },
      ]
      : []),
    ,
  ];

  return (
    <nav
      className="mt-5 flex items-center gap-3"
      aria-label="Social and messaging links"
    >
      {links.map(({ label, href, Icon }) => (
        <a
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-sky-300/40 hover:text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          href={href}
          key={label}
          aria-label={`${siteData.brand} on ${label}`}
          title={label}
          {...(href !== "#"
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          <Icon size={17} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
