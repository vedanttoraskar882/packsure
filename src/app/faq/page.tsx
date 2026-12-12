import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQ_ITEMS, SITE_CONFIG } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about the PackSure AI prototype, planned capabilities, data handling, planned pricing, E4 evidence records, 3PL billing, and UK packaging fees.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Clear answers on what works today and what is planned."
        intro="Use the keyboard-operable sections below to review prototype scope, data requirements, planned subscription tiers, and how PackSure AI approaches UK packaging fees."
      />

      <section className="bg-page py-16 sm:py-20 lg:py-24">
        <div className="container-site max-w-4xl">
          <FaqAccordion items={FAQ_ITEMS} />

          <div className="mt-12 rounded-3xl border border-line bg-white p-7 shadow-[0_14px_38px_-24px_rgba(4,29,92,0.16)] sm:p-9">
            <h2 className="font-heading text-[1.375rem] font-bold text-ink sm:text-[1.625rem]">
              Have a question not covered here?
            </h2>
            <p className="mt-2.5 text-[0.96875rem] leading-relaxed text-ink-muted">
              Send a short enquiry via the Contact page or email{" "}
              <a
                href={`mailto:${SITE_CONFIG.publicEmail}`}
                className="font-semibold text-electric underline decoration-electric/35 underline-offset-4 hover:text-navy"
              >
                {SITE_CONFIG.publicEmail}
              </a>
              . Please keep order files and personal shipment data out of your
              initial message.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-[0.95rem] font-semibold"
              >
                <span>Go to Contact</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
