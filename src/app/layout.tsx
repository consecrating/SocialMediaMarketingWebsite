import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Social Media Marketing Agency in Goa`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "social media marketing agency Goa",
    "digital marketing agency Goa",
    "social media agency Panjim",
    "restaurant marketing Goa",
    "hotel social media Goa",
    "content production Goa",
    "Instagram marketing Goa",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Social Media Marketing Agency in Goa`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Social Media Marketing Agency in Goa`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "Marketing",
};

export const viewport: Viewport = {
  themeColor: "#0a0e0d",
  colorScheme: "dark",
};

/** Structured data so Google can render Sanctify as a local business. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  description: site.description,
  url: site.url,
  email: site.contact.email,
  telephone: site.contact.phone,
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3rd Floor, Casa Marina, Rua de Ourem",
    addressLocality: "Panjim",
    addressRegion: "Goa",
    postalCode: "403001",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 15.4989, longitude: 73.8278 },
  areaServed: [
    { "@type": "State", name: "Goa" },
    { "@type": "Country", name: "India" },
  ],
  knowsAbout: [
    "Social media marketing",
    "Content production",
    "Paid social advertising",
    "Influencer marketing",
    "Local SEO",
  ],
  sameAs: site.socials.map((social) => social.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-ink text-sand">
        <script
          type="application/ld+json"
          // Static, developer-authored JSON-LD — safe to inline.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
