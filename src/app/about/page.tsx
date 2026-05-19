import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/utils/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInScroll } from "@/components/ui/FadeInScroll";

export const metadata: Metadata = buildMetadata({
  title: "About TAMDRILL",
  description:
    "Over 20 years of combined industry expertise. TAMDRILL integrates research and development with a robust international sales network to ensure consistent quality, innovation, and customer support worldwide.",
  keywords: [
    "about TAMDRILL",
    "drilling tools company UAE",
    "advanced drilling tool solutions",
    "drilling equipment supplier Middle East",
  ],
  canonicalPath: "/about",
});

const OFFICES = [
  { country: "United Arab Emirates (UAE)", name: "Tamdrill L.L.C.", address: "F-Z Meydan Grandstand, 6th floor, Meydan Road, Dubai, U.A.E." },
  { country: "Saudi Arabia (KSA)", name: "TAMDRILL Saudi Arabia", address: "AlAndalus Crown Tower, 4th Floor, Madinah Road, Al Faisaliya, Jeddah, Saudi Arabia" },
  { country: "Hong Kong (HK)", name: "TAMDRILL Hong Kong", address: "RM 2302, 23/F, Lee Garden Two, 28 Yun Ping Road, Causeway Bay, Hong Kong, 99907" },
  { country: "Turkiye", name: "TAMDRILL Turkiye", address: "Doganlar Mah. 1509/1 sk. No:31 Bornova, Izmir, Turkiye" },
];

export default function AboutPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 z-0 opacity-[0.03] bg-industrial-grid pointer-events-none" />
      <div className="absolute inset-0 z-0 radial-shimmer pointer-events-none" />

      {/* Page Header */}
      <PageHero
        title="Over 20 Years of Combined Industry Expertise"
        subtitle="TAMDRILL integrates research and development with a robust international sales network to ensure consistent quality, innovation, and customer support worldwide."
        breadcrumbs={[{ label: "About Us", href: "/about" }]}
        imagePath="/images/hero-factory.jpg"
      />

      {/* Mission */}
      <section
        aria-labelledby="mission-heading"
        className="relative z-10 border-t py-16 lg:py-24"
        style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
      >
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <FadeInScroll delay={0.1}>
              <span className="section-label">Core Mission</span>
              <h2 id="mission-heading" className="section-heading text-3xl sm:text-4xl">
                Optimizing Drilling Efficiency Worldwide
              </h2>
              <p className="mt-4 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Optimizing drilling efficiency, reducing operational costs, and maximizing productivity through precision-engineered tools and continuous technological improvement.
              </p>
              <p className="mt-4 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                With strategic offices in Dubai (UAE), Jeddah (KSA), Hong Kong, and Izmir (Türkiye), we are uniquely positioned to serve global markets with speed and expertise.
              </p>
              <div className="mt-8">
                <Link href="/contact" className="btn-primary">Get in Touch</Link>
              </div>
            </FadeInScroll>

            {/* Office Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {OFFICES.map((o, idx) => (
                <FadeInScroll key={o.country} delay={0.2 + idx * 0.1}>
                  <div
                    className="rounded-xl border p-5 h-full transition-colors hover:border-[#2A82BE]/50"
                    style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-elevated)" }}
                  >
                    <span
                      className="inline-block rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-[#2A82BE] bg-[#2A82BE]/10"
                    >
                      {o.country}
                    </span>
                    <p className="mt-3 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{o.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{o.address}</p>
                  </div>
                </FadeInScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Innovation & Quality Assurance Matrix */}
      <section className="relative z-10 py-16 lg:py-24 border-t" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-elevated)" }}>
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <FadeInScroll delay={0.2}>
              <div className="space-y-6">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold" style={{ color: "var(--text-primary)" }}>
                  Two Decades of Engineering Innovation
                </h3>
                <div className="prose prose-slate prose-invert max-w-none">
                  <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Over the last twenty years, TAMDRILL has evolved from a regional distributor into a global heavy-industry powerhouse. Our engineering innovation is driven by aggressive R&D cycles focused on reducing per-foot drilling costs in the most hostile geological environments on earth. We have continuously refined the internal geometries of our DTH hammers to maximize aerodynamic efficiency, ensuring that high-pressure air inputs are converted entirely into percussive kinetic energy rather than lost to internal turbulence or blow-by friction.
                  </p>
                  <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Our international sales hubs strategically located across Dubai (UAE), Jeddah (KSA), Hong Kong, and Izmir (Türkiye) act as localized technical command centers. This decentralized, global footprint allows our field engineers to respond to critical site breakdowns, deploy massive cluster assemblies, and provide highly technical geological tool-matching consultations with sub-24-hour response cycles, ensuring global mega-projects never face costly downtime.
                  </p>
                </div>
              </div>
            </FadeInScroll>

            <FadeInScroll delay={0.3}>
              <div className="space-y-6 bg-zinc-950/40 p-8 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden h-full">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#2A82BE]" />
                <h3 className="text-2xl sm:text-3xl font-heading font-bold" style={{ color: "var(--text-primary)" }}>
                  Global Quality Assurance Matrix
                </h3>
                <div className="prose prose-slate prose-invert max-w-none">
                  <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Quality at TAMDRILL is not a post-production check; it is a mathematically rigorous matrix engineered into every phase of manufacturing. Our validation protocols begin with strict metallurgical audits of raw alloy steel imports, ensuring zero microscopic slag inclusions that could later propagate into catastrophic fatigue failures deep underground.
                  </p>
                  <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Every tool undergoes automated, multi-stage heat treatment cycles within computer-controlled vacuum furnaces. This process locks in precise rock-impact hardness metrics on the tool's outer wear surfaces while maintaining a highly ductile, shock-absorbing inner core. Finally, we apply aggressive surface compression techniques (such as shot-peening) to induce residual compressive stresses. This dramatically elevates the maximum fatigue resistance of threaded couplings and striking bars, guaranteeing our equipment outlasts standard industry components under massive hydraulic loads.
                  </p>
                </div>
              </div>
            </FadeInScroll>
          </div>
        </div>
      </section>
    </main>
  );
}
