"use client";

import React, { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import type { FaqItem } from "@/lib/site-content";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-trigger-${item.id}`;

        return (
          <div
            key={item.id}
            id={item.id}
            className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_6px_20px_-14px_rgba(4,29,92,0.18)] transition-colors duration-200 hover:border-[#b5cbeb]"
          >
            <h2 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-[1.03125rem] font-semibold text-ink transition-colors hover:bg-page/60 sm:px-6 sm:text-[1.125rem]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-electric transition-transform duration-200 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h2>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-line/80 px-5 pt-4 pb-5 text-[0.96875rem] leading-relaxed text-ink-muted sm:px-6 sm:pb-6">
                  <div className="space-y-3">
                    {item.answer.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                  {item.links && item.links.length > 0 ? (
                    <ul className="mt-4 space-y-2">
                      {item.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                            className="inline-flex items-center gap-1.5 font-medium text-electric underline decoration-electric/35 underline-offset-4 transition-colors hover:text-navy"
                          >
                            <span>{link.label}</span>
                            {link.external ? (
                              <ExternalLink
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            ) : null}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
