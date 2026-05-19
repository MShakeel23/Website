import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/utils/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInScroll } from "@/components/ui/FadeInScroll";

export const metadata: Metadata = buildMetadata({
  title: "Drilling Tools Product Catalog",
  description:
    "Browse TAMDRILL's complete catalog of advanced drilling tools — Top Hammer tools, DTH hammers & bits, Cluster Drill systems, and DTH Drill Pipes. Engineered for demanding ground conditions worldwide.",
  keywords: [
    "top hammer drilling tools",
    "DTH hammer bits",
    "cluster drill tools",
    "drilling tools catalog UAE",
    "advanced drilling equipment",
  ],
  canonicalPath: "/products",
});

const CATEGORIES = [
  {
    id: "top-hammer",
    name: "Top Hammer Drilling Tools",
    href: "/products/top-hammer",
    description:
      "High-performance components designed to transmit impact energy from a hydraulic drifter to the rock. Ideal for high speed and efficiency in shallow to medium-depth holes. Includes Shank Adapters, Drill Rods (MF & Standard), Couplings, and Drill Bits.",
    modules: [
      "Module A.1 — Light-Duty Rock Drilling Tools (28–42 mm, < 7 m depth)",
      "Module A.2 — Drifting and Tunneling Tools",
      "Module A.3 — Bench Drilling Tools",
    ],
  },
  {
    id: "dth",
    name: "Down The Hole (DTH) Drilling Tools",
    href: "/products/dth-systems",
    description:
      "Comprehensive ranges covering drilling sizes from 89 mm to 1600 mm. Direct-impact energy produces rapid drilling and lower operating costs. Bottom-of-hole hammering keeps holes exceptionally straight.",
    modules: [
      "Module B.1 — DTH Hammer",
      "Module B.2 — DTH Bits (high-quality alloy steel, heat-treated)",
      "Module B.4 — DTH Drill Pipes",
    ],
  },
  {
    id: "cluster",
    name: "Cluster Drill Tools (TCD Series)",
    href: "/products/cluster-drills",
    description:
      "Combines multiple sub-hammers within a single body canister to drill large diameter pile foundations efficiently in hard rock formations. Available in forward and reverse circulation configurations.",
    modules: [
      "Simultaneous sub-hammer operation",
      "Modular design for component replacement",
      "Eco-friendly reverse circulation option",
    ],
  },
];

export default function ProductsPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 z-0 opacity-[0.03] bg-industrial-grid pointer-events-none" />
      <div className="absolute inset-0 z-0 radial-shimmer pointer-events-none" />

      {/* Products Catalog Header */}
      <PageHero
        title="Industrial Drilling Tool Catalog"
        subtitle="Precision engineered systems to maximize penetration rates across all geological formations."
        breadcrumbs={[{ label: "Products", href: "/products" }]}
        imagePath="/images/hero-drilling-rig.jpg"
      />

      {/* Categories */}
      <section
        aria-labelledby="categories-label"
        className="relative z-10 py-16 lg:py-24"
      >
        <div className="container-site">
          <h2 id="categories-label" className="sr-only">Product categories</h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {CATEGORIES.map((cat, idx) => (
              <FadeInScroll key={cat.id} delay={0.1 + idx * 0.1}>
                <article
                  id={cat.id}
                  className="card-product flex flex-col scroll-mt-24 h-full"
                >
                  <h3
                    className="font-heading text-xl font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {cat.name}
                  </h3>
                  <p
                    className="mt-3 flex-1 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {cat.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {cat.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2 text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--color-brand-500)" }}
                          aria-hidden="true"
                        />
                        {mod}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-col gap-3">
                    <Link href={cat.href} className="btn-primary text-xs px-4 py-2 text-center w-full">
                      View Technical Specifications
                    </Link>
                    <Link href="/contact#quote" className="btn-secondary text-xs px-4 py-2 text-center w-full">
                      Enquire Now
                    </Link>
                  </div>
                </article>
              </FadeInScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry CTA */}
      <section
        aria-label="Inquiry call to action"
        className="relative z-10 border-t py-16 lg:py-20"
        style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
      >
        <div className="container-site text-center">
          <FadeInScroll delay={0.1}>
            <h2
              className="font-heading text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Need a specific product or configuration?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Contact our technical sales team with your requirements — we engineer to specification.
            </p>
            <div className="mt-8">
              <Link href="/contact" className="btn-primary">Submit a Custom Inquiry</Link>
            </div>
          </FadeInScroll>
        </div>
      </section>
    </main>
  );
}
