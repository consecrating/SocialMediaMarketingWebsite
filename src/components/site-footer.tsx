import Link from "next/link";
import { services } from "@/lib/content";
import { site } from "@/lib/site";
import { Logo } from "./ui/logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand/10 bg-ink-2/50">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-pretty leading-relaxed text-sand-3">
              A social-first creative studio in Panjim, building content engines for Goa&apos;s
              hospitality, wellness and lifestyle brands.
            </p>
            <address className="mt-6 text-sm leading-relaxed text-sand-4 not-italic">
              {site.contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="font-sans text-2xs font-medium tracking-[0.18em] text-sand-4 uppercase">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-sand-3 transition-colors hover:text-brass"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className="font-sans text-2xs font-medium tracking-[0.18em] text-sand-4 uppercase">
              Studio
            </h2>
            <ul className="mt-5 space-y-3">
              {[...site.nav, { label: "Contact", href: "#contact" }].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-sand-3 transition-colors hover:text-brass"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact + socials */}
          <div>
            <h2 className="font-sans text-2xs font-medium tracking-[0.18em] text-sand-4 uppercase">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="text-sm text-sand-3 transition-colors hover:text-brass"
                >
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="text-sm text-sand-3 transition-colors hover:text-brass"
                >
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-sand-3 transition-colors hover:text-brass"
                >
                  WhatsApp us
                </a>
              </li>
            </ul>

            <ul className="mt-7 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-sand/15 px-3 py-1.5 text-xs text-sand-3 transition-colors hover:border-brass/50 hover:text-brass"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-sand/10 pt-8 text-xs text-sand-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Made in Goa.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-sand-2">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-sand-2">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
