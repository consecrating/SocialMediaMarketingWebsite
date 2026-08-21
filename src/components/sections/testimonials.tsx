import { testimonials } from "@/lib/content";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="In their words"
          title={
            <>
              What founders say when{" "}
              <em className="text-gradient-brass not-italic">we&apos;re not in the room</em>.
            </>
          }
          align="center"
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <Reveal
              key={testimonial.name}
              delay={i * 100}
              as="figure"
              className="surface flex flex-col rounded-3xl p-8"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-7 w-7 text-brass/50"
                fill="currentColor"
              >
                <path d="M9.6 5.2C6.3 6.9 4.4 9.9 4.4 13.6c0 3.2 1.8 5.2 4.3 5.2 2.2 0 3.8-1.5 3.8-3.6 0-2-1.4-3.4-3.3-3.4-.4 0-.8.1-1 .2.3-1.7 1.7-3.3 3.6-4.3zm9.1 0c-3.3 1.7-5.2 4.7-5.2 8.4 0 3.2 1.8 5.2 4.3 5.2 2.2 0 3.8-1.5 3.8-3.6 0-2-1.4-3.4-3.3-3.4-.4 0-.8.1-1 .2.3-1.7 1.7-3.3 3.6-4.3z" />
              </svg>

              <blockquote className="mt-5 flex-1 text-pretty leading-relaxed text-sand-2">
                {testimonial.quote}
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-sand/10 pt-6">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brass/30 bg-brass/10 font-display text-sm text-brass-2"
                >
                  {testimonial.name
                    .split(" ")
                    .map((part) => part.charAt(0))
                    .join("")}
                </span>
                <span className="text-sm leading-snug">
                  <span className="block font-medium text-sand">{testimonial.name}</span>
                  <span className="block text-sand-4">
                    {testimonial.role}, {testimonial.company}
                  </span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
