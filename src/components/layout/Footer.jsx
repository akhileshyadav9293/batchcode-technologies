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

];

const footerQuickLinks = [
  ["About", "/about"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Service", "/terms-of-service"],
  ["Cookie Policy", "/cookie-policy"],
];

const footerIndustryLinks = [
  ["Retail & E-Commerce", "/work#industry-retails-and-e-commerce"],
  ["Corporate", "/work#industry-corporate-services"],
  ["Real Estate", "/work#industry-real-estate"],
  ["Banking & Finance", "/work#industry-finance"],
  ["Food & Beverage", "/work#industry-food-and-beverage"],
  ["Travel & Hospitality", "/work#industry-travel"],
  ["Education ", "/work#industry-education"],
  ["Healthcare & Medical", "/work#industry-healthcare"],
  ["Fitness & Wellness", "/work#industry-fitness-and-wellness"],
  ["Insurance", "/work#industry-insurance"],
  ["Logistics & Supply Chain", "/work#work"],
  ["Media & Entertainment", "/work#work"],
  ["Manufacturing & Industrial", "/work#work"],
  ["Automotive", "/work#work"],
];

const footerAiLinks = [
  ["AI Development", "/services#services"],
  ["AI Chatbots", "/services#services"],
  ["Generative AI", "/services#services"],
  ["AI Automation", "/services#services"],
  ["Machine Learning", "/services#services"],
  ["AI Agents", "/services#services"],
];

export default function Footer() {
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`;

  return (
    <footer className="border-t border-white/[0.07] bg-brand-deep">
      <div className="container-shell py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:gap-6 lg:grid-cols-[minmax(220px,1.2fr)_minmax(100px,.55fr)_minmax(150px,.8fr)_minmax(230px,1.15fr)_minmax(150px,.8fr)]">
          <div className="min-w-0 max-w-sm sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${siteData.brand} home`}>
              <BrandLogo size={48} />
            </Link>
            <p className="mt-4 text-sm leading-7 text-slate-500">We engineer websites and software that help businesses work smarter and grow.</p>
            <SocialLinks />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white whitespace-nowrap">Explore</p>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-x-10 gap-y-3">
              {footerLinks.map(([label, href]) => <Link key={label} href={href} className="text-xs text-slate-500 transition hover:text-sky-300 capitalize">{label}</Link>)}
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white whitespace-nowrap">AI Solutions</p>
            <div className="mt-4 grid grid-cols-1 gap-y-3">
              {footerAiLinks.map(([label, href]) => <Link key={label} href={href} className="min-w-0 break-words text-xs leading-5 text-slate-500 transition hover:text-sky-300">{label}</Link>)}
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white whitespace-nowrap">Industries</p>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {footerIndustryLinks.map(([label, href]) => <Link key={label} href={href} className="min-w-0 break-words text-xs leading-5 text-slate-500 transition hover:text-sky-300 capitalize">{label}</Link>)}
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white whitespace-nowrap">Information</p>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-x-10 gap-y-3">
              {footerQuickLinks.map(([label, href]) => <Link key={label} href={href} className="text-xs text-slate-500 transition hover:text-sky-300 capitalize">{label}</Link>)}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-slate-600 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteData.brand}. All rights reserved.</p>
          <p>Designed with purpose. Built with care.</p>
        </div>
      </div>
    </footer>
  );
}
