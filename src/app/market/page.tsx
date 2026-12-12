import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Globe2,
  Package,
  Truck,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { MARKET_SEGMENTS } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Market",
  description:
    "Who PackSure AI is built for: growth-stage and mid-sized UK online brands, multi-client 3PL fulfilment providers, and a planned later EU expansion segment.",
  path: "/market",
});

const SEGMENT_ICONS = {
  "growth-brands": Package,
  "mid-sized-brands": Building2,
  "3pl-providers": Truck,
  "eu-expansion": Globe2,
} as const;

export default function MarketPage() {
  const primarySegments = MARKET_SEGMENTS.filter(
    (s) => s.stage === "Primary UK segment"
  );
  const laterSegments = MARKET_SEGMENTS.filter(
    (s) => s.stage === "Later EU expansion"
  );

  return (
    <>
      <PageHero
        eyebrow="Market focus"
        title="Built for UK online brands and fulfilment partners handling fragile goods."
        intro="PackSure AI focuses on customer profiles and operational packaging problems—without relying on speculative market charts or invented competitor scores."
      />

      {/* Primary UK customer profiles */}
      <section className="bg-page py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="mono-label text-electric">Primary UK segments</p>
            <h2 className="section-h2 mt-2 text-ink">
              Who benefits most from evidence-led packaging decisions
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {primarySegments.map((segment, index) => {
              const Icon =
                SEGMENT_ICONS[segment.id as keyof typeof SEGMENT_ICONS] ??
                Package;
              return (
                <Reveal key={segment.id} delayMs={index * 45} className="h-full">
                  <article
                    id={segment.id}
                    className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_16px_42px_-24px_rgba(4,29,92,0.16)] sm:p-7"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-soft text-navy">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="card-h3 mt-5 text-ink">{segment.title}</h3>
                    <p className="mt-1.5 text-[0.9rem] font-semibold text-electric">
                      {segment.subtitle}
                    </p>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">
                      {segment.description}
                    </p>

                    <div className="mt-5 border-t border-line/80 pt-4">
                      <p className="mono-label text-[0.6875rem] text-navy">
                        Operational challenges
                      </p>
                      <ul className="mt-2.5 space-y-2 text-[0.9rem] text-ink-muted">
                        {segment.challenges.map((challenge) => (
                          <li key={challenge} className="flex items-start gap-2">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                              aria-hidden="true"
                            />
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-line/80">
                      <p className="mono-label text-[0.6875rem] text-navy">
                        Example categories
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {segment.examples.map((example) => (
                          <li
                            key={example}
                            className="rounded-full border border-line bg-page px-3 py-1 text-[0.8125rem] font-medium text-ink"
                          >
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Later EU expansion segment */}
      <section className="navy-section navy-surface py-16 text-white sm:py-20">
        <div className="container-site">
          {laterSegments.map((segment) => {
            const Icon = Globe2;
            return (
              <Reveal key={segment.id}>
                <article
                  id={segment.id}
                  className="grid grid-cols-1 gap-8 rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-7">
                    <span className="mono-label inline-flex items-center gap-2 rounded-full border border-[#7fe6ee]/40 bg-[#7fe6ee]/10 px-3 py-1 text-[#7fe6ee]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {segment.stage}
                    </span>
                    <h2 className="mt-4 font-heading text-[1.625rem] font-bold leading-tight text-white sm:text-[2.125rem]">
                      {segment.title}
                    </h2>
                    <p className="mt-3 text-[1rem] leading-relaxed text-[#c6d7f5]">
                      {segment.description}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/8 p-5 lg:col-span-5">
                    <p className="mono-label text-[0.6875rem] text-[#7fe6ee]">
                      Planned cross-border focus
                    </p>
                    <ul className="mt-3 space-y-2.5 text-[0.9375rem] text-[#e6efff]">
                      {segment.challenges.map((challenge) => (
                        <li key={challenge} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#19cbd8]"
                            aria-hidden="true"
                          />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <div className="mt-10 flex flex-wrap gap-3.5">
            <Link
              href="/how-it-works"
              className="btn-turquoise inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-[0.95rem] font-semibold"
            >
              <span>See how it works</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/30 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
