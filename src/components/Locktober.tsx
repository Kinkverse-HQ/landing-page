import { useEffect, useState } from "react";
import posthog from "posthog-js";
import { GAME_RULES_URL, PRIVACY_URL, PUBLIC_STREAK_COUNT_URL, TELEGRAM_BOT_URL } from "../constants";
import { Button } from "./Button";
import { Fold } from "./Fold";

const FACTS = [
  ["2", "checks a day, two photos each"],
  ["2", "players have to say yes"],
  ["2", "misses in a row break your streak"],
] as const;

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
        setTotal(typeof count === "number" && Number.isSafeInteger(count) && count >= 50 ? count : null);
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
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_minmax(0,25rem)] lg:gap-14">
          <div className="self-start">
            <h2 id="locktober-heading" className="font-head kv-caps mb-5 text-5xl leading-[0.95] text-kv-lavender sm:text-7xl">
              stay locked<br />together<br />in 2027.
            </h2>
            <p className="mb-6 max-w-xl text-lg leading-relaxed text-kv-lavender/90 sm:text-xl">
              two cage checks a day, judged by the other players. start any day, stop any day.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={TELEGRAM_BOT_URL} onClick={trackStart}>start in Telegram</Button>
              <Button href={GAME_RULES_URL} variant="secondary" external={false}>read the rules</Button>
            </div>
          </div>
          <div>
            <img src="/sticker-cage.png" alt="" width={150} height={178} loading="lazy" className="ml-auto mb-2 h-auto w-20 sm:w-24" />
            {total !== null && (
              <div className={`panel p-4 ${total === undefined ? "invisible" : ""}`} data-testid={total === undefined ? undefined : "public-streak-count"}>
                <p className="flex items-center gap-3 text-kv-lavender">
                  <strong className="font-head text-[58px] leading-none">{total ?? PLACEHOLDER_COUNT}</strong>
                  <span className="leading-tight">locked<br />together</span>
                </p>
                <div aria-hidden="true" className="mt-3.5 grid grid-cols-[repeat(auto-fill,minmax(15px,1fr))] gap-x-1 gap-y-[5px] text-kv-lock">
                  {Array.from({ length: total ?? PLACEHOLDER_COUNT }, (_, index) => <Padlock key={index} />)}
                </div>
              </div>
            )}
          </div>
        </div>

        <ul className="my-9 grid grid-cols-2 gap-px border-[1.5px] border-kv-border bg-kv-border sm:grid-cols-4">
          {FACTS.map(([value, label]) => (
            <li key={label} className="bg-kv-bg-deep px-4 py-4 text-balance">
              <span className="font-head block text-4xl text-kv-lavender">{value}</span>
              <span className="text-sm text-kv-lavender/85">{label}</span>
            </li>
          ))}
          <li className="flex flex-col items-start justify-center gap-2 bg-kv-bg-deep px-4 py-4">
            <span className="verified-streak-example">
              <span className="font-sans" aria-hidden="true">🔒</span>
              <span className="kv-caps tracking-[0.04em]">12 days ✓</span>
            </span>
            <span className="text-sm text-kv-lavender/85">verified on your profile</span>
          </li>
        </ul>

        <h3 className="font-head kv-caps mb-2 text-2xl text-kv-lavender sm:text-3xl">how it works</h3>
        <div className="border-t-[1.5px] border-kv-border">
          <Fold title="checks and reviews">
            <p>choose two times of day. you have two hours to send two photos for each check. other players review your check, then you review three of theirs.</p>
          </Fold>
          <Fold title="your streak">
            <p>your first accepted check starts your streak. a single miss costs nothing. two in a row use an available Freeze or end your streak. choose whether your streak shows on your Kinkverse profile.</p>
          </Fold>
          <Fold title="your photos stay private">
            <p>assigned reviewers see your photos separately, with your previous cage photo when available. authorized moderators can see the evidence when needed. showing your face is optional. remove the cage whenever you need to for health, safety or hygiene.</p>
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
