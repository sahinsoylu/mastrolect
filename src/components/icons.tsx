import type { ReactNode, SVGProps } from "react";
import { LOGO } from "../data/config";

export type PartIconName =
  | "electrode"
  | "chip"
  | "battery"
  | "signal"
  | "shield"
  | "band";

const paths: Record<PartIconName, ReactNode> = {
  electrode: (
    <>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M19 5l1.5-1.5M5 19l-1.5 1.5" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
    </>
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3" />
    </>
  ),
  battery: (
    <>
      <rect x="3" y="8" width="15" height="9" rx="2" />
      <path d="M21 11.5v2" />
      <path d="M9 11l-1.5 2.5h3L9 16" />
    </>
  ),
  signal: (
    <>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <path d="M7 15a4.5 4.5 0 0 1 10 0" />
      <circle cx="12" cy="17.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.2-2.8 7.6-7 9-4.2-1.4-7-4.8-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  band: (
    <>
      <path d="M5 14a7 7 0 0 1 14 0" />
      <path d="M5 14v3a2 2 0 0 0 2 2 2 2 0 0 0 2-2v-2" />
      <path d="M19 14v3a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-2" />
    </>
  ),
};

export function PartIcon({
  name,
  ...props
}: { name: PartIconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  // LOGO.path doluysa kendi logo görselini, boşsa yerleşik motifi gösterir.
  if (LOGO.path) {
    return (
      <img
        src={LOGO.path}
        alt="Mastrolect"
        className={className}
        style={{ objectFit: "contain" }}
      />
    );
  }
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mastroLogo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2f6bf6" />
          <stop offset="55%" stopColor="#5b6bf2" />
          <stop offset="100%" stopColor="#7b86f5" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="9"
        fill="#0e1e45"
        stroke="url(#mastroLogo)"
        strokeWidth="1.5"
      />
      {/* waveform mark */}
      <path
        d="M7 12l4 8 2-5 2 5 4-8"
        fill="none"
        stroke="url(#mastroLogo)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="9" r="1.6" fill="#dce6fb" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RotateIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
