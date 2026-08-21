import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects the personal information you share with us.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="21 August 2026">
      <p>
        This policy explains what personal information {site.legalName} (&ldquo;{site.name}
        &rdquo;, &ldquo;we&rdquo;) collects when you use this website or engage us as a client, why
        we collect it, and what you can ask us to do with it.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Enquiry details.</strong> When you submit the contact form we receive your name,
          business name, email address, optional phone number, indicated budget range and your
          message.
        </li>
        <li>
          <strong>Client account data.</strong> If you become a client, we handle business contact
          details and — where you grant it — delegated access to your social, advertising and
          analytics accounts.
        </li>
        <li>
          <strong>Technical data.</strong> Our hosting provider logs standard request information
          such as IP address, browser type and pages requested, for security and reliability.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and prepare a proposal.</li>
        <li>To deliver contracted services and report on their performance.</li>
        <li>To meet our legal, tax and accounting obligations in India.</li>
      </ul>
      <p>
        We do not sell your personal information, and we do not add you to marketing lists you
        didn&apos;t explicitly opt into.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We share data only with service providers that make our work possible — for example email
        delivery, cloud hosting, project management and advertising platforms — and only to the
        extent they need it. Each is bound by its own data-processing terms. We may also disclose
        information where required by law.
      </p>

      <h2>Retention</h2>
      <p>
        Enquiries that don&apos;t become engagements are deleted within 24 months. Client records
        are retained for the duration of our engagement and then for as long as Indian tax and
        contract law requires.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        This site does not set advertising or tracking cookies. If we add privacy-respecting
        analytics in future, we will update this policy before doing so.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask us to access, correct, export or delete the personal information we hold about
        you, or to stop processing it. Write to{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> and we will respond within
        30 days.
      </p>

      <h2>Contact</h2>
      <p>
        {site.legalName}
        <br />
        {site.contact.addressLines.join(", ")}
        <br />
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
      </p>

      <p className="!mt-12 rounded-xl border border-sand/10 bg-sand/5 p-5 text-sm">
        <strong>Note for the site owner:</strong> this document is a starting template, not legal
        advice. Have it reviewed against India&apos;s Digital Personal Data Protection Act, 2023 —
        and the GDPR if you market to visitors from the EU — before publishing.
      </p>
    </LegalPage>
  );
}
