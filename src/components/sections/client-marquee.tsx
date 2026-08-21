import { clientNames } from "@/lib/content";

export function ClientMarquee() {
  return (
    <section aria-label="Selected clients" className="border-y border-sand/10 bg-ink-2/40 py-8">
      <p className="container-x mb-6 text-2xs font-medium tracking-[0.18em] text-sand-4 uppercase">
        Trusted by brands across Goa
      </p>

      <div
        className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        aria-hidden="true"
      >
        {/* Duplicated track so the -50% translate loops seamlessly */}
        <div className="animate-marquee flex shrink-0 items-center">
          {[...clientNames, ...clientNames].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex shrink-0 items-center gap-10 px-10 font-display text-2xl whitespace-nowrap text-sand-3/70"
            >
              {name}
              <span className="h-1 w-1 rounded-full bg-brass/50" />
            </span>
          ))}
        </div>
      </div>

      {/* Accessible, non-animated equivalent of the marquee */}
      <p className="sr-only">{clientNames.join(", ")}</p>
    </section>
  );
}
