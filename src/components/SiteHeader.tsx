"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAV_ITEMS } from "@/lib/site-content";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="navy-surface fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#041d5c]/95 backdrop-blur-md">
      <div className="container-site flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 rounded-md py-1 focus-visible:outline-[#19cbd8]"
          aria-label="PackSure AI Home"
        >
          <BrandLogo lightText />
        </Link>

        {/* Centred desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 xl:gap-1.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-[0.875rem] font-medium transition-colors duration-200 ${
                  active
                    ? "text-white"
                    : "text-[#c8d8f5] hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    className="absolute inset-x-2.5 -bottom-[1px] h-[2.5px] rounded-full bg-[#19cbd8]"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="btn-turquoise hidden min-h-[42px] items-center justify-center whitespace-nowrap rounded-full px-5 text-[0.875rem] font-semibold lg:inline-flex"
          >
            Book a Demo
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!mobileOpen}
        className={`overflow-hidden border-t border-white/10 bg-[#031542] transition-[max-height,opacity] duration-250 ease-out lg:hidden ${
          mobileOpen ? "max-h-[640px] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="container-site flex flex-col gap-1 py-4"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[46px] items-center justify-between rounded-lg px-3.5 text-[0.96875rem] font-medium transition-colors ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-[#c8d8f5] hover:bg-white/8 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {active ? (
                  <span
                    className="h-2 w-2 rounded-full bg-[#19cbd8]"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
          <div className="mt-3 pt-3 border-t border-white/10">
            <Link
              href="/contact"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="btn-turquoise flex min-h-[48px] w-full items-center justify-center rounded-full px-5 text-[0.9375rem] font-semibold"
            >
              Book a Demo
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
