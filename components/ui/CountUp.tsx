"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Shows the real `value` in the server HTML (so crawlers, link previews and
 * no-JS users never see 0), then counts up from 0 to `value` once, after
 * hydration, when the number scrolls into view. Reduced motion skips straight
 * to the final value.
 */
export default function CountUp({ value, duration = 1400 }: { value: number; duration?: number }) {
  // Seed state with the real value so SSR and the first client render match.
  const [n, setN] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const animate = () => {
      if (started.current) return;
      started.current = true;
      let startTs = 0;
      setN(0);
      const tick = (t: number) => {
        if (!startTs) startTs = t;
        const p = Math.min((t - startTs) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(eased * value));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          animate();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return <span ref={ref}>{n}</span>;
}
