import Link from "next/link";

import { flow, hero } from "@/content/landing/home";

/** The one button style the December design uses, everywhere. */
export function HoursButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href="#packages"
      className={
        "inline-flex items-center gap-3 rounded-[12px] bg-home-btn px-[26px] py-[17px] " +
        "font-jakarta text-[1.02rem] font-extrabold tracking-[-0.005em] text-white no-underline " +
        "shadow-[0_10px_24px_-12px_rgba(11,125,87,0.8)] transition-[background,transform,box-shadow] " +
        "duration-200 hover:bg-home-btn-hover hover:-translate-y-[2px] " +
        "hover:shadow-[0_16px_30px_-14px_rgba(11,125,87,0.9)] group " +
        className
      }
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

/**
 * Hero: copy left, the task-flow card right.
 *
 * The card is the argument the page opens with, so it carries real row
 * labels rather than a picture of a product. Row three is the only one
 * painted forest, because approval is the gate the whole offer rests on.
 */
export function HomeHero() {
  return (
    <section
      id="top"
      aria-labelledby="home-h1"
      className="border-b border-home-rule bg-[radial-gradient(1200px_500px_at_15%_-10%,var(--home-mint),transparent_60%),linear-gradient(180deg,var(--home-paper-2),var(--home-paper))]"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center gap-12 px-5 py-[clamp(48px,7vw,88px)] to-900:grid-cols-1">
        <div className="flex flex-col gap-[22px]">
          <span className="font-jakarta text-[0.78rem] font-bold uppercase tracking-[0.14em] text-home-btn">
            {hero.eyebrow}
          </span>

          <h1
            id="home-h1"
            className="font-jakarta text-[clamp(2.4rem,5.6vw,4.1rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-home-ink"
            style={{ textWrap: "balance" }}
          >
            {hero.headline}
            <em className="not-italic text-home-btn">{hero.headlineAccent}</em>
          </h1>

          <p className="max-w-[60ch] text-[1.15rem] leading-[1.65] text-home-ink-2">{hero.lead}</p>

          <div className="flex flex-col items-start gap-[10px]">
            <HoursButton>{hero.cta}</HoursButton>
            <p className="max-w-[50ch] text-[0.9rem] leading-[1.65] text-home-ink-3">{hero.note}</p>
          </div>

          <div className="max-w-[52ch] border-l-[3px] border-home-emerald py-1 pl-[14px] text-[0.95rem] leading-[1.65] text-home-ink-2">
            <q className="font-semibold text-home-ink">{hero.quote}</q> {hero.quoteAttribution}
          </div>
        </div>

        <div
          className="flex min-w-0 flex-col gap-3 rounded-[18px] border border-home-rule bg-home-paper p-[22px] shadow-[0_24px_60px_-32px_rgba(15,58,44,0.45)]"
          aria-label={flow.title}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-jakarta text-[0.7rem] font-bold uppercase tracking-[0.1em] text-home-ink-3">
              {flow.title}
            </span>
            <span className="font-jakarta text-[0.7rem] font-bold uppercase tracking-[0.1em] text-home-ink-3">
              {flow.balance}
            </span>
          </div>

          {flow.steps.map((step) => (
            <div
              key={step.n}
              className={
                "grid grid-cols-[34px_1fr_auto] items-center gap-3 rounded-[12px] border p-[12px_14px] " +
                (step.gate
                  ? "border-home-forest bg-home-forest"
                  : "border-home-rule bg-home-paper-2")
              }
            >
              <span
                className={
                  "grid size-[34px] place-items-center rounded-full border-[1.5px] font-jakarta text-[0.85rem] font-bold " +
                  (step.gate
                    ? "border-home-btn bg-home-btn text-white"
                    : "border-home-btn bg-home-paper text-home-btn")
                }
              >
                {step.n}
              </span>
              <span className="min-w-0">
                <b
                  className={
                    "block font-jakarta text-[0.95rem] " +
                    (step.gate ? "text-home-on-forest" : "text-home-ink")
                  }
                >
                  {step.title}
                </b>
                <small
                  className={
                    "text-[0.82rem] " + (step.gate ? "text-home-on-forest-2" : "text-home-ink-3")
                  }
                >
                  {step.detail}
                </small>
              </span>
              <span
                className={
                  "whitespace-nowrap font-jakarta text-[0.8rem] font-bold " +
                  (step.gate ? "text-home-on-forest" : "text-home-btn")
                }
              >
                {step.cost}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
