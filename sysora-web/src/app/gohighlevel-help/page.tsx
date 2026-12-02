import type { Metadata } from "next";
import Link from "next/link";

import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import {
  ClosingBand,
  FaqBlock,
  Intro,
  PackSubset,
  PageHero,
  Panel,
  PlusList,
  QuoteCards,
  SECTION,
  ScopeSteps,
  SourceLink,
  TINT,
  Vault,
  WRAP,
} from "@/components/pages/PageBits";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { JsonLd } from "@/components/seo/StructuredData";
import {
  closing,
  faq,
  ghlHelpMeta,
  hero,
  limits,
  packsSection,
  proof,
  refund,
  scope,
  send,
  support,
} from "@/content/landing/ghl-help-page";
import { packs } from "@/content/landing/sales";
import { ghlHelpExtra, pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

/**
 * /gohighlevel-help: the page for an owner searching for help with a
 * HighLevel account that has stopped doing something.
 *
 * It is deliberately not /for/local-business. That page sells the
 * follow-up build to someone shopping for it. This one answers someone
 * whose workflow broke this morning, says plainly what HighLevel's own
 * support does and does not do, and sends the reader there first where
 * that is the right answer.
 *
 * Built from the same pieces as the other inner pages, so a reader
 * arriving here from a search sees the same site.
 */

const PATH = "/gohighlevel-help";

export const metadata: Metadata = pageMetadata({
  title: ghlHelpMeta.title,
  description: ghlHelpMeta.description,
  path: PATH,
});

/**
 * Price and rate come from `packs`, so this page cannot quote a stale
 * figure, and the checkout link is built by PackSubset from the hours.
 * The two the design fills forest are the two the brief labels.
 */
const packRows = packsSection.rows.map((row) => {
  const pack = packs.find((p) => p.hours === row.hours)!;
  return { ...row, price: pack.price, rate: pack.rate, local: row.who !== "" };
});

export default function GoHighLevelHelpPage() {
  const crumbs = [{ name: "GoHighLevel help", path: PATH }];

  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd
        graph={pageGraph({
          path: PATH,
          name: `${ghlHelpMeta.title} | Sysora Stack`,
          description: ghlHelpMeta.description,
          crumbs,
          extra: ghlHelpExtra(PATH),
        })}
      />
      <SalesHeader />

      <main>
        <PageHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          headlineAccent={hero.headlineAccent}
          lead={hero.lead}
          cta={{ label: hero.cta, href: "/pricing" }}
          secondary={{ label: hero.secondary, href: "/request-estimate" }}
          note={
            <>
              {hero.noteBefore}
              <Link href="/pricing" className="text-home-btn underline">
                {hero.noteLink}
              </Link>
              {hero.noteAfter}
            </>
          }
          below={
            <>
              {hero.agencyBefore}
              <Link href="/for/agencies" className="text-home-btn underline">
                {hero.agencyLink} →
              </Link>
            </>
          }
          factsLabel={scope.heading}
        >
          <ScopeCard />
        </PageHero>

        <section className={SECTION} aria-labelledby="h-support">
          <div className={WRAP}>
            <Intro heading={support.heading} id="h-support" />
            <div className="mt-8 flex max-w-[76ch] flex-col gap-5">
              {support.paras.map((para) => (
                <p key={para.slice(0, 40)} className="text-[1.05rem] leading-[1.7] text-home-ink-2">
                  {para}
                </p>
              ))}
              <p className="text-[0.88rem] leading-[1.65] text-home-ink-3">
                <SourceLink href={support.sourceUrl}>{support.sourceLabel}</SourceLink>
              </p>
            </div>
          </div>
        </section>

        <section className={`${SECTION} ${TINT}`} aria-labelledby="h-send">
          <div className={WRAP}>
            <Intro heading={send.heading} id="h-send" lead={send.lead} />
            <ul className="mt-12 grid list-none grid-cols-2 border-t border-home-rule gap-x-[clamp(32px,6vw,80px)] p-0 to-700:grid-cols-1">
              {send.items.map((item) => (
                <li
                  key={item.text}
                  className="flex min-w-0 flex-col gap-[6px] border-b border-home-rule py-[26px]"
                >
                  <span className="font-jakarta text-[1.06rem] font-bold leading-[1.4] tracking-[-0.01em] text-home-ink">
                    {item.text}
                  </span>
                  <span className="text-[0.95rem] leading-[1.65] text-home-ink-2">
                    {item.links.map((link, i) => (
                      <span key={link.href}>
                        {i > 0 && " and "}
                        <Link href={link.href} className="text-home-btn underline">
                          {link.label}
                        </Link>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={SECTION} id="how" aria-labelledby="h-how">
          <div className={WRAP}>
            <Intro heading={scope.heading} id="h-how" />
            <ScopeSteps steps={scope.steps} />
            <p className="mt-12 max-w-[80ch] border-t border-home-rule pt-8 text-[1rem] leading-[1.7] text-home-ink-2">
              {scope.after}
            </p>
          </div>
        </section>

        <section className={`${SECTION} ${TINT}`} id="packs" aria-labelledby="h-packs">
          <div className={WRAP}>
            <Intro heading={packsSection.heading} id="h-packs" />
            <PackSubset rows={packRows} columns={3} />
            <p className="mt-6 max-w-[92ch] text-[0.88rem] leading-[1.65] text-home-ink-3">
              {packsSection.fineBefore}
              <Link href="/pricing" className="text-home-btn underline">
                {packsSection.fineLink}
              </Link>
              {packsSection.fineAfter}
            </p>
          </div>
        </section>

        <section className={SECTION} id="refund" aria-labelledby="h-refund">
          <div className={WRAP}>
            <Intro heading={refund.heading} id="h-refund" lead={refund.intro} />
            <div className="mt-10 max-w-[80ch]">
              <Vault
                terms={refund.quote}
                quoted
                linkLabel={refund.link}
                linkHref="/refund-guarantee"
              />
            </div>
          </div>
        </section>

        <section className={`${SECTION} ${TINT}`} aria-labelledby="h-limits">
          <div className={WRAP}>
            <Intro heading={limits.heading} id="h-limits" />
            <div className="mt-12 max-w-[80ch]">
              <Panel>
                <PlusList items={limits.items} cross />
              </Panel>
            </div>
          </div>
        </section>

        <section className={`${SECTION} bg-home-forest`} aria-labelledby="h-proof">
          <div className={WRAP}>
            <Intro heading={proof.heading} id="h-proof" lead={proof.lead} onForest />
            <QuoteCards quotes={proof.quotes} />
          </div>
        </section>

        <FaqBlock heading={faq.heading} items={faq.items} />

        <ClosingBand
          heading={closing.heading}
          lead={closing.lead}
          cta={{ label: closing.cta, href: "/pricing" }}
          note={
            <>
              {closing.noteBefore}
              <Link href="/refund-guarantee" className="text-home-emerald underline">
                {closing.noteLink1}
              </Link>
              {closing.noteMiddle}
              <Link href="/pricing" className="text-home-emerald underline">
                {closing.noteLink2}
              </Link>
              {closing.noteAfter}
            </>
          }
          unsureBefore={closing.unsureBefore}
          unsureLabel={closing.unsureLink}
          unsureHref="/book-a-call"
        />
      </main>

      <SalesFooter anchorBase="/" />
      <MobileHoursBar href="/pricing" packsId="packs" />
    </div>
  );
}

/**
 * The hero's side panel. It repeats the three steps rather than naming
 * figures, because what this reader wants to know first is whether they
 * can hand a broken thing over without learning the tool.
 */
function ScopeCard() {
  return (
    <div
      className="flex min-w-0 flex-col gap-3 rounded-[18px] border border-home-rule bg-home-paper p-[22px] shadow-[0_24px_60px_-32px_rgba(15,58,44,0.45)]"
      aria-label={scope.heading}
    >
      <span className="font-jakarta text-[0.7rem] font-bold uppercase tracking-[0.1em] text-home-ink-3">
        {scope.heading}
      </span>
      {scope.steps.map((step, i) => (
        <div
          key={step.n}
          className={
            "grid grid-cols-[34px_1fr] items-center gap-3 rounded-[12px] border p-[12px_14px] " +
            (i === scope.steps.length - 1
              ? "border-home-forest bg-home-forest"
              : "border-home-rule bg-home-paper-2")
          }
        >
          <span
            className={
              "grid size-[34px] place-items-center rounded-full border-[1.5px] border-home-btn font-jakarta text-[0.85rem] font-bold " +
              (i === scope.steps.length - 1
                ? "bg-home-btn text-white"
                : "bg-home-paper text-home-btn")
            }
          >
            {step.n}
          </span>
          <b
            className={
              "min-w-0 font-jakarta text-[0.95rem] " +
              (i === scope.steps.length - 1 ? "text-home-on-forest" : "text-home-ink")
            }
          >
            {step.title}
          </b>
        </div>
      ))}
    </div>
  );
}
