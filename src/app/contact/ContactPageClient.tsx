"use client";

import React from "react";
import { useCompanySettings } from "@/context/CompanySettingsContext";

export function ContactPageClient() {
  const { settings } = useCompanySettings();

  return (
    <>
      {/* Page Header */}
      <section
        aria-labelledby="contact-heading"
        className="relative py-16 lg:py-20"
        style={{ backgroundColor: "var(--bg-page)" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse at bottom right, rgba(42,130,190,0.09) 0%, transparent 55%)" }}
        />
        <div className="container-site relative">
          <div className="max-w-3xl">
            <span className="section-label">Contact Us</span>
            <h1 id="contact-heading" className="section-heading">
              Speak to Our Global Sales Network
            </h1>
            <p className="section-subheading">
              Reach out to any of our four international offices for product
              inquiries, technical specifications, pricing, and order lead times.
            </p>
          </div>
        </div>
      </section>

      {/* Offices + Inquiry */}
      <section
        aria-label="Office contact details and inquiry"
        className="py-12 lg:py-16"
        style={{ backgroundColor: "var(--bg-page)" }}
      >
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Office List */}
            <div>
              <h2
                className="font-heading text-xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Our Global Offices
              </h2>
              <div className="mt-6 space-y-5">
                {settings.offices.map((office) => (
                  <div
                    key={office.country}
                    className="rounded-xl border p-5"
                    style={{
                      borderColor: "var(--border-default)",
                      backgroundColor: "var(--bg-surface)",
                    }}
                  >
                    <span
                      className="inline-block rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white"
                      style={{ backgroundColor: "var(--color-brand-500)" }}
                    >
                      {office.country}
                    </span>
                    <h3
                      className="mt-2 font-heading text-base font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {office.name}
                    </h3>
                    <address className="mt-3 space-y-2 not-italic">
                      <div className="flex items-start gap-2">
                        <svg className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--color-brand-500)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                        </svg>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {office.address}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 shrink-0" style={{ color: "var(--color-brand-500)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                        </svg>
                        <a
                          href={`tel:${office.phoneWhatsapp.replace(/\s+/g, "")}`}
                          className="text-sm transition-colors hover:underline"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {office.phoneWhatsapp}
                        </a>
                      </div>

                      {/* WhatsApp direct link — only for offices with WhatsApp enabled */}
                      {office.whatsappNumber && (
                        <div className="flex items-center gap-2">
                          {/* WhatsApp brand icon */}
                          <svg
                            className="h-4 w-4 shrink-0"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                            style={{ color: "#25D366" }}
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                          </svg>
                          <a
                            href={`https://wa.me/${office.whatsappNumber.replace(/\D/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium transition-colors hover:underline"
                            aria-label={`Chat on WhatsApp with ${office.name}`}
                            style={{ color: "#25D366" }}
                          >
                            Chat on WhatsApp
                          </a>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 shrink-0" style={{ color: "var(--color-brand-500)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                        </svg>
                        <a
                          href={`mailto:${office.email}`}
                          className="text-sm transition-colors hover:underline"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {office.email}
                        </a>
                      </div>
                    </address>
                  </div>
                ))}
              </div>
            </div>

            {/* Inquiry CTA */}
            <div id="quote">
              <h2 className="font-heading text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                Send an Inquiry
              </h2>
              <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
                Our global team will respond within 1 business day.
              </p>
              <div
                className="mt-6 rounded-xl border border-dashed p-8 text-center"
                style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-elevated)" }}
              >
                <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>Inquiry Form</p>
                <p className="mt-2 text-xs" style={{ color: "var(--text-muted)" }}>
                  Backend form integration to be attached by Lead Engineer.
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href="mailto:sales@tamdrill.com"
                  className="btn-primary flex-1 justify-center"
                >
                  Email Us Directly
                </a>
                <a
                  href="tel:+971524983467"
                  className="btn-secondary flex-1 justify-center"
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
