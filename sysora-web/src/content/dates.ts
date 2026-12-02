import manifest from "./generated/content-dates.json";
import { CONTENT_DATE } from "./articles/types";

/**
 * When each page and article last actually changed.
 *
 * Generated from git by scripts/content-dates.mjs and committed, so the
 * dates survive a shallow clone on the build host. Anything the manifest
 * does not cover falls back to CONTENT_DATE, which is the old behaviour
 * and is wrong but not misleading in a new way.
 *
 * Read these rather than CONTENT_DATE anywhere a date is published: a
 * sitemap or an article header that claims every URL changed on one day
 * is making a claim nobody believes, Google included.
 */

const pages = manifest.pages as Record<string, string | undefined>;
const articles = manifest.articles as Record<string, string | undefined>;

/** Last change for a route, e.g. "/pricing". */
export function pageUpdated(path: string): string {
  return pages[path] ?? CONTENT_DATE;
}

/** Last change for one article, by kind and slug. */
export function articleUpdated(kind: string, slug: string): string {
  return articles[`${kind}:${slug}`] ?? CONTENT_DATE;
}

/** Every route the manifest knows a date for. */
export function datedRoutes(): string[] {
  return Object.keys(pages);
}
