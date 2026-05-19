"use client";

import React from "react";
import { ChevronRight, Settings, Cog } from "lucide-react";
import Link from "next/link";
import { FadeInScroll } from "@/components/ui/FadeInScroll";

interface Breadcrumb {
  label: string;
  href: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  bgPattern?: boolean; // Toggles subtle geometric grid lines or abstract texture
}

export function PageHero({
  title,
  subtitle,
  breadcrumbs = [],
  bgPattern = true,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-900 px-6 py-24 text-white sm:py-32 lg:px-8">
      {/* Background Pattern / Gradient */}
      <div className="absolute inset-0 z-0 opacity-20">
        {bgPattern ? (
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900" />
        )}
      </div>

      {/* Decorative accent blob */}
      <div className="absolute -top-40 right-0 z-0 h-96 w-96 rounded-full bg-[#2A82BE] opacity-20 blur-3xl" />

      {/* Heavy Engineering Floating Graphics */}
      <div className="absolute left-10 top-10 opacity-[0.03] z-0 animate-machinery-float pointer-events-none">
        <Settings size={150} className="animate-gear-rotate" />
      </div>
      <div className="absolute right-20 bottom-10 opacity-[0.03] z-0 animate-machinery-float pointer-events-none" style={{ animationDelay: "2s" }}>
        <Cog size={200} className="animate-gear-rotate" style={{ animationDirection: "reverse", animationDuration: "60s" }} />
      </div>

      <div className="container-site relative z-10 flex flex-col items-center text-center">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <FadeInScroll delay={0.1}>
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center space-x-2 text-sm text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              {breadcrumbs.map((crumb) => (
                <React.Fragment key={crumb.href}>
                  <ChevronRight className="h-4 w-4" />
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                </React.Fragment>
              ))}
            </nav>
          </FadeInScroll>
        )}

        {/* Title & Subtitle */}
        <FadeInScroll delay={0.2} yOffset={30}>
          <h1 className="font-heading text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl leading-snug text-white">
            {title}
          </h1>
        </FadeInScroll>
        
        {subtitle && (
          <FadeInScroll delay={0.3}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              {subtitle}
            </p>
          </FadeInScroll>
        )}
      </div>
    </section>
  );
}
