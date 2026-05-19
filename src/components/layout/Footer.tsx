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

function FooterOfficeCard({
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
    <div className="rounded-lg border border-steel-700 bg-steel-900/50 p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="inline-block rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide bg-brand-600 text-white">
          {country}
        </span>
      </div>
      <h3 className="font-heading text-sm font-bold text-white">
        {name}
      </h3>
      <address className="mt-2 space-y-1 not-italic">
        <p className="text-xs leading-relaxed text-steel-400">{address}</p>
        <p>
          <a
            href={`tel:${phoneWhatsapp}`}
            className="text-xs text-steel-300 transition-colors hover:text-brand-400"
            aria-label={`Call our ${country} office at ${phoneWhatsapp}`}
          >
            {phoneWhatsapp}
          </a>
        </p>
        <p>
          <a
            href={`mailto:${email}`}
            className="text-xs text-steel-300 transition-colors hover:text-brand-400"
            aria-label={`Email our ${country} office at ${email}`}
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
    "name": settings.companyName,
    "url": settings.websiteUrl,
    "logo": `${settings.websiteUrl}${settings.logoUrl}`,
    "description": settings.coreIdentity,
    "slogan": settings.tagline
  };

  const localBusinessesSchema = settings.offices.map(office => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": office.name,
    "address": office.address,
    "email": office.email,
    "telephone": office.phoneWhatsapp
  }));

  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      className="mt-auto border-t border-steel-800 bg-steel-950"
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

      <div className="container-site py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${settings.companyName} — Homepage`}
              className="inline-flex items-center gap-3"
            >
              <div className="relative h-10 w-10">
                <Image
                  src={settings.logoUrl}
                  alt={settings.logoAlt}
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <span className="font-heading text-xl font-bold text-white">
                {settings.companyName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-steel-400">
              {settings.tagline}
            </p>
          </div>

          {/* Nav Link Groups */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            {FOOTER_LINKS.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-steel-400">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5" role="list">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-steel-400 transition-colors hover:text-brand-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Office Locations */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-steel-400">
              Our Offices
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
              {settings.offices.map((office) => (
                <FooterOfficeCard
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

      {/* Bottom Bar */}
      <div className="border-t border-steel-800">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-center text-xs text-steel-500 sm:text-left">
            &copy; {currentYear} {settings.companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
