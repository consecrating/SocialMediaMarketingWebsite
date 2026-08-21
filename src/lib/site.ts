/**
 * Central site configuration.
 *
 * NOTE: contact details, address and social handles are PLACEHOLDERS.
 * Replace them with Sanctify's real details before going live.
 */
export const site = {
  name: "Sanctify",
  legalName: "Sanctify Social Pvt. Ltd.",
  tagline: "Impossible to scroll past.",
  description:
    "Sanctify is a social-first creative studio in Goa. We build content engines for hospitality, wellness and lifestyle brands — strategy, production, paid social and creator partnerships under one roof.",
  url: "https://sanctify.co.in",
  locale: "en_IN",

  contact: {
    email: "hello@sanctify.co.in",
    phone: "+91 98220 41100",
    // tel: link needs no spaces
    phoneHref: "+919822041100",
    whatsapp: "919822041100",
    addressLines: ["3rd Floor, Casa Marina", "Rua de Ourem, Panjim", "Goa 403001, India"],
    hours: "Mon–Fri, 10:00–18:30 IST",
  },

  socials: [
    { label: "Instagram", handle: "@sanctify.goa", href: "https://instagram.com" },
    { label: "LinkedIn", handle: "Sanctify Social", href: "https://linkedin.com" },
    { label: "Behance", handle: "sanctify", href: "https://behance.net" },
    { label: "YouTube", handle: "@sanctify", href: "https://youtube.com" },
  ],

  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;

export type Site = typeof site;
