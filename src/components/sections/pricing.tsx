import { plans } from "@/lib/content";
import { ButtonLink } from "../ui/button";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-t border-sand/10 bg-ink-2/30 py-24 lg:py-32"
    >
      <div className="container-x">
        <SectionHeading
          eyebrow="Retainers"
          title={
            <>
              Straight pricing, <em className="text-gradient-brass not-italic">published</em>.
            </>
          }
          intro="Because making you sit through a discovery call to learn a number is a waste of everyone's afternoon. Three-month minimum, then month to month."
          align="center"
        />

        <div className="mt-16 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.id}
              delay={i * 100}
              className={[
                "relative flex h-full flex-col rounded-3xl p-8",
                plan.featured
                  ? "border border-brass/40 bg-gradient-to-b from-brass/8 to-ink-2/60 shadow-[0_30px_70px_-40px_rgba(201,162,75,0.5)] lg:-mt-4 lg:pt-12"
                  : "surface",
              ].join(" ")}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brass px-3.5 py-1 text-2xs font-semibold tracking-[0.14em] text-ink uppercase">
                  Most chosen
                </span>
              )}

              <h3 className="font-display text-2xl text-sand">{plan.name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-relaxed text-sand-4">{plan.bestFor}</p>

              <p className="mt-6 flex items-baseline gap-2 border-t border-sand/10 pt-6">
                <span className="font-display text-4xl text-sand">{plan.price}</span>
                <span className="text-sm text-sand-4">{plan.cadence}</span>
              </p>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-sand-2">
                    <svg
                      viewBox="0 0 16 16"
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.featured ? "text-brass-2" : "text-teal-2"
                      }`}
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8.5l3 3 7-7"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <ButtonLink
                href="#contact"
                variant={plan.featured ? "primary" : "secondary"}
                size="lg"
                className="mt-9 w-full"
              >
                Start with {plan.name}
              </ButtonLink>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-sand-4">
            Ad spend is billed directly by Meta and Google, never marked up by us. Need something
            between tiers, or a one-off production sprint?{" "}
            <a href="#contact" className="text-brass underline decoration-brass/40 underline-offset-4 hover:text-brass-2">
              Tell us what you need
            </a>{" "}
            and we&apos;ll scope it honestly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
