"use client";

import { useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { MessageCircle, Send } from "lucide-react";
import Popup from "@/components/ui/Popup";
import { contactFormData, siteData } from "@/data/siteData";

const initialDetails = {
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
const hCaptchaSiteKey = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

export default function ContactForm() {
  const [details, setDetails] = useState(initialDetails);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [result, setResult] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaRef = useRef(null);

  const updateField = (field, value) => {
    setDetails((current) => ({ ...current, [field]: value }));
    setIsPopupOpen(false);
    setWhatsappUrl("");
    setSubmissionError("");
    setResult("");
    setCaptchaToken("");
  };

  const completedFields = [
    details.name.trim().length > 0,
    details.email.trim().length > 0,
    details.service.length > 0,
    details.details.trim().length >= 20,
  ].filter(Boolean).length;
  const completion = completedFields * 25;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!captchaToken) {
      setSubmissionError("Please complete the hCaptcha check before sending your enquiry.");
      return;
    }

    const hostname = window.location.hostname;
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "::1"
    ) {
      setSubmissionError(
        "Local previews don't deliver enquiries. Please submit from the published site. Your details are still here.",
      );
      return;
    }

    const formData = new FormData(event.target);
    formData.set("access_key", siteData.web3FormsAccessKey);
    formData.set("subject", `New project enquiry from ${details.name.trim() || "website visitor"}`);
    formData.set("from_name", siteData.brand);
    formData.set("replyto", details.email.trim());
    formData.set("h-captcha-response", captchaToken);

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
    setSubmissionError("");
    setResult("Sending....");
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || `The submission request returned ${response.status} ${response.statusText}.`,
        );
      }

      setWhatsappUrl(
        `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(message)}`,
      );
      setDetails(initialDetails);
      event.target.reset();
      setCaptchaToken("");
      captchaRef.current?.resetCaptcha();
      setResult("Form Submitted Successfully");
      setIsPopupOpen(true);
    } catch (error) {
      console.error("Contact form submission failed.", error);
      const reason = error instanceof Error ? ` ${error.message}` : "";
      setResult("Error");
      setSubmissionError(
        `We couldn't send your enquiry.${reason} Please try again later. Your details are still here.`,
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
        className="mt-7 space-y-5"
        name={contactFormData.formName}
        method="POST"
        action="/"
        encType="application/x-www-form-urlencoded"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="access_key" value={siteData.web3FormsAccessKey} />
        <input
          type="hidden"
          name="subject"
          value={`New project enquiry from ${details.name.trim() || "website visitor"}`}
        />
        <input
          className="hidden"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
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
              {contactFormData.projectTypes.map((projectType) => (
                <option
                  className="bg-brand-surface"
                  value={projectType}
                  key={projectType}
                >
                  {projectType}
                </option>
              ))}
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
              {contactFormData.budgets.map((budget) => (
                <option
                  className="bg-brand-surface"
                  value={budget}
                  key={budget}
                >
                  {budget}
                </option>
              ))}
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
              {contactFormData.timelines.map((timeline) => (
                <option
                  className="bg-brand-surface"
                  value={timeline}
                  key={timeline}
                >
                  {timeline}
                </option>
              ))}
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

        <div className="overflow-hidden rounded-xl">
          <HCaptcha
            ref={captchaRef}
            sitekey={hCaptchaSiteKey}
            reCaptchaCompat={false}
            onVerify={setCaptchaToken}
            onExpire={() => setCaptchaToken("")}
            onError={() => setCaptchaToken("")}
          />
        </div>

        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-slate-500">
            Your enquiry will be sent securely. You can also continue on WhatsApp.
          </p>
          <button className="button-primary shrink-0" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending enquiry..." : "Send enquiry"}
            <Send size={16} />
          </button>
        </div>
        {submissionError && (
          <p className="text-sm text-rose-300" role="alert">
            {submissionError}
          </p>
        )}
        {result && (
          <p
            className={`text-sm ${result === "Error" ? "text-rose-300" : "text-slate-300"}`}
            role="status"
          >
            {result}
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
          {whatsappUrl && (
            <a
              className="button-secondary"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Continue on WhatsApp <MessageCircle size={16} />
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
