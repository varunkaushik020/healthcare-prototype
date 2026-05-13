import { useEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "./useReducedMotion";

/** Returns multipliers 0..1 for layering based on scroll position within container */
export function useParallaxLayers(): {
  wrapRef: RefObject<HTMLElement>;
  offsets: { bg: number; mid: number; fg: number };
} {
  const wrapRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [offsets, setOffsets] = useState({ bg: 0, mid: 0, fg: 0 });

  useEffect(() => {
    if (reduced) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrapRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const progress = 1 - (rect.top + rect.height * 0.35) / (vh + rect.height * 0.35);
        const p = Math.max(0, Math.min(1, progress));
        setOffsets({
          bg: p * 28,
          mid: p * 42,
          fg: p * 18,
        });
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return { wrapRef, offsets: reduced ? { bg: 0, mid: 0, fg: 0 } : offsets };
}
