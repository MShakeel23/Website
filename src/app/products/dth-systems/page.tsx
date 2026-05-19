import type { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInScroll } from "@/components/ui/FadeInScroll";
import { Cog, Settings, Layers } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Down The Hole (DTH) Drilling Tools | TAMDRILL",
  description: "Deep-hole percussive boring systems covering sizes from 89 mm up to 1600 mm. Maximizes energy transfer and keeps holes perfectly straight.",
  canonicalPath: "/products/dth-systems",
});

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
        </div>
      </section>
    </main>
  );
}
