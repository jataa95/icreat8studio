"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const WORD = "ICREATE";

/**
 * The footer wordmark.
 *
 * Fit: measured at a known size and scaled so it spans the content column
 * exactly, gutter to gutter, at every width (vw sizing can't account for the
 * gutters or the font's side bearings).
 *
 * Motion: when it scrolls into view each letter rises out of its own mask, then
 * an ink fill sweeps across the whole word, left to right. A soft sheen follows
 * the pointer. Each letter is painted with a slice of one word-wide background,
 * so the fill and sheen run across the word as a whole, not letter by letter.
 */
export function FooterWord() {
  const wrap = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const el = word.current;
    if (!box || !el) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>(".fw__l"));

    const fit = () => {
      el.style.fontSize = "100px";
      const natural = el.scrollWidth;
      const target = box.clientWidth;
      if (!natural || !target) return;
      el.style.fontSize = `${(100 * target) / natural}px`;
      const left = el.getBoundingClientRect().left;
      el.style.setProperty("--ww", `${el.scrollWidth}px`);
      for (const l of letters) l.style.setProperty("--lx", `${l.getBoundingClientRect().left - left}px`);
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(box);

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          box.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(box);

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const leave = () => el.style.setProperty("--mx", "-999px");
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);

    return () => {
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={wrap} className="fw" aria-hidden="true">
      <p ref={word} className="fw__word">
        {WORD.split("").map((c, i) => (
          <span key={i} className="fw__m">
            <span className="fw__l" style={{ "--i": i } as CSSProperties}>
              {c}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
}
