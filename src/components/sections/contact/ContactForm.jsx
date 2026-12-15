"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { LoaderCircle, MessageCircle, Send } from "lucide-react";
import Popup from "@/components/ui/Popup";
import Button from "@/components/ui/Button";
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9][0-9\s\-()]{7,19}$/;
const hCaptchaSiteKey =
  process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY ||
  "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

const fieldBaseClassName =
  "mt-2 w-full rounded-xl border bg-brand-input/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:ring-2 focus:ring-sky-300/10";

function fieldClassName(hasError) {
  return `${fieldBaseClassName} ${
    hasError
      ? "border-rose-400/50 focus:border-rose-300/70"
      : "border-white/10 focus:border-sky-300/60"
  }`;
}

function validateDetails(details, privacyConsent) {
  const errors = {};
  const name = details.name.trim();
  const email = details.email.trim();
  const phone = details.phone.trim();
  const service = details.service;
  const projectDetails = details.details.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!email) {
    errors.email = "Please enter your work email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone =
      "Enter a valid phone number with country code, or leave this blank.";
  }

  if (!service) {
    errors.service = "Please select the service you need.";
  }

  if (!projectDetails) {
    errors.details = "Please describe your project.";
  } else if (projectDetails.length < 20) {
    errors.details = "Please add at least 20 characters so we can help properly.";
  }

  if (!privacyConsent) {
    errors.privacy =
      "Please confirm you agree to be contacted about this enquiry.";
  }

  return errors;
}

function buildEnquiryMessage(details) {
  return [
    `Hi ${siteData.brand}, I would like to discuss a project.`,
    `Name: ${details.name.trim() || "Not provided"}`,
    `Email: ${details.email.trim() || "Not provided"}`,
    `Phone: ${details.phone.trim() || "Not provided"}`,
    `Required service: ${details.service || "Not provided"}`,
    `Approximate budget: ${details.budget || "Not provided"}`,
    `Project timeline: ${details.timeline || "Not provided"}`,
    `Project description: ${details.details.trim() || "Not provided"}`,
  ].join("\n");
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [details, setDetails] = useState(initialDetails);
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [successWhatsappUrl, setSuccessWhatsappUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaRef = useRef(null);
  const submitLockRef = useRef(false);
  const requestedService = searchParams.get("service")?.trim() ?? "";
  const prefilledService =
    contactFormData.projectTypes.find(
      (projectType) =>
        projectType.toLowerCase() === requestedService.toLowerCase(),
    ) ?? "";

  useEffect(() => {
    if (!prefilledService) return;

    setDetails((current) =>
      current.service === prefilledService
        ? current
        : { ...current, service: prefilledService },
    );
  }, [prefilledService]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
      buildEnquiryMessage(details),
    )}`;
  }, [details]);

  const completedFields = [
    details.name.trim().length > 1,
    EMAIL_PATTERN.test(details.email.trim()),
    details.service.length > 0,
    details.details.trim().length >= 20,
  ].filter(Boolean).length;
  const completion = completedFields * 25;

  const updateField = (field, value) => {
    setDetails((current) => ({ ...current, [field]: value }));
    setSubmissionError("");
    setStatusMessage("");
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const markTouched = (field) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const showError = (field) => Boolean(touched[field] && fieldErrors[field]);

  const handleBlur = (field) => {
    markTouched(field);
    const nextErrors = validateDetails(
      { ...details },
      privacyConsent,
    );
    setFieldErrors((current) => ({
      ...current,
      [field]: nextErrors[field],
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || submitLockRef.current) return;

    const validationErrors = validateDetails(details, privacyConsent);
    setFieldErrors(validationErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      service: true,
      details: true,
      privacy: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setSubmissionError("Please fill the highlighted fields and try again.");
      setStatusMessage("");
      return;
    }

    if (!captchaToken) {
      setSubmissionError(
        "Please complete the hCaptcha check before sending your enquiry.",
      );
      setStatusMessage("");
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
      setStatusMessage("");
      return;
    }

    const formData = new FormData(event.target);
    formData.set("access_key", siteData.web3FormsAccessKey);
    formData.set(
      "subject",
      `New project enquiry from ${details.name.trim() || "website visitor"}`,
    );
    formData.set("from_name", siteData.brand);
    formData.set("replyto", details.email.trim());
    formData.set("h-captcha-response", captchaToken);
    formData.set(
      "message",
      [
        `New project enquiry for ${siteData.brand}`,
        `Name: ${details.name.trim()}`,
        `Email: ${details.email.trim()}`,
        `Phone: ${details.phone.trim() || "Not provided"}`,
        `Required service: ${details.service}`,
        `Approximate budget: ${details.budget || "Not provided"}`,
        `Project timeline: ${details.timeline || "Not provided"}`,
        `Project description: ${details.details.trim()}`,
      ].join("\n"),
    );

    setSubmissionError("");
    setStatusMessage("Sending your enquiry...");
    setIsSubmitting(true);
    submitLockRef.current = true;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            `The submission request returned ${response.status} ${response.statusText}.`,
        );
      }

      setSuccessWhatsappUrl(whatsappUrl);
      setDetails(initialDetails);
      setPrivacyConsent(false);
      setTouched({});
      setFieldErrors({});
      event.target.reset();
      setCaptchaToken("");
      captchaRef.current?.resetCaptcha();
      setStatusMessage("Enquiry sent successfully.");
      setIsPopupOpen(true);
    } catch (error) {
      console.error("Contact form submission failed.", error);
      setStatusMessage("");
      setSubmissionError(
        "We couldn't send your enquiry right now. Please try again in a moment, or contact us on WhatsApp. Your details are still here.",
      );
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-panel/90 via-brand-surface to-brand-card-deep p-5 shadow-2xl shadow-black/20 sm:p-8 lg:p-10">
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
        noValidate
        aria-busy={isSubmitting}
      >
        <input
          type="hidden"
          name="access_key"
          value={siteData.web3FormsAccessKey}
        />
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
            <label
              className="text-xs font-semibold text-slate-200"
              htmlFor="contact-name"
            >
              Your name <span className="text-sky-300">*</span>
            </label>
            <input
              className={fieldClassName(showError("name"))}
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="e.g. Alex Morgan"
              required
              aria-invalid={showError("name")}
              aria-describedby={showError("name") ? "contact-name-error" : undefined}
              value={details.name}
              disabled={isSubmitting}
              onBlur={() => handleBlur("name")}
              onChange={(event) => updateField("name", event.target.value)}
            />
            {showError("name") ? (
              <p id="contact-name-error" className="mt-2 text-xs text-rose-300" role="alert">
                {fieldErrors.name}
              </p>
            ) : null}
          </div>
          <div>
            <label
              className="text-xs font-semibold text-slate-200"
              htmlFor="contact-email"
            >
              Work email <span className="text-sky-300">*</span>
            </label>
            <input
              className={fieldClassName(showError("email"))}
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              aria-invalid={showError("email")}
              aria-describedby={showError("email") ? "contact-email-error" : undefined}
              value={details.email}
              disabled={isSubmitting}
              onBlur={() => handleBlur("email")}
              onChange={(event) => updateField("email", event.target.value)}
            />
            {showError("email") ? (
              <p id="contact-email-error" className="mt-2 text-xs text-rose-300" role="alert">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              className="text-xs font-semibold text-slate-200"
              htmlFor="contact-phone"
            >
              Phone number <span className="text-slate-500">(optional)</span>
            </label>
            <input
              className={fieldClassName(showError("phone"))}
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              aria-invalid={showError("phone")}
              aria-describedby={showError("phone") ? "contact-phone-error" : undefined}
              value={details.phone}
              disabled={isSubmitting}
              onBlur={() => handleBlur("phone")}
              onChange={(event) => updateField("phone", event.target.value)}
            />
            {showError("phone") ? (
              <p id="contact-phone-error" className="mt-2 text-xs text-rose-300" role="alert">
                {fieldErrors.phone}
              </p>
            ) : null}
          </div>
          <div>
            <label
              className="text-xs font-semibold text-slate-200"
              htmlFor="contact-service"
            >
              Required service <span className="text-sky-300">*</span>
            </label>
            <select
              className={fieldClassName(showError("service"))}
              id="contact-service"
              name="service"
              required
              aria-invalid={showError("service")}
              aria-describedby={
                showError("service") ? "contact-service-error" : undefined
              }
              value={details.service}
              disabled={isSubmitting}
              onBlur={() => handleBlur("service")}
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
            {showError("service") ? (
              <p
                id="contact-service-error"
                className="mt-2 text-xs text-rose-300"
                role="alert"
              >
                {fieldErrors.service}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              className="text-xs font-semibold text-slate-200"
              htmlFor="contact-budget"
            >
              Approximate budget <span className="text-slate-500">(optional)</span>
            </label>
            <select
              className={fieldClassName(false)}
              id="contact-budget"
              name="budget"
              value={details.budget}
              disabled={isSubmitting}
              onChange={(event) => updateField("budget", event.target.value)}
            >
              <option className="bg-brand-surface" value="">
                Select a range
              </option>
              {contactFormData.budgets.map((budget) => (
                <option className="bg-brand-surface" value={budget} key={budget}>
                  {budget}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              className="text-xs font-semibold text-slate-200"
              htmlFor="contact-timeline"
            >
              Project timeline <span className="text-slate-500">(optional)</span>
            </label>
            <select
              className={fieldClassName(false)}
              id="contact-timeline"
              name="timeline"
              value={details.timeline}
              disabled={isSubmitting}
              onChange={(event) => updateField("timeline", event.target.value)}
            >
              <option className="bg-brand-surface" value="">
                Choose a timeline
              </option>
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
          <label
            className="text-xs font-semibold text-slate-200"
            htmlFor="contact-details"
          >
            Project description <span className="text-sky-300">*</span>
          </label>
          <textarea
            className={`${fieldClassName(showError("details"))} min-h-32 resize-y`}
            id="contact-details"
            name="details"
            placeholder="Tell us about your goals, audience, or any features you have in mind (at least 20 characters)."
            required
            minLength={20}
            aria-invalid={showError("details")}
            aria-describedby={
              showError("details")
                ? "contact-details-error contact-details-count"
                : "contact-details-count"
            }
            value={details.details}
            disabled={isSubmitting}
            onBlur={() => handleBlur("details")}
            onChange={(event) => updateField("details", event.target.value)}
          />
          <div className="mt-2 flex flex-wrap items-start justify-between gap-2">
            {showError("details") ? (
              <p
                id="contact-details-error"
                className="text-xs text-rose-300"
                role="alert"
              >
                {fieldErrors.details}
              </p>
            ) : (
              <span />
            )}
            <p id="contact-details-count" className="text-xs text-slate-500">
              {details.details.length} characters
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl">
          <HCaptcha
            ref={captchaRef}
            sitekey={hCaptchaSiteKey}
            reCaptchaCompat={false}
            onVerify={setCaptchaToken}
            onExpire={() => setCaptchaToken("")}
            onError={() => setCaptchaToken("")}
          />
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm leading-6 text-slate-400">
            <input
              className="mt-1 h-4 w-4 shrink-0 rounded border-white/20 bg-brand-input text-sky-400 focus:ring-sky-300/30"
              type="checkbox"
              name="privacy_consent"
              checked={privacyConsent}
              disabled={isSubmitting}
              aria-invalid={showError("privacy")}
              aria-describedby={
                showError("privacy") ? "contact-privacy-error" : undefined
              }
              onChange={(event) => {
                setPrivacyConsent(event.target.checked);
                setSubmissionError("");
                setFieldErrors((current) => {
                  if (!current.privacy) return current;
                  const next = { ...current };
                  delete next.privacy;
                  return next;
                });
                setTouched((current) => ({ ...current, privacy: true }));
              }}
            />
            <span>
              I agree to be contacted about this enquiry and understand how{" "}
              <Link
                href="/privacy-policy"
                className="text-sky-300 underline-offset-2 hover:text-sky-200 hover:underline"
              >
                BatchCode Technologies handles personal information
              </Link>
              .
            </span>
          </label>
          {showError("privacy") ? (
            <p
              id="contact-privacy-error"
              className="mt-2 text-xs text-rose-300"
              role="alert"
            >
              {fieldErrors.privacy}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 pt-1">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              className="w-full sm:w-auto"
              type="submit"
              disabled={isSubmitting}
              aria-disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" />
                  Sending enquiry...
                </>
              ) : (
                <>
                  Send enquiry <Send size={16} />
                </>
              )}
            </Button>
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              WhatsApp enquiry <MessageCircle size={16} />
            </Button>
          </div>
          <p className="text-xs leading-5 text-slate-500">
            Prefer WhatsApp? Use the button above for a prefilled enquiry
            message. Form submissions are delivered only after Web3Forms
            confirms success.
          </p>
        </div>

        {submissionError ? (
          <p className="rounded-xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-200" role="alert">
            {submissionError}
          </p>
        ) : null}
        {statusMessage && !submissionError ? (
          <p
            className="rounded-xl border border-sky-300/20 bg-sky-300/10 px-4 py-3 text-sm text-sky-100"
            role="status"
          >
            {statusMessage}
          </p>
        ) : null}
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
              <strong className="font-display text-white">
                {siteData.brand}
              </strong>{" "}
              can bring your vision to life.
            </p>
          </>
        }
      >
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          {(successWhatsappUrl || whatsappUrl) && (
            <Button
              variant="secondary"
              href={successWhatsappUrl || whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Continue on WhatsApp <MessageCircle size={16} />
            </Button>
          )}
          <Button type="button" onClick={() => setIsPopupOpen(false)}>
            Got it
          </Button>
        </div>
      </Popup>
    </div>
  );
}
