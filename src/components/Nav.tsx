"use client";

import { useEffect, useState } from "react";
import { nav, site, waLink } from "@/content/site";
import { Logo, Arrow, WhatsAppIcon } from "./ui";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <a className="nav__logo" href="#top" aria-label="iCreate Studios, back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav className="nav__links" aria-label="Primary">
          {nav.map((l, i) => (
            <a key={l.href} href={l.href}>
              <sup>0{i + 1}</sup>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="nav__cta" href="#start">
          Start a brand <Arrow />
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
      </header>

      <div id="menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Menu">
          {[...nav, { label: "Start a brand", href: "#start" }].map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${open ? 120 + i * 60 : 0}ms` }}>
              <sup>0{i + 1}</sup>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={waLink("Hi iCreate, I'd like to talk about producing my clothing brand.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> {site.phone}
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            @{site.handle}
          </a>
          <p>
            {site.address.line1}, {site.address.line2}
          </p>
        </div>
      </div>
    </>
  );
}
