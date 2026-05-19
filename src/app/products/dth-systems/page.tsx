import type { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInScroll } from "@/components/ui/FadeInScroll";
import { Cog, Settings, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: 'Down The Hole (DTH) Drilling Systems | TAMDRILL Heavy Industry',
  description: 'Advanced DTH hammers, bits, and drill pipes designed for maximum percussive energy transfer in deep-hole geothermal, piling, and mining operations.',
  openGraph: {
    title: 'TAMDRILL Industrial DTH Systems',
    description: 'Direct-impact drilling solutions for perfectly straight boreholes and rapid penetration in hard rock formations.',
    type: 'website',
  }
};

export default function DTHSystemsPage() {
  return (
    <main className="relative bg-zinc-950/5">
      {/* Page Header */}
      <PageHero
        title="Down The Hole (DTH) Drilling Tools"
        subtitle="Deep-hole percussive boring systems covering sizes from 89 mm up to 1600 mm. Maximizes energy transfer by locating the hammer directly at the bottom of the borehole."
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "DTH Systems", href: "/products/dth-systems" },
        ]}
        imagePath="/images/hero-dth.jpg"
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
                Deep-hole percussive boring systems covering sizes from 89 mm up to 1600 mm. Delivers direct-impact energy by locating the hammer mechanism right at the bottom of the borehole, maximizing energy transfer, keeping holes perfectly straight, and minimizing surface vibration.
              </p>
              
              <div className="mt-8 bg-[var(--bg-elevated)] p-6 rounded-xl border border-[var(--border-default)]">
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3">Sector Target Profiles</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Foundation piling, geotechnical engineering, deep water-well drilling, geothermal boreholes, quarry blast-holes, oil & gas underbalanced drilling, and horizontal utility rock sockets.
                </p>
              </div>
            </div>
          </FadeInScroll>

          <FadeInScroll delay={0.3}>
            <div className="mt-20">
              <h2 className="text-3xl font-heading font-bold text-[var(--text-primary)] border-b border-[var(--border-default)] pb-4 mb-8">
                Granular Category Sub-Modules
              </h2>
              <div className="space-y-12">
                <div className="bg-zinc-950/40 p-8 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden hover:border-[#2A82BE]/30 transition-colors">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#2A82BE]" />
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Module B.1: Down The Hole (DTH) Hammers</h3>
                  <div className="grid md:grid-cols-2 gap-8 text-sm">
                    <div className="flex flex-col">
                      <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Operational Rule</span>
                      <span className="text-[var(--text-secondary)] font-medium leading-relaxed">
                        Drills down closely to its nominal casing diameter (e.g., a 4-inch nominal hammer operates a 4-inch bit system). For standard production drilling, the maximum recommended hole size is the nominal hammer diameter plus 1 inch (e.g., a 4-inch hammer creates up to a 5-inch / 127–130 mm hole).
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Selection Protocol</span>
                      <span className="text-[var(--text-secondary)] font-medium leading-relaxed">
                        Hammer must be closely calibrated to the desired borehole diameter to ensure adequate clearance for rapid cutting removal up the annulus.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-950/40 p-8 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden hover:border-[#2A82BE]/30 transition-colors">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#2A82BE]" />
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Module B.2: Down The Hole (DTH) Bits</h3>
                  <div className="text-sm">
                    <div className="flex flex-col">
                      <span className="text-[var(--text-muted)] uppercase tracking-wider text-xs font-bold mb-1">Metallurgical Profile</span>
                      <span className="text-[var(--text-secondary)] font-medium leading-relaxed">
                        Forged from ultra-grade alloy steel, precision-machined, heat-treated to exact rock-impact hardness metrics, surface-compressed for extreme fatigue resistance, and fitted with in-house premium carbide button arrays.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-950/40 p-8 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden hover:border-[#2A82BE]/30 transition-colors">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#2A82BE]" />
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Module B.4: Down The Hole (DTH) Drill Pipes</h3>
                  <div className="text-sm">
                    <p className="text-[var(--text-secondary)] font-medium leading-relaxed">
                      High-strength seamless steel tubes engineered to handle extreme rotational torque and axial thrust while simultaneously delivering high-pressure flushing air directly to the DTH hammer mechanism at the bottom of the hole.
                    </p>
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
                  In Down The Hole (DTH) drilling, annular velocity requirements are paramount for heavy material lifting. As the piston strikes directly behind the bit, large volumes of crushed rock are generated rapidly. The compressor must supply sufficient cubic feet per minute (CFM) to maintain an annular velocity of 3,000 to 7,000 feet per minute (fpm), ensuring cuttings are lifted effectively out of the hole. Failure to maintain this velocity causes chips to regrind, drastically reducing penetration rates and risking a stuck tool string.
                </p>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Back-pressure significantly impacts piston strike frequency and overall hammer performance. When drilling in wet holes or encountering high water tables, the hydrostatic head creates resistance against the exhaust air. If the operational air pressure does not overcome this back-pressure, the piston's cycle rate drops, leading to stalling. Advanced DTH hammers are engineered with optimized internal porting to maintain high-frequency percussion even under significant fluid column resistance.
                </p>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  High-pressure air inputs are vital in geothermal environments and deep water-well drilling. As boreholes extend beyond standard depths, the pressure drop across the drill string increases. Using high-pressure compressors (350+ PSI) compensates for friction losses and fluid column weight. This ensures the hammer receives maximum operating pressure at the bit face, providing the necessary kinetic energy for shattering hard, abrasive rock formations while simultaneously clearing heavy debris from the cutting face.
                </p>
              </div>
            </section>
          </FadeInScroll>
        </div>
      </section>
    </main>
  );
}
