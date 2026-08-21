import { faqs } from "@/lib/content";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            eyebrow="Questions"
            title={
              <>
                The things everyone{" "}
                <em className="text-gradient-brass not-italic">asks us first</em>.
              </>
            }
            intro="Still unsure about something? Put it in the form below and we'll answer it plainly, even if the answer is that we're not a fit."
          />

          <div className="divide-y divide-sand/10 border-y border-sand/10">
            {faqs.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 60}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg text-sand transition-colors marker:content-none hover:text-brass-2">
                    <span className="font-display text-pretty">{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-sand/20 text-sand-3 transition-all duration-300 group-open:rotate-45 group-open:border-brass/50 group-open:text-brass"
                    >
                      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                        <path
                          d="M8 3.5v9M3.5 8h9"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </summary>
                  <p className="pb-7 pr-12 text-pretty leading-relaxed text-sand-3">
                    {faq.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
