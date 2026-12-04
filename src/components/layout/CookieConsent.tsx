"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import clsx from "clsx";

const KEY = "dm-cookie-consent";
const OPEN_EVENT = "dm:cookie-settings";

export type Consent = { necessary: true; analytics: boolean; embeds: boolean; savedAt: string };

/** Reads the visitor's saved choice. Storage can be blocked, so every access is guarded. */
export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

function saveConsent(c: Omit<Consent, "necessary" | "savedAt">) {
  const value: Consent = { necessary: true, ...c, savedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* private mode — the choice simply isn't remembered */
  }
  window.dispatchEvent(new CustomEvent("dm:cookie-consent", { detail: value }));
}

/** Footer link that reopens the cookie toast. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}

function Toggle({ label, body, checked, disabled, onChange }: { label: string; body: string; checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <label htmlFor={id} className="flex flex-col gap-0.5">
        <span className="font-sans text-sm leading-5 font-semibold">{label}</span>
        <span className="font-sans text-xs leading-4 text-black/55">{body}</span>
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={clsx(
          "relative mt-0.5 h-6 w-10 shrink-0 rounded-full transition-colors duration-300 disabled:opacity-60",
          checked ? "bg-brand" : "bg-black/20",
        )}
      >
        <span className={clsx("absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform duration-300", checked && "translate-x-4")} />
      </button>
    </div>
  );
}

/**
 * Small toast in the corner asking for cookie consent. The site itself only
 * needs essential storage; analytics and embedded content (Google Maps,
 * YouTube) stay off until the visitor opts in.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [embeds, setEmbeds] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    // Wait a beat so the toast doesn't fight the page intro.
    const t = saved ? undefined : window.setTimeout(() => setOpen(true), 1200);
    const reopen = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setEmbeds(c?.embeds ?? false);
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  const close = (c: { analytics: boolean; embeds: boolean }) => {
    saveConsent(c);
    setOpen(false);
    setCustom(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-[70] max-w-[400px] animate-[toast-in_0.6s_var(--ease-out-expo)_both] rounded-2xl bg-white p-5 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.25)] sm:right-auto sm:bottom-6 sm:left-6"
    >
      <p id="cookie-title" className="font-display text-lg leading-6 font-normal">
        Cookies, briefly.
      </p>
      <p className="mt-1.5 font-sans text-sm leading-5 font-light text-black/70">
        We use essential cookies to run this site. With your consent, we&apos;ll also load maps and videos, and measure visits.{" "}
        <Link href="/cookie-policy" className="font-medium text-ink underline underline-offset-2 hover:text-brand">
          View details
        </Link>
      </p>

      {custom && (
        <div className="mt-3 divide-y divide-black/8 border-y border-black/8">
          <Toggle label="Essential" body="Needed for the site to work. Always on." checked disabled />
          <Toggle label="Embedded content" body="Google Maps and YouTube, which set their own cookies." checked={embeds} onChange={setEmbeds} />
          <Toggle label="Analytics" body="Anonymous visit counts, if analytics is added." checked={analytics} onChange={setAnalytics} />
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {custom ? (
          <button type="button" onClick={() => close({ analytics, embeds })} className="rounded-full bg-ink px-4 py-2 font-sans text-sm font-bold text-white transition-colors hover:bg-ink/85">
            Save choices
          </button>
        ) : (
          <>
            <button type="button" onClick={() => close({ analytics: true, embeds: true })} className="rounded-full bg-ink px-4 py-2 font-sans text-sm font-bold text-white transition-colors hover:bg-ink/85">
              Accept
            </button>
            <button type="button" onClick={() => close({ analytics: false, embeds: false })} className="rounded-full border border-black/15 px-4 py-2 font-sans text-sm font-bold transition-colors hover:border-ink">
              Reject
            </button>
            <button type="button" onClick={() => setCustom(true)} className="rounded-full px-3 py-2 font-sans text-sm font-bold underline-offset-4 hover:underline">
              Customise
            </button>
          </>
        )}
      </div>
    </div>
  );
}
