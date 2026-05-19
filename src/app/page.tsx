import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/utils/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInScroll } from "@/components/ui/FadeInScroll";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Hammer, CircleDot, Settings } from "lucide-react";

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
    "cluster drill tools",
  ],
  canonicalPath: "/",
  ogType: "website",
});

const PRODUCT_CATEGORIES = [
  {
    name: "Top Hammer Drilling Tools",
    description:
      "High-performance components designed to transmit impact energy from a hydraulic drifter (hammer) to the rock. Ideal for high speed and efficiency in shallow to medium-depth holes.",
    href: "/products#top-hammer",
    icon: <Hammer className="h-6 w-6" strokeWidth={1.5} />,
  },
  {
    name: "Down The Hole (DTH) Drilling Tools",
    description:
      "Comprehensive ranges of down-the-hole hammers and bits covering drilling sizes from 89 mm to 1600 mm. Built to maximize productivity, reduce downtime, and adapt to diverse geological formations.",
    href: "/products#dth",
    icon: <CircleDot className="h-6 w-6" strokeWidth={1.5} />,
  },
  {
    name: "Cluster Drill Tools",
    description:
      "Combines multiple sub-hammers within a single body canister to drill large diameter pile foundations efficiently in hard rock formations. Available in forward and reverse circulation configurations.",
    href: "/products#cluster",
    icon: <Settings className="h-6 w-6" strokeWidth={1.5} />,
  },
];

const APPLICATIONS = [
  "Mining & Quarrying",
  "Foundation & Piling",
  "Waterwell & Geothermal",
  "Tunnels & Excavation",
  "Open-Pit Bench Drilling",
  "Hydropower Excavation",
  "Railway & Highway Tunnels",
  "Oil & Gas Underbalanced",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <PageHero
        title="Advanced Drilling Tool Solutions"
        subtitle="Global provider of advanced drilling tool solutions, delivering high-performance products engineered for demanding ground conditions."
        imagePath="/images/hero-drilling-rig.jpg"
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/products" className="btn-primary px-8 py-3 text-base text-center w-full sm:w-auto">
            Browse Product Catalog
          </Link>
          <Link href="/contact" className="btn-secondary px-8 py-3 text-base text-center w-full sm:w-auto">
            Request a Quote
          </Link>
        </div>
      </PageHero>

      {/* Identity */}
      <section
        aria-labelledby="identity-heading"
        className="border-y py-16 lg:py-24"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-surface)",
        }}
      >
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2
                id="identity-heading"
                className="section-heading text-3xl"
              >
                Over 20 Years of Combined Industry Expertise
              </h2>
              <p
                className="mt-6 text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                TAMDRILL integrates research and development with a robust
                international sales network to ensure consistent quality,
                innovation, and customer support worldwide.
              </p>
              <p
                className="mt-4 leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                <strong style={{ color: "var(--text-secondary)" }}>
                  Core Mission:
                </strong>{" "}
                Optimizing drilling efficiency, reducing operational costs, and
                maximizing productivity through precision-engineered tools and
                continuous technological improvement.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "20+", label: "Years Expertise" },
                { value: "4", label: "Global Offices" },
                { value: "89–1600mm", label: "DTH Size Range" },
                { value: "7°·11°·12°", label: "Taper Rod Angles" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-xl border p-6 text-center"
                  style={{
                    borderColor: "var(--border-default)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  <div
                    className="text-2xl font-black"
                    style={{ color: "var(--color-brand-500)" }}
                  >
                    <AnimatedCounter value={value} />
                  </div>
                  <div
                    className="mt-1 text-xs font-medium"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section
        aria-labelledby="categories-heading"
        className="py-20 lg:py-28"
        style={{ backgroundColor: "var(--bg-page)" }}
      >
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">Product Range</span>
            <h2 id="categories-heading" className="section-heading">
              Complete Drilling Tool Catalog
            </h2>
            <p className="section-subheading mx-auto">
              Precision-engineered tools for highly variable rock conditions.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="card-product group flex flex-col"
                aria-label={`Browse ${cat.name}`}
              >
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg text-2xl text-[var(--color-brand-500)]"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                  aria-hidden="true"
                >
                  {cat.icon}
                </div>
                <h3
                  className="font-heading text-lg font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {cat.name}
                </h3>
                <p
                  className="mt-2 flex-1 text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {cat.description}
                </p>
                <span
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium"
                  style={{ color: "var(--color-brand-500)" }}
                >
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

      {/* Applications */}
      <section
        aria-labelledby="applications-heading"
        className="border-t py-20 lg:py-28"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-surface)",
        }}
      >
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">Sectors Served</span>
            <h2 id="applications-heading" className="section-heading">
              Operational Application Targets
            </h2>
          </div>
          
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Foundation & Geotechnical Piling",
                body: "Our large-diameter DTH and Cluster Drill systems are engineered to handle extreme load-bearing calculations required for urban mega-structures. When drilling massive foundation sockets into solid bedrock, structural integrity is paramount. TAMDRILL tools utilize reverse circulation and even-load distributed multi-hammer technology to rapidly clear cuttings, strictly stabilizing the borehole walls and preventing localized collapse in highly fractured geotechnical zones.",
                delay: 0.1,
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21" />
                  </svg>
                ),
              },
              {
                title: "Quarrying & Open-Pit Bench Mining",
                body: "High-volume surface extraction demands rigorous step-cut parameters and optimized blast fragmentation patterns. TAMDRILL Top Hammer extension rods and heavily reinforced button bits are designed to deliver exceptional percussive wave transmission. This ensures rapid penetration velocities, flawlessly straight blast holes, and ultimately, a significant reduction in the total cost-per-foot metrics for large-scale mining operators.",
                delay: 0.2,
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l5.652-4.654m5.603-5.95c.197-.01.385.043.565.15l2.82 2.82c.107.18.16.368.15.565a2.8 2.8 0 0 1-.82 1.926l-.28.28a2.8 2.8 0 0 1-3.963 0l-.28-.28a2.8 2.8 0 0 1 0-3.963l.28-.28c.537-.537 1.202-.832 1.926-.82Z" />
                  </svg>
                ),
              },
              {
                title: "Water Well & Geothermal Energy",
                body: "Deep aquifer penetration introduces immense environmental variables, particularly severe hydrostatic back-pressure and high-temperature geological friction. Our advanced DTH hammers feature optimized internal air porting, allowing them to overcome massive fluid column resistance without stalling. Engineered for 350+ PSI high-pressure compressors, they ensure continuous, rapid cutting in the world's deepest geothermal exploration sectors.",
                delay: 0.3,
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
                  </svg>
                ),
              },
            ].map((card) => (
              <FadeInScroll key={card.title} delay={card.delay}>
                <div
                  className="group relative flex flex-col h-full rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-default)",
                  }}
                >
                  {/* Top accent bar with gradient */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{
                      background: "linear-gradient(90deg, #2A82BE 0%, #5eb4f7 60%, transparent 100%)",
                    }}
                  />
                  {/* Left accent bar */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#2A82BE] opacity-80" />

                  <div className="p-7 pl-9 flex flex-col h-full">
                    {/* Icon badge */}
                    <div
                      className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl text-[#2A82BE] transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: "rgba(42, 130, 190, 0.12)",
                        border: "1px solid rgba(42, 130, 190, 0.25)",
                      }}
                    >
                      {card.icon}
                    </div>
                    <h3
                      className="font-heading text-lg font-bold leading-snug mb-4"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="flex-1 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {card.body}
                    </p>
                  </div>
                </div>
              </FadeInScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Quote Request Form */}
      <section
        id="quote"
        aria-labelledby="quote-heading"
        className="border-y py-16 lg:py-24"
        style={{
          borderColor: "rgba(42,130,190,0.20)",
          backgroundColor: "var(--bg-surface)",
        }}
      >
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="section-label">Request a Quote</span>
              <h2 id="quote-heading" className="section-heading">
                Get a Fast Response from Our Team
              </h2>
              <p className="section-subheading mx-auto">
                Tell us what you need — our technical sales team in UAE, KSA, Hong Kong, or Türkiye will respond within 1 business day.
              </p>
            </div>

            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
