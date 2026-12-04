"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Animates the leading number of a value like "14 days", "100%" or "0 W"
 * when it scrolls into view. Zero values count down from 100, matching the
 * homepage stats. Values without a leading number ("5–7", "24/7") render as-is.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = /^(\d{1,3}(?:,\d{3})+|\d+)(?![\d–/])(.*)$/.exec(value);
  const fmt = (n: number) => (match?.[1].includes(",") ? n.toLocaleString("en-US") : String(n));

  useGSAP(
    () => {
      if (!match) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        const el = ref.current;
        if (!el) return;
        const to = Number(match[1].replace(/,/g, ""));
        const suffix = match[2];
        const state = { v: to === 0 ? 100 : 0 };
        el.textContent = `${fmt(state.v)}${suffix}`;
        gsap.to(state, {
          v: to,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = `${fmt(Math.round(state.v))}${suffix}`;
          },
        });
        return () => {
          el.textContent = value;
        };
      });
    },
    { scope: ref, dependencies: [value] },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
