import type { Metadata, Viewport } from "next";
import { Inter, Barlow } from "next/font/google";
import "./globals.css";
import { CompanySettingsProvider } from "@/context/CompanySettingsContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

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
    default: "TAMDRILL | Advanced Drilling Tool Solutions",
    template: "%s | TAMDRILL",
  },
  description:
    "Global provider of advanced drilling tool solutions, delivering high-performance products engineered for demanding ground conditions. UAE · Saudi Arabia · Hong Kong · Türkiye.",
  keywords: [
    "drilling tool solutions",
    "top hammer drilling",
    "DTH hammer",
    "cluster drill tools",
    "drilling equipment UAE",
    "drilling tools Saudi Arabia",
    "TAMDRILL",
  ].join(", "),
  authors: [{ name: "TAMDRILL", url: SITE_URL }],
  creator: "TAMDRILL",
  publisher: "TAMDRILL",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "TAMDRILL",
    title: "TAMDRILL | Advanced Drilling Tool Solutions",
    description:
      "Global provider of advanced drilling tool solutions for mining, tunneling, quarrying, and foundation drilling.",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "TAMDRILL — Advanced Drilling Tool Solutions",
      },
    ],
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
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#2a82be",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

/* Inline script injected before paint to read localStorage and set
   [data-theme] on <html>, preventing flash-of-wrong-theme (FOWT). */
const FOWT_SCRIPT = `(function(){try{var t=localStorage.getItem('tamdrill-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia('(prefers-color-scheme:light)').matches){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${barlow.variable}`}>
      {/* FOWT prevention — must run synchronously before first paint */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: FOWT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <ThemeProvider>
          <CompanySettingsProvider>
            <Navbar />
            <main id="main-content" className="flex-1" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </CompanySettingsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
