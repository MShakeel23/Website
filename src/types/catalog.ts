export interface OfficeLocation {
  country: string;
  name: string;
  address: string;
  email: string;
  phoneWhatsapp: string;
}

export interface ProductParameter {
  name: string;
  value: string;
}

export interface SubProduct {
  id: string;
  name: string;
  description?: string;
  details?: string[];
  parameters?: ProductParameter[];
}

export interface ProductModule {
  id: string;
  name: string;
  definition: string;
  applications?: string;
  parameters?: ProductParameter[];
  targetRigCompatibility?: string;
  mechanics?: string;
  selectionRule?: string;
  concreteAdvantages?: string;
  classifications?: string[];
  statedAdvantages?: string;
  subProducts?: SubProduct[];
}

export interface ProductCategory {
  id: string;
  name: string;
  semanticDefinition: string;
  subProductsAndComponents?: SubProduct[];
  systemicPerformanceValues?: ProductParameter[];
  sectorApplications?: string;
  modules: ProductModule[];
}

export interface CatalogData {
  categories: ProductCategory[];
}

export interface CompanyInfo {
  companyName: string;
  tagline: string;
  coreIdentity: string;
  coreMission: string;
  offices: OfficeLocation[];
}
