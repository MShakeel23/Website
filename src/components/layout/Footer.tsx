"use client";

import React from "react";
import Link from "next/link";
import { useCompanySettings } from "@/context/CompanySettingsContext";
import type { FooterLinkGroup } from "@/types/navigation";

const FOOTER_LINKS: FooterLinkGroup[] = [
  {
    title: "Products",
    links: [
      { label: "Top Hammer Drilling Tools", href: "/products#top-hammer" },
      { label: "Down The Hole (DTH) Tools", href: "/products#dth" },
      { label: "Cluster Drill Tools", href: "/products#cluster" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About TAMDRILL", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Request a Quote", href: "/contact#quote" },
    ],
  },
];

function OfficeCard({
  country,
  name,
  address,
  email,
  phoneWhatsapp,
}: {
  country: string;
  name: string;
  address: string;
  email: string;
  phoneWhatsapp: string;
}) {
  return (
    <div
      className="rounded-lg border p-4"
      style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-elevated)" }}
    >
      <span
        className="inline-block rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white"
        style={{ backgroundColor: "var(--color-brand-500)" }}
      >
        {country}
      </span>
      <h3 className="mt-2 font-heading text-sm font-bold" style={{ color: "var(--text-primary)" }}>
        {name}
      </h3>
      <address className="mt-2 space-y-1 not-italic">
        <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {address}
        </p>
        <p>
          <a
            href={`tel:${phoneWhatsapp.replace(/\s+/g, "")}`}
            className="text-xs transition-colors"
            style={{ color: "var(--text-secondary)" }}
            aria-label={`Call ${country} office at ${phoneWhatsapp}`}
          >
            {phoneWhatsapp}
          </a>
        </p>
        <p>
          <a
            href={`mailto:${email}`}
            className="text-xs transition-colors"
            style={{ color: "var(--text-secondary)" }}
          >
            {email}
          </a>
        </p>
      </address>
    </div>
  );
}

export function Footer() {
  const { settings } = useCompanySettings();
  const currentYear = new Date().getFullYear();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.companyName,
    url: settings.websiteUrl,
    logo: `${settings.websiteUrl}${settings.logoUrl}`,
    description: settings.coreIdentity,
    slogan: settings.tagline,
  };

  const localBusinessesSchema = settings.offices.map((office) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: office.name,
    address: office.address,
    email: office.email,
    telephone: office.phoneWhatsapp,
  }));

  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      className="mt-auto border-t"
      style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      {localBusinessesSchema.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="container-site py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${settings.companyName} — Homepage`} className="inline-flex items-center gap-2">
              <span className="font-heading text-xl font-black tracking-tight" style={{ color: "var(--color-brand-500)" }}>
                {settings.companyName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {settings.tagline}
            </p>
          </div>

          {/* Nav Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            {FOOTER_LINKS.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5" role="list">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm transition-colors"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Offices */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
              Our Offices
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
              {settings.offices.map((office) => (
                <OfficeCard
                  key={office.country}
                  country={office.country}
                  name={office.name}
                  address={office.address}
                  phoneWhatsapp={office.phoneWhatsapp}
                  email={office.email}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="container-site flex items-center justify-between py-5">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            &copy; {currentYear} {settings.companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
