"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { lots, process } from "@/content/site";
import { LotTag } from "./ui";

/**
 * Six stops from brief to shipment. A running stitch down the left sews itself in
 * as you scroll, and each stop lights up as the needle passes it.
 */
export function Process() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".step"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mark = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (mark - r.top) / r.height));
      el.style.setProperty("--sew", p.toFixed(4));
      for (const it of items) {
        const ir = it.getBoundingClientRect();
        it.classList.toggle("is-on", ir.top < mark);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="process section" id="process" aria-labelledby="process-title">
      <div className="process__grid">
        <div className="process__aside">
          <LotTag {...lots.process} />
          <h2 id="process-title" className="h2">
            Six stops. <em>One</em> studio.
          </h2>
          <p className="section__lede">
            You always know where your order is and what happens next. No middlemen, no disappearing factory, one team from the
            first message to the last box.
          </p>
        </div>

        <ol ref={list} className="steps" style={{ "--sew": 0 } as CSSProperties}>
          <span className="steps__thread" aria-hidden="true" />
          {process.map((s) => (
            <li key={s.no} className="step">
              <span className="step__dot" aria-hidden="true" />
              <p className="step__no">{s.no}</p>
              <div>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__body">{s.body}</p>
                <p className="step__get">
                  <span>You get</span> {s.get}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
