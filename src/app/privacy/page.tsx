import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Notice",
  description:
    "Interim privacy notice for PackSure AI demo enquiries pending final owner legal review before live collection.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy Notice · Owner review"
        title="Privacy Notice"
        intro="This interim notice outlines how demo enquiry details are handled on the PackSure AI marketing website. The final approved privacy notice and verified controller details will be published before live form collection is enabled."
      />

      <section className="bg-page py-16 sm:py-20">
        <div className="container-site max-w-3xl">
          <div className="space-y-6 rounded-3xl border border-line bg-white p-7 text-[0.96875rem] leading-relaxed text-ink-muted shadow-[0_14px_38px_-24px_rgba(4,29,92,0.14)] sm:p-9">
            <section>
              <h2 className="font-heading text-[1.25rem] font-bold text-ink">
                1. Information collected on this website
              </h2>
              <p className="mt-2">
                The Contact form requests basic demo enquiry details only: name,
                work email address, and optional company, phone number, business
                type, plan of interest, and a short message. Please do not
                submit order files, customer lists, or personal shipment data
                through the form.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[1.25rem] font-bold text-ink">
                2. How enquiry details are used
              </h2>
              <p className="mt-2">
                Enquiry details are used solely to respond to your request for a
                PackSure AI walkthrough demo or product information. In
                unconfigured preview environments, no enquiry is stored or
                transmitted by the website server.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[1.25rem] font-bold text-ink">
                3. Controller &amp; registration verification
              </h2>
              <p className="mt-2">
                Formal legal entity details, registered office, and UK ICO
                registration information will be published on this page only
                once confirmed against the official records for the operating
                entity.
              </p>
              <a
                href={SITE_CONFIG.officialReferences.icoRegister}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-medium text-electric underline underline-offset-4 hover:text-navy"
              >
                <span>ICO register of fee payers</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </section>

            <section>
              <h2 className="font-heading text-[1.25rem] font-bold text-ink">
                4. Contact for privacy questions
              </h2>
              <p className="mt-2">
                For questions about this interim notice or to request deletion
                of an enquiry you have emailed, please contact{" "}
                <a
                  href={`mailto:${SITE_CONFIG.publicEmail}`}
                  className="font-semibold text-electric underline underline-offset-4 hover:text-navy"
                >
                  {SITE_CONFIG.publicEmail}
                </a>
                .
              </p>
            </section>

            <div className="border-t border-line pt-5">
              <Link
                href="/contact"
                className="font-semibold text-electric underline underline-offset-4 hover:text-navy"
              >
                Return to Contact page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
