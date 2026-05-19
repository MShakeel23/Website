export interface OfficeLocation {
  country: string;
  name: string;
  address: string;
  email: string;
  phoneWhatsapp: string;
  /** WhatsApp-enabled number (international format, no spaces). Only set if WhatsApp is available. */
  whatsappNumber?: string;
}

export interface CompanySettings {
  companyName: string;
  tagline: string;
  coreIdentity: string;
  coreMission: string;
  websiteUrl: string;
  logoUrl: string;
  logoAlt: string;
  offices: OfficeLocation[];
}

export interface CompanySettingsContextType {
  settings: CompanySettings;
}
