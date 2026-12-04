"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const MIN_MS = 1600;
const MAX_MS = 4500;
const STAGES = ["Brief", "Mockup", "Sample", "Production", "Ship"];

type Phase = "loading" | "complete" | "leaving" | "done";

/**
 * Intro: a running stitch sews across the screen while the production stages tick
 * by and a piece counter climbs. At 100% the screen unzips down the middle. An
 * inline script in <head> adds `html.preloading` once per session (skipped for
 * reduced motion), so without JS nothing ever hides the page.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const loaded = useRef(false);
  const skip = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("preloading")) {
      const t = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(t);
    }
    const onLoad = () => (loaded.current = true);
    if (document.readyState === "complete") loaded.current = true;
    else window.addEventListener("load", onLoad, { once: true });

    const timers: ReturnType<typeof setTimeout>[] = [];
    const start = performance.now();
    let raf = 0;
    let shown = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      setProgress(1);
      setPhase("complete");
      timers.push(setTimeout(() => setPhase("leaving"), 450));
      timers.push(
        setTimeout(() => {
          html.classList.remove("preloading");
          try {
            sessionStorage.setItem("icreate-intro", "1");
          } catch {}
        }, 700),
      );
      timers.push(setTimeout(() => setPhase("done"), 1700));
    };
    skip.current = finish;

    const step = (now: number) => {
      const t = now - start;
      const ready = (loaded.current && t > MIN_MS) || t > MAX_MS;
      const target = ready ? 1 : Math.min(0.9, (t / MIN_MS) * 0.9);
      shown += (target - shown) * (ready ? 0.16 : 0.08);
      if (ready && shown > 0.996) shown = 1;
      setProgress(shown);
      if (shown < 1) raf = requestAnimationFrame(step);
      else finish();
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (phase === "done") return null;

  const stage = Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length));
  const pcs = Math.round(progress * 100);

  return (
    <div className={`preloader is-${phase}`} style={{ "--p": progress } as CSSProperties}>
      <div className="preloader__half preloader__half--l" />
      <div className="preloader__half preloader__half--r" />
      <div className="preloader__zip" aria-hidden="true" />

      <div className="preloader__inner" aria-hidden="true">
        <p className="preloader__top">
          <span>iCreate Studios</span>
          <span>Ojuelegba, Lagos</span>
        </p>

        <div className="preloader__stage">
          {STAGES.map((s, i) => (
            <span key={s} className={i === stage ? "is-active" : i < stage ? "is-past" : ""}>
              {s}
            </span>
          ))}
        </div>

        <div className="preloader__stitch">
          <svg viewBox="0 0 1000 20" preserveAspectRatio="none">
            <line x1="0" y1="10" x2="1000" y2="10" />
          </svg>
          <span className="preloader__needle" />
        </div>

        <p className="preloader__foot">
          <span>Pcs</span>
          <strong>{String(pcs).padStart(3, "0")}</strong>
        </p>
      </div>

      <button type="button" className="preloader__skip" onClick={() => skip.current()}>
        Skip
      </button>
    </div>
  );
}
