import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={[
        "max-w-3xl",
        isCentered ? "mx-auto text-center" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Reveal>
        <span className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-brass/60" />
          {eyebrow}
        </span>
      </Reveal>

      <Reveal delay={80}>
        <h2 className="mt-5 text-balance text-4xl leading-[1.05] font-normal sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h2>
      </Reveal>

      {intro ? (
        <Reveal delay={160}>
          <p className="mt-6 text-pretty text-base leading-relaxed text-sand-3 sm:text-lg">
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
