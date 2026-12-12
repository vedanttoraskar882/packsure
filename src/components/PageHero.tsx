import React from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <section className="subpage-hero-surface border-b border-line pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
      <div className="container-site">
        <div className="max-w-3xl">
          <p className="mono-label mb-4 inline-flex items-center gap-2 rounded-full border border-teal/35 bg-white/80 px-3.5 py-1.5 text-navy">
            <span
              className="h-2 w-2 rounded-full bg-teal"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
          <h1 className="hero-h1 text-ink">{title}</h1>
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-muted sm:text-[1.125rem]">
            {intro}
          </p>
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
