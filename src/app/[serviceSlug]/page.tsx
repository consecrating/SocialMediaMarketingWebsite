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
  if (!slug.endsWith("-in-goa")) return null;
  const svcSlug = slug.slice(0, -7);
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
/* Platform icon mapping                                                       */
/* -------------------------------------------------------------------------- */

const platformMeta: Record<string, { gradient: string; icon: React.ReactNode }> = {
  "instagram-marketing": {
    gradient: "from-pink-500/25 via-purple-600/20 to-orange-500/15",
    icon: <svg viewBox="0 0 24 24" className="h-8 w-8 text-pink-300" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
  },
  "facebook-marketing": {
    gradient: "from-blue-500/25 via-blue-600/20 to-blue-800/15",
    icon: <svg viewBox="0 0 24 24" className="h-8 w-8 text-blue-300" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  },
  "linkedin-marketing": {
    gradient: "from-sky-500/25 via-blue-700/20 to-blue-900/15",
    icon: <svg viewBox="0 0 24 24" className="h-8 w-8 text-sky-300" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  "paid-social-ads": {
    gradient: "from-amber-500/25 via-orange-500/20 to-red-500/15",
    icon: <svg viewBox="0 0 24 24" className="h-8 w-8 text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"/></svg>,
  },
  "social-media-content-creation": {
    gradient: "from-teal/25 via-emerald-500/20 to-cyan-600/15",
    icon: <svg viewBox="0 0 24 24" className="h-8 w-8 text-teal-2" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"/><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"/></svg>,
  },
  "social-media-management": {
    gradient: "from-brass/25 via-yellow-500/20 to-amber-600/15",
    icon: <svg viewBox="0 0 24 24" className="h-8 w-8 text-brass-2" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"/></svg>,
  },
};

/* -------------------------------------------------------------------------- */
/* Content data                                                                */
/* -------------------------------------------------------------------------- */

function getServiceDetails(svc: (typeof smmServices)[number]) {
  const detailsMap: Record<string, { intro: string; secondParagraph: string; offerings: { title: string; description: string }[]; whyPoints: { title: string; text: string }[] }> = {
    "instagram-marketing": {
      intro: "Instagram is where Goa lives online. From stunning beach sunsets to vibrant nightlife, from boutique hotels to street food — if your business isn't on Instagram with a strategic presence, you're invisible to the 70%+ of customers who discover businesses through the platform.",
      secondParagraph: "Sanctify is the Instagram marketing agency in Goa that understands how the algorithm works, what content formats drive engagement, and how to turn your followers into paying customers. We've grown 140+ Goan business accounts with proven strategies — Reels, carousels, Stories, and targeted ad campaigns that deliver real ROI.",
      offerings: [
        { title: "Reels & Short-Form Video", description: "Scroll-stopping Reels with trending audio, local hooks, and strong CTAs that boost reach and engagement organically." },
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
        { title: "Proven Track Record", text: "We've grown 140+ Instagram accounts for Goan businesses across hospitality, F&B, retail, wellness, and more — with documented growth in followers, engagement, and inquiries." },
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
        { title: "Advanced Targeting", text: "Facebook's ad platform offers the most granular targeting options — by location, interest, behaviour, life events, and custom audiences." },
        { title: "Groups & Community", text: "Goa's Facebook groups are incredibly active — from 'Goa Buy & Sell' to location-specific communities. We build authentic presence in these groups." },
        { title: "Full-Funnel Capability", text: "Facebook allows us to build entire marketing funnels — from cold awareness to warm consideration to hot conversion — all within one platform." },
      ],
    },
    "linkedin-marketing": {
      intro: "LinkedIn isn't just for job seekers — it's where Goa's professionals, entrepreneurs, real estate developers, and B2B service providers build authority and generate high-value leads. If your business sells to other businesses or affluent professionals, LinkedIn is your most underutilised channel.",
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
        { title: "High-Value Audience", text: "LinkedIn users have 2× the buying power of average internet users. For businesses targeting professionals and corporate decision-makers in Goa, LinkedIn offers unmatched audience quality." },
        { title: "Low Competition", text: "While every business fights for attention on Instagram, LinkedIn in Goa is relatively uncrowded. Organic reach is high and cost per lead is significantly lower." },
        { title: "Authority Building", text: "Consistent LinkedIn presence builds professional authority that translates into trust, referrals, and premium pricing for your services." },
        { title: "B2B Lead Generation", text: "For B2B businesses — consulting, software, professional services, co-working — LinkedIn is the highest-converting channel available." },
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
        { title: "Immediate Results", text: "Unlike organic social media, paid ads deliver immediate visibility. Launch a campaign today, see leads tomorrow. For seasonal businesses in Goa, this speed is critical." },
        { title: "Precision Targeting", text: "Reach the exact people most likely to become your customers — by location, demographics, interests, behaviours, and life events." },
        { title: "Scalable Growth", text: "Once we find winning campaigns, scaling is straightforward. Double the budget, double the results. Paid social lets you grow as fast as your business can handle." },
        { title: "Measurable ROI", text: "Every click, lead, and conversion is tracked. You'll know exactly how much revenue your ad spend generates — making it easy to justify investment." },
      ],
    },
    "social-media-content-creation": {
      intro: "Content is the fuel that powers every social media strategy. Without stunning visuals, engaging videos, and compelling copy, even the best strategy falls flat. Goan businesses need content that captures the state's unique energy — vibrant, authentic, and scroll-stopping.",
      secondParagraph: "Sanctify's in-house creative team produces all the content your brand needs — from professional photography and Reels to graphic design and copywriting. We create content specifically crafted for Goa's visual culture and your brand's unique identity.",
      offerings: [
        { title: "Short-Form Video Production", description: "Reels, TikToks, and Shorts — filmed, edited, and optimised with trending formats, local hooks, and calls-to-action." },
        { title: "Professional Photography", description: "Product photography, lifestyle shoots, food styling, and property photography optimised for social formats." },
        { title: "Graphic Design", description: "Branded templates, carousel graphics, story designs, and ad creatives that maintain visual consistency." },
        { title: "Copywriting & Captions", description: "Engaging captions, hashtag research, and platform-specific copy that drives engagement and conversions." },
        { title: "Content Calendars", description: "Monthly content plans with posting schedules, themes, and format variety to keep your audience engaged." },
        { title: "UGC & Influencer Content", description: "User-generated content campaigns and micro-influencer collaborations that build authentic social proof." },
      ],
      whyPoints: [
        { title: "Goa-Native Content", text: "Our team lives and works in Goa. We understand the light, the colours, the vibe — and we create content that feels authentically Goan rather than generic." },
        { title: "Platform-Optimised", text: "Every piece is created specifically for its platform — right aspect ratios, optimal lengths, and features that boost algorithmic distribution." },
        { title: "Consistent Brand Identity", text: "We develop a visual and verbal identity for your social presence — ensuring every post is unmistakably your brand." },
        { title: "Volume & Variety", text: "Social media demands constant content. We produce 20-30+ pieces per month while maintaining quality and variety." },
      ],
    },
    "social-media-management": {
      intro: "Managing social media properly takes 15-20 hours per week — time most business owners in Goa simply don't have. Between content creation, posting, engagement, analytics, and strategy, social media is a full-time job. Doing it half-heartedly is worse than not doing it at all.",
      secondParagraph: "Sanctify offers complete, done-for-you social media management for businesses across Goa. We take full ownership of your social presence — from strategy and content creation to daily posting, community engagement, and performance reporting. You focus on your business; we handle everything else.",
      offerings: [
        { title: "Full Account Management", description: "Complete ownership of your social media accounts — strategy, content, posting, engagement, and optimisation." },
        { title: "Content Creation & Scheduling", description: "Monthly content produced, approved, and scheduled — maintaining consistent cadence without you lifting a finger." },
        { title: "Community Engagement", description: "Daily monitoring and response to comments, DMs, mentions, and reviews — building real relationships." },
        { title: "Strategy & Planning", description: "Quarterly strategy reviews, monthly content calendars, and proactive campaign planning aligned to your goals." },
        { title: "Competitor Monitoring", description: "Regular analysis of competitor activity, industry trends, and opportunities to differentiate your brand." },
        { title: "Monthly Reporting", description: "Detailed performance reports with growth metrics, engagement analysis, and strategic recommendations." },
      ],
      whyPoints: [
        { title: "Save 60+ Hours Monthly", text: "Proper social media takes 15-20 hours per week. Our management service gives you all that time back to focus on running your business." },
        { title: "Consistency That Compounds", text: "The #1 reason social media fails is inconsistency. Our management ensures your brand shows up every single day — building compound growth." },
        { title: "Professional Quality", text: "Done-for-you social media from professionals means better content, smarter strategy, and stronger results than DIY." },
        { title: "Strategic Growth", text: "We don't just post — we strategise. Every month's content ladders up to quarterly goals and long-term brand building." },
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
/* Shared UI                                                                   */
/* -------------------------------------------------------------------------- */

function HeroVisual({ svc }: { svc: (typeof smmServices)[number] }) {
  const meta = platformMeta[svc.slug];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.08)_0%,transparent_70%)]" />
      <div className="absolute -bottom-60 -left-40 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(46,139,132,0.06)_0%,transparent_70%)]" />
      {/* Large platform icon */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center">
        <div className={`relative flex h-40 w-40 items-center justify-center rounded-3xl bg-gradient-to-br ${meta?.gradient || "from-brass/20 to-teal/20"} border border-white/5 shadow-2xl backdrop-blur-sm`}>
          <div className="absolute inset-0 rounded-3xl bg-ink/40" />
          <div className="relative scale-[2] opacity-60">{meta?.icon}</div>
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
      telephone: site.contact.phone,
      parentOrganization: { "@type": "Organization", name: "SANCTIFY", url: "https://www.sanctify.in" },
    },
    areaServed: { "@type": "State", name: "Goa" },
    serviceType: svc.name,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: `How much does ${svc.name.toLowerCase()} cost in Goa?`, acceptedAnswer: { "@type": "Answer", text: `Our ${svc.name.toLowerCase()} packages start at ₹15,000/month. Most Goan businesses invest ₹30,000–₹75,000/month depending on their goals and competition level. Book a free strategy call for a custom quote.` } },
      { "@type": "Question", name: `How quickly will I see results from ${svc.name.toLowerCase()}?`, acceptedAnswer: { "@type": "Answer", text: `Most clients see measurable improvements within 30 days. Significant growth in reach, engagement, and leads typically happens by month 2-3. Paid campaigns deliver results from day one.` } },
      { "@type": "Question", name: `Do you offer ${svc.name.toLowerCase()} for all industries?`, acceptedAnswer: { "@type": "Answer", text: `Yes — we provide ${svc.name.toLowerCase()} for all industries in Goa including hospitality, restaurants, real estate, healthcare, retail, events, and professional services. Each strategy is customised to your industry's unique needs.` } },
      { "@type": "Question", name: `What makes Sanctify different from other agencies?`, acceptedAnswer: { "@type": "Answer", text: `We're Goa-based, Goa-focused, and have 14+ years of experience with 140+ local businesses. We don't just manage accounts — we build growth engines with measurable ROI. Plus, we assign a dedicated strategist to every account.` } },
    ],
  };

  const faqs = [
    { q: `How much does ${svc.name.toLowerCase()} cost in Goa?`, a: `Our ${svc.name.toLowerCase()} packages start at ₹15,000/month. Most Goan businesses invest ₹30,000–₹75,000/month depending on their goals, competition level, and content requirements. Book a free strategy call for a custom quote tailored to your business.` },
    { q: `How quickly will I see results from ${svc.name.toLowerCase()}?`, a: `Most clients see measurable engagement improvements within 30 days. Significant growth in reach, followers, and business inquiries typically happens by month 2-3. Paid ad campaigns deliver qualified leads from day one of launch.` },
    { q: `Do you offer ${svc.name.toLowerCase()} for all industries in Goa?`, a: `Yes — we provide ${svc.name.toLowerCase()} for all industries including hospitality, restaurants, real estate, healthcare, retail, events, and professional services. Each strategy is customised to your industry's unique audience and competitive landscape.` },
    { q: `What makes Sanctify different from other ${svc.shortName.toLowerCase()} agencies?`, a: `We're Goa-based, Goa-focused, and have 14+ years of experience with 140+ local businesses. We don't just manage accounts — we build growth engines with measurable ROI. Every account gets a dedicated strategist who knows the local market.` },
    { q: `Can I see examples of your ${svc.name.toLowerCase()} work?`, a: `Absolutely. Book a free consultation and we'll walk you through relevant case studies showing the strategies, content, and results we've achieved for businesses similar to yours in Goa.` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
        <HeroVisual svc={svc} />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sand-3">
              <li><Link href="/" className="hover:text-brass transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-sand-4">/</li>
              <li aria-current="page" className="text-sand">{svc.name} in Goa</li>
            </ol>
          </nav>

          <Reveal>
            <h1 className="max-w-4xl text-4xl font-normal leading-[1.06] sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="text-gradient-brass">{svc.name}</span> in Goa
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-3">{details.intro}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sand-3">{details.secondParagraph}</p>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6"><TrustBadges /></div>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20${encodeURIComponent(svc.name.toLowerCase())}%20for%20my%20business%20in%20Goa`}>
                Get Free Consultation
              </ButtonLink>
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%2C%20tell%20me%20about%20${encodeURIComponent(svc.name.toLowerCase())}`} variant="secondary">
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
          <StatCard value="140+" label="Clients Served" delay={80} />
          <StatCard value="5x" label="Average Reach Growth" delay={160} />
          <StatCard value="4.8★" label="Client Rating" delay={240} />
        </div>
      </section>

      {/* Why section */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow="Why This Matters" title={<>Why Your Business Needs {svc.name}</>} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 max-w-4xl">
          {details.whyPoints.map((point, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/50 p-6 transition-all duration-300 hover:border-brass/15 hover:-translate-y-0.5">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/[0.02] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="relative mb-2 block h-8 w-8 rounded-lg bg-brass/10 text-center leading-8 text-sm text-brass font-medium">0{i + 1}</span>
                <h3 className="relative text-[15px] font-medium text-sand">{point.title}</h3>
                <p className="relative mt-2 text-[14px] leading-relaxed text-sand-3">{point.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Offerings grid */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow="What We Deliver" title={<>Our {svc.name} Services</>} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
          {details.offerings.map((item, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="group relative overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/50 p-6 transition-all duration-300 hover:border-brass/15 hover:-translate-y-0.5">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brass/[0.015] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <h3 className="relative text-[15px] font-medium text-sand group-hover:text-brass-2 transition-colors">{item.title}</h3>
                <p className="relative mt-2 text-[13px] leading-relaxed text-sand-3">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Before/After */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow="Real Results" title={<>What {svc.name} Delivers</>} align="center" />
        <Reveal delay={100}>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-sand/10 md:grid-cols-[1fr_auto_1fr]">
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
            <div className="hidden items-center md:flex">
              <div className="h-full w-px bg-gradient-to-b from-transparent via-brass/40 to-transparent" />
            </div>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-brass/40 to-transparent md:hidden" />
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
            Average results across 140+ client accounts. Individual results vary by industry and starting point.
          </p>
        </Reveal>
      </section>

      {/* Coverage */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow="Coverage" title={<>{svc.name} Across All of Goa</>} />
        <Reveal delay={80}>
          <p className="mt-4 max-w-2xl text-sand-3 leading-relaxed">
            We deliver {svc.name.toLowerCase()} services to businesses in every major town — from the bustling markets of Panjim to the serene beaches of South Goa.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 max-w-4xl">
            {locations.map((loc) => (
              <Link key={loc.slug} href={`/social-media-marketing/${loc.slug}`} className="rounded-lg border border-sand/10 px-3 py-2 text-sm text-sand-3 text-center hover:text-brass hover:border-brass/30 transition-all duration-200">
                {loc.name}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Industries */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow="Industries" title={<>{svc.name} for Every Industry</>} />
        <Reveal delay={80}>
          <div className="mt-8 flex flex-wrap gap-2 max-w-4xl">
            {industries.map((ind) => (
              <Link key={ind.slug} href={`/social-media-marketing/for-${ind.slug}`} className="rounded-full border border-sand/12 px-4 py-1.5 text-sm text-sand-3 transition-all duration-200 hover:border-brass/30 hover:text-brass hover:bg-brass/5">
                {ind.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(201,162,75,0.1)_0%,transparent_70%)]" />
        </div>
        <div className="container-x relative text-center">
          <Reveal>
            <h2 className="mx-auto max-w-3xl text-3xl font-normal leading-tight sm:text-4xl lg:text-5xl">
              Start Your {svc.name} Journey Today
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mx-auto mt-4 max-w-xl text-sand-3">
              Book a free 30-minute strategy call. We&apos;ll audit your current presence and show you exactly how {svc.name.toLowerCase()} can transform your business.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href={`https://wa.me/${site.contact.whatsapp}?text=Hi%20Sanctify%2C%20I%20need%20${encodeURIComponent(svc.name.toLowerCase())}%20for%20my%20business`}>WhatsApp Us Now</ButtonLink>
              <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="secondary">Call {site.contact.phone}</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-sm text-sand-4">Free consultation · No contracts · Results in 30 days</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x py-20 border-t border-sand/8">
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

      {/* Other services */}
      <section className="container-x py-20 border-t border-sand/8">
        <SectionHeading eyebrow="More Services" title="Other Social Media Marketing Services" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
          {otherServices.map((os, i) => {
            const meta = platformMeta[os.slug];
            return (
              <Reveal key={os.slug} delay={i * 60}>
                <Link href={`/${os.slug}-in-goa`} className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand/10 bg-ink-2/50 p-6 transition-all duration-300 hover:border-brass/20 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)]">
                  <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${meta?.gradient || "from-brass/20 to-teal/20"} border border-white/5`}>
                    {meta?.icon ? <div className="scale-50">{meta.icon}</div> : <span className="text-sm">📱</span>}
                  </div>
                  <span className="text-[15px] font-medium text-sand group-hover:text-brass-2 transition-colors">{os.name}</span>
                  <span className="mt-1.5 text-[13px] leading-relaxed text-sand-4">{os.description}</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Back link */}
      <div className="container-x pb-16">
        <Reveal>
          <Link href="https://www.sanctify.in" className="text-sm text-brass hover:text-brass-2 transition-colors underline underline-offset-4">
            Visit sanctify.in →
          </Link>
        </Reveal>
      </div>
    </>
  );
}
