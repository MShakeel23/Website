import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/utils/seo";

export const metadata: Metadata = buildMetadata({
  title: "Drilling Tools Product Catalog",
  description:
    "Browse Tamdrill's complete B2B catalog of industrial drilling tools — drill bits, drill pipes, stabilizers, reamers, downhole tools, fishing tools, and surface equipment. API-certified. Global supply.",
  keywords: [
    "drilling tools catalog",
    "industrial drilling equipment B2B",
    "drill bits supplier UAE",
    "downhole tools catalog",
    "API drilling tools supplier",
    "drilling equipment GCC",
  ],
  canonicalPath: "/products",
});

const CATEGORIES = [
  {
    slug: "drill-bits",
    name: "Drill Bits",
    description:
      "PDC, roller cone, and diamond drill bits engineered for precision penetration across all formation types.",
    count: null,
  },
  {
    slug: "drill-pipes",
    name: "Drill Pipes",
    description:
      "API-certified drill pipes available in a full range of grades, OD sizes, weights, and connection types.",
    count: null,
  },
  {
    slug: "stabilizers",
    name: "Stabilizers",
    description:
      "Integral blade, welded blade, and sleeve-type stabilizers for BHA stability and directional control.",
    count: null,
  },
  {
    slug: "reamers",
    name: "Reamers",
    description:
      "Hole openers, bi-center bits, and underreamers for efficient wellbore enlargement and casing runs.",
    count: null,
  },
  {
    slug: "downhole-tools",
    name: "Downhole Tools",
    description:
      "Drilling jars, shock subs, float equipment, centralizers, and specialty downhole assemblies.",
    count: null,
  },
  {
    slug: "fishing-tools",
    name: "Fishing Tools",
    description:
      "Overshots, spears, impression blocks, mills, and retrieving magnets for wellbore recovery.",
    count: null,
  },
  {
    slug: "surface-equipment",
    name: "Surface Equipment",
    description:
      "Swivels, kelly drives, rotary tables, and surface BOP accessories for rig operations.",
    count: null,
  },
  {
    slug: "accessories",
    name: "Accessories",
    description:
      "Thread protectors, crossover subs, lifts, and handling equipment for complete rig inventory.",
    count: null,
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Page Header */}
      <section
        aria-labelledby="products-heading"
        className="relative bg-steel-950 py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(220,38,38,0.08),transparent_50%)]"
        />
        <div className="container-site relative">
          <div className="max-w-3xl">
            <span className="section-label">Product Catalog</span>
            <h1 id="products-heading" className="section-heading">
              Industrial Drilling Tools &amp; Equipment
            </h1>
            <p className="section-subheading">
              API-certified products for every stage of your drilling program.
              Select a category to browse specifications, dimensions, and
              inquiry options.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section aria-labelledby="categories-heading" className="py-12 lg:py-16">
        <div className="container-site">
          <h2 id="categories-heading" className="sr-only">
            Product categories
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="card-product group flex flex-col"
                aria-label={`Browse ${cat.name}`}
              >
                <h2 className="font-heading text-lg font-bold text-white group-hover:text-brand-400 transition-colors">
                  {cat.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-400">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-brand-400 inline-flex items-center gap-1">
                    Browse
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry CTA */}
      <section
        aria-label="Inquiry call to action"
        className="border-t border-steel-800 bg-steel-900/30 py-14"
      >
        <div className="container-site text-center">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Can&apos;t find a specific product?
          </h2>
          <p className="mt-3 text-steel-400">
            Contact our technical sales team with your part number, drawing, or
            specification sheet — we source to order.
          </p>
          <div className="mt-6">
            <Link href="/contact" className="btn-primary">
              Submit a Custom Inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
