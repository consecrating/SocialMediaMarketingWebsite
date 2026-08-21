import { site } from "@/lib/site";

/** Fields we accept from the contact form. */
type EnquiryPayload = {
  name: string;
  email: string;
  business: string;
  phone: string;
  budget: string;
  message: string;
  /** Honeypot — bots fill this, humans never see it. */
  website?: string;
};

const BUDGETS = new Set(["under-50k", "50k-1l", "1l-2l", "2l-plus", "not-sure"]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body: unknown) {
  const errors: Record<string, string> = {};

  if (typeof body !== "object" || body === null) {
    return { errors: { form: "Invalid request body." }, data: null };
  }

  const raw = body as Record<string, unknown>;
  const str = (key: string) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");

  const data: EnquiryPayload = {
    name: str("name"),
    email: str("email"),
    business: str("business"),
    phone: str("phone"),
    budget: str("budget"),
    message: str("message"),
    website: str("website"),
  };

  if (data.name.length < 2) errors.name = "Please tell us your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.business.length < 2) errors.business = "Please tell us your business name.";
  if (data.message.length < 10) errors.message = "A sentence or two about your goals, please.";
  if (data.budget && !BUDGETS.has(data.budget)) errors.budget = "Please pick a budget range.";

  // Reject anything unreasonably large before we do further work.
  if (data.message.length > 4000) errors.message = "That message is a little too long.";

  return { errors, data };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function forwardByEmail(data: EnquiryPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL ?? site.contact.email;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  // Email delivery is optional: without credentials we still accept the
  // enquiry and log it, so the form never appears broken to a visitor.
  if (!apiKey || !from) {
    console.info("[enquiry] Email not configured; enquiry received:", {
      ...data,
      website: undefined,
    });
    return { delivered: false };
  }

  const rows = [
    ["Name", data.name],
    ["Business", data.business],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Budget", data.budget || "—"],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#666">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(
          value,
        )}</strong></td></tr>`,
    )
    .join("");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: data.email,
      subject: `New enquiry — ${data.business} (${data.name})`,
      html: `<h2>New enquiry via sanctify.co.in</h2>
<table style="font:14px/1.5 system-ui,sans-serif;border-collapse:collapse">${rows}</table>
<h3 style="font:600 14px system-ui,sans-serif;margin-top:20px">Message</h3>
<p style="font:14px/1.6 system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend responded ${response.status}: ${detail}`);
  }

  return { delivered: true };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, errors: { form: "Invalid JSON." } }, { status: 400 });
  }

  const { errors, data } = validate(body);

  if (!data || Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  // Silently accept honeypot submissions so bots don't learn anything.
  if (data.website) {
    return Response.json({ ok: true });
  }

  try {
    await forwardByEmail(data);
  } catch (error) {
    console.error("[enquiry] Failed to forward enquiry:", error);
    return Response.json(
      {
        ok: false,
        errors: {
          form: `Something went wrong on our end. Please email us directly at ${site.contact.email}.`,
        },
      },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
