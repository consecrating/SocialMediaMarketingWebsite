import { processSteps } from "@/lib/content";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              Thirty days from handshake to{" "}
              <em className="text-gradient-brass not-italic">a month of content live</em>.
            </>
          }
          intro="No six-week onboarding, no mystery. Here's exactly what the first month looks like and what you get at the end of each stage."
        />

        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-sand/10 bg-sand/10 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal
              key={step.step}
              delay={i * 90}
              as="li"
              className="relative flex flex-col bg-ink p-8"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-5xl leading-none text-brass/35">
                  {step.step}
                </span>
                <span className="rounded-full border border-sand/15 px-2.5 py-1 text-2xs tracking-wider text-sand-4 uppercase">
                  {step.duration}
                </span>
              </div>

              <h3 className="mt-7 text-2xl text-sand">{step.title}</h3>

              <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-sand-3">
                {step.description}
              </p>

              <ul className="mt-6 space-y-2 border-t border-sand/10 pt-5">
                {step.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5 text-sm text-sand-4">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
