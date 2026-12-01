import type { Metadata } from "next";

import { formatDate } from "@/components/content/ContentShell";
import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import {
  Body,
  Heading,
  PageHero,
  Panel,
  PanelTitle,
  QuietLink,
  SECTION,
  WRAP,
} from "@/components/pages/PageBits";
import { EstimateForm } from "@/components/sales/EstimateForm";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { JsonLd } from "@/components/seo/StructuredData";
import { estimate } from "@/content/landing/estimate";
import { estimatePage as copy } from "@/content/landing/estimate-page";
import { PAGES_UPDATED } from "@/content/pages";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/request-estimate";

export const metadata: Metadata = pageMetadata({
  title: estimate.meta.title,
  description: estimate.meta.description,
  path: PATH,
});

/**
 * /request-estimate, rebuilt from the December design.
 *
 * <EstimateForm /> is deliberately untouched. It carries the live
 * submit handler, where the request goes, and the field options the
 * live page already uses. Only the page around it is new.
 */
export default function RequestEstimatePage() {
  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd
        graph={pageGraph({
          path: PATH,
          name: `${estimate.meta.title} | Sysora Stack`,
          description: estimate.meta.description,
          crumbs: [{ name: "Request an estimate", path: PATH }],
        })}
      />
      <SalesHeader />

      <main>
        <PageHero
          eyebrow={copy.eyebrow}
          headline={copy.headline}
          headlineAccent={copy.headlineAccent}
          lead={copy.lead}
          facts={copy.facts}
          factsLabel="What a scope costs"
        />

        <section className={SECTION} aria-labelledby="h-form">
          <div
            className={`${WRAP} grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1`}
          >
            <div className="flex min-w-0 flex-col gap-5">
              <Heading id="h-form" small>
                {copy.formHeading}
              </Heading>
              <EstimateForm />
            </div>

            <div className="flex min-w-0 flex-col gap-5">
              <Panel className="!bg-home-paper-2">
                <PanelTitle>{copy.nextHeading}</PanelTitle>
                <ul className="m-0 list-none border-t border-home-rule p-0">
                  {copy.next.map((item) => (
                    <li
                      key={item.lead}
                      className="border-b border-home-rule py-5 text-[1.05rem] leading-[1.65] text-home-ink-2"
                    >
                      <b className="font-medium text-home-ink">{item.lead}</b> {item.rest}
                    </li>
                  ))}
                </ul>
                <p className="text-[0.9rem] leading-[1.65] text-home-ink-3">{copy.nextNote}</p>
              </Panel>

              <Panel>
                <PanelTitle>{copy.knowHeading}</PanelTitle>
                <Body>{copy.knowBody}</Body>
                <p>
                  <QuietLink href="/pricing#packages">{copy.knowLink} →</QuietLink>
                </p>
              </Panel>

              <Panel>
                <PanelTitle>{copy.callHeading}</PanelTitle>
                <Body>{copy.callBody}</Body>
                <p>
                  <QuietLink href="/book-a-call">{copy.callLink} →</QuietLink>
                </p>
              </Panel>
            </div>
          </div>
        </section>
      </main>

      <SalesFooter anchorBase="/" updated={formatDate(PAGES_UPDATED)} />
      <MobileHoursBar />
    </div>
  );
}
