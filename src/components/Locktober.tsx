import { useEffect, useState } from "react";
import posthog from "posthog-js";
import { CAGECHECKS_DAY, CAGECHECKS_FREEZE, CAGECHECKS_INTRO, GAME_RULES_URL, PRIVACY_URL, PUBLIC_STREAK_COUNT_URL, TELEGRAM_BOT_URL } from "../constants";
import { Button } from "./Button";
import { Fold } from "./Fold";

/** Sizes the invisible card that holds the place of the count while it loads. */
const PLACEHOLDER_COUNT = 112;
const COUNT_TIMEOUT_MS = 4000;

function Padlock() {
  return (
    <svg viewBox="0 0 16 18" fill="currentColor" className="block h-auto w-full">
      <path d="M3 7V5a5 5 0 0 1 10 0v2h1.5v11h-13V7zm2.3 0h5.4V5a2.7 2.7 0 0 0-5.4 0z" />
    </svg>
  );
}

function trackStart() {
  if (import.meta.env.VITE_PUBLIC_POSTHOG_KEY) {
    posthog.capture("locktober_cta_click", { source: "kinkverse_landing_section" });
  }
}

export function Locktober() {
  // undefined while the count loads, null when there is none to show.
  const [total, setTotal] = useState<number | null>();

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), COUNT_TIMEOUT_MS);
    void fetch(PUBLIC_STREAK_COUNT_URL, { signal: controller.signal, credentials: "omit" })
      .then(async (response) => {
        const count: unknown = response.ok && response.status !== 204 ? await response.json() : null;
        setTotal(typeof count === "number" && Number.isSafeInteger(count) && count > 0 ? count : null);
      })
      .catch(() => setTotal(null))
      .finally(() => clearTimeout(timeout));
    return () => controller.abort();
  }, []);

  return (
    <section
      id="locktober"
      aria-labelledby="locktober-heading"
      className="scroll-mt-44 border-y-[1.5px] border-kv-border bg-kv-bg-deep px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_minmax(0,25rem)] lg:gap-14">
          <div className="self-start">
            <h2 id="locktober-heading" className="font-head kv-caps mb-5 text-5xl leading-[0.95] text-kv-lavender sm:text-7xl">
              stay locked<br />together<br />in 2027.
            </h2>
            <p className="mb-3 text-pretty text-lg leading-relaxed text-kv-lavender/90 sm:text-xl">
              {CAGECHECKS_INTRO}
            </p>
            <p className="mb-6 text-pretty text-lg leading-relaxed text-kv-lavender/90 sm:text-xl">
              <strong className="text-kv-lavender">{CAGECHECKS_DAY}&nbsp;🔥.</strong>{" "}
              {CAGECHECKS_FREEZE}&nbsp;🥶.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={TELEGRAM_BOT_URL} onClick={trackStart}>start in Telegram</Button>
              <Button href={GAME_RULES_URL} variant="secondary" external={false}>read the rules</Button>
            </div>

          </div>
          <div className="space-y-6">
            <div className="space-y-2.5 lg:space-y-3">
              <h3 className="flex items-center gap-2 font-mono text-[10px] leading-none tracking-[0.04em] text-[#c48dd9] lg:gap-3 lg:text-[15px]">
                <span aria-hidden="true" className="h-px w-4 bg-[#f2d3fa] lg:w-6" />stats
              </h3>
              <div className="flex flex-wrap items-start gap-2 lg:gap-2.5">
                <span className="verified-streak-example stats-preview-tag stats-preview-tag--inactive kv-caps" aria-label="Dick size: 19 cm"><span className="font-sans" aria-hidden="true">🍆</span> 19 cm</span>
                <span className="verified-streak-example stats-preview-tag stats-preview-tag--inactive kv-caps" aria-label="Cage size: 6 cm"><span className="font-sans" aria-hidden="true">🔒</span> 6 cm</span>
                <figure className="w-min space-y-1.5 lg:space-y-2">
                  <span className="verified-streak-example stats-preview-tag kv-caps" aria-describedby="streak-preview-caption"><span className="font-sans" aria-hidden="true">🔒</span> 12 days ✓</span>
                  <figcaption id="streak-preview-caption" className="text-xs leading-snug text-kv-lavender/85 lg:text-[13px]">your streak, verified on your Kinkverse profile</figcaption>
                </figure>
              </div>
            </div>
            {total === null && (
              <img src="/sticker-cage.png" alt="" width={150} height={178} loading="lazy" className="ml-auto h-auto w-20 sm:w-24 lg:w-40" />
            )}
            {total !== null && (
              <div className={total === undefined ? "invisible" : undefined}>
                <img src="/sticker-cage.png" alt="" width={150} height={178} loading="lazy" className="ml-auto mb-2 h-auto w-20 sm:w-24" />
                <div className="panel p-4" data-testid={total === undefined ? undefined : "public-streak-count"}>
                  <p className="flex items-center gap-3 text-kv-lavender">
                    <strong className="font-head text-[58px] leading-none">{total ?? PLACEHOLDER_COUNT}</strong>
                    <span className="leading-tight">locked<br />together</span>
                  </p>
                  <div aria-hidden="true" className="mt-3.5 grid grid-cols-[repeat(auto-fill,minmax(15px,1fr))] gap-x-1 gap-y-[5px] text-kv-lock">
                    {Array.from({ length: total ?? PLACEHOLDER_COUNT }, (_, index) => <Padlock key={index} />)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 border-t-[1.5px] border-kv-border sm:mt-10">
          <Fold title="who sees your photos">
            <p>showing your face in the selfie is optional. assigned reviewers see your photos separately, with your previous cage photo when available. authorized moderators can see the evidence when needed. remove the cage whenever you need to for health, safety or hygiene.</p>
            <p>you can stop at any time using /stop in Telegram. see the <a href={PRIVACY_URL} className="focus-ring text-kv-purple-bright underline underline-offset-2">privacy policy</a>.</p>
          </Fold>
          <Fold title="what you need">
            <p>you must be 18 or older and have Telegram and a Kinkverse account. your first 14 checks are free. after that, you need Kinkverse+ to continue.</p>
          </Fold>
        </div>
      </div>
    </section>
  );
}
