import { Globe2, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import Button from "@/components/ui/Button";
import EmailCopyButton from "./EmailCopyButton";

export default function ContactDetails({ whatsapp, showAction = true }) {
  return (
    <aside className="rounded-2xl border border-white/10 bg-brand-surface py-5 px-4 backdrop-blur">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
        LET&apos;S CONNECT
      </p>
      <h2 className="mt-4 font-display text-xl font-bold text-white">
        Let&apos;s discuss your next big idea.
      </h2>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Tell us about your business goals, project requirements, or challenges.
        Our team will help you explore the right digital solution for your needs.
      </p>
      <div className="mt-6 space-y-5">
        <div className="flex gap-3">
          <Mail className="mt-1 shrink-0 text-sky-300" size={18} />
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Email</p>
            <div className="mt-1 space-y-2">
              {siteData.emails.map(({ label, address }) => (
                <div className="flex items-center gap-1" key={address}>
                  <a
                    className="min-w-0 break-all text-sm text-white hover:text-sky-300"
                    href={`mailto:${address}`}
                  >
                    <span className="mr-2 inline-block min-w-12 text-xs text-slate-500">
                      {label}
                    </span>
                    {address}
                  </a>
                  <EmailCopyButton address={address} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <MapPin className="mt-1 shrink-0 text-sky-300" size={18} />
          <div>
            <p className="text-xs text-slate-500">Location</p>
            <p className="mt-1 text-sm text-white">
              Indore, Madhya Pradesh, India
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Globe2 className="mt-1 shrink-0 text-sky-300" size={18} />
          <div>
            <p className="text-xs text-slate-500">Service area</p>
            <p className="mt-1 text-sm text-white">
              Worldwide, where supported
            </p>
          </div>
        </div>
      </div>

      {showAction && (
        <Button
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          className="mt-8 w-full"
        >
          <MessageCircle size={17} /> WhatsApp enquiry
        </Button>
      )}
    </aside>
  );
}
