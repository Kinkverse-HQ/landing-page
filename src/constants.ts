/** Primary app URL — change here to update all CTAs */
export const APP_URL = "https://app.kinkverse.org";

/** Legal documents are built from content/legal/ (see scripts/build-legal.mjs). */
export const PRIVACY_URL = "/legal/en/kinkverse-privacy";
export const TERMS_URL = "/legal/en/kinkverse-terms";
export const LEGAL_URL = "/legal/";
export const LOCKTOBER_RULES_URL = "/legal/en/locktober-2026-rules/";
export const PLUS_TERMS_URL = "/legal/en/kinkverse-plus-terms/";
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

/**
 * The Kinkverse+ early-bird year (owner, 16 October 2026): €42 through January 15th, 2027.
 * The offer closes at 00:00 UTC the next day (Kinkverse+ terms, section 3).
 */
const EARLY_BIRD = { price: "€42", until: "January 15th", closes: new Date(Date.UTC(2027, 0, 16)) } as const;

/** The offer while its price and last day are still true statements, or null after. */
export function earlyBirdStage(now: Date = new Date()) {
  return now < EARLY_BIRD.closes ? EARLY_BIRD : null;
}
