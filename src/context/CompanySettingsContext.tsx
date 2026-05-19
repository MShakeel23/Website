"use client";

import React, { createContext, useContext } from "react";
import type { CompanySettings, CompanySettingsContextType } from "@/types/settings";

const DEFAULT_SETTINGS: CompanySettings = {
  companyName: "TAMDRILL",
  tagline: "Global provider of advanced drilling tool solutions, delivering high-performance products engineered for demanding ground conditions.",
  coreIdentity: "Over 20 years of combined industry expertise. Integrates research and development with a robust international sales network to ensure consistent quality, innovation, and customer support worldwide.",
  coreMission: "Optimizing drilling efficiency, reducing operational costs, and maximizing productivity through precision-engineered tools and continuous technological improvement.",
  websiteUrl: "https://www.tamdrill.com",
  logoUrl: "/images/logo.svg",
  logoAlt: "TAMDRILL",
  offices: [
    {
      country: "United Arab Emirates (UAE)",
      name: "Tamdrill L.L.C.",
      address: "F-Z Meydan Grandstand, 6th floor, Meydan Road, Dubai, U.A.E.",
      email: "sales@tamdrill.com",
      phoneWhatsapp: "+971524983467",
      whatsappNumber: "+971524983467"
    },
    {
      country: "Saudi Arabia (KSA)",
      name: "TAMDRILL Saudi Arabia",
      address: "AlAndalus Crown Tower, 4th Floor, Madinah Road, Al Faisaliya, Jeddah, Saudi Arabia",
      email: "sales@tamdrill.com",
      phoneWhatsapp: "+966500622967"
    },
    {
      country: "Hong Kong (HK)",
      name: "TAMDRILL Hong Kong",
      address: "RM 2302, 23/F, Lee Garden Two, 28 Yun Ping Road, Causeway Bay, Hong Kong, 99907",
      email: "sales@tamdrill.com",
      phoneWhatsapp: "+971524983467",
      whatsappNumber: "+971524983467"
    },
    {
      country: "Turkiye",
      name: "TAMDRILL Turkiye",
      address: "Doganlar Mah. 1509/1 sk. No:31 Bornova, Izmir, Turkiye",
      email: "sales@tamdrill.com",
      phoneWhatsapp: "+905545462165"
    }
  ]
};

const CompanySettingsContext = createContext<CompanySettingsContextType>({
  settings: DEFAULT_SETTINGS,
});

export function CompanySettingsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CompanySettingsContext.Provider value={{ settings: DEFAULT_SETTINGS }}>
      {children}
    </CompanySettingsContext.Provider>
  );
}

export function useCompanySettings(): CompanySettingsContextType {
  const context = useContext(CompanySettingsContext);
  if (!context) {
    throw new Error(
      "useCompanySettings must be used within a CompanySettingsProvider"
    );
  }
  return context;
}

export { DEFAULT_SETTINGS };
export default CompanySettingsContext;
