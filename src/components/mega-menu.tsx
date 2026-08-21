"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { locations, industries, smmServices } from "@/lib/seo-data";

/* -------------------------------------------------------------------------- */
/* Icons                                                                       */
/* -------------------------------------------------------------------------- */

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M8 1.5A4.5 4.5 0 0 0 3.5 6c0 3.5 4.5 8.5 4.5 8.5s4.5-5 4.5-8.5A4.5 4.5 0 0 0 8 1.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M4 6.5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* Industry emoji/icons mapping */
const industryIcons: Record<string, string> = {
  "hotels-resorts": "🏨",
  restaurants: "🍽️",
  "beach-shacks-bars": "🏖️",
  "casinos-nightlife": "🎰",
  "real-estate": "🏗️",
  "healthcare-clinics": "🏥",
  "spa-wellness": "🧖",
  "fitness-yoga": "💪",
  "education-coaching": "📚",
  "retail-boutiques": "🛍️",
  "travel-tour-operators": "✈️",
  "water-sports-adventure": "🏄",
  "wedding-event-planners": "💒",
  "automobile-dealers": "🚗",
  "professional-services": "💼",
};

/* Service gradient mappings */
const serviceGradients: Record<string, string> = {
  "instagram-marketing": "from-pink-500/20 to-purple-600/20",
  "facebook-marketing": "from-blue-500/20 to-blue-700/20",
  "linkedin-marketing": "from-sky-500/20 to-blue-800/20",
  "paid-social-ads": "from-amber-500/20 to-orange-600/20",
  "social-media-content-creation": "from-teal/20 to-emerald-600/20",
  "social-media-management": "from-brass/20 to-yellow-600/20",
};

/* -------------------------------------------------------------------------- */
/* Mobile Accordion Section                                                    */
/* -------------------------------------------------------------------------- */

function MobileAccordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-sand/10">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-sm font-medium tracking-wide text-brass uppercase">{title}</span>
        <ChevronIcon className={`h-4 w-4 text-sand-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-[var(--ease-out-soft)] ${isOpen ? "max-h-[60vh] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="px-5 pb-5">{children}</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* MegaMenu Component                                                          */
/* -------------------------------------------------------------------------- */

export function MegaMenu() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setMobileOpen(false);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!open && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mobileOpen, close]);

  // Close on click outside (desktop)
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  // Lock body scroll on mobile
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const northGoa = locations.filter((l) => l.region === "North Goa");
  const southGoa = locations.filter((l) => l.region === "South Goa");

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 200);
  };

  return (
    <>
      {/* Desktop */}
      <div
        ref={menuRef}
        className="relative hidden lg:block"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="true"
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-sand-3 transition-all duration-200 hover:text-sand group"
        >
          <span className="relative">
            Areas We Serve
            <span className={`absolute -bottom-0.5 left-0 h-px bg-brass transition-all duration-300 ${open ? "w-full" : "w-0 group-hover:w-full"}`} />
          </span>
          <ChevronIcon className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>

        {/* Full-width flyout */}
        <div
          className={`fixed inset-x-0 top-[var(--header-h,4.5rem)] z-50 transition-all duration-300 ease-[var(--ease-out-soft)] ${
            open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="mx-auto max-w-7xl px-6 pt-4">
            <div className="relative overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/80 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              {/* Decorative gradient orb */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-brass/5 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-teal/5 blur-3xl" />

              {/* Three-column content */}
              <div className="relative grid grid-cols-[1fr_1fr_1.2fr] divide-x divide-sand/8 p-0">
                {/* Column 1: Locations */}
                <div className="p-6">
                  <h3 className="eyebrow mb-4">
                    <MapPinIcon className="h-3.5 w-3.5" />
                    Locations
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4">
                    <div>
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-2">North Goa</p>
                      <ul className="space-y-0.5">
                        {northGoa.map((loc) => (
                          <li key={loc.slug}>
                            <Link
                              href={`/social-media-marketing/${loc.slug}`}
                              onClick={close}
                              className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-sand-3 transition-all duration-200 hover:bg-sand/5 hover:text-sand hover:pl-3"
                            >
                              <span className="h-1 w-1 rounded-full bg-teal-2/60" />
                              {loc.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-2">South Goa</p>
                      <ul className="space-y-0.5">
                        {southGoa.map((loc) => (
                          <li key={loc.slug}>
                            <Link
                              href={`/social-media-marketing/${loc.slug}`}
                              onClick={close}
                              className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-sand-3 transition-all duration-200 hover:bg-sand/5 hover:text-sand hover:pl-3"
                            >
                              <span className="h-1 w-1 rounded-full bg-teal-2/60" />
                              {loc.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Column 2: Industries */}
                <div className="p-6">
                  <h3 className="eyebrow mb-4">
                    <span aria-hidden="true" className="h-px w-4 bg-brass/60" />
                    Industries
                  </h3>
                  <ul className="grid grid-cols-1 gap-0.5">
                    {industries.map((ind) => (
                      <li key={ind.slug}>
                        <Link
                          href={`/social-media-marketing/for-${ind.slug}`}
                          onClick={close}
                          className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-sand-3 transition-all duration-200 hover:bg-sand/5 hover:text-sand hover:pl-3"
                        >
                          <span className="text-sm" aria-hidden="true">{industryIcons[ind.slug] || "📌"}</span>
                          {ind.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Services */}
                <div className="p-6">
                  <h3 className="eyebrow mb-4">
                    <span aria-hidden="true" className="h-px w-4 bg-brass/60" />
                    Services
                  </h3>
                  <div className="grid gap-2">
                    {smmServices.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/${svc.slug}-in-goa`}
                        onClick={close}
                        className="group relative overflow-hidden rounded-xl border border-sand/8 p-3.5 transition-all duration-300 hover:border-brass/25 hover:shadow-[0_0_20px_-6px_rgba(201,162,75,0.15)]"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-br ${serviceGradients[svc.slug] || "from-brass/10 to-teal/10"} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                        <div className="relative">
                          <span className="block text-sm font-medium text-sand group-hover:text-brass-2 transition-colors duration-200">
                            {svc.name}
                          </span>
                          <span className="mt-0.5 block text-[12px] leading-relaxed text-sand-4 group-hover:text-sand-3 transition-colors duration-200">
                            {svc.description}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA bar */}
              <div className="relative border-t border-sand/8 bg-ink-3/50 px-6 py-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-sand-4">Serving all of Goa since 2012</span>
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-sand-4">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      143+ active clients
                    </span>
                  </div>
                  <Link
                    href={`https://wa.me/919923352923?text=Hi%20Sanctify%2C%20I%20need%20a%20free%20social%20media%20audit`}
                    onClick={close}
                    className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2 text-xs font-semibold text-ink shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset,0_8px_24px_-8px_rgba(201,162,75,0.5)] transition-all duration-300 hover:bg-brass-2 hover:-translate-y-0.5 hover:shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset,0_12px_32px_-8px_rgba(201,162,75,0.6)]"
                  >
                    Get a Free Social Media Audit
                    <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" aria-hidden="true">
                      <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-sand-3 transition-colors hover:text-sand lg:hidden"
        aria-label="Open navigation menu"
      >
        Areas We Serve
        <ChevronIcon className="h-3 w-3" />
      </button>

      {/* Mobile full-screen drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={close} />

          {/* Drawer panel */}
          <div className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-ink-2 border-l border-sand/10 shadow-2xl animate-[slideInRight_0.3s_ease-out]">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-sand/10 bg-ink-2/95 backdrop-blur-md px-5 py-4">
              <span className="text-sm font-medium text-sand">Explore</span>
              <button
                type="button"
                onClick={close}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-sand/15 text-sand-3 transition-colors hover:bg-sand/5 hover:text-sand"
                aria-label="Close menu"
              >
                <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M4 4l8 8m0-8l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Accordion sections */}
            <MobileAccordion title="Locations" defaultOpen>
              <div className="space-y-4">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-2">North Goa</p>
                  <div className="grid grid-cols-2 gap-1">
                    {northGoa.map((loc) => (
                      <Link key={loc.slug} href={`/social-media-marketing/${loc.slug}`} onClick={close} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] text-sand-3 hover:bg-sand/5 hover:text-sand transition-colors">
                        <MapPinIcon className="h-3 w-3 text-teal-2/60" />
                        {loc.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-2">South Goa</p>
                  <div className="grid grid-cols-2 gap-1">
                    {southGoa.map((loc) => (
                      <Link key={loc.slug} href={`/social-media-marketing/${loc.slug}`} onClick={close} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] text-sand-3 hover:bg-sand/5 hover:text-sand transition-colors">
                        <MapPinIcon className="h-3 w-3 text-teal-2/60" />
                        {loc.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </MobileAccordion>

            <MobileAccordion title="Industries">
              <ul className="space-y-0.5">
                {industries.map((ind) => (
                  <li key={ind.slug}>
                    <Link href={`/social-media-marketing/for-${ind.slug}`} onClick={close} className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-[13px] text-sand-3 hover:bg-sand/5 hover:text-sand transition-colors">
                      <span className="text-sm">{industryIcons[ind.slug] || "📌"}</span>
                      {ind.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </MobileAccordion>

            <MobileAccordion title="Services">
              <div className="space-y-2">
                {smmServices.map((svc) => (
                  <Link key={svc.slug} href={`/${svc.slug}-in-goa`} onClick={close} className="block rounded-xl border border-sand/8 p-3 hover:border-brass/20 transition-colors">
                    <span className="block text-sm font-medium text-sand">{svc.name}</span>
                    <span className="mt-0.5 block text-[12px] text-sand-4">{svc.description}</span>
                  </Link>
                ))}
              </div>
            </MobileAccordion>

            {/* Mobile CTA */}
            <div className="p-5">
              <Link
                href="https://wa.me/919923352923?text=Hi%20Sanctify%2C%20I%20need%20a%20free%20social%20media%20audit"
                onClick={close}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-semibold text-ink shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset,0_8px_24px_-8px_rgba(201,162,75,0.5)] transition-all hover:bg-brass-2"
              >
                Get a Free Social Media Audit
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
