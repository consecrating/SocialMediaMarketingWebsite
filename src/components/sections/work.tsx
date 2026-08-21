import { caseStudies } from "@/lib/content";
import { ButtonLink } from "../ui/button";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-sand/10 bg-ink-2/30 py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Results we can <em className="text-gradient-brass not-italic">point at</em>.
              </>
            }
            intro="Four brands, four very different problems. Every number below was measured against a pre-engagement baseline."
            className="lg:max-w-2xl"
          />
          <Reveal delay={200}>
            <ButtonLink href="#contact" variant="secondary">
              Ask for the full deck
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {caseStudies.map((study, i) => (
            <Reveal
              key={study.id}
              delay={(i % 2) * 90}
              as="article"
              className="group surface flex flex-col overflow-hidden rounded-3xl transition-colors duration-500 hover:border-sand/25"
            >
              {/* Visual placeholder — swap for real photography when available */}
              <div
                className={`relative flex aspect-16/10 items-end overflow-hidden bg-gradient-to-br p-7 ${study.gradient}`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(75%_75%_at_78%_12%,rgba(246,241,232,0.16),transparent)]"
                />

                {/* The identity's arch used as art direction. Keeps these tiles
                    reading as a deliberate graphic rather than a missing photo. */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 150"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="absolute right-8 bottom-0 h-[88%] w-auto text-sand/25 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                >
                  <path d="M4 150V64a56 56 0 0 1 112 0v86" />
                  <path d="M24 150V66a36 36 0 0 1 72 0v84" opacity="0.5" />
                  <circle cx="60" cy="66" r="14" opacity="0.8" />
                  <path d="M14 96h92" opacity="0.3" />
                </svg>

                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-ink/50 px-3 py-1 text-2xs font-medium tracking-[0.14em] text-sand-2 uppercase backdrop-blur-sm">
                    {study.category}
                    <span className="h-0.5 w-0.5 rounded-full bg-sand-3" />
                    {study.location}
                  </span>
                  <h3 className="mt-3 font-display text-3xl leading-tight text-sand">
                    {study.client}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="font-display text-xl leading-snug text-brass-2">{study.headline}</p>
                <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-sand-3">
                  {study.summary}
                </p>

                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-sand/10 pt-6">
                  {study.results.map((result) => (
                    <div key={result.label}>
                      <dt className="sr-only">{result.label}</dt>
                      <dd>
                        <span className="block font-display text-2xl text-sand">
                          {result.value}
                        </span>
                        <span className="mt-1.5 block text-xs leading-snug text-sand-4">
                          {result.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
