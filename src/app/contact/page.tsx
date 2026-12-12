import type { Metadata } from "next";
import { Mail, ShieldAlert, Clock3, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import {
  getPlanOptionFromQuery,
  SITE_CONFIG,
} from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Request a PackSure AI demo walkthrough for your UK online brand or 3PL fulfilment site. Demo enquiry details only.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<{ plan?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialPlan = getPlanOptionFromQuery(params.plan);

  const endpointConfigured = Boolean(
    (process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim()) ||
      process.env.CONTACT_WEBHOOK_URL?.trim()
  );

  return (
    <>
      <PageHero
        eyebrow="Contact · Demo enquiry"
        title="Book a walkthrough with PackSure AI."
        intro="Share basic contact details to request a demo walkthrough of our E1 and E5 prototype and discuss how the planned roadmap fits your packaging decisions."
      />

      <section className="bg-page py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left info column */}
            <aside className="space-y-5 lg:col-span-5">
              <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_14px_38px_-24px_rgba(4,29,92,0.14)] sm:p-7">
                <p className="mono-label text-electric">Direct contact</p>
                <h2 className="mt-2 font-heading text-[1.25rem] font-bold text-ink">
                  Email for enquiries
                </h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                  This is the current public address for owner review and demo
                  enquiries:
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.publicEmail}`}
                  className="mt-3 inline-flex items-center gap-2 font-semibold text-navy underline decoration-teal underline-offset-4 transition-colors hover:text-electric"
                >
                  <Mail className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>{SITE_CONFIG.publicEmail}</span>
                </a>
              </div>

              <div className="rounded-3xl border border-teal/35 bg-white p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-heading text-[1.0625rem] font-bold text-ink">
                      Demo enquiry details only
                    </h2>
                    <p className="mt-1.5 text-[0.925rem] leading-relaxed text-ink-muted">
                      Please keep order files, customer lists, and personal
                      shipment data out of this form and initial email threads.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <Clock3
                    className="mt-0.5 h-5 w-5 shrink-0 text-electric"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-heading text-[1.0625rem] font-bold text-ink">
                      What to expect
                    </h2>
                    <p className="mt-1.5 text-[0.925rem] leading-relaxed text-ink-muted">
                      A walkthrough covers the working E1 two-list prototype,
                      the E5 landed-cost model, and the planned Month 3 / 8 / 12
                      rollout scope.
                    </p>
                    {SITE_CONFIG.defaultPrototypeUrl ? (
                      <a
                        href={SITE_CONFIG.defaultPrototypeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-electric hover:text-navy"
                      >
                        <span>View separate prototype link</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </aside>

            {/* Right form column */}
            <div className="lg:col-span-7">
              <ContactForm
                initialPlan={initialPlan}
                endpointConfigured={endpointConfigured}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
