import { stats } from "@/lib/content";
import { ButtonLink } from "../ui/button";
import { Reveal } from "../ui/reveal";

/** Decorative vertical-video cards, echoing the work we actually ship. */
const reels = [
  {
    client: "Prana Retreat",
    metric: "2.4M views",
    gradient: "from-teal/85 via-teal-2/40 to-transparent",
    className: "-rotate-6 translate-y-7",
  },
  {
    client: "Cabana Bay",
    metric: "12.4M views",
    gradient: "from-clay/85 via-brass/45 to-transparent",
    className: "z-10 -translate-y-3",
  },
  {
    client: "Café Aurora",
    metric: "2.1M views",
    gradient: "from-brass/80 via-clay/40 to-transparent",
    className: "rotate-6 translate-y-7",
  },
];

function ReelStack() {
  return (
    <div aria-hidden="true" className="flex items-center gap-3">
      {reels.map((reel) => (
        <div
          key={reel.client}
          className={`w-34 shrink-0 transition-transform duration-700 ${reel.className}`}
        >
          {/* Opaque base so overlapping cards never bleed through each other */}
          <div className="relative flex aspect-9/16 flex-col justify-end overflow-hidden rounded-2xl border border-sand/15 bg-ink-2 p-3.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.85)]">
            <div className={`absolute inset-0 bg-gradient-to-br ${reel.gradient}`} />
            {/* Arch motif, tying the cards to the identity */}
            <svg
              viewBox="0 0 120 150"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="absolute -bottom-4 left-1/2 h-3/5 w-auto -translate-x-1/2 text-sand/20"
            >
              <path d="M4 150V64a56 56 0 0 1 112 0v86" />
              <circle cx="60" cy="66" r="14" opacity="0.8" />
            </svg>

            {/* Play affordance */}
            <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sand/30 bg-ink/25 backdrop-blur-sm">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-sand" fill="currentColor">
                <path d="M5.5 3.8v8.4a.6.6 0 0 0 .92.5l6.1-4.2a.6.6 0 0 0 0-1L6.42 3.3a.6.6 0 0 0-.92.5z" />
              </svg>
            </span>

            <div className="relative">
              <p className="font-display text-sm leading-tight text-sand">{reel.client}</p>
              <p className="mt-1 text-2xs tracking-wider text-sand-2/80 uppercase">
                {reel.metric}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="grain relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
      {/* Ambient background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(201,162,75,0.16),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_85%_20%,rgba(46,139,132,0.14),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-x">
        <div className="relative">
          {/* Decorative reel cluster. Only shown from xl up, where the headline
              leaves genuine room for it rather than competing with it. */}
          <div className="pointer-events-none absolute top-1/2 right-0 hidden -translate-y-1/2 xl:block">
            <ReelStack />
          </div>

          <div className="max-w-4xl">
          <Reveal>
            <span className="surface inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2.5 text-xs text-sand-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-2 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-2" />
              </span>
              Taking on 3 new brands for the Nov–Feb season
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-7 text-balance text-[2.75rem] leading-[1.02] font-normal sm:text-6xl lg:text-[4.75rem]">
              We make Goa&apos;s boldest brands{" "}
              <em className="text-gradient-brass not-italic">impossible to scroll past.</em>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-sand-3 sm:text-xl">
              Sanctify is a social-first creative studio in Panjim. We build content engines for
              hospitality, wellness and lifestyle brands — strategy, production, paid social and
              creator partnerships, all under one roof.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="#contact" size="lg">
                Book a free strategy call
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path
                    d="M4 10h11m0 0-4-4m4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </ButtonLink>
              <ButtonLink href="#work" variant="secondary" size="lg">
                See the work
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <p className="mt-6 text-sm text-sand-4">
              No pitch deck, no retainer talk. 30 minutes on your brand and what we&apos;d do
              differently.
            </p>
          </Reveal>
          </div>
        </div>

        {/* Stats */}
        <Reveal delay={420}>
          <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-sand/10 pt-10 lg:mt-24 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-4xl text-sand lg:text-5xl">
                    {stat.value}
                  </span>
                  <span className="mt-2 block text-sm text-sand-4">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
