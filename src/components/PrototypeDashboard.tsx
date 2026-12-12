import React from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { HOME_CONTENT, ILLUSTRATIVE_PREVIEW } from "@/lib/site-content";

export function PrototypeDashboard() {
  const { e1, e5 } = ILLUSTRATIVE_PREVIEW;

  return (
    <div
      className="rounded-[24px] border border-line bg-white p-5 shadow-[0_24px_60px_-24px_rgba(4,29,92,0.22)] sm:p-6"
      aria-label="Illustrative prototype preview dashboard"
    >
      {/* Card top header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <span className="mono-label inline-flex items-center gap-1.5 rounded-full border border-teal/40 bg-teal-soft/70 px-3 py-1 text-[0.6875rem] text-navy">
            {HOME_CONTENT.dashboardLabel}
          </span>
          <h2 className="mt-2.5 font-heading text-[1.0625rem] font-semibold text-ink">
            {ILLUSTRATIVE_PREVIEW.skuLabel}
          </h2>
          <p className="text-[0.875rem] text-ink-muted">
            {ILLUSTRATIVE_PREVIEW.routeLabel}
          </p>
        </div>
      </div>

      {/* E1 illustrative block */}
      <div className="mt-4 rounded-2xl border border-line/90 bg-page p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-navy">
            E1 · Silent-Damage Estimator
          </p>
          <span className="rounded-full bg-white px-2.5 py-0.5 text-[0.75rem] font-medium text-ink-muted border border-line">
            Sample inputs
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-3 border border-line/80">
            <p className="text-[0.8125rem] text-ink-muted">{e1.listAName}</p>
            <p className="mt-0.5 font-heading text-[1.25rem] font-bold text-ink">
              {e1.listACount}{" "}
              <span className="text-[0.8125rem] font-normal text-ink-muted">
                order IDs
              </span>
            </p>
          </div>
          <div className="rounded-xl bg-white p-3 border border-line/80">
            <p className="text-[0.8125rem] text-ink-muted">{e1.listBName}</p>
            <p className="mt-0.5 font-heading text-[1.25rem] font-bold text-ink">
              {e1.listBCount}{" "}
              <span className="text-[0.8125rem] font-normal text-ink-muted">
                order IDs · {e1.overlapCount} overlap
              </span>
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-navy p-3.5 text-white">
          <div>
            <p className="text-[0.8125rem] text-[#c2d4f5]">
              Estimated damage rate (sample)
            </p>
            <p className="font-heading text-[1.625rem] font-bold leading-tight text-white">
              {e1.estimatedRate}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[0.8125rem] text-[#c2d4f5]">
              90% statistical interval
            </p>
            <p className="font-mono text-[1rem] font-semibold text-[#7fe6ee]">
              {e1.intervalRange}
            </p>
          </div>
        </div>
        <p className="mt-2.5 text-[0.78125rem] leading-snug text-ink-muted">
          {e1.note}
        </p>
      </div>

      {/* E5 illustrative block */}
      <div className="mt-4 rounded-2xl border border-line/90 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.06em] text-navy">
            E5 · Landed Cost Optimiser
          </p>
          <span className="text-[0.78125rem] font-medium text-ink-muted">
            Damage ceiling:{" "}
            <strong className="text-ink">{e5.damageCeiling}</strong>
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {e5.candidates.map((candidate) => (
            <div
              key={candidate.name}
              className={`rounded-xl border p-3 transition-colors ${
                candidate.recommended
                  ? "border-electric/50 bg-[#eef5ff]"
                  : "border-line bg-page/55"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[0.9rem] font-semibold text-ink">
                    {candidate.name}
                  </p>
                  <p className="mt-0.5 text-[0.78125rem] text-ink-muted">
                    Materials {candidate.materials} · Carriage {candidate.carriage} ·
                    Fees/tax {candidate.feesAndTax} · Expected damage{" "}
                    {candidate.expectedDamage}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-heading text-[1.0625rem] font-bold text-ink">
                    {candidate.landedCost}
                  </p>
                  <p className="text-[0.75rem] text-ink-muted">per parcel</p>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {candidate.recommended ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-electric px-2.5 py-0.5 text-[0.75rem] font-semibold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Candidate recommendation
                  </span>
                ) : null}
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.75rem] font-medium ${
                    candidate.ceilingStatus === "Within ceiling"
                      ? "bg-teal-soft text-navy"
                      : "bg-[#fff1f0] text-[#9e221b]"
                  }`}
                >
                  {candidate.ceilingStatus === "Within ceiling" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {candidate.ceilingStatus}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-2.5 text-[0.75rem] leading-snug text-ink-muted">
          {e5.footnote}
        </p>
      </div>
    </div>
  );
}
