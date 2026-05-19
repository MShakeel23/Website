export interface ProductSpec {
  label: string;
  value: string;
  unit?: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export type ProductCategory =
  | "drill-bits"
  | "drill-pipes"
  | "stabilizers"
  | "reamers"
  | "fishing-tools"
  | "downhole-tools"
  | "surface-equipment"
  | "accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: ProductCategory;
  subcategory?: string;
  partNumber?: string;
  images: ProductImage[];
  specs: ProductSpec[];
  applications: string[];
  standards?: string[];
  inStock: boolean;
  isFeatured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}
