import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { smmServices, locations, industries } from "@/lib/seo-data";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/* -------------------------------------------------------------------------- */
/* Static params                                                               */
/* -------------------------------------------------------------------------- */

export const dynamicParams = false;

export function generateStaticParams() {
  return smmServices.map((svc) => ({ serviceSlug: `${svc.slug}-in-goa` }));
}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                     */
/* -------------------------------------------------------------------------- */

function resolveService(slug: string) {
  // slug is like "instagram-marketing-in-goa", remove "-in-goa" suffix
  if (!slug.endsWith("-in-goa")) return null;
  const svcSlug = slug.slice(0, -7); // Remove "-in-goa"
  return smmServices.find((s) => s.slug === svcSlug) ?? null;
}

/* -------------------------------------------------------------------------- */
/* Metadata                                                                    */
/* -------------------------------------------------------------------------- */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceSlug: string }>;
}): Promise<Metadata> {
  const { serviceSlug } = await params;
  const svc = resolveService(serviceSlug);
  if (!svc) return {};

  const title = `${svc.name} in Goa | Sanctify`;
  const description = `Looking for expert ${svc.name.toLowerCase()} in Goa? Sanctify delivers results-driven ${svc.name.toLowerCase()} strategies — ${svc.description.toLowerCase()}. Trusted by 140+ Goan businesses.`;

  return {
    title,
    description,
    keywords: [
      `${svc.name.toLowerCase()} Goa`,
      `${svc.name.toLowerCase()} agency Goa`,
      `${svc.shortName.toLowerCase()} marketing agency Goa`,
      `best ${svc.name.toLowerCase()} Goa`,
      `${svc.shortName.toLowerCase()} ads Goa`,
    ],
    alternates: { canonical: `/${svc.slug}-in-goa` },
    openGraph: {
      title,
      description,
      url: `${site.url}/${svc.slug}-in-goa`,
      siteName: site.name,
      locale: site.locale,
      type: "website",
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Content data                                                                */
/* -------------------------------------------------------------------------- */

function getServiceDetails(svc: (typeof smmServices)[number]) {
  const detailsMap: Record<string, { intro: string; secondParagraph: string; offerings: { title: string; description: string }[]; whyPoints: { title: string; text: string }[] }> = {
    "instagram-marketing": {
      intro: "Instagram is where Goa lives online. From stunning beach sunsets to vibrant nightlife, from boutique hotels to street food — if your business isn't on Instagram with a strategic presence, you're invisible to the 70%+ of customers who discover businesses through the platform.",
      secondParagraph: "Sanctify is the Instagram marketing agency in Goa that understands how the algorithm works, what content formats drive engagement, and how to turn your followers into paying customers. We've grown 140+ Goan business accounts with proven strategies — Reels, carousels, Stories, and targeted ad campaigns that deliver real ROI.",
      offerings: [
        { title: "Reels & Short-Form Video", description: "Scroll-stopping Reels with trending audio, local hooks, and strong CTAs that boost reach and engagement." },
        { title: "Feed Strategy & Carousels", description: "Visually cohesive feed planning with educational carousels, testimonials, and product showcases." },
        { title: "Stories & Highlights", description: "Daily interactive Stories with polls, Q&As, and behind-the-scenes content. Organised Highlights for key info." },
        { title: "Instagram Ads", description: "Targeted campaigns — awareness, traffic, leads, and conversions — optimised for your business goals in Goa." },
        { title: "Hashtag & SEO Strategy", description: "Research-backed hashtag sets and Instagram SEO (keywords in captions, alt text, profile) for discoverability." },
        { title: "Community Management", description: "Daily engagement — responding to DMs, comments, and mentions to build genuine relationships with your audience." },
      ],
      whyPoints: [
        { title: "Goa Is Visual-First", text: "Goa is one of India's most photographed states. Instagram is THE platform where your potential customers browse, discover, and decide — making it the highest-ROI channel for Goan businesses." },
        { title: "Algorithm Expertise", text: "Instagram's algorithm rewards consistency, engagement, and native content formats. We stay ahead of every update — from Reels ranking signals to the new grid layout — so your content always gets reach." },
        { title: "Local + Tourist Reach", text: "We build content strategies that speak to both locals and tourists visiting Goa, adjusting targeting, language, and messaging by season to maximise your results year-round." },
        { title: "Proven Track Record", text: "We've grown 140+ Instagram accounts for Goan businesses across hospitality, F&B, retail, wellness, and more — with documented growth in followers, engagement, and business inquiries." },
      ],
    },
    "facebook-marketing": {
      intro: "Facebook remains Goa's most used social platform — with over 1.2 million active users across the state. From community groups to Marketplace, from events to targeted advertising, Facebook offers unmatched reach for businesses targeting both locals and visitors.",
      secondParagraph: "Sanctify is the Facebook marketing agency in Goa that goes beyond basic page posting. We create comprehensive Facebook strategies encompassing organic content, paid advertising, group engagement, and event marketing — all designed to drive measurable business results for your brand.",
      offerings: [
        { title: "Page Management", description: "Complete Facebook page management — consistent posting, engagement, and brand-building content that grows your following." },
        { title: "Facebook Ads", description: "Full-funnel ad campaigns — awareness, consideration, and conversion — with precise targeting and budget optimisation." },
        { title: "Community & Groups", description: "Strategic presence in relevant Goa Facebook groups plus building your own community around your brand." },
        { title: "Event Marketing", description: "Event creation, promotion, and paid event ads to drive attendance for launches, offers, and seasonal campaigns." },
        { title: "Lead Generation", description: "Facebook Lead Ads with instant forms — capturing qualified leads directly within the platform without friction." },
        { title: "Retargeting", description: "Pixel-based retargeting campaigns reaching people who visited your website or engaged with your content." },
      ],
      whyPoints: [
        { title: "Largest Reach in Goa", text: "Facebook reaches demographics that Instagram doesn't — especially the 35+ age group that has significant purchasing power. For many Goan businesses, Facebook delivers more leads than any other platform." },
        { title: "Advanced Targeting", text: "Facebook's ad platform offers the most granular targeting options — by location, interest, behaviour, life events, and custom audiences. We leverage this to ensure your budget reaches the right people." },
        { title: "Groups & Community", text: "Goa's Facebook groups are incredibly active — from 'Goa Buy & Sell' to location-specific communities. We help you build presence in these groups authentically, driving organic visibility." },
        { title: "Full-Funnel Capability", text: "Facebook allows us to build entire marketing funnels — from cold awareness to warm consideration to hot conversion — all within one platform." },
      ],
    },
    "linkedin-marketing": {
      intro: "LinkedIn isn't just for job seekers — it's where Goa's professionals, entrepreneurs, real estate developers, and B2B service providers build authority and generate high-value leads. If your business sells to other businesses or to affluent professionals, LinkedIn is your most underutilised channel.",
      secondParagraph: "Sanctify helps Goan businesses leverage LinkedIn for thought leadership, lead generation, and professional brand building. Whether you're a co-working space, a professional services firm, or a luxury real estate developer, we craft LinkedIn strategies that position you as the authority in your space.",
      offerings: [
        { title: "Profile & Page Optimisation", description: "Strategic optimisation of your personal and company LinkedIn presence for discoverability and credibility." },
        { title: "Thought Leadership Content", description: "Articles, posts, and document carousels that position you as an industry expert and attract ideal clients." },
        { title: "LinkedIn Ads", description: "Sponsored content, message ads, and lead gen forms targeting decision-makers by job title, company, and industry." },
        { title: "Network Growth", description: "Strategic connection-building with your ideal clients, partners, and industry peers in Goa and beyond." },
        { title: "B2B Lead Generation", description: "Content and outreach strategies designed to generate qualified B2B leads and business partnerships." },
        { title: "Employee Advocacy", description: "Programmes that turn your team into brand ambassadors, amplifying your company's reach on LinkedIn." },
      ],
      whyPoints: [
        { title: "High-Value Audience", text: "LinkedIn users have 2× the buying power of average internet users. For businesses targeting professionals, entrepreneurs, and corporate decision-makers in Goa, LinkedIn offers unmatched audience quality." },
        { title: "Low Competition", text: "While every business is fighting for attention on Instagram, LinkedIn in Goa is relatively uncrowded. Organic reach is still high and the cost per lead is significantly lower." },
        { title: "Authority Building", text: "Consistent LinkedIn presence builds professional authority that translates into trust, referrals, and premium pricing." },
        { title: "B2B Lead Generation", text: "For businesses selling to other businesses — consulting, software, professional services, co-working — LinkedIn is the highest-converting channel." },
      ],
    },
    "paid-social-ads": {
      intro: "Organic reach alone won't cut it anymore. With declining organic visibility, paid social advertising is the fastest, most scalable way to put your Goan business in front of exactly the right people at the right time — whether they're tourists planning a trip or locals looking for services.",
      secondParagraph: "Sanctify manages paid social ad campaigns for 80+ businesses across Goa — from ₹10,000/month local awareness campaigns to ₹5,00,000+ budgets driving bookings for luxury resorts. We're certified media buyers who treat your ad budget as an investment, optimising every campaign for maximum return.",
      offerings: [
        { title: "Campaign Strategy", description: "Full-funnel campaign architecture — awareness, consideration, and conversion campaigns aligned to your business objectives." },
        { title: "Audience Research & Targeting", description: "Custom audiences, lookalikes, interest-based targeting, and geo-targeting specific to Goa's unique visitor patterns." },
        { title: "Ad Creative & Copywriting", description: "Scroll-stopping visual creatives and persuasive ad copy tested across multiple variations for peak performance." },
        { title: "Budget Optimisation", description: "Strategic budget allocation across campaigns, audiences, and placements to maximise return on every rupee spent." },
        { title: "Conversion Tracking", description: "Pixel setup, event tracking, and conversion API implementation to measure real business outcomes from your ads." },
        { title: "Reporting & Analysis", description: "Weekly performance dashboards and monthly strategic reviews with actionable insights and optimisation recommendations." },
      ],
      whyPoints: [
        { title: "Immediate Results", text: "Unlike organic social media, paid ads deliver immediate visibility and results. Launch a campaign today, see leads tomorrow. For seasonal businesses in Goa, this speed is critical." },
        { title: "Precision Targeting", text: "Reach the exact people most likely to become your customers — by location, demographics, interests, behaviours, and life events. No wasted impressions." },
        { title: "Scalable Growth", text: "Once we find winning campaigns, scaling is straightforward. Double the budget, double the results. Paid social lets you grow as fast as your business can handle." },
        { title: "Measurable ROI", text: "Every click, lead, and conversion is tracked. You'll know exactly how much revenue your ad spend generates — making it easy to justify and expand your investment." },
      ],
    },
    "social-media-content-creation": {
      intro: "Content is the fuel that powers every social media strategy. Without stunning visuals, engaging videos, and compelling copy, even the best strategy falls flat. Goan businesses need content that captures the state's unique energy — vibrant, authentic, and scroll-stopping.",
      secondParagraph: "Sanctify's in-house creative team produces all the content your brand needs — from professional photography and Reels to graphic design and copywriting. We create content specifically crafted for Goa's visual culture and your brand's unique identity.",
      offerings: [
        { title: "Short-Form Video Production", description: "Reels, TikToks, and Shorts — filmed, edited, and optimised with trending formats, local hooks, and strong calls-to-action." },
        { title: "Professional Photography", description: "Product photography, lifestyle shoots, food styling, and property photography optimised for social media formats." },
        { title: "Graphic Design", description: "Branded templates, carousel graphics, story designs, and ad creatives that maintain visual consistency across platforms." },
        { title: "Copywriting & Captions", description: "Engaging captions, hashtag research, and platform-specific copy that drives engagement and conversions." },
        { title: "Content Calendars", description: "Monthly content plans with posting schedules, themes, and format variety to keep your audience engaged." },
        { title: "UGC & Influencer Content", description: "User-generated content campaigns and micro-influencer collaborations that build authentic social proof." },
      ],
      whyPoints: [
        { title: "Goa-Native Content", text: "Our team lives and works in Goa. We understand the light, the colours, the vibe — and we create content that feels authentically Goan rather than generic." },
        { title: "Platform-Optimised", text: "Every piece of content is created specifically for the platform it'll live on — right aspect ratios, optimal lengths, and platform-native features that boost algorithmic distribution." },
        { title: "Consistent Brand Identity", text: "We develop a visual and verbal brand identity for your social presence — ensuring every post looks and sounds unmistakably like your brand." },
        { title: "Volume & Variety", text: "Social media demands constant content. We produce 20-30+ pieces per month while maintaining quality and variety to keep your audience engaged." },
      ],
    },
    "social-media-management": {
      intro: "Managing social media properly takes 15-20 hours per week — time most business owners in Goa simply don't have. Between content creation, posting, engagement, analytics, and strategy, social media is a full-time job. Doing it half-heartedly is worse than not doing it at all.",
      secondParagraph: "Sanctify offers complete, done-for-you social media management for businesses across Goa. We take full ownership of your social presence — from strategy and content creation to daily posting, community engagement, and performance reporting. You focus on running your business; we handle everything else.",
      offerings: [
        { title: "Full Account Management", description: "Complete ownership of your social media accounts — strategy, content, posting, engagement, and optimisation." },
        { title: "Content Creation & Scheduling", description: "Monthly content produced, approved, and scheduled — maintaining a consistent posting cadence without you lifting a finger." },
        { title: "Community Engagement", description: "Daily monitoring and response to comments, DMs, mentions, and reviews — building real relationships with your audience." },
        { title: "Strategy & Planning", description: "Quarterly strategy reviews, monthly content calendars, and proactive campaign planning aligned to your business goals." },
        { title: "Competitor Monitoring", description: "Regular analysis of competitor activity, industry trends, and opportunities to differentiate your brand." },
        { title: "Monthly Reporting", description: "Detailed performance reports with growth metrics, engagement analysis, and strategic recommendations." },
      ],
      whyPoints: [
        { title: "Save 60+ Hours Monthly", text: "Proper social media takes 15-20 hours per week. Our management service gives you all that time back to focus on your business." },
        { title: "Consistency That Compounds", text: "The #1 reason social media fails is inconsistency. Our management ensures your brand shows up every single day — building compound growth." },
        { title: "Professional Quality", text: "Done-for-you social media from a professional team means better content, smarter strategy, and stronger results than attempting it yourself." },
        { title: "Strategic Growth", text: "We don't just post — we strategise. Every month's content ladders up to quarterly goals, seasonal opportunities, and long-term brand building." },
      ],
    },
  };

  return detailsMap[svc.slug] || {
    intro: `${svc.name} is essential for businesses in Goa looking to grow their online presence and attract more customers through social media platforms.`,
    secondParagraph: `Sanctify provides comprehensive ${svc.name.toLowerCase()} services tailored to Goan businesses across all industries.`,
    offerings: [
      { title: "Strategy Development", description: `Custom ${svc.name.toLowerCase()} strategy aligned to your business goals.` },
      { title: "Content Creation", description: "Platform-native content designed to maximise engagement and conversions." },
      { title: "Campaign Management", description: "End-to-end campaign management with ongoing optimisation." },
      { title: "Analytics & Reporting", description: "Monthly reports with actionable insights showing real business impact." },
      { title: "Community Building", description: "Growing an engaged community around your brand." },
      { title: "Trend Monitoring", description: "Staying ahead of platform changes and content trends." },
    ],
    whyPoints: [
      { title: "Local Expertise", text: "We understand Goa's unique market dynamics." },
      { title: "Proven Results", text: "140+ Goan businesses trust Sanctify." },
      { title: "Full-Service Agency", text: "From strategy to execution to reporting." },
      { title: "Platform Expertise", text: "We stay ahead of every algorithm update." },
    ],
  };
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

export default async function ServicePillarPage({
  params,
}: {
  params: Promise<{ serviceSlug: string }>;
}) {
  const { serviceSlug } = await params;
  const svc = resolveService(serviceSlug);
  if (!svc) notFound();

  const details = getServiceDetails(svc);
  const otherServices = smmServices.filter((s) => s.slug !== svc.slug);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: svc.name, item: `${site.url}/${svc.slug}-in-goa` },
    ],
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${svc.name} in Goa`,
    description: svc.description,
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      parentOrganization: { "@type": "Organization", name: "SANCTIFY", url: "https://www.sanctify.in" },
    },
    areaServed: { "@type": "State", name: "Goa" },
    serviceType: svc.name,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      <nav aria-label="Breadcrumb" className="container mx-auto px-6 pt-28 pb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sand-3">
          <li><Link href="/" className="hover:text-brass transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-sand-4">/</li>
          <li aria-current="page" className="text-sand">{svc.name} in Goa</li>
        </ol>
      </nav>

      <section className="container mx-auto px-6 pb-16">
        <Reveal>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-balance max-w-4xl">
            <span className="text-gradient-brass">{svc.name}</span> in Goa
          </h1>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-lg text-sand-3 leading-relaxed">{details.intro}</p>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-4 max-w-2xl text-lg text-sand-3 leading-relaxed">{details.secondParagraph}</p>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20${encodeURIComponent(svc.name.toLowerCase())}%20for%20my%20business%20in%20Goa`}>
              Get a Free Strategy Call
            </ButtonLink>
            <ButtonLink href="/#pricing" variant="secondary">View Packages</ButtonLink>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Why This Matters" title={<>Why Your Business Needs {svc.name}</>} />
        <Reveal delay={80}>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 max-w-4xl">
            {details.whyPoints.map((point, i) => (
              <div key={i} className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
                <h3 className="text-lg font-medium text-sand">{point.title}</h3>
                <p className="mt-2 text-sand-3 leading-relaxed">{point.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="What We Deliver" title={<>Our {svc.name} Services</>} />
        <Reveal delay={80}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
            {details.offerings.map((item, i) => (
              <div key={i} className="rounded-2xl border border-sand/10 bg-ink-2 p-6">
                <h3 className="font-medium text-sand">{item.title}</h3>
                <p className="mt-2 text-sm text-sand-3 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Coverage" title={<>{svc.name} Across Goa</>} />
        <Reveal delay={80}>
          <p className="mt-4 max-w-2xl text-sand-3 leading-relaxed">
            We deliver {svc.name.toLowerCase()} services to businesses across every major town in Goa — from the bustling markets of Panjim to the beach stretches of South Goa.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 max-w-4xl">
            {locations.map((loc) => (
              <Link key={loc.slug} href={`/social-media-marketing/${loc.slug}`} className="rounded-lg border border-sand/10 px-3 py-2 text-sm text-sand-3 hover:text-brass hover:border-brass/30 transition-colors text-center">
                {loc.name}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="Industries" title={<>{svc.name} for Every Industry</>} />
        <Reveal delay={80}>
          <div className="mt-8 flex flex-wrap gap-2 max-w-4xl">
            {industries.map((ind) => (
              <Link key={ind.slug} href={`/social-media-marketing/for-${ind.slug}`} className="rounded-full border border-sand/15 px-4 py-1.5 text-sm text-sand-3 hover:text-brass hover:border-brass/30 transition-colors">
                {ind.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <Reveal>
          <div className="rounded-3xl border border-brass/20 bg-ink-2 p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-normal text-sand">Start Your {svc.name} Journey</h2>
            <p className="mt-4 text-sand-3 max-w-xl mx-auto">
              Book a free 30-minute strategy call. We&apos;ll audit your current presence and show you how {svc.name.toLowerCase()} can transform your business growth in Goa.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20${encodeURIComponent(svc.name.toLowerCase())}%20for%20my%20business%20in%20Goa`}>WhatsApp Us Now</ButtonLink>
              <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="secondary">Call {site.contact.phone}</ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-16 border-t border-sand/10">
        <SectionHeading eyebrow="More Services" title="Other Social Media Marketing Services" />
        <Reveal delay={80}>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
            {otherServices.map((os) => (
              <Link key={os.slug} href={`/${os.slug}-in-goa`} className="rounded-xl border border-sand/10 p-5 hover:border-brass/30 transition-colors">
                <span className="text-sand font-medium">{os.name}</span>
                <span className="block text-sm text-sand-3 mt-1">{os.description}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
