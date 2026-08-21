import type { ReactNode } from "react";

/**
 * Shared shell for long-form legal copy. Styling is applied via descendant
 * selectors so page bodies stay as plain, readable markup.
 */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <article className="container-x max-w-3xl pt-36 pb-24 lg:pt-44">
      <p className="eyebrow">
        <span aria-hidden="true" className="h-px w-6 bg-brass/60" />
        Legal
      </p>
      <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 text-sm text-sand-4">Last updated {updated}</p>

      <div
        className="mt-12 space-y-6 leading-relaxed text-sand-3 [&_a]:text-brass [&_a]:underline [&_a]:decoration-brass/40 [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:text-sand [&_li]:leading-relaxed [&_p]:text-pretty [&_strong]:text-sand-2 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
      >
        {children}
      </div>
    </article>
  );
}
