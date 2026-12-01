import type { Metadata } from "next";

import { formatDate } from "@/components/content/ContentShell";
import { HomePacks } from "@/components/home/HomePacks";
import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import {
  Body,
  ClosingBand,
  FaqBlock,
  HoursButton,
  Intro,
  Panel,
  PanelTitle,
  PlusList,
  QuietLink,
  Rules,
  SECTION,
  TINT,
  Vault,
  WRAP,
} from "@/components/pages/PageBits";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { PageHero } from "@/components/pages/PageBits";
import { JsonLd } from "@/components/seo/StructuredData";
import { closing, faq, hero, included, pricingMeta, safe } from "@/content/landing/pricing-page";
import { PAGES_UPDATED } from "@/content/pages";
import { pageGraph, pricingExtra } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/pricing";

export const metadata: Metadata = pageMetadata({
  title: pricingMeta.title,
  description: pricingMeta.description,
  path: PATH,
});

/**
 * /pricing, rebuilt from the December design.
 *
 * The packs rail is the homepage's, not a copy of it, so the seven
 * prices and their checkout links exist in one place.
 */
export default function PricingPage() {
  const crumbs = [{ name: "Pricing", path: PATH }];

  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd
        graph={pageGraph({
          path: PATH,
          name: `${pricingMeta.title} | Sysora Stack`,
          description: pricingMeta.description,
          crumbs,
          faq: faq.items,
          extra: pricingExtra(),
        })}
      />
      <SalesHeader ctaHref="#packages" />

      <main>
        <PageHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          headlineAccent={hero.headlineAccent}
          lead={hero.lead}
          cta={{ label: hero.cta, href: "#packages" }}
          note={hero.note}
          facts={hero.facts}
          factsLabel="Pricing at a glance"
        />

        <HomePacks eyebrow="The packs" />

        <section className={`${SECTION} ${TINT}`} aria-labelledby="h-inc">
          <div className={WRAP}>
            <Intro eyebrow={included.eyebrow} heading={included.heading} id="h-inc" />
            <div className="mt-12 grid grid-cols-2 items-start gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1">
              <Panel>
                <PanelTitle>{included.inHeading}</PanelTitle>
                <PlusList items={included.inItems} />
              </Panel>
              <div className="flex min-w-0 flex-col gap-5">
                <Panel>
                  <PanelTitle>{included.outHeading}</PanelTitle>
                  <PlusList items={included.outItems} cross />
                </Panel>
                <Panel>
                  <PanelTitle>{included.rateHeading}</PanelTitle>
                  <Body>{included.rateBody}</Body>
                  <p>
                    <QuietLink href="/request-estimate">{included.rateLink} →</QuietLink>
                  </p>
                </Panel>
              </div>
            </div>
          </div>
        </section>

        <section className={SECTION} id="refund" aria-labelledby="h-safe">
          <div
            className={`${WRAP} grid grid-cols-2 items-start gap-[clamp(40px,6vw,88px)] to-900:grid-cols-1`}
          >
            <div>
              <Intro eyebrow={safe.eyebrow} heading={safe.heading} id="h-safe" />
              <Rules items={safe.rules} />
              <div className="mt-9">
                <HoursButton href="#packages">{safe.cta}</HoursButton>
              </div>
            </div>
            <Vault
              eyebrow={safe.vaultEyebrow}
              heading={safe.vaultHeading}
              terms={safe.vaultTerms}
              linkLabel={safe.vaultLink}
              linkHref="/refund-guarantee"
            />
          </div>
        </section>

        <FaqBlock eyebrow={faq.eyebrow} heading={faq.heading} items={faq.items} tinted />

        <ClosingBand
          heading={closing.heading}
          lead={closing.lead}
          cta={{ label: closing.cta, href: "#packages" }}
          note={closing.note}
          unsureBefore={closing.unsureBefore}
          unsureLabel={closing.unsureLink}
          unsureHref="/book-a-call"
        />
      </main>

      <SalesFooter anchorBase="/" updated={formatDate(PAGES_UPDATED)} />
      <MobileHoursBar href="#packages" />
    </div>
  );
}
