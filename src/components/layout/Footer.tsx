"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { useCompanySettings } from "@/context/CompanySettingsContext";
import type { FooterLinkGroup } from "@/types/navigation";

const QUICK_LINKS: FooterLinkGroup = {
  title: "Quick Access Router",
  links: [
    { label: "Home", href: "/" },
    { label: "About TAMDRILL", href: "/about" },
    { label: "Products Catalog", href: "/products" },
    { label: "Contact Us", href: "/contact" },
    { label: "Request a Quote", href: "/contact#quote" },
  ],
};

function OfficeGroup({
  title,
  offices,
}: {
  title: string;
  offices: Array<{
    country: string;
    name: string;
    address: string;
    email: string;
    phoneWhatsapp: string;
    whatsappNumber?: string;
  }>;
}) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
        {title}
      </h3>
      <div className="space-y-6 border-l-2 border-[#2A82BE]/30 pl-4">
        {offices.map((office) => (
          <div key={office.country}>
            <span className="inline-block px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2A82BE] bg-[#2A82BE]/10 rounded mb-2">
              {office.country}
            </span>
            <h4 className="text-sm font-semibold text-slate-200 mb-1.5">
              {office.name}
            </h4>
            <address className="not-italic text-xs text-slate-400 space-y-2">
              <p className="leading-relaxed">{office.address}</p>
              <div className="flex flex-col gap-2 mt-2">
                <a
                  href={`mailto:${office.email}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {office.email}
                </a>
                <a
                  href={`tel:${office.phoneWhatsapp.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {office.phoneWhatsapp}
                </a>
                {office.whatsappNumber && (
                  <a
                    href={`https://wa.me/${office.whatsappNumber.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#25D366] hover:brightness-110 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp Support
                  </a>
                )}
              </div>
            </address>
          </div>
        ))}
      </div>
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

  const menaOffices = settings.offices.filter((o) =>
    o.country.includes("UAE") || o.country.includes("Saudi Arabia")
  );
  const apacEuropeOffices = settings.offices.filter((o) =>
    o.country.includes("Hong Kong") || o.country.includes("Turkiye")
  );

  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      className="mt-auto relative overflow-hidden bg-zinc-950/80 backdrop-blur-md text-slate-300 border-t border-[#2A82BE]/20"
    >
      <div className="absolute inset-0 z-0 opacity-[0.03] bg-industrial-grid pointer-events-none" />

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

      <div className="container-site relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* 1. Brand Matrix */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <Link
              href="/"
              aria-label={`${settings.companyName} — Homepage`}
              className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="relative h-12 w-12 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/logo.svg"
                  alt={`${settings.companyName} Logo`}
                  fill
                  sizes="48px"
                  className="object-contain grayscale contrast-200 brightness-200 opacity-90"
                />
              </div>
              <span className="font-heading text-2xl font-black tracking-tight text-white">
                {settings.companyName}
              </span>
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-slate-400">
              {settings.coreMission}
            </p>
          </div>

          {/* 2. MENA Logistics */}
          <div className="lg:col-span-3">
            <OfficeGroup title="MENA Logistics" offices={menaOffices} />
          </div>

          {/* 3. APAC & Europe Hubs */}
          <div className="lg:col-span-3">
            <OfficeGroup title="APAC & Europe Hubs" offices={apacEuropeOffices} />
          </div>

          {/* 4. Quick Access Router */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
              {QUICK_LINKS.title}
            </h3>
            <ul className="space-y-3" role="list">
              {QUICK_LINKS.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center text-sm font-medium text-slate-300 transition-all duration-200 hover:text-white hover:translate-x-1"
                  >
                    <ChevronRight className="h-4 w-4 opacity-0 -ml-4 mr-0 transition-all duration-200 group-hover:opacity-100 group-hover:mr-1 group-hover:ml-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Status Strip */}
      <div className="relative z-10 border-t border-slate-800 bg-black/40">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} {settings.companyName}. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 font-medium">
            Engineered by <span className="text-[#2A82BE]">Mistravora</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
