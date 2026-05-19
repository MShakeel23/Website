import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/utils/seo";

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
    <>
      {/* Page Header */}
      <section
        aria-labelledby="about-heading"
        className="relative py-16 lg:py-24"
        style={{ backgroundColor: "var(--bg-page)" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse at bottom left, rgba(42,130,190,0.09) 0%, transparent 55%)" }}
        />
        <div className="container-site relative">
          <div className="max-w-3xl">
            <span className="section-label">About TAMDRILL</span>
            <h1 id="about-heading" className="section-heading">
              Over 20 Years of Combined Industry Expertise
            </h1>
            <p className="section-subheading">
              TAMDRILL integrates research and development with a robust international sales network to ensure consistent quality, innovation, and customer support worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section
        aria-labelledby="mission-heading"
        className="border-t py-16 lg:py-20"
        style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
      >
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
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
            </div>

            {/* Office Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {OFFICES.map((o) => (
                <div
                  key={o.country}
                  className="rounded-xl border p-4"
                  style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-elevated)" }}
                >
                  <span
                    className="inline-block rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white"
                    style={{ backgroundColor: "var(--color-brand-500)" }}
                  >
                    {o.country}
                  </span>
                  <p className="mt-2 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{o.name}</p>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{o.address}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
