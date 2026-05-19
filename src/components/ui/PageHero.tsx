"use client";

import React from "react";
import { ChevronRight, Settings, Cog } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { FadeInScroll } from "@/components/ui/FadeInScroll";

interface Breadcrumb {
  label: string;
  href: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  imagePath: string; // Mandatory image path for background
  children?: React.ReactNode;
}

export function PageHero({
  title,
  subtitle,
  breadcrumbs = [],
  imagePath,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-900 px-6 py-24 text-white sm:py-32 lg:px-8">
      {/* Absolute image container with fallback gradient and mask */}
      <div className="absolute inset-0 z-0 bg-industrial-grid">
        <Image
          src={imagePath}
          alt=""
          fill
          priority
          quality={90}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/80 to-zinc-950" />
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
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              {subtitle}
            </p>
          </FadeInScroll>
        )}
        
        {children && (
          <FadeInScroll delay={0.4}>
            <div className="mt-8">
              {children}
            </div>
          </FadeInScroll>
        )}
      </div>
    </section>
  );
}
