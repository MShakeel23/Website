"use client";

import React from "react";

const PRODUCT_OPTIONS = [
  { value: "top-hammer", label: "Top Hammer Drilling Tools" },
  { value: "dth-hammer", label: "Down The Hole (DTH) Hammer" },
  { value: "dth-bits", label: "Down The Hole (DTH) Bits" },
  { value: "cluster", label: "Cluster Drill Tools (TCD Series)" },
  { value: "dth-pipes", label: "DTH Drill Pipes" },
  { value: "other", label: "Other / Multiple Categories" },
];

const inputStyle: React.CSSProperties = {
  borderColor: "var(--border-default)",
  backgroundColor: "var(--bg-elevated)",
  color: "var(--text-primary)",
};

const focusIn = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  e.currentTarget.style.borderColor = "var(--color-brand-500)";
};
const focusOut = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  e.currentTarget.style.borderColor = "var(--border-default)";
};

const fieldClass = "rounded-lg border px-4 py-3 text-sm outline-none transition-colors duration-150 w-full";

export function QuoteForm() {
  return (
    <form
      action="mailto:sales@tamdrill.com"
      method="get"
      encType="text/plain"
      className="mt-10 grid gap-5 sm:grid-cols-2"
      aria-label="Quote request form"
    >
      {/* Full Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="q-name" className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          Full Name <span aria-hidden="true" style={{ color: "var(--color-brand-500)" }}>*</span>
        </label>
        <input id="q-name" name="name" type="text" required placeholder="Ahmed Al-Rashid"
          autoComplete="name"
          className={fieldClass} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
      </div>

      {/* Company */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="q-company" className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          Company Name <span aria-hidden="true" style={{ color: "var(--color-brand-500)" }}>*</span>
        </label>
        <input id="q-company" name="company" type="text" required placeholder="XYZ Drilling Co."
          autoComplete="organization"
          className={fieldClass} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="q-email" className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          Email Address <span aria-hidden="true" style={{ color: "var(--color-brand-500)" }}>*</span>
        </label>
        <input id="q-email" name="email" type="email" required placeholder="you@company.com"
          autoComplete="email"
          className={fieldClass} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="q-phone" className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          Phone / WhatsApp
        </label>
        <input id="q-phone" name="phone" type="tel" placeholder="+971 52 498 3467"
          autoComplete="tel"
          className={fieldClass} style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
      </div>

      {/* Product Interest */}
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="q-product" className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          Product / Category of Interest <span aria-hidden="true" style={{ color: "var(--color-brand-500)" }}>*</span>
        </label>
        <select id="q-product" name="product" required
          autoComplete="off"
          className={`${fieldClass} appearance-none`} style={inputStyle} onFocus={focusIn} onBlur={focusOut}
        >
          <option value="">— Select a product category —</option>
          {PRODUCT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Project Description */}
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="q-message" className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
          Project Description & Requirements <span aria-hidden="true" style={{ color: "var(--color-brand-500)" }}>*</span>
        </label>
        <textarea id="q-message" name="message" rows={4} required
          autoComplete="off"
          placeholder="Describe your drilling application, required hole diameter, depth, rock formation, quantity needed, and specific technical requirements..."
          className={`${fieldClass} resize-y`} style={inputStyle} onFocus={focusIn} onBlur={focusOut}
        />
      </div>

      {/* Submit */}
      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full justify-center py-3.5 text-base font-bold">
          Send Quote Request →
        </button>
        <p className="mt-3 text-center text-xs" style={{ color: "var(--text-muted)" }}>
          By submitting, you agree to be contacted by our sales team. Response within 1 business day.
        </p>
      </div>
    </form>
  );
}
