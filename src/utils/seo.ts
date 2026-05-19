import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tamdrill.com";
const SITE_NAME = "Tamdrill";
const DEFAULT_OG_IMAGE = "/images/og-default.jpg";

export interface SeoConfig {
  title: string;
  description: string;
  keywords?: string[];
  canonicalPath?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

export function buildMetadata(config: SeoConfig): Metadata {
  const {
    title,
    description,
    keywords = [],
    canonicalPath = "",
    ogImage = DEFAULT_OG_IMAGE,
    ogType = "website",
    noIndex = false,
  } = config;

  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(", "),
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      type: ogType,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
      site: "@tamdrill",
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export function buildProductJsonLd(product: {
  name: string;
  description: string;
  image: string;
  sku?: string;
  brand?: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    sku: product.sku,
    brand: {
      "@type": "Brand",
      name: product.brand ?? SITE_NAME,
    },
    url: product.url,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Tamdrill Industrial Heavy Drilling Tools LLC",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.svg`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+971-4-000-0000",
        contactType: "sales",
        areaServed: ["AE", "SA", "HK"],
        availableLanguage: ["English", "Arabic"],
      },
    ],
    sameAs: [
      "https://www.linkedin.com/company/tamdrill",
      "https://twitter.com/tamdrill",
    ],
  };
}
