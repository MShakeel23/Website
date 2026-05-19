"use client";

import React from "react";
import { useCompanySettings } from "@/context/CompanySettingsContext";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInScroll } from "@/components/ui/FadeInScroll";

export function ContactPageClient() {
  const { settings } = useCompanySettings();

  return (
    <main className="relative">
      <div className="absolute inset-0 z-0 opacity-[0.03] bg-industrial-grid pointer-events-none" />
      <div className="absolute inset-0 z-0 radial-shimmer pointer-events-none" />

      {/* Page Header */}
      <PageHero
        title="Speak to Our Global Sales Network"
        subtitle="Reach out to any of our four international offices for product inquiries, technical specifications, pricing, and order lead times."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        imagePath="/images/hero-logistics.jpg"
      />

      {/* Offices + Inquiry */}
      <section
        aria-label="Office contact details and inquiry"
        className="relative z-10 py-16 lg:py-24"
      >
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Office List */}
            <div>
              <FadeInScroll delay={0.1}>
                <h2
                  className="font-heading text-xl font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Our Global Offices
                </h2>
              </FadeInScroll>
              <div className="mt-6 space-y-5">
                {settings.offices.map((office, idx) => (
                  <FadeInScroll key={office.country} delay={0.2 + idx * 0.1}>
                    <div
                      className="rounded-xl border p-6 transition-colors hover:border-[#2A82BE]/50"
                      style={{
                        borderColor: "var(--border-default)",
                        backgroundColor: "var(--bg-elevated)",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-block rounded px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2A82BE] bg-[#2A82BE]/10"
                        >
                          {office.country}
                        </span>
                      </div>
                      <h3
                        className="mt-4 font-heading text-lg font-bold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {office.name}
                      </h3>
                      <address className="mt-3 space-y-2.5 not-italic">
                        <div className="flex items-start gap-2.5">
                          <svg className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--color-brand-500)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                          </svg>
                          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                            {office.address}
                          </p>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <svg className="h-4 w-4 shrink-0" style={{ color: "var(--color-brand-500)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-2.896-1.596-5.496-4.196-7.092-7.092l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                          </svg>
                          <a
                            href={`tel:${office.phoneWhatsapp.replace(/\s+/g, "")}`}
                            className="text-sm transition-colors hover:underline"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {office.phoneWhatsapp}
                          </a>
                        </div>
                        {office.whatsappNumber && (
                          <div className="flex items-center gap-2.5">
                            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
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
                        <div className="flex items-center gap-2.5">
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
                  </FadeInScroll>
                ))}
              </div>
            </div>

            {/* Inquiry CTA */}
            <div id="quote" className="lg:pl-8">
              <FadeInScroll delay={0.2}>
                <h2 className="font-heading text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                  Send an Inquiry
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  Our global team will respond within 1 business day.
                </p>
                <div className="mt-8">
                  <QuoteForm />
                </div>
              </FadeInScroll>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
