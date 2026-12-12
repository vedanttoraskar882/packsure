"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertTriangle, Loader2, Mail, Send } from "lucide-react";
import {
  BUSINESS_TYPE_OPTIONS,
  PLAN_OPTIONS,
  SITE_CONFIG,
} from "@/lib/site-content";

interface ContactFormProps {
  initialPlan: string;
  endpointConfigured: boolean;
}

type FieldErrors = Partial<
  Record<"name" | "email" | "company" | "phone" | "message", string>
>;

export function ContactForm({
  initialPlan,
  endpointConfigured,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [plan, setPlan] = useState(initialPlan);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [startedAt] = useState(() => Date.now());

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "confirmed" | "unconfigured" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    if (initialPlan) {
      setPlan(initialPlan);
    }
  }, [initialPlan]);

  const validateClient = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      next.email = "Please enter your work email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.trim().length > 40) {
      next.phone = "Please keep the phone number under 40 characters.";
    }
    if (company.trim().length > 120) {
      next.company = "Please keep the company name under 120 characters.";
    }
    if (message.trim().length > 2000) {
      next.message = "Please keep your message under 2,000 characters.";
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateClient();
    setErrors(validationErrors);
    setServerMessage("");

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      setServerMessage("Please review the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          phone: phone.trim(),
          businessType: businessType.trim(),
          plan: plan.trim(),
          message: message.trim(),
          website,
          startedAt,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        status?: "confirmed" | "unconfigured" | "error";
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (data.status === "unconfigured" || response.status === 503) {
        setStatus("unconfigured");
        setServerMessage(
          data.message ||
            "Direct form submission is not yet configured in this preview environment."
        );
        return;
      }

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setStatus("error");
        setServerMessage(
          data.message ||
            "We could not send your enquiry right now. Please try again or email us directly."
        );
        return;
      }

      setStatus("confirmed");
      setServerMessage(
        data.message ||
          "Thank you. Your demo enquiry has been received by the PackSure AI team."
      );
      setName("");
      setEmail("");
      setCompany("");
      setPhone("");
      setBusinessType("");
      setMessage("");
    } catch {
      setStatus("error");
      setServerMessage(
        `A network error occurred. Please try again or email ${SITE_CONFIG.publicEmail}.`
      );
    }
  };

  const mailtoSubject = encodeURIComponent(
    plan ? `PackSure AI demo enquiry — ${plan}` : "PackSure AI demo enquiry"
  );
  const mailtoBody = encodeURIComponent(
    [
      `Name: ${name || "(your name)"}`,
      `Work email: ${email || "(your work email)"}`,
      company ? `Company: ${company}` : null,
      phone ? `Phone: ${phone}` : null,
      businessType ? `Business type: ${businessType}` : null,
      plan ? `Plan of interest: ${plan}` : null,
      message ? `\nMessage:\n${message}` : null,
    ]
      .filter(Boolean)
      .join("\n")
  );
  const mailtoHref = `mailto:${SITE_CONFIG.publicEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

  if (status === "confirmed") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-teal/40 bg-white p-7 shadow-[0_20px_50px_-24px_rgba(4,29,92,0.2)] sm:p-8"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-soft text-navy">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-heading text-[1.5rem] font-bold text-ink">
          Demo enquiry received
        </h2>
        <p className="mt-3 text-[1rem] leading-relaxed text-ink-muted">
          {serverMessage}
        </p>
        <p className="mt-3 text-[0.9rem] text-ink-muted">
          Please keep order files and personal shipment data out of email
          threads until a walkthrough scope is agreed.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-secondary mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full px-6 text-[0.9375rem] font-semibold"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_20px_50px_-24px_rgba(4,29,92,0.2)] sm:p-8">
      <div className="mb-6">
        <h2 className="font-heading text-[1.375rem] font-bold text-ink sm:text-[1.5rem]">
          Request a walkthrough demo
        </h2>
        <p className="mt-2 text-[0.9375rem] text-ink-muted">
          Demo enquiry details only. Please do not include order files or
          personal shipment data in this form.
        </p>
      </div>

      {!endpointConfigured ? (
        <div className="mb-6 rounded-2xl border border-[#f2c66d] bg-[#fff9ec] p-4 text-[0.875rem] leading-relaxed text-[#5c3d00]">
          <p className="font-semibold text-[#472f00]">
            Preview notice · email fallback active
          </p>
          <p className="mt-1">
            No server mail endpoint is configured in this preview environment.
            To send your enquiry directly, use{" "}
            <a
              href={`mailto:${SITE_CONFIG.publicEmail}`}
              className="font-semibold underline underline-offset-2"
            >
              {SITE_CONFIG.publicEmail}
            </a>
            . Submitting the form below will also display a prefilled email link
            without recording a false confirmation.
          </p>
        </div>
      ) : null}

      {status === "unconfigured" ? (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-[#f2c66d] bg-[#fff9ec] p-4 text-[0.9rem] leading-relaxed text-[#5c3d00]"
        >
          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#472f00]">
                Email fallback required in this preview
              </p>
              <p className="mt-1">{serverMessage}</p>
              <a
                href={mailtoHref}
                className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-navy px-4 py-2 text-[0.875rem] font-semibold text-white transition-colors hover:bg-navy-mid"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Open draft email to {SITE_CONFIG.publicEmail}
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {status === "error" && serverMessage ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-2xl border border-[#f0b4b0] bg-[#fff2f1] p-4 text-[0.9rem] text-[#8f1d16]"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-[0.875rem] font-semibold text-ink"
            >
              Name <span className="text-[#b42318]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your full name"
              className={`min-h-[46px] w-full rounded-xl border px-3.5 text-[0.96875rem] text-ink placeholder:text-ink-muted/65 transition-colors ${
                errors.name
                  ? "border-[#c4322a] bg-[#fff7f7]"
                  : "border-line bg-page/55 hover:border-[#9eb9e3] focus:bg-white"
              }`}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                className="mt-1.5 text-[0.8125rem] font-medium text-[#b42318]"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-[0.875rem] font-semibold text-ink"
            >
              Work email <span className="text-[#b42318]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="name@company.co.uk"
              className={`min-h-[46px] w-full rounded-xl border px-3.5 text-[0.96875rem] text-ink placeholder:text-ink-muted/65 transition-colors ${
                errors.email
                  ? "border-[#c4322a] bg-[#fff7f7]"
                  : "border-line bg-page/55 hover:border-[#9eb9e3] focus:bg-white"
              }`}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                className="mt-1.5 text-[0.8125rem] font-medium text-[#b42318]"
              >
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-company"
              className="mb-1.5 block text-[0.875rem] font-semibold text-ink"
            >
              Company <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              aria-invalid={Boolean(errors.company)}
              placeholder="Brand or 3PL name"
              className="min-h-[46px] w-full rounded-xl border border-line bg-page/55 px-3.5 text-[0.96875rem] text-ink placeholder:text-ink-muted/65 transition-colors hover:border-[#9eb9e3] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block text-[0.875rem] font-semibold text-ink"
            >
              Phone <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              placeholder="+44 7..."
              className="min-h-[46px] w-full rounded-xl border border-line bg-page/55 px-3.5 text-[0.96875rem] text-ink placeholder:text-ink-muted/65 transition-colors hover:border-[#9eb9e3] focus:bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-business-type"
              className="mb-1.5 block text-[0.875rem] font-semibold text-ink"
            >
              Business type{" "}
              <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <select
              id="contact-business-type"
              name="businessType"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-line bg-page/55 px-3.5 text-[0.96875rem] text-ink transition-colors hover:border-[#9eb9e3] focus:bg-white"
            >
              <option value="">Select business type</option>
              {BUSINESS_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-plan"
              className="mb-1.5 block text-[0.875rem] font-semibold text-ink"
            >
              Plan of interest{" "}
              <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <select
              id="contact-plan"
              name="plan"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-line bg-page/55 px-3.5 text-[0.96875rem] text-ink transition-colors hover:border-[#9eb9e3] focus:bg-white"
            >
              <option value="">Select a planned tier</option>
              {PLAN_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-[0.875rem] font-semibold text-ink"
          >
            Short message{" "}
            <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            placeholder="Tell us briefly what packaging questions you want to cover in the walkthrough."
            className="w-full rounded-xl border border-line bg-page/55 px-3.5 py-3 text-[0.96875rem] text-ink placeholder:text-ink-muted/65 transition-colors hover:border-[#9eb9e3] focus:bg-white"
          />
          {errors.message ? (
            <p className="mt-1.5 text-[0.8125rem] font-medium text-[#b42318]">
              {errors.message}
            </p>
          ) : null}
        </div>

        <p className="text-[0.84375rem] leading-relaxed text-ink-muted">
          By submitting this enquiry, you agree that we may reply regarding your
          demo request. Please confirm our final privacy notice on the{" "}
          <a
            href="/privacy"
            className="font-medium text-electric underline underline-offset-2 hover:text-navy"
          >
            Privacy Notice
          </a>{" "}
          page.
        </p>

        <div className="pt-1">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-primary inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-7 text-[0.96875rem] font-semibold disabled:opacity-70 sm:w-auto"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending enquiry...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Request demo walkthrough
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
