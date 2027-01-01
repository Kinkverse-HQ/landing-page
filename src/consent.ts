// Analytics only after the visitor agrees. Before that, posthog-js is not
// started: no cookie, no request, and no recording. The home page and the legal
// pages share this file (dist/consent.js).

const KEY = import.meta.env.VITE_PUBLIC_POSTHOG_KEY;
const HOST = import.meta.env.VITE_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com";

const STORE = "kv-analytics-consent";
// Ask again after six months.
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

const TEXT = {
  en: {
    label: "Analytics choice",
    body: "May we measure how this site is used? If you agree, PostHog counts your visit and records how you use the page. It stays off until you agree.",
    accept: "Accept",
    refuse: "No thanks",
    privacy: "Privacy policy",
    privacyUrl: "/legal/en/kinkverse-privacy/",
  },
  fr: {
    label: "Choix des statistiques",
    body: "Pouvons-nous mesurer l’usage de ce site ? Si vous acceptez, PostHog compte votre visite et enregistre votre usage de la page. Il reste inactif sans votre accord.",
    accept: "Accepter",
    refuse: "Non merci",
    privacy: "Politique de confidentialité",
    privacyUrl: "/legal/fr/kinkverse-confidentialite/",
  },
};

const STYLE = `
.kv-consent{position:fixed;left:0;right:0;bottom:0;z-index:100;background:#190f28;color:#f5f2f7;border-top:1.5px solid #9b00ff;padding:12px 16px calc(12px + env(safe-area-inset-bottom));font:14px/1.45 "IBM Plex Sans","Inter",system-ui,sans-serif}
.kv-consent>div{max-width:72rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:10px 24px}
.kv-consent p{flex:1 1 20rem;margin:0}
.kv-consent a{color:#dd9df2;text-decoration:underline}
.kv-consent span{display:flex;gap:10px;flex:1 1 16rem;max-width:24rem}
.kv-consent button{flex:1 1 0;min-height:44px;background:transparent;color:#f5f2f7;border:1.5px solid #9b00ff;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer}
.kv-consent button:hover{background:#9b00ff}
.kv-consent button:focus-visible,.kv-consent a:focus-visible{outline:2px solid #dd9df2;outline-offset:2px}
@media print{.kv-consent{display:none}}
`;

function readChoice(): "yes" | "no" | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) ?? "null");
    return saved && Date.now() - saved.at < MAX_AGE_MS ? saved.choice : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: "yes" | "no") {
  try {
    localStorage.setItem(STORE, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Without storage, the page asks again next time.
  }
}

let started: Promise<typeof import("posthog-js").default> | undefined;

function startAnalytics(key: string) {
  started ??= import("posthog-js").then(({ default: posthog }) => {
    posthog.init(key, {
      api_host: HOST,
      // api_host is a reverse proxy; toolbar/app links must still point at PostHog itself
      ui_host: "https://eu.posthog.com",
      defaults: "2026-01-30",
    });
    return posthog;
  });
  // A visitor can refuse and then accept again.
  void started.then((posthog) => {
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing({ captureEventName: false });
  });
}

function stopAnalytics() {
  void started?.then((posthog) => {
    posthog.opt_out_capturing();
    posthog.stopSessionRecording();
  });
}

let banner: HTMLElement | undefined;

function closeBanner() {
  banner?.remove();
  banner = undefined;
  document.body.style.paddingBottom = "";
}

function openBanner(key: string) {
  if (banner) return;
  const text = TEXT[document.documentElement.lang === "fr" ? "fr" : "en"];

  banner = document.createElement("section");
  banner.className = "kv-consent";
  banner.setAttribute("aria-label", text.label);
  const box = document.createElement("div");
  const body = document.createElement("p");
  const link = document.createElement("a");
  link.href = text.privacyUrl;
  link.textContent = text.privacy;
  body.append(`${text.body} `, link);

  // The two answers look the same: refusing is as easy as accepting.
  const buttons = document.createElement("span");
  for (const choice of ["yes", "no"] as const) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice === "yes" ? text.accept : text.refuse;
    button.addEventListener("click", () => {
      saveChoice(choice);
      closeBanner();
      if (choice === "yes") startAnalytics(key);
      else stopAnalytics();
    });
    buttons.append(button);
  }

  box.append(body, buttons);
  banner.append(box);
  document.body.append(banner);
  // Room under the page, so that the banner does not hide the footer.
  document.body.style.paddingBottom = `${banner.offsetHeight}px`;
}

if (KEY) {
  const style = document.createElement("style");
  style.textContent = STYLE;
  document.head.append(style);

  // "analytics choice" in a footer opens the question again.
  document.addEventListener("click", (event) => {
    if ((event.target as Element).closest?.("[data-consent-settings]")) openBanner(KEY);
  });

  const choice = readChoice();
  if (choice === "yes") startAnalytics(KEY);
  else if (choice === null) openBanner(KEY);
}
