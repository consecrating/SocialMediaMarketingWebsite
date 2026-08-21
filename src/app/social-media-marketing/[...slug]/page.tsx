import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, locations, smmServices } from "@/lib/seo-data";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/* -------------------------------------------------------------------------- */
/* Types                                                                       */
/* -------------------------------------------------------------------------- */

type PageVariant =
  | { type: "location"; location: (typeof locations)[number] }
  | { type: "industry"; industry: (typeof industries)[number] }
  | {
      type: "industry-location";
      industry: (typeof industries)[number];
      location: (typeof locations)[number];
    };

/* -------------------------------------------------------------------------- */
/* High-value industries for industry×location pages                           */
/* -------------------------------------------------------------------------- */

const targetIndustries = [
  "hotels-resorts",
  "restaurants",
  "real-estate",
  "beach-shacks-bars",
  "casinos-nightlife",
  "spa-wellness",
  "healthcare-clinics",
  "travel-tour-operators",
  "wedding-event-planners",
] as const;

/* -------------------------------------------------------------------------- */
/* Route resolution                                                            */
/* -------------------------------------------------------------------------- */

function resolveVariant(slug: string[]): PageVariant | null {
  if (slug.length === 1) {
    const loc = locations.find((l) => l.slug === slug[0]);
    if (loc) return { type: "location", location: loc };
    if (slug[0].startsWith("for-")) {
      const indSlug = slug[0].slice(4);
      const ind = industries.find((i) => i.slug === indSlug);
      if (ind) return { type: "industry", industry: ind };
    }
    return null;
  }
  if (slug.length === 2) {
    if (slug[0].startsWith("for-")) {
      const indSlug = slug[0].slice(4);
      const ind = industries.find((i) => i.slug === indSlug);
      const loc = locations.find((l) => l.slug === slug[1]);
      if (ind && loc) return { type: "industry-location", industry: ind, location: loc };
    }
    return null;
  }
  return null;
}

/* -------------------------------------------------------------------------- */
/* Static params                                                               */
/* -------------------------------------------------------------------------- */

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { slug: string[] }[] = [];
  for (const loc of locations) {
    params.push({ slug: [loc.slug] });
  }
  for (const ind of industries) {
    params.push({ slug: [`for-${ind.slug}`] });
  }
  for (const indSlug of targetIndustries) {
    for (const loc of locations) {
      params.push({ slug: [`for-${indSlug}`, loc.slug] });
    }
  }
  return params;
}

/* -------------------------------------------------------------------------- */
/* Metadata                                                                    */
/* -------------------------------------------------------------------------- */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const variant = resolveVariant(slug);
  if (!variant) return {};

  switch (variant.type) {
    case "location": {
      const { location: loc } = variant;
      const title = `Social Media Marketing in ${loc.name}, Goa | Sanctify`;
      const description = `Looking for a social media marketing agency in ${loc.name}? Sanctify delivers results-driven Instagram, Facebook & LinkedIn marketing strategies for businesses in ${loc.name}, ${loc.region}. Get a free consultation today.`;
      return {
        title,
        description,
        keywords: [
          `social media marketing ${loc.name}`,
          `social media agency ${loc.name} Goa`,
          `Instagram marketing ${loc.name}`,
          `Facebook marketing ${loc.name}`,
          `social media management ${loc.name}`,
        ],
        alternates: { canonical: `/social-media-marketing/${loc.slug}` },
        openGraph: { title, description, url: `${site.url}/social-media-marketing/${loc.slug}`, siteName: site.name, locale: site.locale, type: "website" },
      };
    }
    case "industry": {
      const { industry: ind } = variant;
      const title = `Social Media Marketing for ${ind.label} in Goa | Sanctify`;
      const description = `Sanctify provides specialised social media marketing for ${ind.label.toLowerCase()} in Goa. We create engaging content, manage your Instagram & Facebook presence, and run paid campaigns that bring real customers to your ${ind.name.toLowerCase()} business.`;
      return {
        title,
        description,
        keywords: [
          `social media marketing ${ind.name.toLowerCase()} Goa`,
          `Instagram marketing ${ind.name.toLowerCase()}`,
          `social media agency for ${ind.name.toLowerCase()}`,
          `Facebook ads ${ind.name.toLowerCase()} Goa`,
          `social media management ${ind.name.toLowerCase()}`,
        ],
        alternates: { canonical: `/social-media-marketing/for-${ind.slug}` },
        openGraph: { title, description, url: `${site.url}/social-media-marketing/for-${ind.slug}`, siteName: site.name, locale: site.locale, type: "website" },
      };
    }
    case "industry-location": {
      const { industry: ind, location: loc } = variant;
      const title = `Social Media Marketing for ${ind.label} in ${loc.name} | Sanctify`;
      const description = `Expert social media marketing for ${ind.label.toLowerCase()} in ${loc.name}, Goa. Sanctify creates scroll-stopping Instagram, Facebook & LinkedIn content that drives real customers to your ${ind.name.toLowerCase()} business in ${loc.name}.`;
      return {
        title,
        description,
        keywords: [
          `social media marketing ${ind.name.toLowerCase()} ${loc.name}`,
          `Instagram marketing ${ind.name.toLowerCase()} ${loc.name}`,
          `social media agency ${loc.name} ${ind.name.toLowerCase()}`,
          `Facebook ads ${ind.name.toLowerCase()} ${loc.name} Goa`,
          `${ind.name.toLowerCase()} social media ${loc.name}`,
        ],
        alternates: { canonical: `/social-media-marketing/for-${ind.slug}/${loc.slug}` },
        openGraph: { title, description, url: `${site.url}/social-media-marketing/for-${ind.slug}/${loc.slug}`, siteName: site.name, locale: site.locale, type: "website" },
      };
    }
  }
}

/* -------------------------------------------------------------------------- */
/* Shared UI Components                                                        */
/* -------------------------------------------------------------------------- */

function HeroDecoration() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Radial gradient overlays */}
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.08)_0%,transparent_70%)]" />
      <div className="absolute -bottom-60 -left-40 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(46,139,132,0.06)_0%,transparent_70%)]" />
      {/* Arch motif */}
      <svg viewBox="0 0 400 400" className="absolute right-0 top-1/2 -translate-y-1/2 h-80 w-80 opacity-[0.04] lg:h-[420px] lg:w-[420px] lg:opacity-[0.06]">
        <path d="M200 50 C 90 50, 50 150, 50 250 L 50 350 L 150 350 L 150 250 C 150 180, 170 150, 200 150 C 230 150, 250 180, 250 250 L 250 350 L 350 350 L 350 250 C 350 150, 310 50, 200 50Z" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brass"/>
      </svg>
      {/* Floating social icons */}
      <div className="absolute right-16 top-32 hidden lg:block">
        <div className="relative h-64 w-64">
          <div className="absolute top-0 left-8 h-10 w-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-600/20 border border-pink-500/20 flex items-center justify-center backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-pink-400/70" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </div>
          <div className="absolute top-16 right-4 h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-700/20 border border-blue-500/20 flex items-center justify-center backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-blue-400/70" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </div>
          <div className="absolute bottom-8 left-0 h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-blue-800/20 border border-sky-500/20 flex items-center justify-center backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-400/70" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-sand-3">
      <span className="inline-flex items-center gap-1">
        <svg viewBox="0 0 16 16" className="h-4 w-4 text-brass" fill="currentColor" aria-hidden="true"><path d="M8 1l2.1 4.2 4.7.7-3.4 3.3.8 4.6L8 11.7l-4.2 2.1.8-4.6L1.2 5.9l4.7-.7L8 1z"/></svg>
        4.8/5 rating
      </span>
      <span className="h-3 w-px bg-sand-4/40" aria-hidden="true" />
      <span>143+ reviews</span>
      <span className="h-3 w-px bg-sand-4/40" aria-hidden="true" />
      <span>Since 2012</span>
      <span className="h-3 w-px bg-sand-4/40" aria-hidden="true" />
      <span>100+ active brands</span>
    </div>
  );
}

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="group relative overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/60 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-brass/20 hover:shadow-[0_0_30px_-8px_rgba(201,162,75,0.15)]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/[0.03] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <p className="relative text-3xl font-normal text-sand sm:text-4xl lg:text-[2.75rem]">{value}</p>
        <p className="relative mt-2 text-sm text-sand-3">{label}</p>
      </div>
    </Reveal>
  );
}

function BeforeAfterSection({ contextLabel }: { contextLabel: string }) {
  return (
    <section className="container-x py-20">
      <SectionHeading eyebrow="Real Results" title={<>What Sanctify Delivers for {contextLabel}</>} align="center" />
      <Reveal delay={100}>
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-sand/10 md:grid-cols-[1fr_auto_1fr]">
          {/* Before */}
          <div className="bg-ink-2/80 p-8">
            <p className="eyebrow mb-6 text-clay">Before Sanctify</p>
            <dl className="space-y-5">
              {[
                { label: "Followers", value: "~200" },
                { label: "Engagement Rate", value: "0.3%" },
                { label: "Monthly Reach", value: "800" },
                { label: "Leads / Month", value: "1–2" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <dt className="text-sm text-sand-4">{s.label}</dt>
                  <dd className="text-lg font-medium text-sand-4">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {/* Divider */}
          <div className="hidden items-center md:flex">
            <div className="h-full w-px bg-gradient-to-b from-transparent via-brass/40 to-transparent" />
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-brass/40 to-transparent md:hidden" />
          {/* After */}
          <div className="bg-ink-2/80 p-8">
            <p className="eyebrow mb-6 text-teal-2">After 6 Months</p>
            <dl className="space-y-5">
              {[
                { label: "Followers", value: "5,400+" },
                { label: "Engagement Rate", value: "4.8%" },
                { label: "Monthly Reach", value: "85,000+" },
                { label: "Leads / Month", value: "35–50" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <dt className="text-sm text-sand-3">{s.label}</dt>
                  <dd className="text-lg font-medium text-brass-2">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
      <Reveal delay={200}>
        <p className="mx-auto mt-6 max-w-xl text-center text-sm text-sand-4">
          Average results across 140+ client accounts in Goa. Individual results vary by industry, starting point, and budget.
        </p>
      </Reveal>
    </section>
  );
}

function CtaSection({ heading, waText }: { heading: string; waText: string }) {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(201,162,75,0.1)_0%,transparent_70%)]" />
      </div>
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-normal leading-tight sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(waText)}`}>
              WhatsApp Us Now
            </ButtonLink>
            <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="secondary">
              Call {site.contact.phone}
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-sm text-sand-4">
            Free consultation · No contracts · Results in 30 days
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FaqSection({ faqs }: { faqs: { q: string; a: string }[] }) {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="container-x py-20 border-t border-sand/8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
      <div className="mt-10 max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <Reveal key={i} delay={i * 60}>
            <details className="group rounded-xl border border-sand/10 bg-ink-2/40 transition-colors open:border-brass/20 open:bg-ink-2/70">
              <summary className="flex cursor-pointer items-center justify-between px-6 py-5 text-sand transition-colors hover:text-brass [&::-webkit-details-marker]:hidden">
                <span className="pr-4 text-[15px] font-medium leading-snug">{f.q}</span>
                <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0 text-sand-4 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </summary>
              <div className="px-6 pb-5 text-[14px] leading-relaxed text-sand-3">{f.a}</div>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function RelatedPagesSection({
  locationLinks,
  industryLinks,
}: {
  locationLinks: { href: string; label: string }[];
  industryLinks: { href: string; label: string }[];
}) {
  return (
    <section className="container-x py-20 border-t border-sand/8">
      <SectionHeading eyebrow="Explore" title="More Social Media Marketing Pages" />
      <div className="mt-10 space-y-8 max-w-5xl">
        {locationLinks.length > 0 && (
          <Reveal delay={80}>
            <h3 className="text-sm font-medium text-sand-3 mb-3">More Locations</h3>
            <div className="flex flex-wrap gap-2">
              {locationLinks.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full border border-sand/12 px-4 py-1.5 text-sm text-sand-3 transition-all duration-200 hover:border-brass/30 hover:text-brass hover:bg-brass/5">
                  {l.label}
                </Link>
              ))}
            </div>
          </Reveal>
        )}
        {industryLinks.length > 0 && (
          <Reveal delay={140}>
            <h3 className="text-sm font-medium text-sand-3 mb-3">More Industries</h3>
            <div className="flex flex-wrap gap-2">
              {industryLinks.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full border border-sand/12 px-4 py-1.5 text-sm text-sand-3 transition-all duration-200 hover:border-brass/30 hover:text-brass hover:bg-brass/5">
                  {l.label}
                </Link>
              ))}
            </div>
          </Reveal>
        )}
        <Reveal delay={200}>
          <div className="flex items-center gap-3 pt-2">
            <Link href="https://www.sanctify.in" className="text-sm text-brass hover:text-brass-2 transition-colors underline underline-offset-4">
              Visit sanctify.in →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Service icon mapping for grid                                               */
/* -------------------------------------------------------------------------- */

const serviceIcons: Record<string, { gradient: string; icon: React.ReactNode }> = {
  "instagram-marketing": {
    gradient: "from-pink-500/30 to-purple-600/30",
    icon: <svg viewBox="0 0 24 24" className="h-6 w-6 text-pink-300" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
  },
  "facebook-marketing": {
    gradient: "from-blue-500/30 to-blue-700/30",
    icon: <svg viewBox="0 0 24 24" className="h-6 w-6 text-blue-300" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  },
  "linkedin-marketing": {
    gradient: "from-sky-500/30 to-blue-800/30",
    icon: <svg viewBox="0 0 24 24" className="h-6 w-6 text-sky-300" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  "paid-social-ads": {
    gradient: "from-amber-500/30 to-orange-600/30",
    icon: <svg viewBox="0 0 24 24" className="h-6 w-6 text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"/></svg>,
  },
  "social-media-content-creation": {
    gradient: "from-teal/30 to-emerald-600/30",
    icon: <svg viewBox="0 0 24 24" className="h-6 w-6 text-teal-2" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"/><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"/></svg>,
  },
  "social-media-management": {
    gradient: "from-brass/30 to-yellow-600/30",
    icon: <svg viewBox="0 0 24 24" className="h-6 w-6 text-brass-2" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"/></svg>,
  },
};

function ServicesGrid({ contextLabel }: { contextLabel: string }) {
  return (
    <section className="container-x py-20 border-t border-sand/8">
      <SectionHeading eyebrow="Our Services" title={<>Social Media Services for {contextLabel}</>} />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
        {smmServices.map((svc, i) => {
          const meta = serviceIcons[svc.slug];
          return (
            <Reveal key={svc.slug} delay={i * 60}>
              <Link
                href={`/${svc.slug}-in-goa`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/60 p-6 transition-all duration-300 hover:border-brass/20 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)]"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${meta?.gradient || "from-brass/20 to-teal/20"} border border-white/5`}>
                  {meta?.icon || <span className="text-lg">📱</span>}
                </div>
                <h3 className="text-[15px] font-medium text-sand group-hover:text-brass-2 transition-colors">{svc.name}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-sand-4 flex-1">{svc.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brass opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1">
                  Learn more
                  <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

export default async function SmmPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const variant = resolveVariant(slug);
  if (!variant) notFound();

  switch (variant.type) {
    case "location":
      return <LocationContent location={variant.location} />;
    case "industry":
      return <IndustryContent industry={variant.industry} />;
    case "industry-location":
      return <IndustryLocationContent industry={variant.industry} location={variant.location} />;
  }
}

/* ========================================================================== */
/* LOCATION CONTENT                                                            */
/* ========================================================================== */

function LocationContent({ location: loc }: { location: (typeof locations)[number] }) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Social Media Marketing", item: `${site.url}/#services` },
      { "@type": "ListItem", position: 3, name: loc.name, item: `${site.url}/social-media-marketing/${loc.slug}` },
    ],
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Social Media Marketing in ${loc.name}`,
    description: `Professional social media marketing services for businesses in ${loc.name}, Goa.`,
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      telephone: site.contact.phone,
      parentOrganization: { "@type": "Organization", name: "SANCTIFY", url: "https://www.sanctify.in" },
    },
    areaServed: { "@type": "City", name: loc.name, containedInPlace: { "@type": "State", name: "Goa" } },
    serviceType: "Social Media Marketing",
  };

  const faqs = [
    { q: `How much does social media marketing cost in ${loc.name}?`, a: `Our packages for ${loc.name} businesses start at ₹15,000/month for basic social media management. Most businesses in ${loc.name} choose our Growth plan at ₹30,000–₹50,000/month which includes content creation, paid ads management, and community engagement across Instagram and Facebook.` },
    { q: `Do you work with small businesses in ${loc.name}?`, a: `Absolutely. We work with businesses of all sizes in ${loc.name} — from single-location cafés and boutique shops to multi-outlet hotel chains. Our flexible packages scale to your budget and goals.` },
    { q: `How quickly can I see results from social media marketing?`, a: `Most of our ${loc.name} clients see noticeable engagement improvements within the first 30 days. Significant follower growth and lead generation typically kick in by month 2-3. Paid campaigns deliver results from day one.` },
    { q: `Which platforms do you recommend for businesses in ${loc.name}?`, a: `For most ${loc.name} businesses, Instagram is the primary platform due to Goa's visual culture. We typically recommend Instagram + Facebook as the core stack, adding LinkedIn for B2B or professional services. The exact mix depends on your industry and target audience.` },
    { q: `Can I see examples of your work with ${loc.name} businesses?`, a: `Yes! Book a free consultation call and we'll share relevant case studies from businesses in ${loc.name} and across ${loc.region}. We respect client confidentiality but can show you anonymised results and strategy samples.` },
  ];

  const locationLinks = locations.filter((l) => l.slug !== loc.slug).map((l) => ({ href: `/social-media-marketing/${l.slug}`, label: l.name }));
  const industryLinks = industries.slice(0, 8).map((ind) => ({ href: `/social-media-marketing/for-${ind.slug}`, label: ind.label }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
        <HeroDecoration />
        <div className="container-x relative">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sand-3">
              <li><Link href="/" className="hover:text-brass transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-sand-4">/</li>
              <li><Link href="/#services" className="hover:text-brass transition-colors">Social Media Marketing</Link></li>
              <li aria-hidden="true" className="text-sand-4">/</li>
              <li aria-current="page" className="text-sand">{loc.name}</li>
            </ol>
          </nav>

          <Reveal>
            <h1 className="max-w-4xl text-4xl font-normal leading-[1.06] sm:text-5xl lg:text-6xl xl:text-7xl">
              Social Media Marketing in{" "}
              <span className="text-gradient-brass">{loc.name}</span>
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-3">
              {loc.name} is {loc.description} — and the businesses here deserve a social media presence that matches the energy of this incredible location. Sanctify is the agency that understands {loc.name}&apos;s audience, seasonal patterns, and competitive landscape inside out.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sand-3">
              From crafting scroll-stopping Reels for Instagram to running high-ROAS Facebook ad campaigns, we help {loc.name} businesses build loyal online communities that translate into real footfall and revenue.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6"><TrustBadges /></div>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20social%20media%20marketing%20in%20${encodeURIComponent(loc.name)}`}>
                Get Free Consultation
              </ButtonLink>
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20from%20${encodeURIComponent(loc.name)}`} variant="secondary">
                WhatsApp Us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="container-x py-16">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard value="14+" label="Years in Goa" delay={0} />
          <StatCard value="100+" label="Active Brands" delay={80} />
          <StatCard value="1M+" label="Reach Generated Monthly" delay={160} />
          <StatCard value="4.8★" label="Client Rating" delay={240} />
        </div>
      </section>

      {/* Why SMM in Location */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow={`Why ${loc.name}`} title={<>Why Social Media Marketing Matters in {loc.name}</>} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 max-w-4xl">
          {[
            { icon: "🎯", title: "Local Audience Targeting", desc: `${loc.name} attracts a specific mix of tourists, locals, and expats. We craft content and paid campaigns that speak directly to these segments with geo-targeted ads and location-specific hashtags.` },
            { icon: "📅", title: "Seasonal Strategy", desc: `Goa's peak season brings a rush of visitors to ${loc.name}. We plan your social calendar months ahead — ramping up before October and keeping engagement through monsoon with platform-native formats.` },
            { icon: "👁️", title: "Competitive Visibility", desc: `In ${loc.name}, your competitors are already posting. Without strategic social media, your brand is invisible to the thousands searching for businesses here daily.` },
            { icon: "📸", title: "Visual-First Culture", desc: `Goa — and ${loc.name} in particular — is one of India's most Instagrammed destinations. If your brand isn't showing up with stunning content, you're leaving money on the table.` },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/50 p-6 transition-all duration-300 hover:border-brass/15 hover:-translate-y-0.5">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/[0.02] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="relative mb-3 block text-2xl">{card.icon}</span>
                <h3 className="relative text-[15px] font-medium text-sand">{card.title}</h3>
                <p className="relative mt-2 text-[14px] leading-relaxed text-sand-3">{card.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <ServicesGrid contextLabel={`${loc.name} Businesses`} />

      {/* Before / After */}
      <BeforeAfterSection contextLabel={loc.name} />

      {/* CTA */}
      <CtaSection
        heading={`Ready to Dominate Social Media in ${loc.name}?`}
        waText={`Hi Sanctify, I need social media marketing in ${loc.name}`}
      />

      {/* FAQ */}
      <FaqSection faqs={faqs} />

      {/* Related Pages */}
      <RelatedPagesSection locationLinks={locationLinks} industryLinks={industryLinks} />
    </>
  );
}

/* ========================================================================== */
/* INDUSTRY CONTENT                                                            */
/* ========================================================================== */

function getIndustryBenefits(ind: (typeof industries)[number]): { title: string; desc: string }[] {
  const defaultBenefits = [
    { title: "Industry-Specific Content", desc: `We create content formats that resonate with ${ind.label.toLowerCase()} audiences — not generic posts, but strategic content backed by industry insights.` },
    { title: "Targeted Paid Campaigns", desc: `Run hyper-focused Facebook and Instagram ads reaching your ideal customers using interest, behaviour, and lookalike targeting.` },
    { title: "Community Building", desc: `Build a loyal following of engaged customers and advocates who amplify your brand organically.` },
    { title: "Measurable ROI", desc: `Track real business outcomes — leads, bookings, footfall — not just vanity metrics. Monthly reports show what's working.` },
  ];

  const map: Record<string, { title: string; desc: string }[]> = {
    "hotels-resorts": [
      { title: "Stunning Visual Storytelling", desc: "Showcase property visuals, guest experiences, and amenities through Reels and carousels that inspire direct bookings." },
      { title: "User-Generated Content", desc: "Build trust with UGC campaigns encouraging guests to share their stay — authentic social proof that converts." },
      { title: "Hyper-Targeted Campaigns", desc: "Run ads reaching travellers planning Goa trips — by interest, behaviour, and lookalike audiences for maximum ROAS." },
      { title: "Year-Round Engagement", desc: "Maintain presence with seasonal campaigns covering peak season, monsoon retreats, and off-season offers." },
    ],
    restaurants: [
      { title: "Food Content That Converts", desc: "Mouthwatering photography and short-form video content that turns scrollers into diners at your restaurant." },
      { title: "Local Community Growth", desc: "Build a loyal following with behind-the-scenes content, chef stories, and menu launch teasers." },
      { title: "Location-Based Ads", desc: "Drive footfall with geo-targeted ads reaching foodies within a 10km radius of your restaurant." },
      { title: "Reputation Management", desc: "Turn positive dining experiences into social proof that attracts new customers consistently." },
    ],
    "real-estate": [
      { title: "Cinematic Property Showcases", desc: "Reels with drone footage, virtual tour carousels, and lifestyle content that sells the Goa dream." },
      { title: "Lead Generation Ads", desc: "Facebook Lead Ads reaching NRIs, investors, and families looking to buy — with instant form capture." },
      { title: "Developer Brand Authority", desc: "Build credibility through project updates, testimonials, and community-focused thought leadership." },
      { title: "Retargeting Funnels", desc: "Nurture leads with retargeting campaigns and WhatsApp integration for instant property inquiries." },
    ],
  };

  return map[ind.slug] || defaultBenefits;
}

function IndustryContent({ industry: ind }: { industry: (typeof industries)[number] }) {
  const benefits = getIndustryBenefits(ind);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Social Media Marketing", item: `${site.url}/#services` },
      { "@type": "ListItem", position: 3, name: ind.label, item: `${site.url}/social-media-marketing/for-${ind.slug}` },
    ],
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Social Media Marketing for ${ind.label}`,
    description: `Specialised social media marketing services for ${ind.description.toLowerCase()} in Goa.`,
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      telephone: site.contact.phone,
      parentOrganization: { "@type": "Organization", name: "SANCTIFY", url: "https://www.sanctify.in" },
    },
    areaServed: { "@type": "State", name: "Goa" },
    serviceType: "Social Media Marketing",
    audience: { "@type": "Audience", audienceType: ind.label },
  };

  const faqs = [
    { q: `Why do ${ind.label.toLowerCase()} need social media marketing?`, a: `In Goa's competitive market, ${ind.label.toLowerCase()} businesses that aren't active on social media are invisible to 70%+ of potential customers who discover and evaluate businesses through Instagram and Facebook before making decisions. Social media is where your customers are — you need to be there too.` },
    { q: `Which social media platforms are best for ${ind.label.toLowerCase()}?`, a: `For most ${ind.label.toLowerCase()} in Goa, Instagram is the primary platform due to its visual nature and the state's tourist-driven culture. Facebook adds reach to the 35+ demographic. LinkedIn is valuable for B2B-focused ${ind.name.toLowerCase()} businesses. We recommend the right platform mix based on your specific audience.` },
    { q: `How much should ${ind.label.toLowerCase()} invest in social media?`, a: `We recommend ${ind.label.toLowerCase()} businesses in Goa invest ₹20,000–₹75,000/month depending on goals, competition, and whether you need organic-only or organic + paid. Our team will recommend the right budget split during your free strategy call.` },
    { q: `What results can ${ind.label.toLowerCase()} expect from social media marketing?`, a: `Within 90 days, most of our ${ind.label.toLowerCase()} clients see: 3–5x increase in social media reach, 40–60% growth in engagement, and a measurable increase in direct inquiries. Paid campaigns typically deliver positive ROI within the first month.` },
    { q: `Do you have experience with ${ind.label.toLowerCase()} in Goa?`, a: `Yes — we've worked with 140+ businesses in Goa across all major industries including ${ind.name.toLowerCase()}. Book a free call and we'll share relevant case studies and strategy ideas specific to your business.` },
  ];

  const locationLinks = locations.map((l) => ({ href: `/social-media-marketing/for-${ind.slug}/${l.slug}`, label: l.name }));
  const industryLinks = industries.filter((i) => i.slug !== ind.slug).map((i) => ({ href: `/social-media-marketing/for-${i.slug}`, label: i.label }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
        <HeroDecoration />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sand-3">
              <li><Link href="/" className="hover:text-brass transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-sand-4">/</li>
              <li><Link href="/#services" className="hover:text-brass transition-colors">Social Media Marketing</Link></li>
              <li aria-hidden="true" className="text-sand-4">/</li>
              <li aria-current="page" className="text-sand">{ind.label}</li>
            </ol>
          </nav>

          <Reveal>
            <h1 className="max-w-4xl text-4xl font-normal leading-[1.06] sm:text-5xl lg:text-6xl xl:text-7xl">
              Social Media Marketing for{" "}
              <span className="text-gradient-brass">{ind.label}</span> in Goa
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-3">
              The {ind.name.toLowerCase()} industry in Goa is fiercely competitive. Whether you&apos;re running {ind.description.toLowerCase()}, your customers are scrolling Instagram and Facebook before they make a decision. If your brand isn&apos;t engaging on social media, you&apos;re losing business to competitors who are.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sand-3">
              Sanctify specialises in helping {ind.label.toLowerCase()} across Goa grow their online presence, build communities, and convert followers into paying customers. We understand the unique challenges of marketing {ind.name.toLowerCase()} — and we have the track record to prove it.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6"><TrustBadges /></div>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20social%20media%20marketing%20for%20my%20${encodeURIComponent(ind.name.toLowerCase())}%20business`}>
                Get Free Consultation
              </ButtonLink>
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%2C%20I%20have%20a%20${encodeURIComponent(ind.name.toLowerCase())}%20business%20in%20Goa`} variant="secondary">
                WhatsApp Us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="container-x py-16">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard value="14+" label="Years in Goa" delay={0} />
          <StatCard value="100+" label={`${ind.label} Clients`} delay={80} />
          <StatCard value="5x" label="Average Reach Growth" delay={160} />
          <StatCard value="4.8★" label="Client Rating" delay={240} />
        </div>
      </section>

      {/* Why Section */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow={ind.label} title={<>Why {ind.label} Need Expert Social Media</>} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 max-w-4xl">
          {benefits.map((card, i) => (
            <Reveal key={card.title} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/50 p-6 transition-all duration-300 hover:border-brass/15 hover:-translate-y-0.5">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/[0.02] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="relative mb-2 block h-8 w-8 rounded-lg bg-brass/10 text-center leading-8 text-sm text-brass font-medium">0{i + 1}</span>
                <h3 className="relative text-[15px] font-medium text-sand">{card.title}</h3>
                <p className="relative mt-2 text-[14px] leading-relaxed text-sand-3">{card.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <ServicesGrid contextLabel={ind.label} />

      {/* Before / After */}
      <BeforeAfterSection contextLabel={ind.label} />

      {/* Coverage across Goa */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow="Coverage" title={<>Serving {ind.label} Across All of Goa</>} />
        <Reveal delay={80}>
          <p className="mt-4 max-w-2xl text-sand-3 leading-relaxed">
            We work with {ind.name.toLowerCase()} across every major town in Goa — from the bustling markets of Panjim to the serene beaches of South Goa.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 max-w-4xl">
            {locations.map((l) => (
              <Link key={l.slug} href={`/social-media-marketing/for-${ind.slug}/${l.slug}`} className="rounded-lg border border-sand/10 px-3 py-2 text-sm text-sand-3 text-center hover:text-brass hover:border-brass/30 transition-all duration-200">
                {l.name}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <CtaSection
        heading={`Grow Your ${ind.name} Business on Social Media`}
        waText={`Hi Sanctify, I need social media marketing for my ${ind.name.toLowerCase()} business in Goa`}
      />

      {/* FAQ */}
      <FaqSection faqs={faqs} />

      {/* Related Pages */}
      <RelatedPagesSection locationLinks={locationLinks} industryLinks={industryLinks} />
    </>
  );
}

/* ========================================================================== */
/* INDUSTRY × LOCATION CONTENT                                                 */
/* ========================================================================== */

function IndustryLocationContent({
  industry: ind,
  location: loc,
}: {
  industry: (typeof industries)[number];
  location: (typeof locations)[number];
}) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Social Media Marketing", item: `${site.url}/#services` },
      { "@type": "ListItem", position: 3, name: ind.label, item: `${site.url}/social-media-marketing/for-${ind.slug}` },
      { "@type": "ListItem", position: 4, name: loc.name, item: `${site.url}/social-media-marketing/for-${ind.slug}/${loc.slug}` },
    ],
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Social Media Marketing for ${ind.label} in ${loc.name}`,
    description: `Specialised social media marketing for ${ind.description.toLowerCase()} in ${loc.name}, Goa.`,
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      telephone: site.contact.phone,
      parentOrganization: { "@type": "Organization", name: "SANCTIFY", url: "https://www.sanctify.in" },
    },
    areaServed: { "@type": "City", name: loc.name, containedInPlace: { "@type": "State", name: "Goa" } },
    serviceType: "Social Media Marketing",
    audience: { "@type": "Audience", audienceType: ind.label },
  };

  const localInsight = loc.region === "North Goa"
    ? `${loc.name} in North Goa is a hotspot for ${ind.name.toLowerCase()} businesses, with tourists and locals alike seeking out the best experiences. The competition for social media attention here is intense — you need a dedicated team that knows both the ${ind.name.toLowerCase()} industry and the ${loc.name} market intimately.`
    : `As ${loc.description}, ${loc.name} offers unique opportunities for ${ind.name.toLowerCase()} businesses. South Goa's distinct audience — often more upscale and discerning — demands social media content that resonates with quality, authenticity, and premium positioning.`;

  const whyPoints = [
    { title: "Local Market Intelligence", desc: `We understand audience dynamics in ${loc.name} — who visits, when, and what content resonates. This local intelligence informs every piece of content and campaign we create for your ${ind.name.toLowerCase()} business.` },
    { title: `${ind.label}-Specific Strategy`, desc: `Generic content doesn't work for ${ind.name.toLowerCase()}. We create industry-specific formats — from UGC campaigns to behind-the-scenes storytelling — that your audience actually engages with.` },
    { title: "Hyperlocal Paid Ads", desc: `Our campaigns target users within and around ${loc.name} using geo-targeting, interest audiences, and lookalike models. Every rupee reaches people most likely to become your customers.` },
    { title: "Measurable Business Results", desc: `We track inquiries, bookings, footfall, and revenue from your social presence in ${loc.name}. Monthly reports show real ROI — not vanity metrics.` },
  ];

  const processSteps = [
    { step: "01", title: "Discovery & Audit", desc: `Audit your current presence, analyse competitors in ${loc.name}, and identify growth opportunities for ${ind.name.toLowerCase()}.` },
    { step: "02", title: "Strategy & Planning", desc: `Build a content calendar, define your brand voice, and map paid campaigns targeting the right audience in ${loc.name}.` },
    { step: "03", title: "Execution & Content", desc: `Create platform-native content — Reels, carousels, Stories, and ads — designed for ${ind.label.toLowerCase()} audiences.` },
    { step: "04", title: "Analyse & Optimise", desc: `Monthly performance reviews with clear metrics. Optimise winners, pivot underperformers, maximise your ROI.` },
  ];

  const faqs = [
    { q: `How much does social media marketing cost for ${ind.label.toLowerCase()} in ${loc.name}?`, a: `Packages for ${ind.label.toLowerCase()} in ${loc.name} typically range from ₹20,000 to ₹75,000/month depending on platforms, content volume, and paid ad budgets. Book a free strategy call to get a custom quote based on your goals.` },
    { q: `Do you have experience with ${ind.label.toLowerCase()} in ${loc.name}?`, a: `Yes — Sanctify has worked with 140+ businesses across Goa including ${ind.name.toLowerCase()} in ${loc.region}. We understand the local audience, seasonal patterns, and competitive landscape specific to ${loc.name}.` },
    { q: `What platforms work best for ${ind.label.toLowerCase()} in ${loc.name}?`, a: `For ${ind.label.toLowerCase()} in ${loc.name}, we typically recommend Instagram as the primary platform given Goa's visual culture. Facebook adds reach to the 35+ demographic. The exact mix depends on whether you're targeting tourists, locals, or both.` },
    { q: `How quickly will I see results?`, a: `Most ${ind.label.toLowerCase()} in ${loc.name} see measurable engagement improvements within 30 days. Significant growth in followers, reach, and leads typically comes by month 2-3. Paid campaigns deliver results from day one of launch.` },
  ];

  const otherLocations = locations.filter((l) => l.slug !== loc.slug).map((l) => ({ href: `/social-media-marketing/for-${ind.slug}/${l.slug}`, label: l.name }));
  const otherIndustries = industries.filter((i) => i.slug !== ind.slug).slice(0, 8).map((i) => ({ href: `/social-media-marketing/for-${i.slug}/${loc.slug}`, label: i.label }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
        <HeroDecoration />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sand-3">
              <li><Link href="/" className="hover:text-brass transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-sand-4">/</li>
              <li><Link href="/#services" className="hover:text-brass transition-colors">Social Media Marketing</Link></li>
              <li aria-hidden="true" className="text-sand-4">/</li>
              <li><Link href={`/social-media-marketing/for-${ind.slug}`} className="hover:text-brass transition-colors">{ind.label}</Link></li>
              <li aria-hidden="true" className="text-sand-4">/</li>
              <li aria-current="page" className="text-sand">{loc.name}</li>
            </ol>
          </nav>

          <Reveal>
            <h1 className="max-w-4xl text-4xl font-normal leading-[1.06] sm:text-5xl lg:text-6xl xl:text-7xl">
              Social Media Marketing for{" "}
              <span className="text-gradient-brass">{ind.label}</span> in {loc.name}
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-3">{localInsight}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sand-3">
              Sanctify combines deep expertise in {ind.name.toLowerCase()} marketing with hands-on knowledge of {loc.name}. We don&apos;t just post content — we build strategic social media ecosystems that turn your Instagram, Facebook, and LinkedIn profiles into genuine business-growth engines.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6"><TrustBadges /></div>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20run%20a%20${encodeURIComponent(ind.name.toLowerCase())}%20business%20in%20${encodeURIComponent(loc.name)}%20and%20need%20social%20media%20marketing`}>
                Get Free Consultation
              </ButtonLink>
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20from%20${encodeURIComponent(loc.name)}`} variant="secondary">
                WhatsApp Us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="container-x py-16">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard value="14+" label="Years in Goa" delay={0} />
          <StatCard value="100+" label="Active Brands" delay={80} />
          <StatCard value="5x" label="Average Reach Growth" delay={160} />
          <StatCard value="4.8★" label="Client Rating" delay={240} />
        </div>
      </section>

      {/* Why Section */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow={`${ind.label} × ${loc.name}`} title={<>Why Your {ind.name} in {loc.name} Needs Expert Social Media</>} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 max-w-4xl">
          {whyPoints.map((card, i) => (
            <Reveal key={card.title} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/50 p-6 transition-all duration-300 hover:border-brass/15 hover:-translate-y-0.5">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/[0.02] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="relative mb-2 block h-8 w-8 rounded-lg bg-brass/10 text-center leading-8 text-sm text-brass font-medium">0{i + 1}</span>
                <h3 className="relative text-[15px] font-medium text-sand">{card.title}</h3>
                <p className="relative mt-2 text-[14px] leading-relaxed text-sand-3">{card.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <ServicesGrid contextLabel={`${ind.label} in ${loc.name}`} />

      {/* Process */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow="Our Process" title={<>How We Work With {ind.label}</>} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl">
          {processSteps.map((item, i) => (
            <Reveal key={item.step} delay={i * 80}>
              <div className="relative rounded-2xl border border-sand/10 bg-ink-2/50 p-6 transition-all duration-300 hover:border-brass/15">
                <span className="text-3xl font-normal text-brass/30">{item.step}</span>
                <h3 className="mt-3 text-[15px] font-medium text-sand">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-sand-3">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Before / After */}
      <BeforeAfterSection contextLabel={`${ind.label} in ${loc.name}`} />

      {/* CTA */}
      <CtaSection
        heading={`Ready to Grow Your ${ind.name} in ${loc.name}?`}
        waText={`Hi Sanctify, I run a ${ind.name.toLowerCase()} business in ${loc.name} and need social media marketing`}
      />

      {/* FAQ */}
      <FaqSection faqs={faqs} />

      {/* Related Pages */}
      <RelatedPagesSection locationLinks={otherLocations} industryLinks={otherIndustries} />
    </>
  );
}
