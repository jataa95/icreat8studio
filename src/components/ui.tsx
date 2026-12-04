import type { ReactNode } from "react";
import { LOT_TOTAL } from "@/content/site";

/** The iCreate oval wordmark, drawn as SVG so it stays sharp and takes `currentColor`. */
export function Logo({ className = "" }: { className?: string }) {
  const star = "M0-11C1.2-2.4 2.4-1.2 11 0 2.4 1.2 1.2 2.4 0 11-1.2 2.4-2.4 1.2-11 0-2.4-1.2-1.2-2.4 0-11Z";
  return (
    <svg className={`logo ${className}`} viewBox="0 0 240 96" role="img" aria-label="iCreate Studios">
      <ellipse cx="120" cy="48" rx="112" ry="34" fill="none" stroke="currentColor" strokeWidth="7" />
      <path d={star} transform="translate(120 12) scale(1.15)" className="logo__star" />
      <path d={star} transform="translate(120 84) scale(1.15)" className="logo__star" />
      <text x="120" y="59" textAnchor="middle" className="logo__word">
        ICREATE
      </text>
    </svg>
  );
}

/**
 * Section marker, styled like a woven care label: lot number, section name and
 * a row of laundry symbols. Every section on the page is a "lot" on the docket.
 */
export function LotTag({ no, name, tone = "dark" }: { no: string; name: string; tone?: "dark" | "light" }) {
  return (
    <p className={`lot lot--${tone}`}>
      <span className="lot__no">
        Lot {no}
        <i>/{LOT_TOTAL}</i>
      </span>
      <span className="lot__name">{name}</span>
      <span className="lot__care" aria-hidden="true">
        <Care />
      </span>
    </p>
  );
}

/** Four tiny laundry-care glyphs: wash tub, triangle, iron, circle. */
function Care() {
  return (
    <svg viewBox="0 0 76 14" width="76" height="14">
      <path d="M1 3h14l-2 10H3z M4 6c1.5 1.4 3 1.4 4 0s2.5-1.4 4 0" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M28 2 35 13H21z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M42 12h13c0-4-2-7-6-7h-4l-3 7z M47 9h.01" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="69" cy="7.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Screen-print registration marks on the four corners of a frame. */
export function Reg() {
  return (
    <span className="reg" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export function Arrow({ dir = "right" }: { dir?: "right" | "up" | "down" | "ne" }) {
  const rot = { right: 0, down: 90, up: -90, ne: -45 }[dir];
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  );
}

export function Btn({
  href,
  children,
  variant = "solid",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "ink";
  external?: boolean;
}) {
  return (
    <a className={`btn btn--${variant}`} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className="btn__label">{children}</span>
      <span className="btn__icon">
        <Arrow dir={external ? "ne" : "right"} />
      </span>
    </a>
  );
}
