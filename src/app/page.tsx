import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { buildMetadata } from "@/utils/seo";

export const metadata: Metadata = buildMetadata({
  title: "TAMDRILL | Advanced Drilling Tool Solutions",
  description:
    "Global provider of advanced drilling tool solutions, delivering high-performance products engineered for demanding ground conditions.",
  keywords: [
    "advanced drilling tool solutions",
    "high-performance drilling tools",
    "top hammer drilling tools",
    "down the hole hammer",
    "DTH drilling tools",
    "cluster drill tools"
  ],
  canonicalPath: "/",
  ogType: "website",
});

const PRODUCT_CATEGORIES = [
  {
    name: "Top Hammer Drilling Tools",
    description: "High-performance components designed to transmit impact energy from a hydraulic drifter (hammer) to the rock. Ideal for high speed and efficiency in shallow to medium-depth holes.",
    href: "/products#top-hammer",
    icon: "🔨",
  },
  {
    name: "Down The Hole (DTH) Drilling Tools",
    description: "Comprehensive ranges of down-the-hole hammers and bits covering drilling sizes from 89 mm to 1600 mm. Built to maximize productivity, reduce downtime, and adapt to diverse geological formations.",
    href: "/products#dth",
    icon: "🕳️",
  },
  {
    name: "Cluster Drill Tools",
    description: "Combines multiple sub-hammers within a single body canister to drill large diameter pile foundations efficiently in hard rock formations. Available in forward and reverse circulation configurations.",
    href: "/products#cluster",
    icon: "⚙️",
  }
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden bg-steel-950 pt-16 pb-24 lg:pt-24 lg:pb-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(42,130,190,0.12),transparent_60%)]"
        />
        <div className="container-site relative">
          <div className="mx-auto max-w-4xl text-center">
            <span className="section-label">
              TAMDRILL
            </span>
            <h1
              id="hero-heading"
              className="mt-4 font-heading text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight"
            >
              Advanced <span className="text-brand-500">Drilling Tool</span> Solutions
            </h1>
            <p className="section-subheading mx-auto mt-6 text-xl">
              Global provider of advanced drilling tool solutions, delivering high-performance products engineered for demanding ground conditions.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/products" className="btn-primary text-base px-8 py-4">
                Browse Product Catalog
              </Link>
              <Link href="/contact" className="btn-secondary text-base px-8 py-4">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Identity Section */}
      <section
        aria-labelledby="identity-heading"
        className="border-y border-steel-800 bg-steel-900/50 py-16 lg:py-24"
      >
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h2 id="identity-heading" className="section-heading text-3xl">
                Over 20 Years of Combined Industry Expertise
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-steel-400">
                TAMDRILL integrates research and development with a robust international sales network to ensure consistent quality, innovation, and customer support worldwide.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-steel-400">
                <strong>Our Core Mission:</strong> Optimizing drilling efficiency, reducing operational costs, and maximizing productivity through precision-engineered tools and continuous technological improvement.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-steel-700 bg-steel-800/50 p-6 text-center">
                <div className="text-3xl font-black text-brand-400">20+</div>
                <div className="mt-2 text-sm text-steel-300">Years Expertise</div>
              </div>
              <div className="rounded-lg border border-steel-700 bg-steel-800/50 p-6 text-center">
                <div className="text-3xl font-black text-brand-400">4</div>
                <div className="mt-2 text-sm text-steel-300">Global Hubs</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section
        aria-labelledby="categories-heading"
        className="py-20 lg:py-28"
      >
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">Our Product Range</span>
            <h2 id="categories-heading" className="section-heading">
              Complete Drilling Tool Catalog
            </h2>
            <p className="section-subheading mx-auto">
              Optimizing drilling efficiency and reducing operational costs.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="card-product group flex flex-col"
                aria-label={`Browse ${cat.name}`}
              >
                <div
                  aria-hidden="true"
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-steel-800 text-2xl group-hover:bg-brand-900/40"
                >
                  {cat.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {cat.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-400">
                  {cat.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-400 transition-gap group-hover:gap-2">
                  View specifications
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Targets (Applications) */}
      <section
        aria-labelledby="applications-heading"
        className="border-t border-steel-800 bg-steel-950 py-20 lg:py-28"
      >
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="applications-heading" className="section-heading">
              Operational Application Targets
            </h2>
            <p className="section-subheading mx-auto">
              Precision-engineered tools built for highly variable rock conditions.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {["Mining & Quarrying", "Foundation & Piling", "Waterwell & Geothermal", "Tunnels & Excavation"].map((app) => (
              <div key={app} className="flex flex-col items-center justify-center rounded-lg border border-steel-700 bg-steel-900 p-6 text-center shadow-sm">
                <span className="font-semibold text-steel-300">{app}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section
        aria-labelledby="cta-heading"
        className="bg-brand-900/20 border-y border-brand-900/40 py-16"
      >
        <div className="container-site text-center">
          <h2 id="cta-heading" className="section-heading">
            Ready to Optimize Your Drilling Operations?
          </h2>
          <p className="section-subheading mx-auto mt-4">
            Reach out to our global offices in UAE, Saudi Arabia, Hong Kong, or Turkiye.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn-primary px-8 py-4 text-base">
              Contact Our Sales Network
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
