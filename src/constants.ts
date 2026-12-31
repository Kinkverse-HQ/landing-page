/** Primary app URL — change here to update all CTAs */
export const APP_URL = "https://app.kinkverse.org";

/** Legal documents are built from content/legal/ (see scripts/build-legal.mjs). */
export const PRIVACY_URL = "/legal/en/kinkverse-privacy";
export const TERMS_URL = "/legal/en/kinkverse-terms";
export const LEGAL_URL = "/legal/";
export const GAME_RULES_URL = "/legal/en/ongoing-game-rules/";
export const CONTACT_EMAIL = "hello@kinkverse.org";

/**
 * community.kinkverse.org, built from apps/community in the kinkverse repo
 * (Kinkverse-HQ/kinkverse#619). Until that site is deployed these links 404.
 */
export const COMMUNITY_URL = "https://community.kinkverse.org/";
export const COMMUNITY_LINKS = {
  why: `${COMMUNITY_URL}blog/why-were-opening-kinkverse/`,
  blog: `${COMMUNITY_URL}blog/`,
  people: `${COMMUNITY_URL}people/`,
  contribute: `${COMMUNITY_URL}contribute/`,
} as const;
export const BLUESKY_URL = "https://bsky.app/profile/kinkverse.org";
export const INSTAGRAM_URL = "https://www.instagram.com/kinkverse.app/";

/** The landing campaign keeps its own Telegram acquisition source. */
export const TELEGRAM_BOT_URL = "https://t.me/kinkverseappbot?start=locktober_kv";
export const NEW_YEAR_CAMPAIGN_END = Date.parse("2027-01-16T00:00:00+01:00");
export const PUBLIC_STREAK_COUNT_URL = `${APP_URL}/api/public/streak-count?surface=landing`;

export const CAGECHECKS_INTRO = "get locked. we send you two cage checks a day on Telegram. answer with two photos, and other players confirm you're locked.";
export const CAGECHECKS_DAY = "one confirmed check is enough for the day";
export const CAGECHECKS_FREEZE = "on the days you can't check in, a Freeze saves your streak";
