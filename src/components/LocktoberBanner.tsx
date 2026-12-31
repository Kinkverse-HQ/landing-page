import { useState } from "react";
import posthog from "posthog-js";
import { CAGECHECKS_DAY, CAGECHECKS_FREEZE, CAGECHECKS_INTRO, TELEGRAM_BOT_URL } from "../constants";

const DISMISS_KEY = "new-year-2027-dismissed";

function readDismissed() {
  try {
    return localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export function LocktoberBanner() {
  const [dismissed, setDismissed] = useState(readDismissed);
  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Closing still works if browser preferences prevent storage.
    }
  };

  return (
    <div className="relative bg-kv-season-red text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-10 py-2 text-center sm:px-12">
        <p className="text-sm font-semibold sm:text-base">
          {CAGECHECKS_INTRO} <strong>{CAGECHECKS_DAY}&nbsp;🔥.</strong> {CAGECHECKS_FREEZE}&nbsp;🥶.
        </p>
        <a
          href={TELEGRAM_BOT_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            if (import.meta.env.VITE_PUBLIC_POSTHOG_KEY) {
              posthog.capture("locktober_banner_click", { source: "kinkverse_landing" });
            }
          }}
          className="border-[1.5px] border-white px-3 py-1 text-xs font-semibold transition-colors hover:bg-white hover:text-kv-season-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
        >
          start in Telegram
        </a>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss the New Year announcement"
        className="absolute top-1/2 right-1 flex size-9 -translate-y-1/2 items-center justify-center text-lg leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-3"
      >
        ×
      </button>
    </div>
  );
}
