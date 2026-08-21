import { ClientMarquee } from "@/components/sections/client-marquee";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Pricing } from "@/components/sections/pricing";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyGoa } from "@/components/sections/why-goa";
import { Work } from "@/components/sections/work";
import { faqs } from "@/lib/content";

/** FAQ structured data — lets the FAQ appear as rich results in search. */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <ClientMarquee />
      <Services />
      <Work />
      <Process />
      <WhyGoa />
      <Testimonials />
      <Pricing />
      <Faq />
      <Contact />
    </>
  );
}
