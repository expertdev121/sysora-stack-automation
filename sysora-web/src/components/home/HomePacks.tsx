import Link from "next/link";

import { packCopy, packsSection } from "@/content/landing/home";
import { packs } from "@/content/landing/sales";

/**
 * The seven packs as one rail, not seven cards.
 *
 * Prices and rates come from `packs`, so this cannot drift from the
 * checkout. Every link is `billing=once`: the December homepage sells
 * one-time packs only, and a monthly toggle here would contradict the
 * 60-day expiry the rest of the page states.
 *
 * Seven columns collapse to stacked rows below 980px. The row keeps the
 * figures and the button on one line with the description beneath,
 * rather than seven tall cards that would bury the last pack.
 */
export function HomePacks({
  id = "packages",
  eyebrow = packsSection.eyebrow,
  showUnsure = true,
}: {
  /** The anchor the page CTA points at. Two pages call theirs "packs". */
  id?: string;
  eyebrow?: string;
  showUnsure?: boolean;
} = {}) {
  return (
    <section id={id} className="px-5 py-[clamp(72px,10vw,128px)]" aria-labelledby="h-packs">
      <div className="mx-auto max-w-[1160px]" id="calculator">
        <div className="flex max-w-[720px] flex-col gap-[18px]">
          <span className="font-jakarta text-[0.78rem] font-bold uppercase tracking-[0.14em] text-home-btn">
            {eyebrow}
          </span>
          <h2
            id="h-packs"
            className="font-jakarta text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-home-ink"
            style={{ textWrap: "balance" }}
          >
            {packsSection.heading}
          </h2>
        </div>

        <div
          role="list"
          className="mt-12 grid grid-cols-7 overflow-hidden rounded-[20px] border border-home-rule bg-home-paper to-980:grid-cols-1"
        >
          {packs.map((pack, i) => {
            const copy = packCopy[pack.hours];
            const local = copy?.local ?? false;
            const muted = local ? "text-home-on-forest-2" : "text-home-ink-3";

            return (
              <div
                key={pack.hours}
                role="listitem"
                className={
                  "flex min-w-0 flex-col gap-[10px] px-[18px] py-[26px] transition-colors duration-200 " +
                  "to-980:px-5 to-980:py-5 " +
                  (i === 0 ? "" : "border-l to-980:border-l-0 to-980:border-t ") +
                  (local
                    ? "border-home-forest-2 bg-home-forest text-home-on-forest "
                    : "border-home-rule hover:bg-home-paper-2 ")
                }
              >
                <span className="min-h-[2.6em] font-jakarta text-[0.68rem] font-bold uppercase leading-[1.3] tracking-[0.1em] text-home-emerald to-980:min-h-0 to-980:empty:hidden">
                  {copy?.tag}
                </span>

                {/* One line on mobile: the numbers on the left, the button
                    on the right. On desktop this unwraps into the column. */}
                <div className="flex flex-col gap-[10px] to-980:flex-row to-980:items-center to-980:justify-between to-980:gap-4">
                  <div className="flex flex-col gap-[10px] to-980:gap-[2px]">
                    <span className="font-jakarta text-[2.4rem] font-extrabold leading-none tracking-[-0.03em] to-980:text-[1.8rem]">
                      {pack.hours}{" "}
                      <small className={"text-[0.85rem] font-semibold tracking-normal " + muted}>
                        hours
                      </small>
                    </span>
                    <span className="font-jakarta text-[1.2rem] font-bold tabular-nums">
                      ${pack.price.toLocaleString("en-US")}
                    </span>
                    <span className={"text-[0.85rem] " + muted}>${pack.rate}/hr</span>
                  </div>

                  <Link
                    href={`/checkout/hours?hours=${pack.hours}&billing=once`}
                    className={
                      "order-last rounded-[10px] border-[1.5px] px-[10px] py-[11px] text-center font-jakarta text-[0.9rem] font-bold text-white no-underline transition-colors duration-200 " +
                      "to-980:order-none to-980:shrink-0 to-980:px-4 " +
                      (local
                        ? "border-home-btn bg-home-btn hover:border-home-btn-hover hover:bg-home-btn-hover"
                        : "border-home-forest bg-home-forest hover:border-home-forest-2 hover:bg-home-forest-2")
                    }
                  >
                    {packsSection.buttonPrefix} {pack.hours} hours
                  </Link>
                </div>

                <span
                  className={
                    "flex-1 text-[0.84rem] leading-[1.5] " +
                    (local ? "text-home-on-forest-2" : "text-home-ink-2")
                  }
                >
                  {copy?.who}
                </span>
              </div>
            );
          })}
        </div>

        <p className="mt-6 max-w-[92ch] text-[0.88rem] leading-[1.65] text-home-ink-3">
          {packsSection.fineBefore}
          <Link href="/request-estimate" className="text-home-btn underline">
            {packsSection.fineLink}
          </Link>
          {packsSection.fineAfter}
        </p>

        {showUnsure && (
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-t border-home-rule pt-8 to-700:grid-cols-1">
          <p className="max-w-[70ch] text-[1rem] leading-[1.65] text-home-ink-2">
            <b className="mb-[6px] block font-jakarta text-[1.15rem] text-home-ink">
              {packsSection.unsureHeading}
            </b>
            {packsSection.unsure}
          </p>
          <Link
            href="/book-a-call"
            className="font-jakarta font-bold text-home-ink no-underline [background:linear-gradient(var(--home-emerald),var(--home-emerald))_0_100%/100%_2px_no-repeat] pb-[2px] transition-[background-size] duration-[250ms] hover:[background-size:0_2px] hover:[background-position:100%_100%]"
          >
            {packsSection.unsureLink} →
          </Link>
        </div>
        )}
      </div>
    </section>
  );
}
