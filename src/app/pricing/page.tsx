import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PRICING_TIERS } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing",
  description:
    "Planned subscription pricing for PackSure AI: Evidence (£249/month per brand account), Growth (£590/month per brand account), and 3PL Network (£1,450/site/month).",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Planned subscription pricing"
        title="Planned subscription pricing"
        intro="All tiers below reflect planned subscription pricing aligned with business-plan rollout milestones (Month 3, Month 8, and Month 12). Selecting a tier opens the Contact page to request a demo walkthrough—there is no online checkout or immediate subscription availability."
      />

      {/* Three pricing cards */}
      <section className="bg-page py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
            {PRICING_TIERS.map((tier, index) => (
              <Reveal key={tier.id} delayMs={index * 45} className="h-full">
                <article
                  id={tier.id}
                  className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_16px_42px_-24px_rgba(4,29,92,0.18)] sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading text-[1.5rem] font-bold text-ink">
                      {tier.name}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/35 bg-teal-soft/75 px-3 py-1 text-[0.75rem] font-semibold text-navy">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                      {tier.rolloutLabel}
                    </span>
                  </div>

                  {/* Price & billing unit allowed to wrap naturally on small screens */}
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 border-b border-line pb-5">
                    <span className="font-heading text-[2.25rem] font-bold leading-none text-navy sm:text-[2.5rem]">
                      {tier.priceAmount}
                    </span>
                    <span className="text-[0.95rem] font-medium text-ink-muted">
                      {tier.billingUnit}
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl border border-line/80 bg-page px-4 py-3 text-[0.9rem]">
                    <p className="font-semibold text-ink">{tier.onboardingFee}</p>
                    <ul className="mt-1.5 space-y-1 text-[0.875rem] text-ink-muted">
                      {tier.limits.map((limit) => (
                        <li key={limit}>{limit}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">
                    {tier.summary}
                  </p>

                  <div className="mt-5 flex-1">
                    <p className="mono-label text-[0.6875rem] text-navy">
                      Planned scope
                    </p>
                    <ul className="mt-3 space-y-2.5 text-[0.9375rem] text-ink">
                      {tier.includedFeatures.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-line/80">
                    <Link
                      href={`/contact?plan=${tier.id}`}
                      className="btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <p className="mt-2.5 text-center text-[0.78125rem] text-ink-muted">
                      Opens demo enquiry form with {tier.name} prefilled.
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-white p-6 text-[0.9375rem] leading-relaxed text-ink-muted sm:p-7">
            <h3 className="font-heading text-[1.0625rem] font-semibold text-ink">
              About rollout milestones
            </h3>
            <p className="mt-2">
              Month 3, Month 8, and Month 12 are roadmap rollout milestones
              relative to the PackSure AI business plan. They indicate planned
              release order rather than fixed live launch dates. Commercial
              terms will be confirmed before any subscription begins.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
