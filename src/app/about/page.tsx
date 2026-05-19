import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/utils/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Tamdrill",
  description:
    "Learn about Tamdrill — a premium industrial heavy drilling tools supplier with offices in Dubai UAE, Jeddah Saudi Arabia, and Hong Kong. Over 15 years serving oil & gas, mining, and construction industries.",
  keywords: [
    "about Tamdrill",
    "drilling tools company UAE",
    "industrial equipment supplier Dubai",
    "API certified drilling tools company",
    "oil gas equipment supplier Middle East",
  ],
  canonicalPath: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section
        aria-labelledby="about-heading"
        className="relative bg-steel-950 py-16 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(220,38,38,0.08),transparent_50%)]"
        />
        <div className="container-site relative">
          <div className="max-w-3xl">
            <span className="section-label">About Tamdrill</span>
            <h1 id="about-heading" className="section-heading">
              Built for the Demands of Heavy Industry
            </h1>
            <p className="section-subheading">
              Tamdrill has been at the forefront of industrial drilling tool
              supply for over 15 years, delivering API-certified products and
              expert technical support to operations across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section aria-labelledby="mission-heading" className="py-16 lg:py-20">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="section-label">Our Mission</span>
              <h2 id="mission-heading" className="section-heading text-3xl sm:text-4xl">
                Delivering Precision. Ensuring Uptime.
              </h2>
              <p className="mt-4 text-steel-400 leading-relaxed">
                Our mission is to provide drilling contractors, EPC companies,
                and operators with the highest-quality drilling equipment backed
                by transparent pricing, accurate technical specifications, and
                reliable logistics.
              </p>
              <p className="mt-4 text-steel-400 leading-relaxed">
                With strategic offices in Dubai (UAE), Jeddah (KSA), and
                Hong Kong, we are uniquely positioned to serve the Middle East,
                GCC, and Asia-Pacific markets with speed and expertise.
              </p>
              <div className="mt-8">
                <Link href="/contact" className="btn-primary">
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* Placeholder for image/diagram */}
            <div
              className="aspect-video w-full rounded-2xl border border-steel-700 bg-steel-900 flex items-center justify-center"
              aria-hidden="true"
            >
              <p className="text-steel-600 text-sm">
                [Hero image — to be attached by Lead Engineer]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section
        aria-labelledby="certs-heading"
        className="border-y border-steel-800 bg-steel-900/30 py-14"
      >
        <div className="container-site">
          <div className="text-center">
            <span className="section-label">Standards & Compliance</span>
            <h2 id="certs-heading" className="section-heading text-3xl sm:text-4xl">
              Internationally Certified
            </h2>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["ISO 9001:2015", "API Spec 7-1", "API Spec 5DP", "CE Marked"].map(
              (cert) => (
                <div
                  key={cert}
                  className="rounded-xl border border-steel-700 bg-steel-900 p-5 text-center"
                >
                  <dt className="font-heading text-lg font-bold text-white">
                    {cert}
                  </dt>
                  <dd className="mt-1 text-xs text-steel-500">
                    Certified Standard
                  </dd>
                </div>
              )
            )}
          </dl>
        </div>
      </section>
    </>
  );
}
