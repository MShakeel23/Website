import type { Metadata, Viewport } from "next";
import { Inter, Barlow } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CompanySettingsProvider } from "@/context/CompanySettingsContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { buildOrganizationJsonLd } from "@/utils/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tamdrill.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tamdrill | Industrial Heavy Drilling Tools & Equipment Supplier",
    template: "%s | Tamdrill",
  },
  description:
    "Tamdrill is a premium B2B supplier of industrial heavy drilling tools for oil & gas, mining, and construction. Serving UAE, Saudi Arabia, GCC, and Asia-Pacific. Browse our full product catalog.",
  keywords: [
    "industrial drilling tools",
    "heavy drilling equipment",
    "drill bits supplier",
    "drill pipes UAE",
    "oil gas drilling tools",
    "mining drilling equipment",
    "downhole tools supplier",
    "stabilizers reamers",
    "API drilling tools",
    "B2B drilling supplier Dubai",
    "drilling equipment Saudi Arabia",
    "Tamdrill",
  ].join(", "),
  authors: [{ name: "Tamdrill", url: SITE_URL }],
  creator: "Tamdrill",
  publisher: "Tamdrill Industrial Heavy Drilling Tools LLC",
  category: "Industrial Equipment",
  classification: "Business",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Tamdrill",
    title: "Tamdrill | Industrial Heavy Drilling Tools & Equipment Supplier",
    description:
      "Premium B2B supplier of industrial drilling tools. Serving UAE, KSA, GCC, and APAC with API-certified drill bits, pipes, stabilizers, and downhole tools.",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Tamdrill — Industrial Heavy Drilling Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@tamdrill",
    creator: "@tamdrill",
    title: "Tamdrill | Industrial Heavy Drilling Tools & Equipment Supplier",
    description:
      "Premium B2B drilling tools supplier. API-certified products for oil & gas, mining, and construction across UAE, KSA & APAC.",
    images: ["/images/og-default.jpg"],
  },
  robots: {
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION ?? "",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0f172a" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${barlow.variable}`}>
      <head>
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <CompanySettingsProvider>
          <Navbar />
          <main id="main-content" className="flex-1" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </CompanySettingsProvider>
      </body>
    </html>
  );
}
