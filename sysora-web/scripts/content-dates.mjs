/**
 * Writes the last time each piece of content actually changed.
 *
 * Every page and every article used to share one hard-coded constant, so
 * the sitemap told Google that all forty-odd URLs changed on the same day
 * and therefore told it nothing. This reads the real answer out of git.
 *
 * Granularity is per file, because that is what the repo gives: the
 * fourteen guides are defined in two content files, so guides in the same
 * file share a date. That is still the date their text last changed,
 * which is the claim a sitemap makes.
 *
 * Where a route has both a page file and a content file, the later of the
 * two wins: a rewrite of the copy and a rewrite of the markup are both
 * changes to what the reader sees.
 *
 * Run by `prebuild`, and the result is committed. Vercel clones shallow
 * and `git log` can come back empty there, in which case the committed
 * copy from the last local run is used rather than a wrong date. Anything
 * with no answer at all falls back to CONTENT_DATE.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src/content/generated/content-dates.json");

/** Route path to the files whose change counts as a change to that page. */
const PAGES = {
  "/": ["src/app/page.tsx", "src/content/landing/home.ts"],
  "/pricing": ["src/app/pricing/page.tsx", "src/content/landing/pricing-page.ts"],
  "/services": ["src/app/services/page.tsx", "src/content/pages.ts"],
  "/for/agencies": ["src/app/for/agencies/page.tsx", "src/content/landing/agencies-page.ts"],
  "/for/local-business": [
    "src/app/for/local-business/page.tsx",
    "src/content/landing/local-business-page.ts",
  ],
  "/guides": ["src/app/guides/page.tsx", "src/content/pages.ts"],
  "/about": ["src/app/about/page.tsx", "src/content/landing/about-page.ts"],
  "/request-estimate": [
    "src/app/request-estimate/page.tsx",
    "src/content/landing/estimate-page.ts",
  ],
  "/refund-guarantee": [
    "src/app/refund-guarantee/page.tsx",
    "src/content/landing/refund-page.ts",
  ],
  "/book-a-call": ["src/app/book-a-call/page.tsx", "src/content/landing/book-call-page.ts"],
  "/contact": ["src/app/contact/page.tsx"],
  "/privacy-policy": ["src/content/legal/privacy.ts"],
  "/terms": ["src/content/legal/terms.ts"],
};

/** Which content file defines each kind of article. */
const ARTICLE_SOURCES = {
  guide: ["src/content/articles/guides-a.ts", "src/content/articles/guides-b.ts"],
  service: ["src/content/articles/services.ts"],
};

function lastCommitIso(file) {
  if (!existsSync(path.join(ROOT, file))) return null;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return out || null;
  } catch {
    return null;
  }
}

/** The later of several files' last commits, as a plain date. */
function latest(files) {
  const found = files.map(lastCommitIso).filter(Boolean);
  if (found.length === 0) return null;
  return found.sort().at(-1).slice(0, 10);
}

const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : { pages: {}, articles: {} };

const pages = {};
for (const [route, files] of Object.entries(PAGES)) {
  const date = latest(files) ?? previous.pages?.[route] ?? null;
  if (date) pages[route] = date;
}

const articles = {};
for (const [kind, files] of Object.entries(ARTICLE_SOURCES)) {
  for (const file of files) {
    const date = lastCommitIso(file)?.slice(0, 10) ?? null;
    if (!date) continue;
    // Every slug defined in this file shares its date.
    const text = readFileSync(path.join(ROOT, file), "utf8");
    for (const m of text.matchAll(/slug:\s*"([a-z0-9-]+)"/g)) {
      articles[`${kind}:${m[1]}`] = date;
    }
  }
}
for (const [key, date] of Object.entries(previous.articles ?? {})) {
  if (!articles[key]) articles[key] = date;
}

const resolved = Object.keys(pages).length + Object.keys(articles).length;
mkdirSync(path.dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify({ pages, articles }, null, 2) + "\n");

console.log(
  `[content-dates] ${Object.keys(pages).length} pages, ${Object.keys(articles).length} articles` +
    (resolved === 0 ? " (nothing resolved, CONTENT_DATE will be used)" : ""),
);
