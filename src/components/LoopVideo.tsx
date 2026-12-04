"use client";

import { useEffect, useRef } from "react";

/**
 * Muted looping clip that only plays while on screen, and never autoplays for
 * people who ask for reduced motion (they see the poster frame instead).
 */
export function LoopVideo({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />
  );
}
