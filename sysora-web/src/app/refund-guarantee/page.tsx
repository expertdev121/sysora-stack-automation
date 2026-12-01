import type { Metadata } from "next";
import Link from "next/link";

import { formatDate } from "@/components/content/ContentShell";
import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import {
  Body,
  ClosingBand,
  Intro,
  NeverNote,
  PageHero,
  Panel,
  QuietLink,
  SECTION,
  ScopeSteps,
  TINT,
  Vault,
  WRAP,
} from "@/components/pages/PageBits";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { JsonLd } from "@/components/seo/StructuredData";
import { closing, formula, hero, howToAsk, refundMeta, terms } from "@/content/landing/refund-page";
import { packs } from "@/content/landing/sales";
import { PAGES_UPDATED } from "@/content/pages";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/refund-guarantee";

export const metadata: Metadata = pageMetadata({
  title: refundMeta.title,
  description: refundMeta.description,
  path: PATH,
});

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/**
 * Each example is the formula applied to a real pack, not a figure typed
 * in beside it. A price change moves the examples with it, so the page
 * cannot end up contradicting the terms it quotes.
 */
const examples = formula.examples.map((example) => {
  const pack = packs.find((p) => p.hours === example.hours)!;
  const unused = pack.hours - example.used;
  return {
    label: `${pack.hours} hours for ${money(pack.price)}`,
    hours: pack.hours,
    price: pack.price,
    used: example.used,
    unused,
    refund: money(Math.round(unused * (pack.price / pack.hours))),
  };
});

const first = examples[0];

export default function RefundGuaranteePage() {
  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd
        graph={pageGraph({
          path: PATH,
          name: `${refundMeta.title} | Sysora Stack`,
          description: refundMeta.description,
          crumbs: [{ name: "Refund guarantee", path: PATH }],
        })}
      />
      <SalesHeader />

      <main>
        <PageHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          headlineAccent={hero.headlineAccent}
          lead={hero.lead}
          cta={{ label: hero.cta, href: "/pricing#packages" }}
          facts={hero.facts}
          factsLabel="The guarantee at a glance"
        />

        <section className={SECTION} aria-labelledby="h-calc">
          <div
            className={`${WRAP} grid grid-cols-2 items-start gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1`}
          >
            <div className="flex min-w-0 flex-col gap-5">
              <Intro eyebrow={formula.eyebrow} heading={formula.heading} id="h-calc" />
              <p className="max-w-[60ch] text-[1.15rem] leading-[1.65] text-home-ink-2">
                {formula.line}
              </p>
              <Body>{formula.body}</Body>
              <p className="text-[0.9rem] leading-[1.65] text-home-ink-3">
                {hero.noteBefore}
                <Link href="/terms#s-7" className="text-home-btn underline">
                  {hero.noteLink}
                </Link>
                .
              </p>
            </div>

            <Panel>
              {/* Its own scroll container, so a narrow screen scrolls the
                  table rather than the page. */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[0.98rem] tabular-nums">
                  <thead>
                    <tr>
                      <td className="border-b border-home-rule py-3 font-jakarta font-bold text-home-ink">
                        {formula.columns.pack}
                      </td>
                      <td className="border-b border-home-rule py-3 font-jakarta font-bold text-home-ink">
                        {formula.columns.used}
                      </td>
                      <td className="border-b border-home-rule py-3 text-right font-jakarta font-bold text-home-ink">
                        {formula.columns.refund}
                      </td>
                    </tr>
                  </thead>
                  <tbody>
                    {examples.map((row, i) => (
                      <tr key={row.label}>
                        <td
                          className={
                            "py-3 " +
                            (i === examples.length - 1
                              ? "text-home-btn"
                              : "border-b border-home-rule")
                          }
                        >
                          {row.label}
                        </td>
                        <td
                          className={
                            "py-3 " +
                            (i === examples.length - 1
                              ? "text-home-btn"
                              : "border-b border-home-rule")
                          }
                        >
                          {row.used}
                        </td>
                        <td
                          className={
                            "py-3 text-right font-jakarta font-bold " +
                            (i === examples.length - 1
                              ? "text-home-btn"
                              : "border-b border-home-rule")
                          }
                        >
                          {row.refund}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[0.9rem] leading-[1.65] text-home-ink-3">
                Worked out with the formula: for the {first.hours} hour pack, {first.unused}{" "}
                unused hours × ({money(first.price)} ÷ {first.hours}) = {first.refund}.
              </p>
            </Panel>
          </div>
        </section>

        <section className={`${SECTION} ${TINT}`} aria-labelledby="h-terms">
          <div
            className={`${WRAP} grid grid-cols-2 items-start gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1`}
          >
            <div>
              <Intro eyebrow={terms.eyebrow} heading={terms.heading} id="h-terms" />
              <NeverNote lead={terms.neverLead} body={terms.never} />
            </div>
            <Vault
              eyebrow={terms.vaultEyebrow}
              terms={terms.vaultTerms}
              linkLabel={terms.vaultLink}
              linkHref="/terms#s-7"
            />
          </div>
        </section>

        <section className={SECTION} aria-labelledby="h-how">
          <div className={WRAP}>
            <Intro eyebrow={howToAsk.eyebrow} heading={howToAsk.heading} id="h-how" />
            <ScopeSteps steps={howToAsk.steps} />
          </div>
        </section>

        <ClosingBand
          heading={closing.heading}
          lead={closing.lead}
          cta={{ label: closing.cta, href: "/pricing#packages" }}
          note={closing.note}
          unsureBefore={closing.unsureBefore}
          unsureLabel={closing.unsureLink}
          unsureHref="/book-a-call"
        />
      </main>

      <SalesFooter anchorBase="/" updated={formatDate(PAGES_UPDATED)} />
      <MobileHoursBar />
    </div>
  );
}
