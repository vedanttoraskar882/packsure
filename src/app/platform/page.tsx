import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ENGINES, SITE_CONFIG } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Platform",
  description:
    "Explore the six PackSure AI engines (E1–E6): working E1 and E5 prototypes alongside planned Growth and 3PL Network capabilities.",
  path: "/platform",
});

export default function PlatformPage() {
  const hasPrototypeUrl = Boolean(SITE_CONFIG.defaultPrototypeUrl);

  return (
    <>
      <PageHero
        eyebrow="Platform · E1–E6"
        title="Six engines for evidence-led packaging decisions."
        intro="PackSure AI combines reporting-corrected damage estimation and landed packaging cost modelling in our working prototype today, with route hazard modelling, guarded live-order trials, evidence records, and 3PL variance reporting planned on subsequent tiers."
      >
        <div className="flex flex-wrap items-center gap-3.5">
          <Link
            href="/contact"
            className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold"
          >
            <span>Book a demo walkthrough</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {hasPrototypeUrl ? (
            <a
              href={SITE_CONFIG.defaultPrototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold"
            >
              <span>Launch Working Prototype</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </PageHero>

      {/* Three-column summary grid */}
      <section className="bg-page py-16 sm:py-20">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-electric">Overview</p>
              <h2 className="section-h2 mt-2 text-ink">Engine status at a glance</h2>
            </div>
            <p className="text-[0.875rem] text-ink-muted">
              Select any card to jump to full engine details below.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {ENGINES.map((engine, index) => (
              <Reveal key={engine.id} delayMs={index * 40} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_14px_38px_-24px_rgba(4,29,92,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-electric/45">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex h-9 items-center rounded-xl bg-navy px-3 font-mono text-[0.8125rem] font-semibold text-white">
                      {engine.id}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[0.75rem] font-semibold ${
                        engine.stageBadge === "Working prototype"
                          ? "bg-teal-soft text-navy"
                          : engine.stageBadge === "Partial prototype"
                            ? "bg-[#e7f0ff] text-electric"
                            : "bg-page text-ink-muted border border-line"
                      }`}
                    >
                      {engine.status}
                    </span>
                  </div>

                  <h3 className="card-h3 mt-5 text-ink">{engine.name}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-muted">
                    {engine.summary}
                  </p>

                  <div className="mt-5 border-t border-line/80 pt-4">
                    <a
                      href={`#${engine.slug}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-[0.9375rem] font-semibold text-electric transition-colors hover:text-navy"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed engine sections with #e1-#e6 anchors */}
      <section className="border-t border-line bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-site space-y-8">
          <div className="max-w-3xl">
            <p className="mono-label text-electric">Detailed breakdown</p>
            <h2 className="section-h2 mt-2 text-ink">
              What works in the prototype versus what is planned
            </h2>
            <p className="mt-3 text-[1rem] leading-relaxed text-ink-muted">
              Every engine clearly distinguishes prototype behaviour from
              scheduled roadmap releases. The E1 90% interval expresses
              statistical uncertainty around the estimate and should never be
              read as an accuracy claim.
            </p>
          </div>

          {ENGINES.map((engine) => (
            <Reveal key={engine.id}>
              <article
                id={engine.slug}
                className="rounded-3xl border border-line bg-page/55 p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex h-9 items-center rounded-xl bg-navy px-3.5 font-mono text-[0.875rem] font-semibold text-white">
                        {engine.id}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[0.78125rem] font-semibold ${
                          engine.stageBadge === "Working prototype"
                            ? "bg-teal-soft text-navy"
                            : engine.stageBadge === "Partial prototype"
                              ? "bg-[#e7f0ff] text-electric"
                              : "border border-line bg-white text-ink-muted"
                        }`}
                      >
                        {engine.status}
                      </span>
                      <span className="text-[0.8125rem] font-medium text-ink-muted">
                        {engine.tierAvailability}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-[1.5rem] font-bold text-ink sm:text-[1.875rem]">
                      {engine.name}
                    </h3>
                    <p className="mt-3 text-[1rem] leading-relaxed text-ink-muted">
                      {engine.detail}
                    </p>

                    <ul className="mt-5 space-y-2 text-[0.9375rem] text-ink">
                      {engine.keyOutputs.map((output) => (
                        <li key={output} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <span>{output}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    <div className="rounded-2xl border border-teal/35 bg-white p-5">
                      <p className="mono-label flex items-center gap-1.5 text-[0.72rem] text-navy">
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                        Today
                      </p>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">
                        {engine.whatsToday}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-line bg-white p-5">
                      <p className="mono-label flex items-center gap-1.5 text-[0.72rem] text-navy">
                        <Clock3 className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                        Planned
                      </p>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">
                        {engine.whatsPlanned}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Prototype distinction notice */}
      <section className="navy-section navy-surface py-16 text-white">
        <div className="container-site">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-9">
            <h2 className="font-heading text-[1.5rem] font-bold text-white sm:text-[1.875rem]">
              Separate from the marketing website
            </h2>
            <p className="mt-3 max-w-3xl text-[1rem] leading-relaxed text-[#c6d7f5]">
              This website provides product, roadmap, and enquiry information
              only. The working E1 and E5 prototype runs separately. You can
              book a guided walkthrough with the co-founders to review sample
              inputs and outputs, or open the owner-supplied prototype link if
              you have access.
            </p>
            <div className="mt-6 flex flex-wrap gap-3.5">
              <Link
                href="/contact"
                className="btn-turquoise inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-[0.95rem] font-semibold"
              >
                <span>Request a walkthrough</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {hasPrototypeUrl ? (
                <a
                  href={SITE_CONFIG.defaultPrototypeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>Launch Working Prototype</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
