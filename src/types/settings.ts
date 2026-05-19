export interface OfficeLocation {
  country: string;
  name: string;
  address: string;
  email: string;
  phoneWhatsapp: string;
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
