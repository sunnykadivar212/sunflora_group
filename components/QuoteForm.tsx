"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

interface FormDataState {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  message?: string;
}

const PROJECT_TYPES = [
  "2BHK Residential Apartment",
  "3BHK Residential Apartment",
  "4BHK Residential Apartment",
  "Luxury Independent / Gated Villa",
  "Custom Villa Construction (On Your Plot)",
  "Residential Interior Fit-Out",
];

const BUDGET_RANGES = [
  "₹55 Lakhs - ₹85 Lakhs",
  "₹85 Lakhs - ₹1.35 Cr",
  "₹1.35 Cr - ₹2.25 Cr",
  "₹2.25 Cr - ₹4 Cr",
  "₹4 Cr+",
];

export function QuoteForm({
  defaultProjectType = "",
}: {
  defaultProjectType?: string;
}) {
  const [form, setForm] = useState<FormDataState>({
    name: "",
    phone: "",
    email: "",
    projectType: PROJECT_TYPES.includes(defaultProjectType)
      ? defaultProjectType
      : "",
    budget: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 7) {
      next.phone = "Please enter a valid phone number (at least 7 digits).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.projectType) {
      next.projectType = "Select a home configuration or service.";
    }
    if (!form.budget) {
      next.budget = "Select an estimated budget range.";
    }
    if (form.message.trim().length < 12) {
      next.message =
        "Please share your preferred location, configuration (2BHK/3BHK/4BHK/Villa), or plot size (min. 12 characters).";
    }
    return next;
  };

  const handleChange = (field: keyof FormDataState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(
          data?.error || "Unable to submit right now. Please call us directly."
        );
        return;
      }
      setSubmittedRef(data.referenceId || "REQ-NEW");
    } catch {
      setServerError(
        "Network error while sending your request. Please try again or call us."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div
        id="quote-form"
        role="status"
        className="scroll-mt-28 rounded-2xl bg-charcoal-950 text-white p-8 sm:p-10 border border-safety-500/40 shadow-xl"
      >
        <div className="w-12 h-12 rounded-xl bg-safety-500 text-charcoal-950 flex items-center justify-center mb-5">
          <CheckCircleIcon className="w-7 h-7" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-safety-400">
          Inquiry Confirmed • Ref #{submittedRef}
        </p>
        <h3 className="font-display text-3xl font-bold uppercase mt-2">
          Thank You, {form.name.split(" ")[0]}.
        </h3>
        <p className="mt-3 text-steel-300 text-sm sm:text-base leading-relaxed">
          Our residential advisory team has received your{" "}
          <span className="text-white font-semibold">{form.projectType}</span>{" "}
          inquiry ({form.budget}). A senior advisor will contact you at{" "}
          <span className="text-white font-semibold">{form.phone}</span> within
          1 business day with floor plans, cost sheets, and site visit slots.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setForm({
              name: "",
              phone: "",
              email: "",
              projectType: "",
              budget: "",
              message: "",
            });
          }}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      id="quote-form"
      onSubmit={handleSubmit}
      noValidate
      className="scroll-mt-28 rounded-3xl bg-white border border-concrete-200/90 shadow-xl p-6 sm:p-8 lg:p-10 space-y-5"
    >
      <div className="border-b border-concrete-200 pb-5">
        <span className="text-xs font-bold uppercase tracking-widest text-safety-600">
          Floor Plans • Cost Sheet • Site Visit
        </span>
        <h2 className="font-display text-3xl font-bold uppercase text-charcoal-950 mt-1">
          Enquire About Apartments &amp; Villas
        </h2>
        <p className="text-sm text-steel-600 mt-1">
          Select 2BHK, 3BHK, 4BHK or Villa below to receive floor plans, price
          sheets, or a custom villa construction estimate.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium"
        >
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="quote-name"
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Aarav Sharma"
            aria-invalid={Boolean(errors.name)}
            className={`w-full px-4 py-3 rounded-xl border bg-concrete-50 text-charcoal-950 text-sm focus:outline-none focus:ring-2 focus:ring-safety-500 ${
              errors.name ? "border-red-500" : "border-concrete-200"
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600 font-medium">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="block text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="quote-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+91 98450 01940"
            aria-invalid={Boolean(errors.phone)}
            className={`w-full px-4 py-3 rounded-xl border bg-concrete-50 text-charcoal-950 text-sm focus:outline-none focus:ring-2 focus:ring-safety-500 ${
              errors.phone ? "border-red-500" : "border-concrete-200"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600 font-medium">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-email"
          className="block text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-1.5"
        >
          Email Address *
        </label>
        <input
          id="quote-email"
          type="email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="aarav@example.com"
          aria-invalid={Boolean(errors.email)}
          className={`w-full px-4 py-3 rounded-xl border bg-concrete-50 text-charcoal-950 text-sm focus:outline-none focus:ring-2 focus:ring-safety-500 ${
            errors.email ? "border-red-500" : "border-concrete-200"
          }`}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600 font-medium">
            {errors.email}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="quote-type"
            className="block text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-1.5"
          >
            Home Configuration *
          </label>
          <select
            id="quote-type"
            value={form.projectType}
            onChange={(e) => handleChange("projectType", e.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            className={`w-full px-4 py-3 rounded-xl border bg-concrete-50 text-charcoal-950 text-sm focus:outline-none focus:ring-2 focus:ring-safety-500 ${
              errors.projectType ? "border-red-500" : "border-concrete-200"
            }`}
          >
            <option value="">Select 2BHK, 3BHK, 4BHK or Villa...</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="mt-1 text-xs text-red-600 font-medium">
              {errors.projectType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-budget"
            className="block text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-1.5"
          >
            Estimated Budget *
          </label>
          <select
            id="quote-budget"
            value={form.budget}
            onChange={(e) => handleChange("budget", e.target.value)}
            aria-invalid={Boolean(errors.budget)}
            className={`w-full px-4 py-3 rounded-xl border bg-concrete-50 text-charcoal-950 text-sm focus:outline-none focus:ring-2 focus:ring-safety-500 ${
              errors.budget ? "border-red-500" : "border-concrete-200"
            }`}
          >
            <option value="">Select budget range...</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="mt-1 text-xs text-red-600 font-medium">
              {errors.budget}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-message"
          className="block text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-1.5"
        >
          Preferred Location, Floor Plan &amp; Timeline *
        </label>
        <textarea
          id="quote-message"
          rows={4}
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us if you're looking for a 2BHK, 3BHK, or 4BHK apartment or villa, preferred neighborhood, or plot dimensions for custom villa construction..."
          aria-invalid={Boolean(errors.message)}
          className={`w-full px-4 py-3 rounded-xl border bg-concrete-50 text-charcoal-950 text-sm focus:outline-none focus:ring-2 focus:ring-safety-500 ${
            errors.message ? "border-red-500" : "border-concrete-200"
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600 font-medium">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-safety-500 hover:bg-safety-400 disabled:opacity-60 text-charcoal-950 font-display text-lg font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
      >
        <span>
          {submitting ? "Sending Inquiry..." : "Request Floor Plans & Quote"}
        </span>
        {!submitting && <ArrowRightIcon className="w-5 h-5" />}
      </button>

      <p className="text-xs text-steel-500 text-center">
        Zero spam, zero obligation. Direct response from our residential
        advisors within 1 business day.
      </p>
    </form>
  );
}
