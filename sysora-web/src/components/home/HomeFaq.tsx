import Link from "next/link";

import { HoursButton } from "@/components/home/HomeHero";
import { closing, faq } from "@/content/landing/home";

/**
 * Native <details>, not a scripted accordion: it opens without
 * JavaScript, it is keyboard-operable for free, and the browser's own
 * find-in-page can reach a closed answer.
 */
export function HomeFaq() {
  return (
    <section className="px-5 py-[clamp(72px,10vw,128px)]" id="faq" aria-labelledby="h-faq">
      <div className="mx-auto grid max-w-[1160px] grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1">
        <div className="flex flex-col gap-[18px]">
          <span className="font-jakarta text-[0.78rem] font-bold uppercase tracking-[0.14em] text-home-btn">
            {faq.eyebrow}
          </span>
          <h2
            id="h-faq"
            className="font-jakarta text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-home-ink"
            style={{ textWrap: "balance" }}
          >
            {faq.heading}
          </h2>
        </div>

        <div>
          {faq.items.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group border-t border-home-rule last:border-b last:border-home-rule"
            >
              <summary className="flex cursor-pointer list-none justify-between gap-5 py-[22px] font-jakarta text-[1.06rem] font-bold text-home-ink transition-colors duration-150 marker:content-none hover:text-home-btn [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="mt-[6px] size-3 flex-none rotate-45 border-b-2 border-r-2 border-current transition-transform duration-[250ms] group-open:mt-[10px] group-open:-rotate-[135deg]"
                />
              </summary>
              <p className="max-w-[62ch] pb-[22px] text-[1rem] leading-[1.65] text-home-ink-2">
                {item.a}
                {"linkHref" in item && item.linkHref ? (
                  <>
                    {" "}
                    <Link href={item.linkHref} className="text-home-btn underline">
                      {item.linkLabel} →
                    </Link>
                  </>
                ) : null}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The closing band, on forest, with the last call to the packs. */
export function HomeClosing() {
  return (
    <section
      className="bg-home-forest px-5 py-[clamp(72px,10vw,128px)]"
      aria-labelledby="h-close"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-end gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1">
        <div>
          <h2
            id="h-close"
            className="font-jakarta text-[clamp(2rem,4.4vw,3.3rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-home-on-forest"
            style={{ textWrap: "balance" }}
          >
            {closing.heading}
          </h2>
          <p className="mt-5 max-w-[56ch] text-[1.12rem] leading-[1.65] text-home-on-forest-2">
            {closing.lead}
          </p>
        </div>

        <div className="flex flex-col items-start gap-[14px]">
          <HoursButton>{closing.cta}</HoursButton>
          <p className="max-w-[50ch] text-[0.9rem] leading-[1.65] text-home-on-forest-2">
            {closing.note}
          </p>
          <p className="text-[0.9rem] leading-[1.65] text-home-on-forest-2">
            {closing.unsureBefore}
            <Link
              href="/book-a-call"
              className="font-jakarta font-bold text-home-on-forest no-underline [background:linear-gradient(var(--home-emerald),var(--home-emerald))_0_100%/100%_2px_no-repeat] pb-[2px] transition-[background-size] duration-[250ms] hover:[background-size:0_2px] hover:[background-position:100%_100%]"
            >
              {closing.unsureLink} →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
