import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that govern use of the ${site.name} website and our engagements with clients.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="21 August 2026">
      <p>
        These terms govern your use of this website and summarise the basis on which{" "}
        {site.legalName} (&ldquo;{site.name}&rdquo;) provides services. A signed engagement letter,
        where one exists, takes precedence over anything below.
      </p>

      <h2>Use of this website</h2>
      <p>
        The content here is provided for general information. Case-study figures describe results
        achieved for specific clients under specific conditions and are not a promise of comparable
        outcomes for your business.
      </p>

      <h2>Engagements and retainers</h2>
      <ul>
        <li>Retainers run for an initial minimum term of three months.</li>
        <li>After the initial term, either party may end the engagement with 30 days&apos; written notice.</li>
        <li>Retainer fees are invoiced in advance of each month and are due within seven days.</li>
        <li>
          Advertising budget is paid by you directly to the platform (Meta, Google or similar) and is
          not included in retainer fees.
        </li>
      </ul>

      <h2>Your responsibilities</h2>
      <p>
        Effective social media work depends on timely input. You agree to provide reasonable access
        to your premises, team and accounts, to respond to approval requests within agreed
        timeframes, and to ensure any materials you supply to us do not infringe third-party rights.
      </p>

      <h2>Intellectual property</h2>
      <p>
        On full payment of the invoices relating to it, all content we create for you — including raw
        footage, edited assets and templates — becomes yours. We retain the right to feature the work
        in our portfolio and case studies unless you ask us in writing not to.
      </p>

      <h2>Confidentiality</h2>
      <p>
        Each party will keep the other&apos;s non-public commercial information confidential, both
        during the engagement and after it ends.
      </p>

      <h2>Results and liability</h2>
      <p>
        We commit to the agreed scope of work and to professional standards of execution. We cannot
        guarantee specific commercial results, and we are not responsible for outcomes driven by
        platform algorithm changes, account suspensions imposed by third parties, or factors outside
        our control. To the extent permitted by law, our total liability under an engagement is
        limited to the fees you paid us in the three months preceding the claim.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India, and the courts at Panaji, Goa have exclusive
        jurisdiction over any dispute arising from them.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>

      <p className="!mt-12 rounded-xl border border-sand/10 bg-sand/5 p-5 text-sm">
        <strong>Note for the site owner:</strong> this is a plain-language template, not legal
        advice. Have a lawyer review it before you rely on it commercially.
      </p>
    </LegalPage>
  );
}
