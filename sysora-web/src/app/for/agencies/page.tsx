import type { Metadata } from "next";
import Link from "next/link";

import { formatDate } from "@/components/content/ContentShell";
import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import {
  ClosingBand,
  Eyebrow,
  FaqBlock,
  Heading,
  HoursButton,
  IndexList,
  Intro,
  NeverNote,
  PackSubset,
  PageHero,
  QuoteCards,
  Rules,
  SECTION,
  TINT,
  UnsureRow,
  Vault,
  WRAP,
} from "@/components/pages/PageBits";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { JsonLd } from "@/components/seo/StructuredData";
import {
  agenciesMeta,
  closing,
  faq,
  hero,
  packsSection,
  problem,
  proof,
  safe,
  work,
} from "@/content/landing/agencies-page";
import { packs } from "@/content/landing/sales";
import { PAGES_UPDATED } from "@/content/pages";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/for/agencies";

export const metadata: Metadata = pageMetadata({
  title: agenciesMeta.title,
  description: agenciesMeta.description,
  path: PATH,
});

const packRows = packsSection.rows.map((row) => {
  const pack = packs.find((p) => p.hours === row.hours)!;
  return { ...row, price: pack.price, rate: pack.rate };
});

export default function AgenciesPage() {
  const crumbs = [{ name: "For agencies", path: PATH }];

  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd
        graph={pageGraph({
          path: PATH,
          name: `${agenciesMeta.title} | Sysora Stack`,
          description: agenciesMeta.description,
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
          facts={hero.facts}
          factsLabel="How agency work runs"
        />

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
            </div>
          </div>
        </section>

        <section className={SECTION} id="refund" aria-labelledby="h-safe">
          <div
            className={`${WRAP} grid grid-cols-2 items-start gap-[clamp(40px,6vw,88px)] to-900:grid-cols-1`}
          >
            <div>
              <Intro eyebrow={safe.eyebrow} heading={safe.heading} id="h-safe" />
              <p className="mt-[18px] max-w-[60ch] text-[1.15rem] leading-[1.65] text-home-ink-2">
                {safe.lead}
              </p>
              <Rules items={safe.rules} />
              <div className="mt-9">
                <HoursButton href="#packs">{safe.cta}</HoursButton>
              </div>
            </div>
            <div>
              <Vault
                eyebrow={safe.vaultEyebrow}
                heading={safe.vaultHeading}
                terms={safe.vaultTerms}
                linkLabel={safe.vaultLink}
                linkHref="/refund-guarantee"
              />
              <NeverNote lead={safe.neverLead} body={safe.never} />
            </div>
          </div>
        </section>

        <section className={`${SECTION} ${TINT}`} aria-labelledby="h-svc">
          <div className={WRAP}>
            <Intro eyebrow={work.eyebrow} heading={work.heading} id="h-svc" />
            <IndexList items={work.items} />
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
            <QuoteCards quotes={proof.quotes} twoUp />
          </div>
        </section>

        <section className={SECTION} id="packs" aria-labelledby="h-packs">
          <div className={WRAP}>
            <Intro eyebrow={packsSection.eyebrow} heading={packsSection.heading} id="h-packs" />
            <PackSubset rows={packRows} columns={5} />
            <p className="mt-6 max-w-[92ch] text-[0.88rem] leading-[1.65] text-home-ink-3">
              {packsSection.fineBefore}
              <Link href="/request-estimate" className="text-home-btn underline">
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
              linkHref="/request-estimate"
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

      <SalesFooter anchorBase="/" updated={formatDate(PAGES_UPDATED)} />
      <MobileHoursBar href="#packs" packsId="packs" />
    </div>
  );
}
