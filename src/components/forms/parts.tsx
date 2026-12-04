"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

export const input =
  "w-full rounded-lg border border-black/15 bg-white px-4 font-sans text-base leading-6 font-light text-black placeholder:text-black/40 transition-colors outline-none hover:border-black/30 focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function Field({ label, id, children, className, optional }: { label: string; id: string; children: ReactNode; className?: string; optional?: boolean }) {
  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="font-sans text-sm leading-5 font-medium">
        {label}
        {optional && <span className="font-normal text-black/45"> (optional)</span>}
      </label>
      {children}
    </div>
  );
}

export function Select({ id, name, placeholder, options, required = true }: { id: string; name: string; placeholder: string; options: readonly string[]; required?: boolean }) {
  return (
    <div className="relative">
      <select id={id} name={name} required={required} defaultValue="" className={clsx(input, "h-14 appearance-none pr-12 invalid:text-black/40")}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-black">
            {o}
          </option>
        ))}
      </select>
      <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2">
        <path d="M5 7.5L10 12.5L15 7.5" stroke="#191818" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Required consent checkbox linking to the Terms and Privacy pages, plus the privacy notice line from the audit. */
export function Consent({ id }: { id: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-start gap-3 font-sans text-sm leading-5 text-black/75">
        <input id={id} name="consent" type="checkbox" required className="mt-0.5 size-[18px] shrink-0 accent-brand" />
        <span>
          I agree to the{" "}
          <Link href="/terms" className="font-medium text-ink underline underline-offset-2 hover:text-brand">
            Terms of Use
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="font-medium text-ink underline underline-offset-2 hover:text-brand">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <p className="pl-[30px] font-sans text-xs leading-4 text-black/50">We use these details only to answer your request.</p>
    </div>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="submit"
      className="group inline-flex items-center gap-2 rounded-3xl bg-black py-3 pr-3 pl-5 font-sans text-base leading-6 font-bold text-white transition-[background-color,scale] duration-300 hover:bg-ink/85 active:scale-[0.97]"
    >
      {children}
      <span className="flex rounded-xl bg-white p-1 text-ink transition-transform duration-300 group-hover:translate-x-0.5">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}

/**
 * Wraps a form and its success card. Submitting flips the card over to reveal
 * the confirmation on the back face; "Start over" flips it back.
 */
export function FlipCard({ flipped, front, back }: { flipped: boolean; front: ReactNode; back: ReactNode }) {
  const backRef = useRef<HTMLDivElement>(null);

  // Move focus to the success message so screen readers announce it.
  useEffect(() => {
    if (flipped) backRef.current?.focus({ preventScroll: true });
  }, [flipped]);

  return (
    <div className="flip-card" data-flipped={flipped}>
      <div className="flip-inner">
        <div className="flip-front" aria-hidden={flipped} inert={flipped}>
          {front}
        </div>
        <div ref={backRef} tabIndex={-1} className="flip-back outline-none" aria-hidden={!flipped} inert={!flipped} role="status">
          {back}
        </div>
      </div>
    </div>
  );
}

/** The confirmation face: tick, heading, message and actions. */
export function SuccessCard({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 rounded-2xl bg-[#080e16] px-8 py-14 text-center text-white">
      <span className="flex size-16 items-center justify-center rounded-full bg-brand">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="m5 12.5 4.5 4.5L19 7.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <p className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] leading-tight font-normal">{title}</p>
      <p className="max-w-[440px] font-sans text-base leading-6 font-light text-white/75">{body}</p>
      {children && <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
