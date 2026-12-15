import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Compass, ClipboardCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ABOUT_CONTENT, FOUNDERS } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Meet the two co-founders of PackSure AI — Kaushal Bobade and Harshal Jadhav — building an evidence-led packaging decision platform for UK online brands and fulfilment partners.",
  path: "/about",
});

const PRINCIPLE_ICONS = [Compass, ClipboardCheck, ShieldCheck];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={ABOUT_CONTENT.eyebrow}
        title={ABOUT_CONTENT.title}
        intro={ABOUT_CONTENT.intro}
      />

      {/* Mission band */}
      <section className="navy-section navy-surface py-14 text-white sm:py-16 lg:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="mono-label text-[#7fe6ee]">Purpose</p>
              <h2 className="section-h2 mt-2 text-white">
                {ABOUT_CONTENT.missionTitle}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[1.0625rem] leading-relaxed text-[#d1e0fa] sm:text-[1.125rem]">
                {ABOUT_CONTENT.missionBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Co-founders with equal visual weight */}
      <section
        id="co-founders"
        className="scroll-mt-24 bg-page py-16 sm:py-20 lg:py-24"
      >
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="mono-label text-electric">Leadership</p>
            <h2 className="section-h2 mt-2 text-ink">Meet the Co-founders</h2>
            <p className="mt-3 text-[1.03125rem] leading-relaxed text-ink-muted">
              PackSure AI is led jointly by both co-founders, balancing product
              and evidence governance with customer operations and the 3PL
              partner channel.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {FOUNDERS.map((founder) => (
              <article
                key={founder.id}
                id={founder.id}
                className="flex h-full scroll-mt-24 flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_16px_42px_-24px_rgba(4,29,92,0.18)] sm:p-8"
              >
                <div className="flex items-start gap-4">
                  {/* Approved headshot if available, otherwise initials in the same portrait area */}
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-teal/30 bg-navy font-heading text-[1.375rem] font-bold text-white shadow-inner sm:h-[72px] sm:w-[72px]">
                    {founder.portraitUrl ? (
                      <Image
                        src={founder.portraitUrl}
                        alt={founder.name}
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    ) : (
                      <span aria-label={`${founder.name} initials`}>
                        {founder.initials}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-[1.375rem] font-bold leading-snug text-ink sm:text-[1.5rem]">
                      {founder.name}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] font-semibold leading-snug text-electric">
                      {founder.role}
                    </p>
                  </div>
                </div>

                <p className="mt-5 flex-1 text-[0.96875rem] leading-relaxed text-ink-muted">
                  {founder.bio}
                </p>

                <div className="mt-6 border-t border-line/80 pt-5">
                  <p className="mono-label text-[0.6875rem] text-ink-muted">
                    Key responsibilities
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {founder.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-full border border-line bg-page px-3 py-1 text-[0.8125rem] font-medium text-navy"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="mono-label text-electric">How we work</p>
            <h2 className="section-h2 mt-2 text-ink">
              Operating principles
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {ABOUT_CONTENT.principles.map((principle, index) => {
              const Icon = PRINCIPLE_ICONS[index] ?? Compass;
              return (
                <Reveal key={principle.title} delayMs={index * 65}>
                  <article className="h-full rounded-2xl border border-line bg-page/65 p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-soft text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="card-h3 mt-4 text-ink">{principle.title}</h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-muted">
                      {principle.body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3.5">
            <Link
              href="/platform"
              className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-[0.95rem] font-semibold"
            >
              <span>Explore Platform</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="btn-secondary inline-flex min-h-[48px] items-center justify-center rounded-full px-7 text-[0.95rem] font-semibold"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
