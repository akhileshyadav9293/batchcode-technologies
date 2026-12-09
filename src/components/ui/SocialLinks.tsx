import { Mail, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";

const links = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`,
    Icon: MessageCircle,
  },
  {
    label: "Email",
    href: `mailto:${siteData.email}`,
    Icon: Mail,
  },
];

export default function SocialLinks() {
  return (
    <nav className="mt-5 flex items-center gap-3" aria-label="Social and contact links">
      {links.map(({ label, href, Icon }) => (
        <a
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-sky-300/40 hover:text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          href={href}
          key={label}
          aria-label={label}
          title={label}
          target={label === "WhatsApp" ? "_blank" : undefined}
          rel={label === "WhatsApp" ? "noopener noreferrer" : undefined}
        >
          <Icon size={17} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
