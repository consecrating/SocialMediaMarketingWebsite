/**
 * All marketing copy for the Sanctify site lives here so it can be edited
 * without touching layout code.
 *
 * NOTE: client names, metrics and testimonials below are ILLUSTRATIVE
 * PLACEHOLDERS. Swap in real case-study data before launch.
 */

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "140+", label: "Goan brands scaled" },
  { value: "480M", label: "Organic views driven" },
  { value: "4.2×", label: "Avg. engagement lift" },
  { value: "9 yrs", label: "On the ground in Goa" },
];

/* -------------------------------------------------------------------------- */
/* Services                                                                    */
/* -------------------------------------------------------------------------- */

export type Service = {
  id: string;
  title: string;
  blurb: string;
  deliverables: string[];
  /** Lucide-style icon key, mapped in the Services section */
  icon: "calendar" | "camera" | "target" | "users" | "palette" | "search";
};

export const services: Service[] = [
  {
    id: "social-management",
    title: "Social Media Management",
    blurb:
      "An always-on content engine. We own the calendar, the captions and the comments so your team can run the business.",
    deliverables: [
      "Monthly content calendars",
      "Platform-native copywriting",
      "Community & DM management",
      "Reporting you can actually read",
    ],
    icon: "calendar",
  },
  {
    id: "content-production",
    title: "Content Production",
    blurb:
      "A full in-house crew that shoots anywhere from Arambol to Palolem. Reels, stills, drone, food, interiors, people.",
    deliverables: [
      "Reels & short-form video",
      "Food, interior & lifestyle stills",
      "Licensed drone coverage",
      "Monthly on-site shoot days",
    ],
    icon: "camera",
  },
  {
    id: "paid-social",
    title: "Paid Social & Performance",
    blurb:
      "Meta and Google budgets engineered around one thing: filling tables, rooms and booking slots — not vanity metrics.",
    deliverables: [
      "Meta & Google Ads management",
      "Geo-fenced tourist targeting",
      "Landing pages & funnels",
      "Attribution & ROAS tracking",
    ],
    icon: "target",
  },
  {
    id: "creators",
    title: "Creator Partnerships",
    blurb:
      "A vetted network of Indian travel, food and wellness creators — matched to your brand, briefed properly, measured honestly.",
    deliverables: [
      "Creator sourcing & vetting",
      "Barter & paid collaborations",
      "Trip & press-visit hosting",
      "Usage rights negotiation",
    ],
    icon: "users",
  },
  {
    id: "brand-design",
    title: "Brand & Art Direction",
    blurb:
      "Identity systems built for the feed first. Everything ships with templates so your look survives contact with reality.",
    deliverables: [
      "Visual identity & logo systems",
      "Feed art direction",
      "Menu, signage & print collateral",
      "Canva/Figma template kits",
    ],
    icon: "palette",
  },
  {
    id: "local-seo",
    title: "Local Discovery & SEO",
    blurb:
      "Win the moment a tourist searches “best beach club near me.” Maps, reviews and local search, handled.",
    deliverables: [
      "Google Business optimisation",
      "Review generation systems",
      "Local & TripAdvisor SEO",
      "Website & booking-flow audits",
    ],
    icon: "search",
  },
];

/* -------------------------------------------------------------------------- */
/* Case studies                                                                */
/* -------------------------------------------------------------------------- */

export type CaseStudy = {
  id: string;
  client: string;
  location: string;
  category: string;
  headline: string;
  summary: string;
  results: Stat[];
  /** Tailwind gradient classes used for the visual placeholder tile */
  gradient: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "cabana-bay",
    client: "Cabana Bay",
    location: "Anjuna",
    category: "Beach Club",
    headline: "From a soft launch to a 6-week waitlist",
    summary:
      "We built Cabana Bay's entire social presence pre-opening — a teaser campaign, a resident-DJ content series, and a sunset reel format that became their signature. Weekend tables sold out before the season began.",
    results: [
      { value: "84k", label: "Followers, from zero in 7 months" },
      { value: "+38%", label: "Weekend covers YoY" },
      { value: "12.4M", label: "Reel views in season" },
    ],
    gradient: "from-clay/60 via-brass/25 to-ink",
  },
  {
    id: "prana-retreat",
    client: "Prana Retreat",
    location: "Assagao",
    category: "Wellness",
    headline: "Filling retreats without discounting them",
    summary:
      "A premium wellness brand fighting on price. We repositioned them around their teachers, moved storytelling to long-form Reels and email, and rebuilt the enquiry funnel — bookings rose while the rate card went up.",
    results: [
      { value: "12×", label: "Inbound retreat enquiries" },
      { value: "₹0", label: "Spent on discounting" },
      { value: "68%", label: "Of bookings now direct" },
    ],
    gradient: "from-teal/65 via-teal-2/25 to-ink",
  },
  {
    id: "cafe-aurora",
    client: "Café Aurora",
    location: "Panjim",
    category: "Café & Bakery",
    headline: "One format, two million views",
    summary:
      "We found the single piece of content that worked — a one-take croissant lamination reel — and turned it into a repeatable weekly format. Latinas queue down Rua de Ourem on Sundays now.",
    results: [
      { value: "2.1M", label: "Views on one format" },
      { value: "3.1×", label: "Weekday footfall" },
      { value: "#1", label: "Café in Panjim on Maps" },
    ],
    gradient: "from-brass/55 via-clay/25 to-ink",
  },
  {
    id: "villa-verde",
    client: "Villa Verde Estates",
    location: "Siolim",
    category: "Real Estate",
    headline: "Luxury villas sold through the feed",
    summary:
      "High-ticket property is a trust problem, not a reach problem. We built a founder-led content series plus a tightly geo-fenced Meta campaign aimed at Mumbai and Bengaluru buyers, feeding a qualified site-visit pipeline.",
    results: [
      { value: "₹41Cr", label: "Attributed pipeline" },
      { value: "218", label: "Qualified site visits" },
      { value: "₹1,940", label: "Cost per qualified lead" },
    ],
    gradient: "from-sand-4/45 via-teal/30 to-ink",
  },
];

/* -------------------------------------------------------------------------- */
/* Process                                                                     */
/* -------------------------------------------------------------------------- */

export type ProcessStep = {
  step: string;
  title: string;
  duration: string;
  description: string;
  bullets: string[];
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Immerse",
    duration: "Week 1",
    description:
      "We show up in person. We eat the food, take the class, stay the night — then audit every number you already have.",
    bullets: ["On-site brand immersion", "Analytics & competitor audit", "Guest / customer interviews"],
  },
  {
    step: "02",
    title: "Strategise",
    duration: "Week 2",
    description:
      "A written strategy with a point of view: who we're talking to, what we're saying, which formats we're betting on, and the numbers we're chasing.",
    bullets: ["Positioning & content pillars", "Format & channel plan", "Quarterly KPI targets"],
  },
  {
    step: "03",
    title: "Produce",
    duration: "Weeks 3–4",
    description:
      "Our crew shoots a full month of content in one or two days on location, then edits into platform-native cuts.",
    bullets: ["Monthly shoot days", "Reels, stills & drone", "Approval-ready content calendar"],
  },
  {
    step: "04",
    title: "Amplify & iterate",
    duration: "Ongoing",
    description:
      "We publish, put budget behind what performs, kill what doesn't, and report every month in plain English.",
    bullets: ["Paid amplification", "Creator collaborations", "Monthly review & reforecast"],
  },
];

/* -------------------------------------------------------------------------- */
/* Testimonials                                                                */
/* -------------------------------------------------------------------------- */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We'd burned through two agencies in Mumbai who had never set foot in Goa. Sanctify turned up, spent three days in the restaurant, and understood our guest better than we did. First season with them we broke every covers record we had.",
    name: "Rhea Fernandes",
    role: "Founder",
    company: "Cabana Bay, Anjuna",
  },
  {
    quote:
      "They talked us out of running discounts and into telling better stories. That was uncomfortable advice and exactly the right call — we raised our rates twice and still filled every retreat.",
    name: "Aditya Menon",
    role: "Co-founder",
    company: "Prana Retreat, Assagao",
  },
  {
    quote:
      "What I value most is that they understand the season. Their monsoon plan is completely different from their December plan. Nobody else we spoke to even mentioned it.",
    name: "Sana Kapoor",
    role: "Marketing Head",
    company: "Villa Verde Estates, Siolim",
  },
];

/* -------------------------------------------------------------------------- */
/* Pricing                                                                     */
/* -------------------------------------------------------------------------- */

export type Plan = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  bestFor: string;
  featured: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "sprout",
    name: "Sprout",
    price: "₹45,000",
    cadence: "per month",
    bestFor: "Cafés, studios and single-location brands finding their voice.",
    featured: false,
    features: [
      "2 platforms managed",
      "12 posts + 6 reels monthly",
      "1 shoot day per month",
      "Community management (business hours)",
      "Monthly performance report",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    price: "₹95,000",
    cadence: "per month",
    bestFor: "Restaurants, boutique hotels and clubs in growth mode.",
    featured: true,
    features: [
      "3 platforms managed",
      "20 posts + 14 reels monthly",
      "2 shoot days per month",
      "Paid social management (ad spend separate)",
      "2 creator collaborations monthly",
      "Local SEO & Google Business",
      "Fortnightly strategy calls",
    ],
  },
  {
    id: "sanctum",
    name: "Sanctum",
    price: "₹1,85,000",
    cadence: "per month",
    bestFor: "Hospitality groups and multi-property portfolios.",
    featured: false,
    features: [
      "Unlimited platforms & properties",
      "Unlimited content volume",
      "4 shoot days per month",
      "Full performance marketing team",
      "Creator programme management",
      "Brand & art direction retainer",
      "Dedicated account director",
      "Quarterly on-site strategy offsite",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* -------------------------------------------------------------------------- */

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Do you only work with brands in Goa?",
    answer:
      "Goa is our home and roughly three quarters of our clients are here — that local knowledge is the whole point of hiring us. We do take on hospitality and wellness brands elsewhere in India, and we travel for production. If you're outside Goa, we'll be upfront about whether we're genuinely the right fit.",
  },
  {
    question: "How quickly will we see results?",
    answer:
      "Content quality changes immediately; compounding results take a season. Expect meaningful movement in reach and engagement within 6–8 weeks, and revenue-level impact within one full quarter. Anyone promising faster than that is selling you something.",
  },
  {
    question: "Is ad spend included in your retainer?",
    answer:
      "No — retainers cover strategy, production and management. Ad budget is paid directly to Meta or Google so you keep full ownership and visibility of the account. We'll recommend a spend level based on your goals, typically starting around ₹40,000 per month.",
  },
  {
    question: "What's the minimum commitment?",
    answer:
      "Three months, because the first month is largely setup and shooting. After that we run month to month with 30 days' notice. We'd rather earn the renewal than lock you into a year.",
  },
  {
    question: "Who actually owns the content you produce?",
    answer:
      "You do. Every raw file, edit and template is yours in perpetuity, handed over in an organised drive. If we part ways, you leave with a full content library rather than starting from zero.",
  },
  {
    question: "How do you handle the monsoon slowdown?",
    answer:
      "We plan for it. June to September is when we shoot evergreen library content, rebuild brand assets, run retention campaigns to past guests, and stack up the December pipeline. Several clients drop to a lighter retainer over monsoon — that's completely fine by us.",
  },
];

/* -------------------------------------------------------------------------- */
/* Client marquee                                                              */
/* -------------------------------------------------------------------------- */

export const clientNames = [
  "Cabana Bay",
  "Prana Retreat",
  "Café Aurora",
  "Villa Verde",
  "Saudade Kitchen",
  "The Banyan House",
  "Surf Co. Arambol",
  "Bhatti Beach Co.",
  "Alcove Assagao",
  "Panjim Provisions",
];

/* -------------------------------------------------------------------------- */
/* Industries served                                                           */
/* -------------------------------------------------------------------------- */

export const industries = [
  "Restaurants & cafés",
  "Beach clubs & nightlife",
  "Boutique hotels & villas",
  "Yoga & wellness retreats",
  "Real estate",
  "Events & festivals",
  "Fashion & lifestyle retail",
  "Surf & adventure",
];
