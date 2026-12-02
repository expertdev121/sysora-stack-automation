import type { Metadata } from "next";
import Link from "next/link";

import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import {
  ClosingBand,
  Eyebrow,
  FaqBlock,
  FlowCard,
  Heading,
  IndexList,
  Intro,
  PackSubset,
  PageHero,
  QuietLink,
  SECTION,
  ScopeSteps,
  TINT,
  UnsureRow,
  WRAP,
} from "@/components/pages/PageBits";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { JsonLd } from "@/components/seo/StructuredData";
import {
  closing,
  faq,
  hero,
  localMeta,
  packsSection,
  problem,
  proof,
  scope,
  work,
} from "@/content/landing/local-business-page";
import { packs } from "@/content/landing/sales";
import { QuoteCards } from "@/components/pages/PageBits";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/for/local-business";

export const metadata: Metadata = pageMetadata({
  title: localMeta.title,
  description: localMeta.description,
  path: PATH,
});

/** Price and rate come from `packs`, so this page cannot quote a stale figure. */
const packRows = packsSection.rows.map((row) => {
  const pack = packs.find((p) => p.hours === row.hours)!;
  return { ...row, price: pack.price, rate: pack.rate, local: true };
});

export default function LocalBusinessPage() {
  const crumbs = [{ name: "For local businesses", path: PATH }];

  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd
        graph={pageGraph({
          path: PATH,
          name: `${localMeta.title} | Sysora Stack`,
          description: localMeta.description,
          crumbs,
          faq: faq.items,
        })}
      />
      <SalesHeader ctaHref="#packs" />

      <main>
        <PageHero
          eyebrow={hero.eyebrow}
          headline={hero.headline}
          headlineAccent={hero.headlineAccent}
          lead={hero.lead}
          cta={{ label: hero.cta, href: "#packs" }}
          note={hero.note}
          factsLabel={hero.flowTitle}
        >
          <FlowCard title={hero.flowTitle} steps={hero.flow} />
        </PageHero>

        <section className={`${SECTION} bg-home-forest`} aria-labelledby="h-problem">
          <div
            className={`${WRAP} grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(32px,6vw,96px)] to-860:grid-cols-1`}
          >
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
              <p className="mt-6 max-w-[58ch] text-[1.1rem] leading-[1.65] text-home-on-forest-2">
                {problem.helpBefore}
                <Link href="/gohighlevel-help" className="text-home-emerald underline">
                  {problem.helpLink}
                </Link>
                {problem.helpAfter}
              </p>
            </div>
          </div>
        </section>

        <section className={SECTION} aria-labelledby="h-svc">
          <div className={WRAP}>
            <Intro eyebrow={work.eyebrow} heading={work.heading} id="h-svc" />
            <IndexList items={work.items} />
            <p className="mt-8">
              <QuietLink href="/services">{work.link} →</QuietLink>
            </p>
          </div>
        </section>

        <section className={`${SECTION} ${TINT}`} id="how" aria-labelledby="h-how">
          <div className={WRAP}>
            <Intro
              eyebrow={scope.eyebrow}
              heading={scope.heading}
              id="h-how"
              lead={scope.lead}
            />
            <ScopeSteps steps={scope.steps} />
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

        <section className={SECTION} id="packs" aria-labelledby="h-packs">
          <div className={WRAP}>
            <Intro
              eyebrow={packsSection.eyebrow}
              heading={packsSection.heading}
              id="h-packs"
            />
            <PackSubset rows={packRows} columns={2} />
            <p className="mt-6 max-w-[92ch] text-[0.88rem] leading-[1.65] text-home-ink-3">
              {packsSection.fineBefore}
              <Link href="/refund-guarantee" className="text-home-btn underline">
                {packsSection.fineLink1}
              </Link>
              {packsSection.fineMiddle}
              <Link href="/pricing" className="text-home-btn underline">
                {packsSection.fineLink2}
              </Link>
              {packsSection.fineAfter}
            </p>
            <UnsureRow
              heading={packsSection.unsureHeading}
              body={packsSection.unsure}
              linkLabel={packsSection.unsureLink}
              linkHref="/book-a-call"
            />
          </div>
        </section>

        <FaqBlock eyebrow={faq.eyebrow} heading={faq.heading} items={faq.items} tinted />

        <ClosingBand
          heading={closing.heading}
          lead={closing.lead}
          cta={{ label: closing.cta, href: "#packs" }}
          note={closing.note}
          unsureBefore={closing.unsureBefore}
          unsureLabel={closing.unsureLink}
          unsureHref="/book-a-call"
        />
      </main>

      <SalesFooter anchorBase="/" />
      <MobileHoursBar href="#packs" packsId="packs" />
    </div>
  );
}
