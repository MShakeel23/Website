"use client";

import React from "react";
import { useCompanySettings } from "@/context/CompanySettingsContext";

export function ContactPageClient() {
  const { settings } = useCompanySettings();
  const primaryEmail = "sales@tamdrill.com";

  return (
    <>
      {/* Page Header */}
      <section
        aria-labelledby="contact-heading"
        className="relative bg-steel-950 py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(42,130,190,0.08),transparent_50%)]"
        />
        <div className="container-site relative">
          <div className="max-w-3xl">
            <span className="section-label">Contact Us</span>
            <h1 id="contact-heading" className="section-heading">
              Speak to Our Global Sales Network
            </h1>
            <p className="section-subheading">
              Reach out to any of our four international offices for product inquiries,
              technical specifications, pricing, and order lead times.
            </p>
          </div>
        </div>
      </section>

      {/* Office Cards + Inquiry CTA */}
      <section aria-label="Office contact details and inquiry" className="py-12 lg:py-16">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Left: Office List */}
            <div>
              <h2 className="font-heading text-xl font-bold text-white">
                Our Global Offices
              </h2>
              <div className="mt-6 space-y-6">
                {settings.offices.map((office) => (
                  <div
                    key={office.country}
                    className="rounded-xl border border-steel-700 bg-steel-900/50 p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="inline-block rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wide bg-brand-600 text-white">
                            {office.country}
                          </span>
                        </div>
                        <h3 className="mt-2 font-heading text-lg font-bold text-white">
                          {office.name}
                        </h3>
                      </div>
                    </div>

                    <address className="mt-4 space-y-3 not-italic">
                      {/* Address */}
                      <div className="flex items-start gap-3">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                          />
                        </svg>
                        <p className="text-sm leading-relaxed text-steel-300">
                          {office.address}
                        </p>
                      </div>

                      {/* Phone / WhatsApp */}
                      <div className="flex items-center gap-3">
                        <svg
                          className="h-4 w-4 shrink-0 text-brand-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                          />
                        </svg>
                        <a
                          href={`tel:${office.phoneWhatsapp.replace(/\s+/g, "")}`}
                          className="text-sm text-steel-300 transition-colors hover:text-brand-400"
                          aria-label={`Call ${office.country} office at ${office.phoneWhatsapp}`}
                        >
                          {office.phoneWhatsapp}
                        </a>
                      </div>

                      {/* Email */}
                      <div className="flex items-center gap-3">
                        <svg
                          className="h-4 w-4 shrink-0 text-brand-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                          />
                        </svg>
                        <a
                          href={`mailto:${office.email}`}
                          className="text-sm text-steel-300 transition-colors hover:text-brand-400"
                        >
                          {office.email}
                        </a>
                      </div>
                    </address>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Inquiry */}
            <div id="quote">
              <h2 className="font-heading text-xl font-bold text-white">
                Send an Inquiry
              </h2>
              <p className="mt-2 text-sm text-steel-400">
                Fill in the form below and our team will respond within 1 business day.
              </p>
              <div className="mt-6 rounded-xl border border-dashed border-steel-700 bg-steel-900/30 p-8 text-center">
                <p className="text-steel-500 text-sm font-medium">Inquiry Form</p>
                <p className="mt-2 text-xs text-steel-600">
                  Backend form integration to be attached by Lead Engineer.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`mailto:${primaryEmail}`}
                  className="btn-primary flex-1 justify-center"
                  aria-label={`Send email to ${primaryEmail}`}
                >
                  Email Us Directly
                </a>
                <a
                  href="tel:+971524983467"
                  className="btn-secondary flex-1 justify-center"
                  aria-label="Call Tamdrill UAE office"
                >
                  Call UAE Office
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
