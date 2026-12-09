"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { services, siteData } from "@/data/siteData";

type Status = "idle" | "submitting" | "success" | "error";

const budgets = ["Under ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹75,000", "₹75,000+", "Not sure yet"];

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-sky-300/60 focus:bg-sky-300/[0.04] focus:ring-2 focus:ring-sky-300/20";
const labelClass = "block text-xs font-bold uppercase tracking-[0.14em] text-slate-300";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    try {
      const formData = new FormData(form);
      const body = new URLSearchParams(formData as unknown as Record<string, string>).toString();
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact-form" className="section-padding !pb-0" aria-labelledby="contact-form-title">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">PROJECT ENQUIRY</p>
            <h2 id="contact-form-title" className="section-title mt-5">
              Send us a <span className="gradient-text">message</span>.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Fill in a few details about your project and we&apos;ll get back to you within one business day with
              questions, ideas and a suggested next step.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slate-300">
              <li className="flex gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky-300" /> No obligation, free consultation</li>
              <li className="flex gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky-300" /> Clear, upfront pricing</li>
              <li className="flex gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky-300" /> Your details stay private</li>
            </ul>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-brand-panel/60 p-6 backdrop-blur sm:p-8">
            {status === "success" ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status" aria-live="polite">
                <span className="icon-box"><CheckCircle2 size={22} /></span>
                <h3 className="mt-6 font-display text-2xl font-bold text-white">Thanks — message received.</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-400">
                  We&apos;ll review your project details and reply to you by email shortly.
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="button-secondary mt-8">
                  Send another message
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="grid gap-5 sm:grid-cols-2"
              >
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="subject" value={`New project enquiry - ${siteData.brand}`} />
                <p className="hidden" aria-hidden="true">
                  <label>
                    Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div>
                  <label htmlFor="cf-name" className={labelClass}>Name *</label>
                  <input id="cf-name" name="name" type="text" required autoComplete="name" placeholder="Your full name" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="cf-email" className={labelClass}>Email *</label>
                  <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={fieldClass} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-company" className={labelClass}>Business name</label>
                  <input id="cf-company" name="company" type="text" autoComplete="organization" placeholder="Optional" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="cf-project" className={labelClass}>Project type</label>
                  <select id="cf-project" name="projectType" defaultValue="" className={`${fieldClass} appearance-none`}>
                    <option value="" disabled>Select a service</option>
                    {services.map((s) => (
                      <option key={s.title} value={s.title} className="bg-brand-panel">{s.title}</option>
                    ))}
                    <option value="Other" className="bg-brand-panel">Something else</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="cf-budget" className={labelClass}>Budget</label>
                  <select id="cf-budget" name="budget" defaultValue="" className={`${fieldClass} appearance-none`}>
                    <option value="" disabled>Approximate budget</option>
                    {budgets.map((b) => (
                      <option key={b} value={b} className="bg-brand-panel">{b}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-message" className={labelClass}>Project details *</label>
                  <textarea
                    id="cf-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your goals, timeline and anything you already have in place."
                    className={`${fieldClass} resize-y`}
                  />
                </div>

                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500" aria-live="polite">
                    {status === "error" ? (
                      <span className="text-rose-300">
                        Something went wrong. Please try again or email us at{" "}
                        <a href={`mailto:${siteData.email}`} className="underline">{siteData.email}</a>.
                      </span>
                    ) : (
                      "* Required fields"
                    )}
                  </p>
                  <button type="submit" disabled={status === "submitting"} className="button-primary disabled:cursor-wait disabled:opacity-70">
                    {status === "submitting" ? (
                      <>Sending <Loader2 size={17} className="animate-spin" /></>
                    ) : (
                      <>Send message <Send size={17} /></>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
