"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import Popup from "@/components/ui/Popup";
import { siteData } from "@/data/siteData";

type ContactDetails = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  details: string;
};

const initialDetails: ContactDetails = {
  name: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  timeline: "",
  details: "",
};

const fieldClassName =
  "mt-2 w-full rounded-xl border border-white/10 bg-brand-input/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-300/60 focus:ring-2 focus:ring-sky-300/10";

export default function ContactForm() {
  const [details, setDetails] = useState(initialDetails);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [isWhatsAppPopupBlocked, setIsWhatsAppPopupBlocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const updateField = (field: keyof ContactDetails, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));
    setIsPopupOpen(false);
    setIsWhatsAppPopupBlocked(false);
    setSubmissionError("");
  };

  const completedFields = [
    details.name.trim().length > 0,
    details.email.trim().length > 0,
    details.service.length > 0,
    details.details.trim().length >= 20,
  ].filter(Boolean).length;
  const completion = completedFields * 25;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const encodedFormData = new URLSearchParams();
    formData.forEach((value, key) => {
      if (typeof value === "string") {
        encodedFormData.append(key, value);
      }
    });

    const message = [
      `New project enquiry for ${siteData.brand}`,
      `Name: ${details.name.trim()}`,
      `Email: ${details.email.trim()}`,
      `Phone: ${details.phone.trim() || "Not provided"}`,
      `Project type: ${details.service}`,
      `Approximate budget: ${details.budget || "Not provided"}`,
      `Preferred start: ${details.timeline || "Not provided"}`,
      `Project details: ${details.details.trim()}`,
    ].join("\n");
    const url = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(url, "_blank");

    if (whatsappWindow) {
      whatsappWindow.opener = null;
    }

    setWhatsappUrl(url);
    setIsWhatsAppPopupBlocked(!whatsappWindow);
    setSubmissionError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: encodedFormData.toString(),
      });

      if (!response.ok) {
        throw new Error(`Netlify Forms responded with status ${response.status}.`);
      }

      setDetails(initialDetails);
      setIsPopupOpen(true);
    } catch (error) {
      console.error("Netlify form submission failed.", error);
      setSubmissionError(
        "We couldn't submit your enquiry. Please try again; your form details are still here.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-panel/90 via-brand-surface to-brand-card-deep p-6 shadow-2xl shadow-black/20 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">PROJECT ENQUIRY</p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Tell us about your idea
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            A few details help us make the first conversation useful.
          </p>
        </div>
        <div className="rounded-2xl border border-sky-300/15 bg-sky-300/[.06] px-4 py-3 text-right">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">
            Brief progress
          </p>
          <p className="mt-1 font-display text-lg font-bold text-sky-200">
            {completion}%
          </p>
        </div>
      </div>

      <div
        className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-label="Project brief completeness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={completion}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-200 transition-[width] duration-300"
          style={{ width: `${completion}%` }}
        />
      </div>

      <form
        name="project-enquiry"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        hidden
      >
        <input type="hidden" name="form-name" value="project-enquiry" />
        <input type="text" name="name" />
        <input type="email" name="email" />
        <input type="tel" name="phone" />
        <input type="text" name="service" />
        <input type="text" name="budget" />
        <input type="text" name="timeline" />
        <textarea name="details" />
        <input type="text" name="bot-field" />
      </form>

      <form
        className="mt-7 space-y-5"
        name="project-enquiry"
        method="POST"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form-name" value="project-enquiry" />
        <div className="hidden" aria-hidden="true">
          <label>
            Don&apos;t fill this out if you&apos;re human:
            <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-200" htmlFor="contact-name">
              Your name <span className="text-sky-300">*</span>
            </label>
            <input
              className={fieldClassName}
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="e.g. Alex Morgan"
              required
              value={details.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-200" htmlFor="contact-email">
              Work email <span className="text-sky-300">*</span>
            </label>
            <input
              className={fieldClassName}
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              value={details.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-200" htmlFor="contact-phone">
              Phone number <span className="text-slate-500">(optional)</span>
            </label>
            <input
              className={fieldClassName}
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={details.phone}
              onChange={(event) => updateField("phone", event.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-200" htmlFor="contact-service">
              What do you need? <span className="text-sky-300">*</span>
            </label>
            <select
              className={fieldClassName}
              id="contact-service"
              name="service"
              required
              value={details.service}
              onChange={(event) => updateField("service", event.target.value)}
            >
              <option className="bg-brand-surface" value="" disabled>
                Choose a project type
              </option>
              <option className="bg-brand-surface" value="Business website">Business website</option>
              <option className="bg-brand-surface" value="E-commerce store">E-commerce store</option>
              <option className="bg-brand-surface" value="Web application">Web application</option>
              <option className="bg-brand-surface" value="Landing page">Landing page</option>
              <option className="bg-brand-surface" value="Something else">Something else</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-200" htmlFor="contact-budget">
              Approximate budget <span className="text-slate-500">(optional)</span>
            </label>
            <select
              className={fieldClassName}
              id="contact-budget"
              name="budget"
              value={details.budget}
              onChange={(event) => updateField("budget", event.target.value)}
            >
              <option className="bg-brand-surface" value="">Select a range</option>
              <option className="bg-brand-surface" value="Under ₹10,000">Under ₹10,000</option>
              <option className="bg-brand-surface" value="₹10,000–₹25,000">₹10,000–₹25,000</option>
              <option className="bg-brand-surface" value="₹25,000–₹50,000">₹25,000–₹50,000</option>
              <option className="bg-brand-surface" value="₹50,000+">₹50,000+</option>
              <option className="bg-brand-surface" value="Not sure yet">Not sure yet</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-200" htmlFor="contact-timeline">
              When would you like to start? <span className="text-slate-500">(optional)</span>
            </label>
            <select
              className={fieldClassName}
              id="contact-timeline"
              name="timeline"
              value={details.timeline}
              onChange={(event) => updateField("timeline", event.target.value)}
            >
              <option className="bg-brand-surface" value="">Choose a timeline</option>
              <option className="bg-brand-surface" value="As soon as possible">As soon as possible</option>
              <option className="bg-brand-surface" value="Within a month">Within a month</option>
              <option className="bg-brand-surface" value="In 1–3 months">In 1–3 months</option>
              <option className="bg-brand-surface" value="I am exploring options">I am exploring options</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-200" htmlFor="contact-details">
            What are you looking to build? <span className="text-sky-300">*</span>
          </label>
          <textarea
            className={`${fieldClassName} min-h-32 resize-y`}
            id="contact-details"
            name="details"
            placeholder="Tell us about your goals, audience, or any features you have in mind (at least 20 characters)."
            required
            minLength={20}
            value={details.details}
            onChange={(event) => updateField("details", event.target.value)}
          />
          <p className="mt-2 text-right text-xs text-slate-500">
            {details.details.length} characters
          </p>
        </div>

        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-slate-500">
            We&apos;ll send your enquiry securely and open a WhatsApp draft for you.
          </p>
          <button className="button-primary shrink-0" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending enquiry..." : "Send enquiry"}
            <MessageCircle size={16} />
          </button>
        </div>
        {submissionError && (
          <p className="text-sm text-rose-300" role="alert">
            {submissionError}
          </p>
        )}
      </form>

      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        eyebrow="PROJECT ENQUIRY RECEIVED"
        title="Thanks for sharing your project with us!"
        description={
          <>
            <p>
              We&apos;ve successfully received your project enquiry and
              appreciate you taking the time to share your requirements.
            </p>
            <p>
              Our team will carefully review your project details, budget, and
              timeline. We&apos;ll get in touch with you soon to discuss the
              next steps and explore how{" "}
              <strong className="font-display text-white">{siteData.brand}</strong>{" "}
              can bring your vision to life.
            </p>
          </>
        }
      >
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          {isWhatsAppPopupBlocked && whatsappUrl && (
            <a
              className="button-secondary"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open WhatsApp <MessageCircle size={16} />
            </a>
          )}
          <button
            className="button-primary"
            type="button"
            onClick={() => setIsPopupOpen(false)}
          >
            Got it
          </button>
        </div>
      </Popup>
    </div>
  );
}
