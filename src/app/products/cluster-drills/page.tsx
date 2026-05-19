import type { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInScroll } from "@/components/ui/FadeInScroll";
import { Cog, Settings, Layers } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Cluster Drill Tools (TCD Series) | TAMDRILL",
  description: "Combines multiple sub-hammers within a single body canister to efficiently bore large-diameter pile foundations in solid, hard rock formations.",
  canonicalPath: "/products/cluster-drills",
});

export default function ClusterDrillsPage() {
  return (
    <main className="relative bg-zinc-950/5">
      {/* Page Header */}
      <PageHero
        title="Cluster Drill Tools (TCD Series)"
        subtitle="Combines multiple sub-hammers within a single heavy body canister to efficiently bore large-diameter pile foundations in solid, hard rock formations."
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: "Cluster Drills", href: "/products/cluster-drills" },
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
                Module B.3: Cluster Drill Tools (TCD Series Cluster Hammer)
              </h2>
              
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="bg-[var(--bg-elevated)] p-8 rounded-xl border border-[var(--border-default)] shadow-lg hover:border-[#2A82BE]/30 transition-colors">
                  <h3 className="text-xl font-bold text-[#2A82BE] mb-4">Engineering Architecture</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    Combines multiple independent sub-hammers nested within a single heavy body canister to efficiently bore large-diameter pile foundations in solid, hard rock formations.
                  </p>
                </div>
                
                <div className="bg-[var(--bg-elevated)] p-8 rounded-xl border border-[var(--border-default)] shadow-lg hover:border-[#2A82BE]/30 transition-colors">
                  <h3 className="text-xl font-bold text-[#2A82BE] mb-4">Circulation Types</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    Engineered to function optimally in diverse environmental restrictions, the TCD Series is available in both <strong>Forward Circulation</strong> and <strong>Reverse Circulation</strong> configurations.
                  </p>
                </div>
              </div>
            </div>
          </FadeInScroll>

          <FadeInScroll delay={0.2}>
            <div className="mt-16 bg-zinc-950/40 p-10 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#2A82BE]" />
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-8">Stated Value Advantages</h3>
              
              <div className="grid sm:grid-cols-2 gap-8 text-[var(--text-secondary)]">
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-2 h-2 rounded-full bg-[#2A82BE] shrink-0" />
                  <p className="text-sm font-medium leading-relaxed">
                    Concurrent multi-hammer percussion delivers massive penetration rates, significantly outperforming conventional rotary drilling methods in hard rock.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-2 h-2 rounded-full bg-[#2A82BE] shrink-0" />
                  <p className="text-sm font-medium leading-relaxed">
                    Minimal ground vibration ensures strict compliance with urban construction safety regulations and prevents destabilization of adjacent structures.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-2 h-2 rounded-full bg-[#2A82BE] shrink-0" />
                  <p className="text-sm font-medium leading-relaxed">
                    Modular container design allows for rapid component swap and localized maintenance directly on the drill site.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-2 h-2 rounded-full bg-[#2A82BE] shrink-0" />
                  <p className="text-sm font-medium leading-relaxed">
                    Lower financial operating costs when compared to massive single-piston DTH setups, alongside environmentally friendly reverse circulation cleanup options.
                  </p>
                </div>
              </div>
            </div>
          </FadeInScroll>
        </div>
      </section>
    </main>
  );
}
