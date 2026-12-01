import type { Metadata } from "next";
import Link from "next/link";

import { formatDate } from "@/components/content/ContentShell";
import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import {
  ClosingBand,
  Intro,
  PageHero,
  Panel,
  PanelTitle,
  PeopleGrid,
  PlusList,
  QuoteCards,
  SECTION,
  TINT,
  WRAP,
} from "@/components/pages/PageBits";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { JsonLd } from "@/components/seo/StructuredData";
import { aboutMeta, closing, hero, proof, team, values, why } from "@/content/landing/about-page";
import { PAGES_UPDATED } from "@/content/pages";
import { aboutGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/about";

export const metadata: Metadata = pageMetadata({
  title: aboutMeta.title,
  description: aboutMeta.description,
  path: PATH,
});

export default function AboutPage() {
  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd graph={aboutGraph(`${aboutMeta.title} | Sysora Stack`, aboutMeta.description)} />
      <SalesHeader />

      <main>
        <PageHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          headlineAccent={hero.headlineAccent}
          lead={hero.lead}
          facts={hero.facts}
          factsLabel="Sysora Stack at a glance"
        />

        <section className={SECTION} aria-labelledby="h-why">
          <div
            className={`${WRAP} grid grid-cols-2 items-start gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1`}
          >
            <Intro eyebrow={why.eyebrow} heading={why.heading} id="h-why" />
            <div className="flex min-w-0 flex-col gap-5">
              <p className="max-w-[60ch] text-[1.15rem] leading-[1.65] text-home-ink-2">
                {why.mission}
              </p>
              <p className="text-[1rem] leading-[1.65] text-home-ink-2">{why.body}</p>
            </div>
          </div>
        </section>

        <section className={`${SECTION} ${TINT}`} aria-labelledby="h-team">
          <div className={WRAP}>
            <Intro eyebrow={team.eyebrow} heading={team.heading} id="h-team" lead={team.lead} />
            <PeopleGrid people={team.people} />
          </div>
        </section>

        <section className={`${SECTION} bg-home-forest`} aria-labelledby="h-proof">
          <div className={WRAP}>
            <Intro
              eyebrow={proof.eyebrow}
              heading={proof.heading}
              id="h-proof"
              lead={proof.lead}
              onForest
            />
            <QuoteCards quotes={proof.quotes} />
          </div>
        </section>

        <section className={SECTION} aria-labelledby="h-values">
          <div
            className={`${WRAP} grid grid-cols-2 items-start gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1`}
          >
            <div>
              <Intro eyebrow={values.eyebrow} heading={values.heading} id="h-values" />
              <ul className="mt-8 list-none border-t border-home-rule p-0">
                {values.rules.map((rule) => (
                  <li
                    key={rule.lead}
                    className="border-b border-home-rule py-5 text-[1.05rem] leading-[1.65] text-home-ink-2"
                  >
                    <b className="font-medium text-home-ink">{rule.lead}</b>{" "}
                    {"linkHref" in rule && rule.linkHref ? (
                      <>
                        {rule.rest.replace(rule.linkLabel!, "")}
                        <Link href={rule.linkHref} className="text-home-btn underline">
                          {rule.linkLabel}
                        </Link>
                        .
                      </>
                    ) : (
                      rule.rest
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-w-0 flex-col gap-5">
              <Panel className="!bg-home-paper-2">
                <PanelTitle>{values.dontHeading}</PanelTitle>
                <PlusList items={values.dont} cross />
              </Panel>
              <p className="border-l-2 border-home-rule pl-5 text-[0.95rem] leading-[1.65] text-home-ink-2">
                {values.disclaimer}
              </p>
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

      <SalesFooter anchorBase="/" updated={formatDate(PAGES_UPDATED)} />
      <MobileHoursBar />
    </div>
  );
}
