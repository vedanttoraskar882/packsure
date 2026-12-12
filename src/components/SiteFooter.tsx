import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import {
  ENGINES,
  FOUNDERS,
  MARKET_SEGMENTS,
  NAV_ITEMS,
  PRICING_TIERS,
  SITE_CONFIG,
} from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="navy-surface border-t border-white/10 bg-[#031542] text-[#d5e2fa]">
      <div className="container-site py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & product description */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-md focus-visible:outline-[#19cbd8]"
            >
              <BrandLogo lightText />
            </Link>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-[#bdd0f2]">
              {SITE_CONFIG.description}
            </p>
            <p className="mt-4 text-[0.875rem] text-[#a7bfe8]">
              Enquiries:{" "}
              <a
                href={`mailto:${SITE_CONFIG.publicEmail}`}
                className="font-medium text-[#7fe6ee] underline decoration-[#7fe6ee]/40 underline-offset-4 transition-colors hover:text-white"
              >
                {SITE_CONFIG.publicEmail}
              </a>
            </p>

            <div className="mt-6 rounded-xl border border-white/12 bg-white/5 p-4">
              <p className="mono-label text-[0.6875rem] text-[#7fe6ee]">
                Co-founders
              </p>
              <ul className="mt-2 space-y-2 text-[0.875rem]">
                {FOUNDERS.map((founder) => (
                  <li key={founder.id}>
                    <Link
                      href={`/about#${founder.id}`}
                      className="font-semibold text-white transition-colors hover:text-[#7fe6ee]"
                    >
                      {founder.name}
                    </Link>
                    <p className="text-[0.8125rem] leading-snug text-[#a7bfe8]">
                      {founder.role}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Platform E1–E6 */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-[0.875rem] font-semibold uppercase tracking-[0.06em] text-white">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9rem]">
              {ENGINES.map((engine) => (
                <li key={engine.id}>
                  <Link
                    href={`/platform#${engine.slug}`}
                    className="inline-flex items-baseline gap-2 text-[#c4d6f5] transition-colors hover:text-[#7fe6ee]"
                  >
                    <span className="font-mono text-[0.75rem] text-[#7fe6ee]">
                      {engine.id}
                    </span>
                    <span>{engine.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-[0.875rem] font-semibold uppercase tracking-[0.06em] text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9rem]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#c4d6f5] transition-colors hover:text-[#7fe6ee]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Segments & Planned pricing */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-[0.875rem] font-semibold uppercase tracking-[0.06em] text-white">
              Customer segments
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9rem]">
              {MARKET_SEGMENTS.map((segment) => (
                <li key={segment.id}>
                  <Link
                    href={`/market#${segment.id}`}
                    className="text-[#c4d6f5] transition-colors hover:text-[#7fe6ee]"
                  >
                    {segment.title}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mt-7 font-heading text-[0.875rem] font-semibold uppercase tracking-[0.06em] text-white">
              Planned pricing
            </h2>
            <ul className="mt-3 space-y-2 text-[0.875rem]">
              {PRICING_TIERS.map((tier) => (
                <li key={tier.id}>
                  <Link
                    href={`/contact?plan=${tier.id}`}
                    className="flex flex-wrap items-baseline gap-x-1.5 text-[#c4d6f5] transition-colors hover:text-[#7fe6ee]"
                  >
                    <span className="font-semibold text-white">{tier.name}:</span>
                    <span>
                      {tier.priceAmount}
                      {tier.billingUnit}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-6 text-[0.84375rem] text-[#a7bfe8] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. UK English edition.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/privacy"
              className="text-[#c4d6f5] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#7fe6ee]"
            >
              Privacy Notice
            </Link>
            <span className="text-[#9bb4e0]">
              Prototype stage · Planned capabilities clearly labelled
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
