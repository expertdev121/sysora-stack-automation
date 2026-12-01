import type { Metadata } from "next";

import { formatDate } from "@/components/content/ContentShell";
import { HomeFaq, HomeClosing } from "@/components/home/HomeFaq";
import { HomeHero } from "@/components/home/HomeHero";
import { HomePacks } from "@/components/home/HomePacks";
import {
  HomeAgencyStrip,
  HomeFit,
  HomeProblem,
  HomeProof,
  HomeSafe,
  HomeScope,
  HomeWork,
} from "@/components/home/HomeSections";
import { MobileHoursBar } from "@/components/home/MobileHoursBar";
import { SalesFooter } from "@/components/sales/SalesFooter";
import { SalesHeader } from "@/components/sales/SalesHeader";
import { HomeStructuredData } from "@/components/seo/StructuredData";
import { homeMeta } from "@/content/landing/home";
import { PAGES_UPDATED } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

/**
 * The homepage, rebuilt from the December design.
 *
 * The header and footer are the shared ones. They are on eight other
 * pages, so replacing them here would have rebuilt those pages too, and
 * only the homepage was in scope.
 *
 * No SalesProvider: that context exists to share the once/monthly choice
 * between the packages grid and the calculator, and this page sells
 * one-time packs only. Nothing here reads it.
 *
 * `absoluteTitle` because the root layout's title template was not being
 * applied to this segment, so the brand was missing from the one title
 * that matters most. Stating it outright is deterministic.
 */
export const metadata: Metadata = pageMetadata({
  title: homeMeta.title,
  description: homeMeta.description,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <div
      id="page"
      className="overflow-x-clip bg-home-paper font-inter text-home-ink-2"
    >
      <HomeStructuredData />
      {/* The homepage has its own packs, so the header points at them. */}
      <SalesHeader ctaHref="#packages" />

      <main>
        <HomeHero />
        <HomeProblem />
        <HomeWork />
        <HomeScope />
        <HomeProof />
        <HomeSafe />
        <HomeFit />
        <HomePacks />
        <HomeAgencyStrip />
        <HomeFaq />
        <HomeClosing />
      </main>

      <SalesFooter updated={formatDate(PAGES_UPDATED)} />
      <MobileHoursBar href="#packages" />
    </div>
  );
}
