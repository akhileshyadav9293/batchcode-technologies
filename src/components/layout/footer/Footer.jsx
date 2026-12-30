import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Linkedin,
} from "lucide-react";
import { siteData } from "@/data/siteData";
import BrandLogo from "@/components/brand/BrandLogo";
import SocialLinks from "@/components/ui/SocialLinks";
import { companyLinks, resourceLinks, serviceLinks } from "./footer.constant";

export default function Footer() {
  const whatsappHref = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
    siteData.whatsappMessage,
  )}`;
  const linkedinUrl =
    typeof siteData.socialLinks.linkedin === "string" &&
      /^https?:\/\//i.test(siteData.socialLinks.linkedin.trim())
      ? siteData.socialLinks.linkedin.trim()
      : "";

  return (
    <footer className="border-t border-white/[0.07] bg-brand-deep">
      <div className="container-shell py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(240px,1.25fr)_repeat(3,minmax(140px,.85fr))_minmax(220px,1.05fr)] lg:gap-8">
          <div className="min-w-0 max-w-sm sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-xl"
              aria-label={`${siteData.brand} home`}
            >
              <BrandLogo priority={true} size={48} theme="dark" />
            </Link>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Web development, e-commerce and custom software engineering from
              Pune, India — working with growing businesses worldwide.
            </p>
          </div>

          <nav aria-label="Company links" className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Company
            </p>
            <ul className="mt-4 space-y-3">
              {companyLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block text-sm text-slate-400 transition-all duration-300 ease-in-out hover:text-sky-300 hover:ms-1 "
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services links" className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Services
            </p>
            <ul className="mt-4 space-y-3">
              {serviceLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block text-sm text-slate-400 transition-all duration-300 ease-in-out hover:text-sky-300 hover:ms-1 "
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources links" className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Resources
            </p>
            <ul className="mt-4 space-y-3">
              {resourceLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block text-sm text-slate-400 transition-all duration-300 ease-in-out hover:text-sky-300 hover:ms-1 "
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Connect
            </p>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${siteData.email}`}
                  className="inline-flex items-start gap-2.5 break-all transition hover:text-sky-300"
                >
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-sky-300"
                    aria-hidden="true"
                  />
                  <span>{siteData.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-sky-300"
                  aria-hidden="true"
                />
                <span className="space-y-1">
                  {siteData.locations.map(({ label, address }) => (
                    <span className="block" key={label}>
                      {address}
                    </span>
                  ))}
                </span>
              </li>
              {siteData.phoneNumbers.map(({ number, display, numberSecond, displaySecond }) => (
                <li key={number}>
                  <div className="space-y-2">
                    <a
                      href={`tel:+91${number}`}
                      className="inline-flex items-center gap-2.5 transition hover:text-sky-300"
                    >
                      <Phone
                        size={16}
                        className="shrink-0 text-sky-300"
                        aria-hidden="true"
                      />
                      <span>{display}</span>
                    </a>
                    {numberSecond ? (
                      <a
                        href={`tel:+91${numberSecond}`}
                        className="inline-flex items-center gap-2.5 transition hover:text-sky-300"
                      >
                        <Phone
                          size={16}
                          className="shrink-0 text-sky-300 invisible"
                          aria-hidden="true"
                        />
                        <span>{displaySecond}</span>
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition hover:text-sky-300"
                >
                  <MessageCircle
                    size={16}
                    className="shrink-0 text-sky-300"
                    aria-hidden="true"
                  />
                  <span>WhatsApp enquiry</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              {linkedinUrl ? (
                <li>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition hover:text-sky-300"
                  >
                    <Linkedin
                      size={16}
                      className="shrink-0 text-sky-300"
                      aria-hidden="true"
                    />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-row">
            <div className="footer-bottom-copyright">
              <p>
                © {new Date().getFullYear()} {siteData.brand}. All rights
                reserved.
              </p>
            </div>
            <div className="footer-bottom-social">
              <span>Follow us</span>
              <SocialLinks />
            </div>
          </div>
          <p className="footer-brand-wordmark" aria-hidden="true">
            {siteData.brand}
          </p>
        </div>
      </div>
    </footer>
  );
}
