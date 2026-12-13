import { Instagram, Linkedin, Facebook, MessageCircle, Send } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function SocialLinks() {
  const links = [
    {
      label: "WhatsApp",
      href: `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`,
      Icon: MessageCircle,
    },
    {
      label: "Facebook ",
      href: siteData.socialLinks.facebook,
      Icon: Facebook,
    },
    {
      label: "Instagram",
      href: siteData.socialLinks.instagram,
      Icon: Instagram,
    },
    {
      label: "Telegram",
      href: siteData.socialLinks.telegram,
      Icon: Send,
    },
    {
      label: "LinkedIn",
      href: siteData.socialLinks.linkedin,
      Icon: Linkedin,
    },
  ];

  return (
    <nav className="mt-5 flex items-center gap-3" aria-label="Social and contact links">
      {links.map(({ label, href, Icon }) => (
        href ? (
          <a
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-sky-300/40 hover:text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            href={href}
            key={label}
            aria-label={label}
            title={label}
            target={label === "Email" ? undefined : "_blank"}
            rel={label === "Email" ? undefined : "noopener noreferrer"}
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        ) : (
          <span
            className="inline-flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-white/10 text-slate-600"
            key={label}
            aria-label={`${label} profile link not configured`}
            title={`${label} profile link not configured`}
          >
            <Icon size={17} aria-hidden="true" />
          </span>
        )
      ))}
    </nav>
  );
}
