import type { Metadata } from "next";

import { formatDate } from "@/components/content/ContentShell";
import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import { BookingEmbed } from "@/components/pages/BookingEmbed";
import {
  Heading,
  HoursButton,
  PageHero,
  Panel,
  PanelTitle,
  PlusList,
  SECTION,
  WRAP,
} from "@/components/pages/PageBits";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { JsonLd } from "@/components/seo/StructuredData";
import { booking } from "@/content/landing/booking";
import { bookCallPage as copy } from "@/content/landing/book-call-page";
import { PAGES_UPDATED } from "@/content/pages";
import { pageGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/book-a-call";

export const metadata: Metadata = pageMetadata({
  title: booking.meta.title,
  description: booking.meta.description,
  path: PATH,
});

export default function BookACallPage() {
  return (
    <div id="page" className="overflow-x-clip bg-home-paper font-inter text-home-ink-2">
      <JsonLd
        graph={pageGraph({
          path: PATH,
          name: `${booking.meta.title} | Sysora Stack`,
          description: booking.meta.description,
          crumbs: [{ name: "Book a call", path: PATH }],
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
          factsLabel="The call at a glance"
        />

        <section className={SECTION} aria-labelledby="h-book">
          <div
            className={`${WRAP} grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1`}
          >
            <div className="flex min-w-0 flex-col gap-5">
              <Heading id="h-book" small>
                {copy.bookHeading}
              </Heading>
              <div className="overflow-hidden rounded-[18px] border border-home-rule bg-home-paper">
                <BookingEmbed />
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-5">
              <Panel className="!bg-home-paper-2">
                <PanelTitle>{copy.coversHeading}</PanelTitle>
                <PlusList items={copy.covers} />
              </Panel>
              <Panel>
                <PanelTitle>{copy.isntHeading}</PanelTitle>
                <PlusList items={copy.isnt} cross />
              </Panel>
            </div>
          </div>
        </section>

        <section className="bg-home-forest px-5 py-10" aria-label="Skip the call">
          <div className={`${WRAP} flex flex-wrap items-center justify-between gap-5`}>
            <p className="max-w-[68ch] text-[1.05rem] leading-[1.65] text-home-on-forest-2">
              <b className="font-jakarta text-home-on-forest">{copy.skipLead}</b> {copy.skipBody}
            </p>
            <HoursButton href="/pricing#packages">{copy.skipCta}</HoursButton>
          </div>
        </section>
      </main>

      <SalesFooter anchorBase="/" updated={formatDate(PAGES_UPDATED)} />
      <MobileHoursBar />
    </div>
  );
}
