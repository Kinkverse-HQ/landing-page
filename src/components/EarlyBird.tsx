import { earlyBirdStage, PLUS_TERMS_URL } from "../constants";
import { Section } from "./Section";

/** The Kinkverse+ early-bird year. It removes itself after its last day. */
export function EarlyBird() {
  const stage = earlyBirdStage();
  if (!stage) return null;

  return (
    <Section id="early-bird" ariaLabelledBy="early-bird-heading" className="pt-0 sm:pt-0">
      <div className="panel p-5 sm:p-6">
        <h2
          id="early-bird-heading"
          className="font-head kv-caps mb-2 text-2xl text-kv-lavender sm:text-3xl"
        >
          early-bird year until {stage.until}
        </h2>
        <p className="text-sm leading-relaxed text-kv-lavender/85 sm:text-base">
          {stage.until} is the last day for the Kinkverse+ early-bird year:{" "}
          {stage.price} for twelve months, instead of €12 a month.{" "}
          <a
            href={PLUS_TERMS_URL}
            className="focus-ring text-kv-purple-bright underline underline-offset-2 hover:text-kv-lavender"
          >
            terms of sale
          </a>
        </p>
      </div>
    </Section>
  );
}
