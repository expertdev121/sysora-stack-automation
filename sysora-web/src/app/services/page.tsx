import type { Metadata } from "next";
import Link from "next/link";

import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import {
  ClosingBand,
  HoursButton,
  IndexList,
  Intro,
  NeverNote,
  PageHero,
  Panel,
  PanelTitle,
  PlusList,
  SECTION,
  ScopeSteps,
  TINT,
  WRAP,
} from "@/components/pages/PageBits";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { JsonLd } from "@/components/seo/StructuredData";
import { closing, hero, limits, scope, servicesMeta, work } from "@/content/landing/services-page";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/services";

export const metadata: Metadata = pageMetadata({
  title: servicesMeta.title,
  description: servicesMeta.description,
  path: PATH,
});

export default function ServicesPage() {
  const crumbs = [{ name: "Services", path: PATH }];

  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd
        graph={pageGraph({
          path: PATH,
          name: `${servicesMeta.title} | Sysora Stack`,
          description: servicesMeta.description,
          crumbs,
        })}
      />
      <SalesHeader />

      <main>
        <PageHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          headlineAccent={hero.headlineAccent}
          lead={hero.lead}
          afterLead={
            <>
              {hero.helpBefore}
              <Link href="/gohighlevel-help" className="text-home-btn underline">
                {hero.helpLink}
              </Link>
              {hero.helpAfter}
            </>
          }
          cta={{ label: hero.cta, href: "/pricing#packages" }}
          note={hero.note}
          facts={hero.facts}
          factsLabel="How every service works"
        />

        <section className={SECTION} aria-labelledby="h-svc">
          <div className={WRAP}>
            <Intro eyebrow={work.eyebrow} heading={work.heading} id="h-svc" />
            <IndexList items={work.items} />
          </div>
        </section>

        <section className={`${SECTION} ${TINT}`} id="how" aria-labelledby="h-how">
          <div className={WRAP}>
            <Intro eyebrow={scope.eyebrow} heading={scope.heading} id="h-how" />
            <ScopeSteps steps={scope.steps} />
            <div className="mt-14">
              <HoursButton href="/pricing#packages">{scope.cta}</HoursButton>
            </div>
          </div>
        </section>

        <section className={SECTION} aria-labelledby="h-not">
          <div className={WRAP}>
            <Intro
              eyebrow={limits.eyebrow}
              heading={limits.heading}
              id="h-not"
              lead={limits.lead}
            />
            <div className="mt-12 grid grid-cols-2 items-start gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1">
              <Panel>
                <PanelTitle>{limits.dontSellHeading}</PanelTitle>
                <PlusList items={limits.dontSell} cross />
              </Panel>
              <Panel>
                <PanelTitle>{limits.turnDownHeading}</PanelTitle>
                <PlusList items={limits.turnDown} cross />
                <NeverNote lead={limits.neverLead} body={limits.never} />
              </Panel>
            </div>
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

      <SalesFooter anchorBase="/" />
      <MobileHoursBar />
    </div>
  );
}
