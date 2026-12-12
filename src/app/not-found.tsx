import Link from "next/link";

export default function NotFound() {
  return (
    <section className="subpage-hero-surface pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="container-site max-w-2xl text-center">
        <p className="mono-label text-electric">404 · Page not found</p>
        <h1 className="hero-h1 mt-3 text-ink">We couldn’t find that page.</h1>
        <p className="mt-4 text-[1.0625rem] text-ink-muted">
          The route may have moved or been mistyped. Explore the PackSure AI
          platform or head back to the home page.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-primary inline-flex min-h-[48px] items-center justify-center rounded-full px-6 text-[0.95rem] font-semibold"
          >
            Back to Home
          </Link>
          <Link
            href="/platform"
            className="btn-secondary inline-flex min-h-[48px] items-center justify-center rounded-full px-6 text-[0.95rem] font-semibold"
          >
            Explore Platform
          </Link>
        </div>
      </div>
    </section>
  );
}
