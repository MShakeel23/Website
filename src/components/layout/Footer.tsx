"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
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
  whatsappNumber,
}: {
  country: string;
  name: string;
  address: string;
  email: string;
  phoneWhatsapp: string;
  whatsappNumber?: string;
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
      <address className="mt-2 space-y-1.5 not-italic">
        <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {address}
        </p>
        <p>
          <a
            href={`tel:${phoneWhatsapp.replace(/\s+/g, "")}`}
            className="text-xs transition-colors hover:underline"
            style={{ color: "var(--text-secondary)" }}
            aria-label={`Call ${country} office at ${phoneWhatsapp}`}
          >
            {phoneWhatsapp}
          </a>
        </p>
        {whatsappNumber && (
          <p className="flex items-center gap-1.5">
            {/* WhatsApp brand icon */}
            <svg className="h-3 w-3 shrink-0" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
            <a
              href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium transition-colors hover:underline"
              aria-label={`WhatsApp ${country} office`}
              style={{ color: "#25D366" }}
            >
              WhatsApp
            </a>
          </p>
        )}
        <p>
          <a
            href={`mailto:${email}`}
            className="text-xs transition-colors hover:underline"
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
            <Link href="/" aria-label={`${settings.companyName} — Homepage`} className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-2">
              <div className="relative h-7 w-7 transition-transform duration-300 group-hover:scale-105 lg:h-8 lg:w-8">
                <Image
                  src="/images/logo.svg"
                  alt={`${settings.companyName} Logo`}
                  fill
                  className="object-contain grayscale contrast-200 brightness-200 opacity-80"
                />
              </div>
              <span className="font-heading text-xl font-black tracking-tight" style={{ color: "var(--text-primary)" }}>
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
                  whatsappNumber={office.whatsappNumber}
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
