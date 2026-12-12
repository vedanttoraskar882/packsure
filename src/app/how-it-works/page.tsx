import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { WORKFLOW_STEPS } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "How It Works",
  description:
    "Review the planned six-step PackSure AI workflow—Connect, Baseline, Candidates, Protocol, Trial, and Decide—and see where the working E1 and E5 prototypes apply today.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Planned workflow · 6 steps"
        title="From fragmented damage records to recorded pack decisions."
        intro="The six-step sequence below describes the planned PackSure AI workflow. Where limited E1 and E5 prototype capabilities exist today, they are identified directly within the relevant steps."
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/85 px-4 py-2 text-[0.875rem] font-medium text-navy">
          <Clock3 className="h-4 w-4 text-electric" aria-hidden="true" />
          <span>Full automated workflow is planned · E1 &amp; E5 prototype available</span>
        </div>
      </PageHero>

      {/* Alternating six-step process layout */}
      <section className="bg-page py-16 sm:py-20 lg:py-24">
        <div className="container-site space-y-8 lg:space-y-10">
          {WORKFLOW_STEPS.map((step, index) => {
            const isEven = index % 2 === 1;
            return (
              <Reveal key={step.id} delayMs={index * 45}>
                <article
                  id={step.id}
                  className="grid grid-cols-1 items-stretch gap-6 rounded-3xl border border-line bg-white p-6 shadow-[0_14px_38px_-24px_rgba(4,29,92,0.16)] sm:p-8 lg:grid-cols-12 lg:gap-8"
                >
                  {/* Step text side */}
                  <div
                    className={`flex flex-col justify-center lg:col-span-7 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-mono text-[0.875rem] font-semibold text-white">
                        {step.number}
                      </span>
                      <span className="mono-label text-[0.72rem] text-ink-muted">
                        Planned workflow step
                      </span>
                    </div>

                    <h2 className="mt-4 font-heading text-[1.625rem] font-bold text-ink sm:text-[2rem]">
                      {step.title}
                    </h2>
                    <p className="mt-2.5 text-[1.0625rem] font-medium text-navy">
                      {step.summary}
                    </p>
                    <p className="mt-3 text-[0.96875rem] leading-relaxed text-ink-muted">
                      {step.detail}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {step.engines.map((engineId) => (
                        <Link
                          key={engineId}
                          href={`/platform#${engineId.toLowerCase()}`}
                          className="rounded-full border border-line bg-page px-3 py-1 font-mono text-[0.75rem] font-semibold text-navy transition-colors hover:border-electric hover:text-electric"
                        >
                          {engineId}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Step status visual card */}
                  <div
                    className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-5 ${
                      step.prototypeNote
                        ? "border-teal/40 bg-teal-soft/35"
                        : "border-line bg-page"
                    } ${isEven ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <div>
                      <p className="mono-label text-[0.6875rem] text-navy">
                        Step {step.number} · Current status
                      </p>
                      {step.prototypeNote ? (
                        <div className="mt-3 flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-1 h-5 w-5 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <p className="text-[0.9375rem] leading-relaxed text-ink">
                            {step.prototypeNote}
                          </p>
                        </div>
                      ) : (
                        <div className="mt-3 flex items-start gap-2.5">
                          <Clock3
                            className="mt-1 h-5 w-5 shrink-0 text-electric"
                            aria-hidden="true"
                          />
                          <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                            Planned capability. Not yet released in the current
                            prototype.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-line/80">
                      <Link
                        href={`/platform#${step.engines[0].toLowerCase()}`}
                        className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-electric transition-colors hover:text-navy"
                      >
                        <span>View {step.engines.join(" & ")} details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CTA band */}
      <section className="navy-section navy-surface py-16 text-white">
        <div className="container-site flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mono-label text-[#7fe6ee]">Start with a walkthrough</p>
            <h2 className="mt-2 font-heading text-[1.625rem] font-bold text-white sm:text-[2rem]">
              See how E1 and E5 fit your current packaging process.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn-turquoise inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-[0.95rem] font-semibold"
            >
              <span>Book a Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/30 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
            >
              View planned pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
