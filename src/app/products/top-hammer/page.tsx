import type { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInScroll } from "@/components/ui/FadeInScroll";
import { Cog, Settings, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: 'Advanced Top Hammer Drilling Tools | TAMDRILL Heavy Industry',
  description: 'Precision engineered shank adapters, MF drill rods, coupling sleeves, and custom button bits for demanding drifting, tunneling, and bench drilling applications.',
  openGraph: {
    title: 'TAMDRILL Industrial Top Hammer Systems',
    description: 'High-performance rock drilling equipment engineered to reduce per-foot operational costs.',
    type: 'website',
  }
};

export default function TopHammerPage() {
  return (
    <main className="relative bg-zinc-950/5">
      {/* Page Header */}
      <PageHero
        title="Top Hammer Drilling Tools"
        subtitle="High-performance systems designed to transmit impact energy from a hydraulic drifter directly to the rock. Ideal for maximizing speed and efficiency in shallow to medium-depth holes."
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Top Hammer", href: "/products/top-hammer" },
        ]}
        imagePath="/images/hero-top-hammer.jpg"
      />

      {/* Main Content Zone */}
      <section className="relative z-10 py-16 lg:py-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        {/* Animated Machinery Backgrounds */}
        <div className="absolute inset-0 z-0 opacity-[0.02] bg-industrial-grid pointer-events-none" />
        <div className="absolute left-[-5%] top-[10%] opacity-[0.02] z-0 animate-machinery-float pointer-events-none">
          <Settings size={300} className="animate-gear-rotate" />
        </div>
        <div className="absolute right-[-10%] top-[40%] opacity-[0.03] z-0 animate-machinery-float pointer-events-none" style={{ animationDelay: "3s" }}>
          <Cog size={450} className="animate-gear-rotate" style={{ animationDirection: "reverse", animationDuration: "50s" }} />
        </div>
        <div className="absolute left-[10%] bottom-[10%] opacity-[0.02] z-0 animate-machinery-float pointer-events-none" style={{ animationDelay: "1s" }}>
          <Layers size={250} className="animate-gear-rotate" style={{ animationDuration: "30s" }} />
        </div>

        <div className="container-site relative z-10">
          <FadeInScroll delay={0.1}>
            <div className="prose prose-slate prose-invert max-w-none">
              <h2 className="text-3xl font-heading font-bold text-[var(--text-primary)] border-b border-[var(--border-default)] pb-4 mb-8">
                Core Engineering Definition
              </h2>
              <p className="text-lg leading-relaxed text-[var(--text-secondary)]">
                Top Hammer Drilling Tools are high-performance systems designed to transmit impact energy from a hydraulic drifter (the hammer) directly to the rock. They are ideal for maximizing speed and efficiency in shallow to medium-depth holes. The system operates by passing percussive energy through a continuous chain of precision steel components, ensuring maximum power delivery to the rock face.
              </p>
            </div>
          </FadeInScroll>

          <FadeInScroll delay={0.2}>
            <div className="mt-16">
              <h2 className="text-3xl font-heading font-bold text-[var(--text-primary)] border-b border-[var(--border-default)] pb-4 mb-8">
                Structural Component Data Blocks
              </h2>
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="bg-[var(--bg-elevated)] p-8 rounded-xl border border-[var(--border-default)] shadow-lg hover:border-[#2A82BE]/30 transition-colors">
                  <h3 className="text-xl font-bold text-[#2A82BE] mb-4">1. Shank Adapters</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    The striking bar built to handle direct percussive blows from the hydraulic piston. It connects the drifter directly to the drill string with extreme tolerances.
                  </p>
                </div>
                
                <div className="bg-[var(--bg-elevated)] p-8 rounded-xl border border-[var(--border-default)] shadow-lg hover:border-[#2A82BE]/30 transition-colors">
                  <h3 className="text-xl font-bold text-[#2A82BE] mb-4">2. Drill Rods (Extension & Drifter)</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-4">
                    Hollow steel tubes transporting impact wave vectors and flushing mediums (compressed air/water).
                  </p>
                  <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                    <li className="flex items-start gap-2"><span className="text-[#2A82BE]">•</span> <strong>MF (Male/Female) Rods:</strong> Feature integrated male and female threads on a single rod, completely eliminating independent coupling sleeves and reducing power losses.</li>
                    <li className="flex items-start gap-2"><span className="text-[#2A82BE]">•</span> <strong>Standard Rods:</strong> Require separate coupling sleeves to join individual rods together.</li>
                  </ul>
                </div>

                <div className="bg-[var(--bg-elevated)] p-8 rounded-xl border border-[var(--border-default)] shadow-lg hover:border-[#2A82BE]/30 transition-colors">
                  <h3 className="text-xl font-bold text-[#2A82BE] mb-4">3. Couplings</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    Heavy-duty, high-tolerance sleeves used to align and join standard rods while maintaining strict axis accuracy and transmitting shock waves without dispersion.
                  </p>
                </div>

                <div className="bg-[var(--bg-elevated)] p-8 rounded-xl border border-[var(--border-default)] shadow-lg hover:border-[#2A82BE]/30 transition-colors">
                  <h3 className="text-xl font-bold text-[#2A82BE] mb-4">4. Drill Bits</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-4">
                    The cutting end of the tool string, engineered to crush rock under extreme percussive load.
                  </p>
                  <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                    <li className="flex items-start gap-2"><span className="text-[#2A82BE]">•</span> <strong>Face styles:</strong> Flat Face, Drop Center, Concave.</li>
                    <li className="flex items-start gap-2"><span className="text-[#2A82BE]">•</span> <strong>Button profiles:</strong> Spherical buttons for hard/abrasive rock; Ballistic buttons for fast penetration in soft/medium formations.</li>
                  </ul>
                </div>
              </div>
            </div>
          </FadeInScroll>

          <FadeInScroll delay={0.3}>
            <div className="mt-20">
              <h2 className="text-3xl font-heading font-bold text-[var(--text-primary)] border-b border-[var(--border-default)] pb-4 mb-8">
                Granular Category Sub-Modules
              </h2>
              <div className="space-y-12">
                <div className="bg-zinc-950/40 p-8 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#2A82BE]" />
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Module A.1: Light-Duty Rock Drilling Tools</h3>
                  <div className="grid md:grid-cols-2 gap-8 text-sm">
                    <div className="space-y-4">
                      <div className="flex flex-col">
                        <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Hole Diameter Range</span>
                        <span className="text-[var(--text-secondary)] font-medium">28 mm – 42 mm</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Operative Hole Depth</span>
                        <span className="text-[var(--text-secondary)] font-medium">Less than 7 meters</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Application Environment</span>
                        <span className="text-[var(--text-secondary)] font-medium">Small-diameter blasting, mining, quarrying, and construction sites.</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Stated Value Advantages</span>
                        <span className="text-[var(--text-secondary)] font-medium">Lightweight, high mobility in confined spaces, cost-effective for localized small-scale surface and underground extractions.</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex flex-col">
                        <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Primary Equipment Compatibility</span>
                        <span className="text-[var(--text-secondary)] font-medium leading-relaxed">
                          Hand-held Air-Leg Rock Drills (portable, highly flexible, pneumatic compressed air drive); Guide Rail Pneumatic Rock Drills (rail-mounted for deep stability in underground drifting).
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Classifications</span>
                        <ul className="text-[var(--text-secondary)] space-y-1 mt-1 font-medium">
                          <li>1. Integral Drill Steel (Single continuous rod + bit piece)</li>
                          <li>2. Stone Drilling Tools (varied by rock hardness scales)</li>
                          <li>3. Taper Rods (Angles: 7°, 11°, 12°)</li>
                          <li>4. Taper Bits (Diameters: 28–42 mm)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-950/40 p-8 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#2A82BE]" />
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Module A.2: Drifting and Tunneling Tools</h3>
                  <div className="grid md:grid-cols-2 gap-8 text-sm">
                    <div className="flex flex-col">
                      <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Application Environment</span>
                      <span className="text-[var(--text-secondary)] font-medium leading-relaxed">Heavy underground excavation, highway/railway tunnels, metal mining, roadway blasting, anchor placement, and hydropower diversion channels.</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Equipment Compatibility</span>
                      <span className="text-[var(--text-secondary)] font-medium leading-relaxed">Heavy crawler-mounted hydraulic drilling rigs requiring extreme precision, structural longevity, and resistance to bending stress under massive hydraulic loads.</span>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-950/40 p-8 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#2A82BE]" />
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Module A.3: Bench Drilling Tools</h3>
                  <div className="grid md:grid-cols-2 gap-8 text-sm">
                    <div className="flex flex-col">
                      <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Application Environment</span>
                      <span className="text-[var(--text-secondary)] font-medium leading-relaxed">Surface mining, large-scale open-pit benches, step-cut quarries, civil foundation excavations, and massive civil engineering infrastructure blast holes.</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Equipment Compatibility</span>
                      <span className="text-[var(--text-secondary)] font-medium leading-relaxed">Heavy crawler-type fully hydraulic drill rigs engineered for deep, straight, large-diameter holes across highly variable geological formations.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInScroll>

          <FadeInScroll delay={0.4}>
            <section className="mt-16 space-y-6 bg-zinc-950/40 p-10 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#2A82BE]" />
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Engineering Principles & Geological Suitability Analysis</h3>
              <div className="prose prose-slate prose-invert max-w-none space-y-4">
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  In top hammer drilling, energy is transmitted from the rock drill via the drill string to the bit in the form of stress waves. This percussive wave energy transfer requires exceptional metallurgical integrity. Energy loss primarily occurs at the thread couplings; thus, precision-machined threads and optimal tight-fitting joints are critical to minimize wave reflection and heat generation. Premium alloy steel ensures these joints can withstand the immense stress without premature fatigue failure.
                </p>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Deep-hole operations face significant challenges with drill string deviation. As the hole deepens, the cumulative flexure across multiple rod joints can cause the bit trajectory to drift. Rigidity in the drill string—achieved through larger diameter rods, stiffer guide tubes, and advanced MF (Male/Female) rod configurations—drastically reduces this deviation, ensuring straighter holes for optimal blast patterns and structural integrity.
                </p>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Flushing velocity protocols are equally crucial, especially in soft or fractured rock formations. The compressed air or water must achieve sufficient uphole annular velocity to clear cuttings instantly. Inadequate flushing leads to recrushing of debris, which rapidly wears down the carbide buttons on the bit and wastes percussive energy. High-velocity flushing ensures a clean rock face for every strike, maintaining maximum penetration rates.
                </p>
              </div>
            </section>
          </FadeInScroll>
        </div>
      </section>
    </main>
  );
}
