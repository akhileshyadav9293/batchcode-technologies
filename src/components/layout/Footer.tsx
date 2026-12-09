import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import BrandLogo from "@/components/brand/BrandLogo";
import SocialLinks from "@/components/ui/SocialLinks";

const footerLinks = [
  ["Services", "/services"],
  ["Our Work", "/work"],
  ["Process", "/process"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Footer() {
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`;

  return (
    <footer className="border-t border-white/[0.07] bg-brand-deep">
      <div className="container-shell py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${siteData.brand} home`}>
              <BrandLogo size={48} />
            </Link>
            <p className="mt-4 text-sm leading-7 text-slate-500">We engineer websites and software that help businesses work smarter and grow.</p>
            <SocialLinks />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Explore</p>
            <div className="mt-4 grid grid-cols-2 gap-x-10 gap-y-3">
              {footerLinks.map(([label, href]) => <Link key={label} href={href} className="text-sm text-slate-500 transition hover:text-sky-300">{label}</Link>)}
            </div>
          </div>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-fit items-center gap-2 text-sm font-semibold text-sky-300 hover:text-white">
            Start a conversation <MessageCircle size={16} />
          </a>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-slate-600 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteData.brand}. All rights reserved.</p>
          <p>Designed with purpose. Built with care.</p>
        </div>
      </div>
    </footer>
  );
}
