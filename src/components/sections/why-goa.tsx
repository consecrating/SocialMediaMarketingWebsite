import { industries } from "@/lib/content";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

const differentiators = [
  {
    title: "We shoot where you are",
    body: "Our crew is 20 minutes from Anjuna and an hour from Palolem. No flights to budget for, no waiting a fortnight for a shoot day.",
  },
  {
    title: "We plan around the season",
    body: "December content and July content are different jobs. We build a calendar that peaks with the tourists and protects you through monsoon.",
  },
  {
    title: "We know the audience mix",
    body: "Mumbai weekenders, Bengaluru remote workers, European long-stayers and domestic families all behave differently. We target them differently.",
  },
  {
    title: "We answer the phone",
    body: "One team, one WhatsApp group, named humans. No account-manager relay, no ticketing system between you and the people doing the work.",
  },
];

export function WhyGoa() {
  return (
    <section
      id="about"
      className="grain relative isolate scroll-mt-24 overflow-hidden border-y border-sand/10 py-24 lg:py-32"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_15%_0%,rgba(46,139,132,0.12),transparent_60%)]" />
      </div>

      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Why a Goan agency"
              title={
                <>
                  A Mumbai agency can&apos;t smell the{" "}
                  <em className="text-gradient-brass not-italic">monsoon coming</em>.
                </>
              }
              intro="We've spent nine years marketing businesses that live and die by the season. That context is the difference between content that looks nice and content that fills a room on a wet Tuesday in July."
            />

            <Reveal delay={220}>
              <div className="mt-10 border-l-2 border-brass/40 pl-6">
                <p className="font-display text-xl leading-relaxed text-sand-2 text-pretty">
                  &ldquo;Every brief we get starts with the same sentence: we need more followers.
                  Almost nobody actually needs more followers. They need more of the right people
                  walking through the door.&rdquo;
                </p>
                <p className="mt-4 text-sm text-sand-4">
                  Founder &amp; Creative Director, Sanctify
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <ul className="space-y-px overflow-hidden rounded-3xl border border-sand/10 bg-sand/10">
              {differentiators.map((item, i) => (
                <Reveal key={item.title} delay={i * 80} as="li" className="bg-ink p-7">
                  <h3 className="flex items-center gap-3 text-lg text-sand">
                    <span className="font-sans text-2xs tracking-widest text-brass">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-2.5 pl-8 text-pretty text-[0.95rem] leading-relaxed text-sand-3">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={340}>
              <div className="mt-10">
                <p className="text-2xs font-medium tracking-[0.18em] text-sand-4 uppercase">
                  Industries we know cold
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {industries.map((industry) => (
                    <li
                      key={industry}
                      className="rounded-full border border-sand/15 px-3.5 py-1.5 text-sm text-sand-3"
                    >
                      {industry}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
