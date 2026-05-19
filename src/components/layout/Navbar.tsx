"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCompanySettings } from "@/context/CompanySettingsContext";
import { useTheme } from "@/context/ThemeContext";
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

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-150"
      style={{
        borderColor: "var(--border-default)",
        backgroundColor: "var(--btn-ghost-bg)",
        color: "var(--text-secondary)",
      }}
    >
      {theme === "dark" ? (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7Z" />
        </svg>
      ) : (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75 9.75 9.75 0 0 1 8.25 6c0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 12c0 5.385 4.365 9.75 9.75 9.75 4.556 0 8.391-3.12 9.502-7.373-.166.005-.332.008-.5.008Z" />
        </svg>
      )}
    </button>
  );
}

export function Navbar() {
  const { settings } = useCompanySettings();
  const pathname = usePathname();
  const router = useRouter();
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

  // Close menu immediately on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  /** Close menu and navigate immediately — no delay */
  const handleMobileNav = (href: string) => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
    router.push(href);
  };

  return (
    <header
      role="banner"
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 surface-nav${isScrolled ? " scrolled" : ""}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:px-4 focus:py-2 focus:text-white"
        style={{ backgroundColor: "var(--color-brand-500)" }}
      >
        Skip to main content
      </a>

      <div className="container-site">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-18">
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${settings.companyName} — Return to homepage`}
            className="flex shrink-0 items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {/* Custom SVG Industrial Drill Bit Logo */}
            <svg
              className="h-7 w-7 transition-transform duration-300 group-hover:scale-105 lg:h-8 lg:w-8"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Outer Hexagon / Drill Housing */}
              <path
                d="M16 2L2 9.5V22.5L16 30L30 22.5V9.5L16 2Z"
                stroke="var(--color-brand-500)"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Inner Core / Drill Tip base */}
              <path
                d="M16 6L9 10V20L16 24L23 20V10L16 6Z"
                fill="var(--color-brand-500)"
                fillOpacity="0.15"
              />
              {/* Central Geometric Bit Pattern */}
              <path
                d="M16 8L12 11.5V18.5L16 22L20 18.5V11.5L16 8Z"
                stroke="var(--color-brand-500)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Sharp Center Tip */}
              <path
                d="M16 11L14 14V17L16 19L18 17V14L16 11Z"
                fill="var(--color-brand-500)"
              />
            </svg>
            <span
              className="font-heading text-xl font-black tracking-tight lg:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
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
                      className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150"
                      style={{
                        color: isActive(item.href)
                          ? "var(--color-brand-500)"
                          : "var(--text-secondary)",
                      }}
                    >
                      {item.label}
                      <svg
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${openDropdown === item.href ? "rotate-180" : ""}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                      </svg>
                    </button>

                    {openDropdown === item.href && (
                      <div
                        role="menu"
                        aria-label={`${item.label} submenu`}
                        className="dropdown-menu"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            className="block px-4 py-2.5 text-sm transition-colors duration-100 hover:underline"
                            style={{ color: "var(--text-secondary)" }}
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
                    className="rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150"
                    style={{
                      color: isActive(item.href)
                        ? "var(--color-brand-500)"
                        : "var(--text-secondary)",
                    }}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/contact"
              className="btn-primary hidden text-xs sm:inline-flex lg:text-sm"
              aria-label="Request a quote from TAMDRILL"
            >
              Get a Quote
            </Link>

            {/* Mobile burger */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-150 lg:hidden"
              style={{
                borderColor: "var(--border-default)",
                backgroundColor: "var(--btn-ghost-bg)",
                color: "var(--text-secondary)",
              }}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu — full-screen overlay for instant feel */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 top-[64px] z-40 overflow-y-auto lg:hidden"
          style={{ backgroundColor: "var(--bg-surface)" }}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="container-site py-6">
            <ul className="flex flex-col gap-1" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleMobileNav(item.href)}
                    className="w-full rounded-lg px-4 py-3.5 text-left text-base font-semibold transition-colors duration-100"
                    style={{
                      color: isActive(item.href)
                        ? "var(--color-brand-500)"
                        : "var(--text-primary)",
                      backgroundColor: isActive(item.href)
                        ? "var(--bg-elevated)"
                        : "transparent",
                    }}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </button>

                  {item.children && (
                    <ul className="ml-4 mt-0.5 flex flex-col gap-0.5" role="list">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <button
                            type="button"
                            onClick={() => handleMobileNav(child.href)}
                            className="w-full rounded-lg px-4 py-2.5 text-left text-sm transition-colors duration-100"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {child.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}

              {/* Divider + CTA */}
              <li className="mt-4 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                <button
                  type="button"
                  onClick={() => handleMobileNav("/contact#quote")}
                  className="btn-primary w-full justify-center text-base"
                >
                  Get a Quote
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
