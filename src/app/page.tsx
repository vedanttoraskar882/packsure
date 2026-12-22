import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileWarning,
  Layers3,
  Scale,
} from "lucide-react";
import { PrototypeDashboard } from "@/components/PrototypeDashboard";
import { Reveal } from "@/components/Reveal";
import { ENGINES, HOME_CONTENT, SITE_CONFIG } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_CONFIG.tagline,
  description: SITE_CONFIG.description,
  path: "/",
});

const PROBLEM_ICONS = {
  fragmented: Layers3,
  incomplete: FileWarning,
  tradeoff: Scale,
} as const;

export default function HomePage() {
  return (
    <>
      {/* Split hero with pale blue-to-aqua surface */}
      <section className="hero-surface border-b border-line pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-20">
        <div className="container-site">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 lg:pt-6">
              <p className="mono-label mb-5 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-white/85 px-3.5 py-1.5 text-navy">
                <span
                  className="h-2 w-2 rounded-full bg-teal"
                  aria-hidden="true"
                />
                {HOME_CONTENT.heroEyebrow}
              </p>

              <h1 className="hero-h1 text-ink">{HOME_CONTENT.h1}</h1>

              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink-muted sm:text-[1.125rem]">
                {HOME_CONTENT.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={HOME_CONTENT.primaryCta.href}
                  className="btn-primary inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-[0.96875rem] font-semibold"
                >
                  <span>{HOME_CONTENT.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={HOME_CONTENT.secondaryCta.href}
                  className="btn-secondary inline-flex min-h-[50px] items-center justify-center rounded-full px-7 text-[0.96875rem] font-semibold"
                >
                  {HOME_CONTENT.secondaryCta.label}
                </Link>
                {SITE_CONFIG.defaultPrototypeUrl ? (
                  <a
                    href={SITE_CONFIG.defaultPrototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-turquoise inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-[0.96875rem] font-semibold"
                  >
                    <span>Launch Working Prototype</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <p className="mt-6 text-[0.875rem] text-ink-muted">
                Working E1 &amp; E5 prototype available for walkthroughs. Broader
                capabilities are clearly labelled as planned.
              </p>
            </div>

            <div className="lg:col-span-6">
              <PrototypeDashboard />
              <p className="mt-3 text-[0.8125rem] leading-snug text-ink-muted">
                {HOME_CONTENT.dashboardCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navy problem section + light card grid */}
      <section className="navy-section navy-surface py-16 text-white sm:py-20 lg:py-24">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <p className="mono-label text-[#7fe6ee]">
              {HOME_CONTENT.problemSection.eyebrow}
            </p>
            <h2 className="section-h2 mt-3 text-white">
              {HOME_CONTENT.problemSection.title}
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-[#c6d7f5]">
              {HOME_CONTENT.problemSection.intro}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-12 lg:gap-6">
            {HOME_CONTENT.problemSection.cards.map((card, index) => {
              const Icon =
                PROBLEM_ICONS[card.id as keyof typeof PROBLEM_ICONS] ?? Layers3;
              return (
                <Reveal key={card.id} delayMs={index * 50} className="h-full">
                  <article className="h-full rounded-3xl border border-white/15 bg-white p-6 text-ink shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)] sm:p-7">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-soft text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="card-h3 mt-5 text-ink">{card.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">
                      {card.body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* What works today / What's planned */}
      <section className="bg-page py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <p className="mono-label text-electric">
              {HOME_CONTENT.statusSection.eyebrow}
            </p>
            <h2 className="section-h2 mt-3 text-ink">
              {HOME_CONTENT.statusSection.title}
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
              {HOME_CONTENT.statusSection.intro}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-teal/40 bg-white p-6 shadow-[0_14px_40px_-22px_rgba(4,29,92,0.16)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-soft text-navy">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-[1.375rem] font-bold text-ink">
                    {HOME_CONTENT.statusSection.todayTitle}
                  </h3>
                </div>
                <ul className="mt-5 space-y-3.5 text-[0.96875rem] leading-relaxed text-ink-muted">
                  {HOME_CONTENT.statusSection.todayItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="h-full rounded-3xl border border-line bg-white p-6 shadow-[0_14px_40px_-22px_rgba(4,29,92,0.12)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf1ff] text-navy">
                    <Clock3 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-[1.375rem] font-bold text-ink">
                    {HOME_CONTENT.statusSection.plannedTitle}
                  </h3>
                </div>
                <ul className="mt-5 space-y-3.5 text-[0.96875rem] leading-relaxed text-ink-muted">
                  {HOME_CONTENT.statusSection.plannedItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Clock3
                        className="mt-1 h-4 w-4 shrink-0 text-electric"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Compact six-engine overview */}
      <section className="border-t border-line bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-electric">Platform architecture</p>
              <h2 className="section-h2 mt-2 text-ink">
                Six engines, built step by step.
              </h2>
            </div>
            <Link
              href="/platform"
              className="btn-secondary inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold"
            >
              <span>View full platform</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ENGINES.map((engine, index) => (
              <Reveal key={engine.id} delayMs={index * 40} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-page/65 p-5 transition-colors hover:border-electric/45 hover:bg-white sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[0.8125rem] font-semibold text-navy">
                      {engine.id}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold ${
                        engine.stageBadge === "Working prototype"
                          ? "bg-teal-soft text-navy"
                          : engine.stageBadge === "Partial prototype"
                            ? "bg-[#e7f0ff] text-electric"
                            : "bg-white text-ink-muted border border-line"
                      }`}
                    >
                      {engine.status}
                    </span>
                  </div>
                  <h3 className="card-h3 mt-4 text-ink">{engine.name}</h3>
                  <p className="mt-2.5 flex-1 text-[0.9375rem] leading-relaxed text-ink-muted">
                    {engine.summary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-line/80">
                    <Link
                      href={`/platform#${engine.slug}`}
                      className="inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-electric transition-colors hover:text-navy"
                    >
                      <span>Learn more about {engine.id}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA band */}
      <section className="navy-section navy-surface py-16 text-white sm:py-20">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="mono-label text-[#7fe6ee]">Walkthrough demo</p>
              <h2 className="mt-2 font-heading text-[1.625rem] font-bold leading-tight text-white sm:text-[2.125rem]">
                Review the E1 and E5 prototype with the co-founders.
              </h2>
              <p className="mt-3 text-[1rem] leading-relaxed text-[#c6d7f5]">
                Discuss how reporting-corrected damage estimation and landed
                packaging cost comparison apply to your SKUs and routes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-turquoise inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-[0.96875rem] font-semibold"
              >
                <span>Book a Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/30 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Planned pricing
              </Link>
              {SITE_CONFIG.defaultPrototypeUrl ? (
                <a
                  href={SITE_CONFIG.defaultPrototypeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#19cbd8]/60 bg-white/10 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/20"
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
