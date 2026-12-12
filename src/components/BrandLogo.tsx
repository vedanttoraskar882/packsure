import React from "react";

interface BrandLogoProps {
  lightText?: boolean;
}

export function BrandLogo({ lightText = true }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="packsureLogoGrad"
            x1="0"
            y1="0"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#145BFF" />
            <stop offset="100%" stopColor="#0FB9C8" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill="url(#packsureLogoGrad)" />
        <path
          d="M18 8L27 13V23L18 28L9 23V13L18 8Z"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M9 13L18 18L27 13"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M18 18V28"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-heading text-[1.125rem] font-bold tracking-[-0.03em] ${
          lightText ? "text-white" : "text-navy"
        }`}
      >
        PackSure{" "}
        <span className={lightText ? "text-[#19cbd8]" : "text-electric"}>
          AI
        </span>
      </span>
    </span>
  );
}
