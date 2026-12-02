import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { allArticles, articlePath } from "@/content/articles";
import { pageUpdated } from "@/content/dates";

/**
 * The sitemap.
 *
 * lastModified is the date that URL's content last changed, read from
 * git by scripts/content-dates.mjs. It used to be one constant shared by
 * every URL, which told Google that the whole site changed on the same
 * day and so told it nothing at all. Before that it was the time of the
 * request, which was worse.
 *
 * No changeFrequency and no priority. Google has said for years that it
 * ignores both, and a priority we invent is a claim we cannot support.
 * An accurate lastModified is the only hint here worth sending.
 *
 * /case-studies and its four pages are absent: they 308 to /about, and a
 * redirect in a sitemap is a crawl error.
 *
 * /checkout/hours is deliberately not listed either. It stays crawlable,
 * because robots.txt has a specific Allow for it, but it is a step in
 * buying and not a page anyone should arrive on from a search. Also
 * absent: its ?hours= variants, /checkout/[reference], /admin/*, /api/*
 * and the per-reference request and thank-you pages, private to one
 * customer.
 */

const PAGES = [
  "",
  "/pricing",
  "/services",
  "/gohighlevel-help",
  "/for/agencies",
  "/for/local-business",
  "/guides",
  "/about",
  "/request-estimate",
  "/refund-guarantee",
  "/book-a-call",
  "/contact",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  return [
    ...PAGES.map((path) => ({
      url: `${base}${path}`,
      lastModified: pageUpdated(path === "" ? "/" : path),
    })),
    ...allArticles.map((article) => ({
      url: `${base}${articlePath(article)}`,
      lastModified: article.modified,
    })),
  ];
}
