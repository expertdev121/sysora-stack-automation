import Link from "next/link";

import { HoursButton } from "@/components/home/HomeHero";
import {
  agencyStrip,
  fit,
  problem,
  proof,
  safe,
  scope,
  work,
} from "@/content/landing/home";

/* ---- shared bits -------------------------------------------------- */

function Eyebrow({ children, onForest = false }: { children: string; onForest?: boolean }) {
  return (
    <span
      className={
        "font-jakarta text-[0.78rem] font-bold uppercase tracking-[0.14em] " +
        (onForest ? "text-home-emerald" : "text-home-btn")
      }
    >
      {children}
    </span>
  );
}

function Heading({
  id,
  children,
  onForest = false,
}: {
  id: string;
  children: string;
  onForest?: boolean;
}) {
  return (
    <h2
      id={id}
      className={
        "font-jakarta text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] " +
        (onForest ? "text-home-on-forest" : "text-home-ink")
      }
      style={{ textWrap: "balance" }}
    >
      {children}
    </h2>
  );
}

const SECTION = "px-5 py-[clamp(72px,10vw,128px)]";
const WRAP = "mx-auto max-w-[1160px]";

/* ---- the problem, on forest --------------------------------------- */

export function HomeProblem() {
  return (
    <section className={SECTION + " bg-home-forest"} aria-labelledby="h-problem">
      <div className={WRAP + " grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(32px,6vw,96px)] to-860:grid-cols-1"}>
        <div className="flex max-w-[720px] flex-col gap-[18px]">
          <Eyebrow onForest>{problem.eyebrow}</Eyebrow>
          <Heading id="h-problem" onForest>
            {problem.heading}
          </Heading>
        </div>
        <div>
          <p className="font-jakarta text-[clamp(1.3rem,2.3vw,1.7rem)] font-semibold leading-[1.45] tracking-[-0.015em] text-home-on-forest">
            {problem.sceneBefore}
            <b className="font-bold text-home-emerald">{problem.sceneBold}</b>
            {problem.sceneAfter}
          </p>
          <p className="mt-6 max-w-[58ch] text-[1.1rem] leading-[1.65] text-home-on-forest-2">
            {problem.after}
          </p>
          <p className="mt-6">
            <Link
              href="/gohighlevel-help"
              className="font-jakarta font-bold text-home-on-forest no-underline [background:linear-gradient(var(--home-emerald),var(--home-emerald))_0_100%/100%_2px_no-repeat] pb-[2px] transition-[background-size] duration-[250ms] hover:[background-size:0_2px] hover:[background-position:100%_100%]"
            >
              {problem.helpLink} →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---- what your hours go toward: an index, not cards ---------------- */

export function HomeWork() {
  return (
    <section className={SECTION} aria-labelledby="h-work">
      <div className={WRAP}>
        <div className="flex max-w-[720px] flex-col gap-[18px]">
          <Eyebrow>{work.eyebrow}</Eyebrow>
          <Heading id="h-work">{work.heading}</Heading>
        </div>

        <div className="mt-14 grid grid-cols-2 border-t border-home-rule gap-x-[clamp(32px,6vw,80px)] to-700:grid-cols-1">
          {work.items.map((item) => (
            <div
              key={item.title}
              className="grid gap-1 border-b border-home-rule py-6 transition-[padding-left] duration-[250ms] hover:pl-[10px]"
            >
              <h3 className="font-jakarta text-[1.12rem] font-bold leading-[1.3] tracking-[-0.01em] text-home-ink">
                {item.title}
              </h3>
              <p className="text-[1rem] leading-[1.65] text-home-ink-2">{item.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-8">
          <Link
            href="/services"
            className="font-jakarta font-bold text-home-ink no-underline [background:linear-gradient(var(--home-emerald),var(--home-emerald))_0_100%/100%_2px_no-repeat] pb-[2px] transition-[background-size] duration-[250ms] hover:[background-size:0_2px] hover:[background-position:100%_100%]"
          >
            {work.link} →
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---- Scope First --------------------------------------------------- */

export function HomeScope() {
  return (
    <section className={SECTION + " bg-home-paper-2"} id="how" aria-labelledby="h-how">
      <div className={WRAP}>
        <div className="flex max-w-[720px] flex-col gap-[18px]">
          <Eyebrow>{scope.eyebrow}</Eyebrow>
          <Heading id="h-how">{scope.heading}</Heading>
        </div>

        {/* The rule behind the numbers runs horizontally on desktop and
            vertically once the steps stack, so it never crosses empty space. */}
        <div className="relative mt-14 grid grid-cols-3 gap-[clamp(24px,4vw,56px)] before:absolute before:left-0 before:right-0 before:top-[28px] before:h-[2px] before:bg-home-rule before:content-[''] to-860:grid-cols-1 to-860:before:bottom-0 to-860:before:left-[27px] to-860:before:right-auto to-860:before:top-0 to-860:before:h-auto to-860:before:w-[2px]">
          {scope.steps.map((step, i) => (
            <div
              key={step.n}
              className="relative flex min-w-0 flex-col gap-3 to-860:pl-[76px]"
            >
              <span
                className={
                  "grid size-[56px] place-items-center rounded-full border-2 border-home-forest font-jakarta text-[1.3rem] font-extrabold to-860:absolute to-860:left-0 to-860:top-0 " +
                  (i === 2 ? "bg-home-forest text-home-on-forest" : "bg-home-paper text-home-forest")
                }
              >
                {step.n}
              </span>
              <h3 className="font-jakarta text-[1.12rem] font-bold leading-[1.3] tracking-[-0.01em] text-home-ink">
                {step.title}
              </h3>
              <p className="text-[1rem] leading-[1.65] text-home-ink-2">{step.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <HoursButton>{scope.cta}</HoursButton>
        </div>
      </div>
    </section>
  );
}

/* ---- proof --------------------------------------------------------- */

export function HomeProof() {
  return (
    <section className={SECTION + " bg-home-forest"} aria-labelledby="h-proof">
      <div className={WRAP}>
        <div className="flex max-w-[720px] flex-col gap-[18px]">
          <Eyebrow onForest>{proof.eyebrow}</Eyebrow>
          <Heading id="h-proof" onForest>
            {proof.heading}
          </Heading>
          <p className="max-w-[60ch] text-[1.15rem] leading-[1.65] text-home-on-forest-2">
            {proof.lead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)] gap-4 to-900:grid-cols-1">
          {proof.quotes.map((q) => (
            <figure
              key={q.name}
              className="m-0 flex min-w-0 flex-col justify-between gap-5 rounded-[16px] border border-[rgba(238,247,242,0.18)] bg-[rgba(238,247,242,0.04)] p-[26px] transition-[background,transform] duration-[250ms] hover:bg-[rgba(238,247,242,0.08)] hover:-translate-y-[3px]"
            >
              <blockquote
                className={
                  "m-0 font-jakarta font-semibold leading-[1.5] text-home-on-forest " +
                  (q.big ? "text-[1.4rem] leading-[1.4]" : "text-[1.08rem]")
                }
              >
                {q.quote}
              </blockquote>
              <cite className="text-[0.88rem] not-italic text-home-on-forest-2">
                <b className="block font-semibold text-home-on-forest">{q.name}</b>
                {q.detail}
              </cite>
            </figure>
          ))}
        </div>

        {/* The design's photo circle was an upload placeholder in the
            preview. No headshot ships in the repo, so the text stands on
            its own rather than leaving an empty ring on the live page. */}
        <div className="mt-8 border-t border-[rgba(238,247,242,0.18)] pt-8">
          <p className="max-w-[80ch] text-[1rem] leading-[1.65] text-home-on-forest-2">
            <b className="text-home-on-forest">{proof.teamLead}</b> {proof.team}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---- why your hours are safe --------------------------------------- */

export function HomeSafe() {
  return (
    <section className={SECTION} id="refund" aria-labelledby="h-safe">
      <div className={WRAP + " grid grid-cols-2 items-start gap-[clamp(40px,6vw,88px)] to-900:grid-cols-1"}>
        <div>
          <div className="flex max-w-[720px] flex-col gap-[18px]">
            <Eyebrow>{safe.eyebrow}</Eyebrow>
            <Heading id="h-safe">{safe.heading}</Heading>
          </div>
          <p className="mt-[18px] max-w-[60ch] text-[1.15rem] leading-[1.65] text-home-ink-2">
            {safe.lead}
          </p>
          <ul className="mt-8 list-none border-t border-home-rule p-0">
            {safe.rules.map((rule) => (
              <li
                key={rule}
                className="border-b border-home-rule py-5 text-[1.05rem] font-medium leading-[1.65] text-home-ink"
              >
                {rule}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <HoursButton>{safe.cta}</HoursButton>
          </div>
        </div>

        <div>
          <div className="flex flex-col gap-[18px] rounded-[22px] border border-home-rule border-l-4 border-l-home-btn bg-home-mint p-[clamp(28px,4vw,44px)]">
            <Eyebrow>{safe.vaultEyebrow}</Eyebrow>
            <h3 className="font-jakarta text-[clamp(1.4rem,2.4vw,1.8rem)] font-bold leading-[1.2] tracking-[-0.01em] text-home-forest">
              {safe.vaultHeading}
            </h3>
            <p className="text-[0.93rem] leading-[1.7] text-home-ink-2">{safe.vaultTerms}</p>
            <p>
              <Link
                href="/refund-guarantee"
                className="font-jakarta font-bold text-home-ink no-underline [background:linear-gradient(var(--home-emerald),var(--home-emerald))_0_100%/100%_2px_no-repeat] pb-[2px] transition-[background-size] duration-[250ms] hover:[background-size:0_2px] hover:[background-position:100%_100%]"
              >
                {safe.vaultLink} →
              </Link>
            </p>
          </div>
          <p className="mt-6 border-l-2 border-home-rule pl-5 text-[0.95rem] leading-[1.65] text-home-ink-2">
            <b className="text-home-ink">{safe.neverLead}</b> {safe.never}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---- for you / not for you ----------------------------------------- */

export function HomeFit() {
  const col =
    "flex min-w-0 flex-col gap-4 rounded-[18px] border border-home-rule bg-home-paper p-7";
  const h = "font-jakarta text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-home-ink";

  return (
    <section
      className="bg-home-paper-2 px-5 py-[clamp(48px,6vw,80px)]"
      aria-label="Who this is for"
    >
      <div className={WRAP + " grid grid-cols-2 gap-5 to-700:grid-cols-1"}>
        <div className={col}>
          <h2 className={h}>{fit.yesHeading}</h2>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {fit.yes.map((item) => (
              <li key={item} className="grid grid-cols-[22px_1fr] gap-[10px] text-home-ink-2">
                <span aria-hidden="true" className="font-jakarta font-extrabold text-home-btn">
                  +
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={col}>
          <h2 className={h}>{fit.noHeading}</h2>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {fit.no.map((item) => (
              <li key={item} className="grid grid-cols-[22px_1fr] gap-[10px] text-home-ink-2">
                <span aria-hidden="true" className="font-jakarta font-extrabold text-[#c2410c]">
                  ×
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---- agency strip --------------------------------------------------- */

export function HomeAgencyStrip() {
  return (
    <section className="bg-home-forest px-5 py-10" aria-label="For agencies">
      <div className={WRAP + " flex flex-wrap items-center justify-between gap-5"}>
        <p className="max-w-[68ch] text-[1.05rem] leading-[1.65] text-home-on-forest-2">
          <b className="font-jakarta text-home-on-forest">{agencyStrip.lead}</b>{" "}
          {agencyStrip.detail}
        </p>
        <Link
          href="/for/agencies"
          className="font-jakarta font-bold text-home-on-forest no-underline [background:linear-gradient(var(--home-emerald),var(--home-emerald))_0_100%/100%_2px_no-repeat] pb-[2px] transition-[background-size] duration-[250ms] hover:[background-size:0_2px] hover:[background-position:100%_100%]"
        >
          {agencyStrip.link} →
        </Link>
      </div>
    </section>
  );
}
