"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const CONSENT_KEY = "shacoolease_cookie_consent_v1";
const CONSENT_EVENT = "shacoolease-consent-change";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getNeedsBannerSnapshot(): boolean {
  try {
    return !localStorage.getItem(CONSENT_KEY);
  } catch {
    return false;
  }
}

export function CookieBanner() {
  const open = useSyncExternalStore(subscribeConsent, getNeedsBannerSnapshot, () => false);

  const choose = (choice: "essential" | "accepted") => {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, timestamp: Date.now() }));
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // ignore
    }
  };

  if (!open) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-3 right-3 left-3 z-[70] mx-auto max-w-md border border-gunmetal bg-carbon/95 p-3.5 backdrop-blur-md sm:left-auto sm:right-5 sm:bottom-5 sm:p-4"
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="tech-label text-[10px] text-silver">COOKIE PREFERENCES</span>
          <Link
            href="/cookie-policy"
            className="tech-label text-[10px] text-steel underline hover:text-brand-cyan"
          >
            Policy
          </Link>
        </div>
        <p className="text-[11px] leading-snug text-silver/85">
          Strictly essential storage only unless you accept optional preferences.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="border border-gunmetal px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-silver transition-colors hover:border-silver hover:text-brand-cyan"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="border border-ice bg-ice px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-pure transition-colors hover:bg-transparent hover:text-brand-cyan"
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
