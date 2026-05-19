"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCompanySettings } from "@/context/CompanySettingsContext";
import type { NavItem } from "@/types/navigation";

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Top Hammer Drilling Tools", href: "/products#top-hammer" },
      { label: "Down The Hole (DTH) Tools", href: "/products#dth" },
      { label: "Cluster Drill Tools", href: "/products#cluster" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const { settings } = useCompanySettings();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 16);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      role="banner"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-steel-800 bg-steel-950/95 shadow-lg backdrop-blur-md"
          : "bg-steel-950"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <div className="container-site">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${settings.companyName} — Return to homepage`}
            className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            <div className="relative h-9 w-9 lg:h-10 lg:w-10">
              <Image
                src={settings.logoUrl}
                alt={settings.logoAlt}
                fill
                sizes="40px"
                className="object-contain"
                priority
              />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight text-white lg:text-2xl">
              {settings.companyName}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            role="navigation"
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className="relative">
                {item.children ? (
                  <div
                    onMouseEnter={() => setOpenDropdown(item.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      aria-haspopup="true"
                      aria-expanded={openDropdown === item.href}
                      className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                        isActive(item.href)
                          ? "text-brand-400"
                          : "text-steel-300 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <svg
                        className={`h-4 w-4 transition-transform duration-200 ${
                          openDropdown === item.href ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m19 9-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {openDropdown === item.href && (
                      <div
                        role="menu"
                        aria-label={`${item.label} submenu`}
                        className="absolute left-0 top-full z-50 mt-1 min-w-56 rounded-xl border border-steel-700 bg-steel-900 py-2 shadow-2xl"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            className={`block px-4 py-2.5 text-sm transition-colors duration-150 ${
                              isActive(child.href)
                                ? "bg-steel-800 text-brand-400"
                                : "text-steel-300 hover:bg-steel-800 hover:text-white"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive(item.href)
                        ? "text-brand-400"
                        : "text-steel-300 hover:text-white"
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-primary hidden text-xs sm:inline-flex lg:text-sm"
              aria-label="Request a quote from Tamdrill"
            >
              Request a Quote
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="relative flex h-10 w-10 items-center justify-center rounded-md border border-steel-700 text-steel-300 transition-colors hover:border-steel-500 hover:text-white lg:hidden"
            >
              <span className="sr-only">{isMenuOpen ? "Close" : "Open"} menu</span>
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          role="navigation"
          aria-label="Mobile navigation"
          className="border-t border-steel-800 bg-steel-950 lg:hidden"
        >
          <div className="container-site py-4">
            <ul className="flex flex-col gap-1" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? "bg-steel-800 text-brand-400"
                        : "text-steel-300 hover:bg-steel-800 hover:text-white"
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="ml-4 mt-1 flex flex-col gap-0.5" role="list">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                              isActive(child.href)
                                ? "text-brand-400"
                                : "text-steel-400 hover:text-white"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li className="mt-3 border-t border-steel-800 pt-3">
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
