"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ButtonLink } from "./ui/button";
import { Logo } from "./ui/logo";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close the drawer on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-brass focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-out-soft)]",
          scrolled
            ? "border-b border-sand/10 bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <div className="container-x flex h-18 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="transition-opacity hover:opacity-80"
          >
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-sand-3 transition-colors hover:bg-sand/5 hover:text-sand"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="text-sm text-sand-3 transition-colors hover:text-sand"
            >
              {site.contact.phone}
            </a>
            <ButtonLink href="#contact">Book a strategy call</ButtonLink>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sand/20 text-sand transition-colors hover:bg-sand/5 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 8h16M4 16h16"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-40 bg-ink/98 backdrop-blur-xl lg:hidden"
      >
        <div className="container-x flex h-full flex-col pt-24 pb-10">
          <nav aria-label="Mobile" className="flex flex-col">
            {site.nav.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: `${i * 40}ms` }}
                className="border-b border-sand/10 py-5 font-display text-3xl text-sand transition-colors hover:text-brass"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-4">
            <ButtonLink
              href="#contact"
              size="lg"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              Book a strategy call
            </ButtonLink>
            <div className="flex flex-col gap-1 text-sm text-sand-3">
              <a href={`tel:${site.contact.phoneHref}`} className="hover:text-sand">
                {site.contact.phone}
              </a>
              <a href={`mailto:${site.contact.email}`} className="hover:text-sand">
                {site.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
