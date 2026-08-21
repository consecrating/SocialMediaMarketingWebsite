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
    // Check if it's a location: /social-media-marketing/panjim
    const loc = locations.find((l) => l.slug === slug[0]);
    if (loc) return { type: "location", location: loc };

    // Check if it's an industry: /social-media-marketing/for-hotels-resorts
    if (slug[0].startsWith("for-")) {
      const indSlug = slug[0].slice(4); // Remove "for-" prefix
      const ind = industries.find((i) => i.slug === indSlug);
      if (ind) return { type: "industry", industry: ind };
    }
    return null;
  }

  if (slug.length === 2) {
    // /social-media-marketing/for-hotels-resorts/panjim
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

  // Location pages (15)
  for (const loc of locations) {
    params.push({ slug: [loc.slug] });
  }

  // Industry pages (15)
  for (const ind of industries) {
    params.push({ slug: [`for-${ind.slug}`] });
  }

  // Industry×Location pages (9 industries × 15 locations = 135)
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
        openGraph: {
          title,
          description,
          url: `${site.url}/social-media-marketing/${loc.slug}`,
          siteName: site.name,
          locale: site.locale,
          type: "website",
        },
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
        openGraph: {
          title,
          description,
          url: `${site.url}/social-media-marketing/for-${ind.slug}`,
          siteName: site.name,
          locale: site.locale,
          type: "website",
        },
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
        alternates: {
          canonical: `/social-media-marketing/for-${ind.slug}/${loc.slug}`,
        },
        openGraph: {
          title,
          description,
          url: `${site.url}/social-media-marketing/for-${ind.slug}/${loc.slug}`,
          siteName: site.name,
          locale: site.locale,
          type: "website",
        },
      };
    }
  }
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
      return (
        <IndustryLocationContent
          industry={variant.industry}
          location={variant.location}
        />
      );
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
      parentOrganization: { "@type": "Organization", name: "SANCTIFY", url: "https://www.sanctify.in" },
    },
    areaServed: { "@type": "City", name: loc.name, containedInPlace: { "@type": "State", name: "Goa" } },
    serviceType: "Social Media Marketing",
  };

  const relatedLocations = locations.filter((l) => l.slug !== loc.slug).slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      <nav aria-label="Breadcrumb" className="container mx-auto px-6 pt-28 pb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sand-3">
          <li><Link href="/" className="hover:text-brass transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-sand-4">/</li>
          <li><Link href="/#services" className="hover:text-brass transition-colors">Social Media Marketing</Link></li>
          <li aria-hidden="true" className="text-sand-4">/</li>
          <li aria-current="page" className="text-sand">{loc.name}</li>
        </ol>
      </nav>

      <section className="container mx-auto px-6 pb-16">
        <Reveal>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-balance max-w-4xl">
            Social Media Marketing in <span className="text-gradient-brass">{loc.name}</span>
          </h1>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-lg text-sand-3 leading-relaxed">
            {loc.name} is {loc.description} — and the businesses here need a social media presence that matches the energy of this incredible location. Sanctify is the social media marketing agency that understands {loc.name}&apos;s unique audience, seasonal patterns, and competitive landscape inside out.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-4 max-w-2xl text-lg text-sand-3 leading-relaxed">
            From crafting scroll-stopping Reels for Instagram to running high-ROAS Facebook ad campaigns, we help {loc.name} businesses build loyal online communities that translate into real footfall and revenue. Whether you run a boutique hotel, a beachside café, or a retail store in {loc.name}, our team builds social media strategies that are tailored to your goals.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20social%20media%20marketing%20in%20${encodeURIComponent(loc.name)}`}>
              Get a Free Strategy Call
            </ButtonLink>
            <ButtonLink href="/#pricing" variant="secondary">View Packages</ButtonLink>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow={`Why ${loc.name}`} title={<>Why Social Media Marketing Matters in {loc.name}</>} />
        <Reveal delay={80}>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 max-w-4xl">
            <li className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
              <h3 className="text-lg font-medium text-sand">Local Audience Targeting</h3>
              <p className="mt-2 text-sand-3 leading-relaxed">{loc.name} attracts a specific mix of tourists, locals, and expats. We craft content calendars and paid campaigns that speak directly to these segments with geo-targeted ads and location-specific hashtags.</p>
            </li>
            <li className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
              <h3 className="text-lg font-medium text-sand">Seasonal Strategy</h3>
              <p className="mt-2 text-sand-3 leading-relaxed">Goa&apos;s peak season brings a rush of visitors to {loc.name}. We plan your social media calendar months ahead — ramping up content before October and maintaining engagement through the monsoon with creative, platform-native formats.</p>
            </li>
            <li className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
              <h3 className="text-lg font-medium text-sand">Competitive Visibility</h3>
              <p className="mt-2 text-sand-3 leading-relaxed">In a place like {loc.name}, your competitors are already posting. Without a strategic social media presence, your brand is invisible to the thousands of people searching for businesses in {loc.name} every day.</p>
            </li>
            <li className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
              <h3 className="text-lg font-medium text-sand">Visual-First Culture</h3>
              <p className="mt-2 text-sand-3 leading-relaxed">Goa — and {loc.name} in particular — is one of India&apos;s most Instagrammed destinations. If your brand isn&apos;t showing up with stunning visual content, you&apos;re leaving money on the table.</p>
            </li>
          </ul>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Our Services" title={<>What We Do for {loc.name} Businesses</>} />
        <Reveal delay={80}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
            {smmServices.map((svc) => (
              <div key={svc.slug} className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
                <h3 className="font-medium text-sand">{svc.name}</h3>
                <p className="mt-2 text-sm text-sand-3 leading-relaxed">{svc.description} — customised for businesses operating in {loc.name}.</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <Reveal>
          <div className="rounded-3xl border border-brass/20 bg-ink-2 p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-normal text-sand">Ready to Dominate Social Media in {loc.name}?</h2>
            <p className="mt-4 text-sand-3 max-w-xl mx-auto">Book a free 30-minute strategy call with our team. We&apos;ll audit your current social presence and show you exactly how we can grow your brand in {loc.name}.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20social%20media%20marketing%20in%20${encodeURIComponent(loc.name)}`}>WhatsApp Us Now</ButtonLink>
              <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="secondary">Call {site.contact.phone}</ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Explore More" title="Social Media Marketing Across Goa" />
        <Reveal delay={80}>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl">
            {relatedLocations.map((rl) => (
              <Link key={rl.slug} href={`/social-media-marketing/${rl.slug}`} className="rounded-xl border border-sand/10 p-4 hover:border-brass/30 transition-colors">
                <span className="text-sand font-medium">{rl.name}</span>
                <span className="block text-xs text-sand-3 mt-1">{rl.region}</span>
              </Link>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-8">
            <h3 className="text-lg text-sand mb-4">By Industry</h3>
            <div className="flex flex-wrap gap-2">
              {industries.slice(0, 6).map((ind) => (
                <Link key={ind.slug} href={`/social-media-marketing/for-${ind.slug}`} className="rounded-full border border-sand/15 px-4 py-1.5 text-sm text-sand-3 hover:text-brass hover:border-brass/30 transition-colors">
                  {ind.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/* ========================================================================== */
/* INDUSTRY CONTENT                                                            */
/* ========================================================================== */

function getIndustryBenefits(ind: (typeof industries)[number]): string[] {
  const benefitsMap: Record<string, string[]> = {
    "hotels-resorts": [
      "Showcase stunning property visuals and guest experiences through Instagram Reels and carousel posts that inspire direct bookings.",
      "Build trust with user-generated content campaigns that encourage guests to share their stay on social media.",
      "Run hyper-targeted Facebook and Instagram ads reaching travellers planning Goa trips — by interest, behaviour, and lookalike audiences.",
      "Maintain year-round engagement with seasonal campaigns covering peak tourist season, monsoon retreats, and off-season offers.",
    ],
    restaurants: [
      "Create mouthwatering food photography and short-form video content that turns scrollers into diners.",
      "Build a loyal local following with behind-the-scenes content, chef stories, and menu launch teasers.",
      "Drive footfall with location-based Instagram and Facebook ads targeting foodies within a 10km radius.",
      "Manage online reputation and reviews, turning positive dining experiences into social proof that attracts new customers.",
    ],
    "beach-shacks-bars": [
      "Capture the vibe with Reels and Stories that showcase live music nights, sunset views, and signature cocktails.",
      "Build hype before tourist season with countdown content, early-bird offers, and influencer collaborations.",
      "Run event-based Facebook ads targeting tourists and locals who engage with nightlife and beach content.",
      "Create shareable moments with branded hashtags and Instagram-worthy setups that encourage organic user-generated content.",
    ],
    "casinos-nightlife": [
      "Create an aspirational brand presence showcasing VIP experiences, events, and entertainment on Instagram and Facebook.",
      "Drive footfall with paid campaigns targeting entertainment seekers, tourists, and high-net-worth individuals visiting Goa.",
      "Build community engagement with event announcements, behind-the-scenes content, and loyalty programme promotions.",
      "Manage brand reputation with content strategies that comply with advertising guidelines while still attracting your target audience.",
    ],
    "real-estate": [
      "Showcase properties with cinematic Reels, drone footage carousels, and virtual tour highlights on Instagram and Facebook.",
      "Generate qualified leads with targeted Facebook Lead Ads reaching NRIs, investors, and families looking to buy in Goa.",
      "Build developer brand authority through project updates, customer testimonial videos, and community-focused content.",
      "Nurture leads with retargeting campaigns and WhatsApp integration for instant property inquiries from social platforms.",
    ],
    "healthcare-clinics": [
      "Build patient trust with educational content — health tips, procedure explanations, and doctor introduction videos.",
      "Increase appointment bookings with targeted local ads reaching people searching for healthcare services in Goa.",
      "Manage online reputation with patient testimonial content and consistent community engagement.",
      "Position your practice as a thought leader through LinkedIn articles and Instagram infographics on health topics.",
    ],
    "spa-wellness": [
      "Create a serene, aspirational brand presence with visually stunning content showcasing treatments and ambience.",
      "Attract wellness tourists with targeted campaigns reaching health-conscious travellers planning Goa visits.",
      "Build a loyal local client base with membership offers, seasonal packages, and exclusive social media deals.",
      "Leverage influencer partnerships and user-generated content to build trust and reach new audiences organically.",
    ],
    "fitness-yoga": [
      "Showcase transformation stories, class highlights, and trainer expertise through engaging Reels and Stories.",
      "Build community with challenges, member spotlights, and interactive content that keeps followers engaged.",
      "Drive class bookings and membership sign-ups with locally targeted Instagram and Facebook ads.",
      "Position your studio as a lifestyle brand with content that goes beyond workouts to encompass wellness and mindfulness.",
    ],
    "education-coaching": [
      "Build credibility with student success stories, faculty introductions, and campus life content.",
      "Reach parents and students with targeted social media campaigns during admission season and exam preparation periods.",
      "Create value-driven content — quick tips, study hacks, and educational infographics — that positions your brand as an authority.",
      "Drive inquiries and registrations with lead generation campaigns on Facebook and Instagram.",
    ],
    "retail-boutiques": [
      "Showcase new collections and products with styled flat-lays, try-on Reels, and shoppable Instagram content.",
      "Drive in-store footfall with geo-targeted ads, flash sale announcements, and exclusive social media discount codes.",
      "Build brand identity through consistent visual storytelling that sets your boutique apart from competitors.",
      "Create FOMO with limited-edition drops, behind-the-scenes content, and Instagram Live shopping sessions.",
    ],
    "travel-tour-operators": [
      "Inspire wanderlust with stunning destination content — Reels, carousels, and Stories showcasing Goa experiences.",
      "Convert interest into bookings with targeted ads reaching travellers in the planning phase.",
      "Build social proof with customer trip highlights, user-generated content, and Google review integration.",
      "Stay top-of-mind year-round with seasonal travel guides, hidden gem reveals, and Goa insider content.",
    ],
    "water-sports-adventure": [
      "Capture adrenaline-pumping action with GoPro Reels, slow-motion highlights, and participant reaction videos.",
      "Reach adventure-seeking tourists with targeted campaigns during peak season — October to March.",
      "Encourage sharing with branded hashtags and instant photo/video packages that participants post organically.",
      "Build trust with safety messaging, instructor spotlights, and behind-the-scenes equipment content.",
    ],
    "wedding-event-planners": [
      "Showcase jaw-dropping portfolio content — cinematic wedding highlights, décor Reels, and venue transformations.",
      "Reach engaged couples and families with targeted ads based on relationship status, life events, and interests.",
      "Build authority with vendor collaborations, planning tips, and trend forecast content that positions you as the go-to planner.",
      "Drive inquiries with testimonial content, real wedding stories, and behind-the-scenes event build-up series.",
    ],
    "automobile-dealers": [
      "Showcase inventory with professional photography, walkaround Reels, and comparison carousels.",
      "Drive showroom visits with hyper-local Facebook ads targeting in-market buyers within Goa.",
      "Build trust with customer delivery celebrations, service camp announcements, and finance offer promotions.",
      "Retarget website visitors with dynamic inventory ads showing the specific models they browsed.",
    ],
    "professional-services": [
      "Position your firm as a thought leader with insightful LinkedIn articles, case studies, and industry commentary.",
      "Build trust and credibility with client testimonial videos, team spotlights, and behind-the-scenes content.",
      "Generate B2B leads with LinkedIn-targeted campaigns reaching decision-makers in specific industries.",
      "Stay top-of-mind with consistent educational content — tips, regulatory updates, and FAQ videos.",
    ],
  };

  return benefitsMap[ind.slug] || [
    `Create compelling visual content tailored to ${ind.label.toLowerCase()} that captures attention and drives engagement.`,
    `Run targeted paid campaigns on Instagram and Facebook reaching your ideal customers across Goa.`,
    `Build a consistent brand presence with strategic content calendars designed for the ${ind.name.toLowerCase()} sector.`,
    `Track real results with monthly analytics reports showing growth, engagement, and ROI for your business.`,
  ];
}

function IndustryContent({ industry: ind }: { industry: (typeof industries)[number] }) {
  const benefits = getIndustryBenefits(ind);
  const relatedIndustries = industries.filter((i) => i.slug !== ind.slug).slice(0, 5);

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
      parentOrganization: { "@type": "Organization", name: "SANCTIFY", url: "https://www.sanctify.in" },
    },
    areaServed: { "@type": "State", name: "Goa" },
    serviceType: "Social Media Marketing",
    audience: { "@type": "Audience", audienceType: ind.label },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      <nav aria-label="Breadcrumb" className="container mx-auto px-6 pt-28 pb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sand-3">
          <li><Link href="/" className="hover:text-brass transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-sand-4">/</li>
          <li><Link href="/#services" className="hover:text-brass transition-colors">Social Media Marketing</Link></li>
          <li aria-hidden="true" className="text-sand-4">/</li>
          <li aria-current="page" className="text-sand">{ind.label}</li>
        </ol>
      </nav>

      <section className="container mx-auto px-6 pb-16">
        <Reveal>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-balance max-w-4xl">
            Social Media Marketing for <span className="text-gradient-brass">{ind.label}</span> in Goa
          </h1>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-lg text-sand-3 leading-relaxed">
            The {ind.name.toLowerCase()} industry in Goa is fiercely competitive. Whether you&apos;re running {ind.description.toLowerCase()}, your customers are scrolling Instagram and Facebook before they make a decision. If your brand isn&apos;t visible and engaging on social media, you&apos;re losing business to competitors who are.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-4 max-w-2xl text-lg text-sand-3 leading-relaxed">
            Sanctify is the social media marketing agency that specialises in helping {ind.label.toLowerCase()} across Goa grow their online presence, build loyal communities, and convert followers into paying customers. We understand the unique challenges of marketing {ind.name.toLowerCase()} — and we have the track record to prove it.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20social%20media%20marketing%20for%20my%20${encodeURIComponent(ind.name.toLowerCase())}%20business`}>
              Get a Free Strategy Call
            </ButtonLink>
            <ButtonLink href="/#pricing" variant="secondary">View Packages</ButtonLink>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow={ind.label} title={<>Why {ind.label} Need Social Media Marketing</>} />
        <Reveal delay={80}>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 max-w-4xl">
            {benefits.map((benefit, i) => (
              <li key={i} className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
                <p className="text-sand-3 leading-relaxed">{benefit}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Our Services" title={<>Social Media Services for {ind.label}</>} />
        <Reveal delay={80}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
            {smmServices.map((svc) => (
              <div key={svc.slug} className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
                <h3 className="font-medium text-sand">{svc.name}</h3>
                <p className="mt-2 text-sm text-sand-3 leading-relaxed">{svc.description} — tailored specifically for {ind.label.toLowerCase()}.</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Coverage" title={<>Serving {ind.label} Across Goa</>} />
        <Reveal delay={80}>
          <p className="mt-4 max-w-2xl text-sand-3 leading-relaxed">We work with {ind.name.toLowerCase()} across every major town in Goa. No matter where your business is located, our social media strategies drive results.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {locations.map((loc) => (
              <Link key={loc.slug} href={`/social-media-marketing/for-${ind.slug}/${loc.slug}`} className="rounded-full border border-sand/15 px-4 py-1.5 text-sm text-sand-3 hover:text-brass hover:border-brass/30 transition-colors">
                {loc.name}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <Reveal>
          <div className="rounded-3xl border border-brass/20 bg-ink-2 p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-normal text-sand">Grow Your {ind.name} Business on Social Media</h2>
            <p className="mt-4 text-sand-3 max-w-xl mx-auto">Let&apos;s discuss how we can transform your social media presence and bring real customers to your {ind.name.toLowerCase()} business in Goa.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20social%20media%20marketing%20for%20my%20${encodeURIComponent(ind.name.toLowerCase())}%20business`}>WhatsApp Us Now</ButtonLink>
              <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="secondary">Call {site.contact.phone}</ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="More Industries" title="Social Media Marketing for Other Industries" />
        <Reveal delay={80}>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
            {relatedIndustries.map((ri) => (
              <Link key={ri.slug} href={`/social-media-marketing/for-${ri.slug}`} className="rounded-xl border border-sand/10 p-4 hover:border-brass/30 transition-colors">
                <span className="text-sand font-medium">{ri.label}</span>
                <span className="block text-xs text-sand-3 mt-1">{ri.description}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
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
      parentOrganization: { "@type": "Organization", name: "SANCTIFY", url: "https://www.sanctify.in" },
    },
    areaServed: { "@type": "City", name: loc.name, containedInPlace: { "@type": "State", name: "Goa" } },
    serviceType: "Social Media Marketing",
    audience: { "@type": "Audience", audienceType: ind.label },
  };

  const localInsight = loc.region === "North Goa"
    ? `${loc.name} in North Goa is a hotspot for ${ind.name.toLowerCase()} businesses, with tourists and locals alike seeking out the best experiences. The competition for attention on social media here is intense — you need a dedicated team that knows both the ${ind.name.toLowerCase()} industry and the ${loc.name} market.`
    : `As ${loc.description}, ${loc.name} offers unique opportunities for ${ind.name.toLowerCase()} businesses looking to grow. South Goa's distinct audience — often more upscale and discerning — requires social media content that resonates with quality and authenticity.`;

  const whyPoints = [
    { title: "Local Market Knowledge", text: `We understand the audience dynamics in ${loc.name} — who visits, when they visit, and what content resonates with them. This local intelligence informs every piece of content and every ad campaign we create for your ${ind.name.toLowerCase()} business.` },
    { title: `${ind.label}-Specific Content Strategy`, text: `Generic social media content doesn't work for ${ind.name.toLowerCase()}. We create industry-specific content formats — from UGC campaigns to behind-the-scenes storytelling — that your target audience actually engages with.` },
    { title: "Hyperlocal Paid Advertising", text: `Our paid campaigns target users within and around ${loc.name} using geo-targeting, interest-based audiences, and lookalike models. Every rupee you spend reaches people most likely to become your customers.` },
    { title: "Measurable Business Results", text: `We don't just grow followers — we track inquiries, bookings, footfall, and revenue that come directly from your social media presence in ${loc.name}. Monthly reports show you the real ROI.` },
  ];

  const otherLocations = locations.filter((l) => l.slug !== loc.slug).slice(0, 4);
  const otherIndustries = industries.filter((i) => i.slug !== ind.slug).slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      <nav aria-label="Breadcrumb" className="container mx-auto px-6 pt-28 pb-4">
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

      <section className="container mx-auto px-6 pb-16">
        <Reveal>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-balance max-w-4xl">
            Social Media Marketing for <span className="text-gradient-brass">{ind.label}</span> in {loc.name}
          </h1>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-lg text-sand-3 leading-relaxed">{localInsight}</p>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-4 max-w-2xl text-lg text-sand-3 leading-relaxed">
            Sanctify combines deep expertise in {ind.name.toLowerCase()} marketing with hands-on knowledge of the {loc.name} market. We don&apos;t just post content — we build strategic social media ecosystems that turn your Instagram, Facebook, and LinkedIn profiles into genuine business-growth engines for your {ind.name.toLowerCase()} operation in {loc.name}.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20run%20a%20${encodeURIComponent(ind.name.toLowerCase())}%20business%20in%20${encodeURIComponent(loc.name)}%20and%20need%20social%20media%20marketing`}>
              Get a Free Strategy Call
            </ButtonLink>
            <ButtonLink href="/#pricing" variant="secondary">View Packages</ButtonLink>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow={`${ind.label} × ${loc.name}`} title={<>Why Your {ind.name} in {loc.name} Needs Expert Social Media Marketing</>} />
        <Reveal delay={80}>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 max-w-4xl">
            {whyPoints.map((point, i) => (
              <div key={i} className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
                <h3 className="text-lg font-medium text-sand">{point.title}</h3>
                <p className="mt-2 text-sand-3 leading-relaxed">{point.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Services" title={<>What We Deliver for {ind.label} in {loc.name}</>} />
        <Reveal delay={80}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
            {smmServices.map((svc) => (
              <div key={svc.slug} className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
                <h3 className="font-medium text-sand">{svc.name}</h3>
                <p className="mt-2 text-sm text-sand-3 leading-relaxed">{svc.description} — executed with {loc.name}&apos;s audience in mind and optimised for the {ind.name.toLowerCase()} sector.</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Our Approach" title={<>How We Work With {ind.label}</>} />
        <Reveal delay={80}>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl">
            {[
              { step: "01", title: "Discovery & Audit", desc: `We audit your current social media presence, analyse competitors in ${loc.name}, and identify growth opportunities specific to ${ind.name.toLowerCase()}.` },
              { step: "02", title: "Strategy & Planning", desc: `We build a content calendar, define your brand voice, and map out paid campaigns targeting the right audience in and around ${loc.name}.` },
              { step: "03", title: "Execution & Content", desc: `Our team creates platform-native content — Reels, carousels, Stories, and ads — designed to resonate with ${ind.label.toLowerCase()} audiences.` },
              { step: "04", title: "Analyse & Optimise", desc: `Monthly performance reviews with clear metrics. We optimise what's working and pivot what isn't to maximise your ROI.` },
            ].map((item) => (
              <li key={item.step} className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
                <span className="text-brass text-sm font-medium">{item.step}</span>
                <h3 className="mt-2 font-medium text-sand">{item.title}</h3>
                <p className="mt-2 text-sm text-sand-3 leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <Reveal>
          <div className="rounded-3xl border border-brass/20 bg-ink-2 p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-normal text-sand">Ready to Grow Your {ind.name} in {loc.name}?</h2>
            <p className="mt-4 text-sand-3 max-w-xl mx-auto">Join the {ind.name.toLowerCase()} businesses in {loc.name} already working with Sanctify. Let&apos;s create a social media strategy that drives real results.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20run%20a%20${encodeURIComponent(ind.name.toLowerCase())}%20business%20in%20${encodeURIComponent(loc.name)}%20and%20need%20social%20media%20marketing`}>WhatsApp Us Now</ButtonLink>
              <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="secondary">Call {site.contact.phone}</ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Explore" title="More Social Media Marketing Pages" />
        <div className="mt-8 grid gap-8 sm:grid-cols-2 max-w-4xl">
          <Reveal delay={80}>
            <div>
              <h3 className="text-lg text-sand mb-3">{ind.label} in Other Locations</h3>
              <div className="flex flex-wrap gap-2">
                {otherLocations.map((ol) => (
                  <Link key={ol.slug} href={`/social-media-marketing/for-${ind.slug}/${ol.slug}`} className="rounded-full border border-sand/15 px-3 py-1 text-sm text-sand-3 hover:text-brass hover:border-brass/30 transition-colors">{ol.name}</Link>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <h3 className="text-lg text-sand mb-3">Other Industries in {loc.name}</h3>
              <div className="flex flex-wrap gap-2">
                {otherIndustries.map((oi) => (
                  <Link key={oi.slug} href={`/social-media-marketing/for-${oi.slug}/${loc.slug}`} className="rounded-full border border-sand/15 px-3 py-1 text-sm text-sand-3 hover:text-brass hover:border-brass/30 transition-colors">{oi.label}</Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={160}>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={`/social-media-marketing/for-${ind.slug}`} className="text-sm text-brass hover:text-brass-2 transition-colors underline underline-offset-4">← All {ind.label} in Goa</Link>
            <Link href={`/social-media-marketing/${loc.slug}`} className="text-sm text-brass hover:text-brass-2 transition-colors underline underline-offset-4">← All Services in {loc.name}</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
