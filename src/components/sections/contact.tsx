"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { Button } from "../ui/button";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

type Status = "idle" | "submitting" | "success" | "error";

const budgetOptions = [
  { value: "under-50k", label: "Under ₹50,000 / month" },
  { value: "50k-1l", label: "₹50,000 – ₹1,00,000 / month" },
  { value: "1l-2l", label: "₹1,00,000 – ₹2,00,000 / month" },
  { value: "2l-plus", label: "₹2,00,000+ / month" },
  { value: "not-sure", label: "Not sure yet" },
];

const fieldClasses =
  "w-full rounded-xl border border-sand/15 bg-ink-2/60 px-4 py-3 text-sand placeholder:text-sand-4/70 transition-colors focus:border-brass/60 focus:outline-none";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        ok: boolean;
        errors?: Record<string, string>;
      };

      if (!response.ok || !result.ok) {
        setErrors(result.errors ?? { form: "Something went wrong. Please try again." });
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrors({
        form: `Couldn't reach the server. Please email us at ${site.contact.email}.`,
      });
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="grain relative isolate scroll-mt-24 overflow-hidden border-t border-sand/10 py-24 lg:py-32"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(100%_80%_at_50%_100%,rgba(201,162,75,0.14),transparent_65%)]" />
      </div>

      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Left: pitch + details */}
          <div>
            <SectionHeading
              eyebrow="Let's talk"
              title={
                <>
                  Tell us what you&apos;re building.{" "}
                  <em className="text-gradient-brass not-italic">We&apos;ll tell you honestly</em>{" "}
                  if we can help.
                </>
              }
              intro="Fill this in and you'll hear from a strategist — not a salesperson — within one working day. If we're not the right agency for you, we'll say so and point you somewhere better."
            />

            <Reveal delay={220}>
              <dl className="mt-12 space-y-8">
                <div>
                  <dt className="text-2xs font-medium tracking-[0.18em] text-sand-4 uppercase">
                    Email
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="font-display text-xl text-sand transition-colors hover:text-brass"
                    >
                      {site.contact.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-2xs font-medium tracking-[0.18em] text-sand-4 uppercase">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`tel:${site.contact.phoneHref}`}
                      className="font-display text-xl text-sand transition-colors hover:text-brass"
                    >
                      {site.contact.phone}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-2xs font-medium tracking-[0.18em] text-sand-4 uppercase">
                    Studio
                  </dt>
                  <dd className="mt-2 leading-relaxed text-sand-3">
                    {site.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    <span className="mt-2 block text-sm text-sand-4">{site.contact.hours}</span>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={140}>
            <div className="surface rounded-3xl p-7 sm:p-9">
              {status === "success" ? (
                <div className="flex min-h-100 flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-teal-2/40 bg-teal/15 text-teal-2">
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h3 className="mt-6 text-2xl text-sand">Got it — thank you.</h3>
                  <p className="mt-3 max-w-sm text-pretty leading-relaxed text-sand-3">
                    Your enquiry is with us. A strategist will be in touch within one working day.
                    If it&apos;s urgent, call {site.contact.phone}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {errors.form && (
                    <p
                      role="alert"
                      className="rounded-xl border border-clay/40 bg-clay/10 px-4 py-3 text-sm text-sand-2"
                    >
                      {errors.form}
                    </p>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" name="name" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Rhea Fernandes"
                        className={fieldClasses}
                      />
                    </Field>

                    <Field label="Business name" name="business" error={errors.business}>
                      <input
                        id="business"
                        name="business"
                        type="text"
                        autoComplete="organization"
                        required
                        placeholder="Cabana Bay"
                        className={fieldClasses}
                      />
                    </Field>

                    <Field label="Email" name="email" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@yourbrand.com"
                        className={fieldClasses}
                      />
                    </Field>

                    <Field label="Phone" name="phone" optional error={errors.phone}>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98220 41100"
                        className={fieldClasses}
                      />
                    </Field>
                  </div>

                  <Field label="Monthly budget" name="budget" optional error={errors.budget}>
                    <div className="relative">
                      <select
                        id="budget"
                        name="budget"
                        defaultValue=""
                        className={`${fieldClasses} appearance-none pr-11`}
                      >
                        <option value="">Select a range</option>
                        {budgetOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {/* Custom chevron, since appearance-none removes the native one */}
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-sand-3"
                        fill="none"
                      >
                        <path
                          d="M4 6.5l4 4 4-4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </Field>

                  <Field
                    label="What are you trying to achieve?"
                    name="message"
                    error={errors.message}
                  >
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="We're opening a 90-cover restaurant in Assagao this November and have no social presence yet…"
                      className={`${fieldClasses} resize-y`}
                    />
                  </Field>

                  {/* Honeypot: visually hidden, ignored by humans */}
                  <div aria-hidden="true" className="hidden">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "submitting"}
                    className="w-full"
                  >
                    {status === "submitting" ? "Sending…" : "Send enquiry"}
                  </Button>

                  <p className="text-center text-xs leading-relaxed text-sand-4">
                    We&apos;ll only use your details to reply to this enquiry. No lists, no
                    newsletters you didn&apos;t ask for.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  optional,
  error,
  children,
}: {
  label: string;
  name: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 flex items-baseline justify-between gap-2 text-sm text-sand-2"
      >
        {label}
        {optional && <span className="text-xs text-sand-4">Optional</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-clay">
          {error}
        </p>
      )}
    </div>
  );
}
