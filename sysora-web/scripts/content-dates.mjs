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
 * Run by `prebuild`, and the result is committed, because the answer can
 * only be read where the history is. On a build host it is not: see the
 * check further down for what Vercel's clone actually returns and why
 * the committed copy wins there. Anything with no answer at all falls
 * back to CONTENT_DATE.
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
  "/services": ["src/app/services/page.tsx", "src/content/landing/services-page.ts"],
  "/gohighlevel-help": [
    "src/app/gohighlevel-help/page.tsx",
    "src/content/landing/ghl-help-page.ts",
  ],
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

function git(args) {
  try {
    return execFileSync("git", args, {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

function lastCommitIso(file) {
  if (!existsSync(path.join(ROOT, file))) return null;
  return git(["log", "-1", "--format=%cI", "--", file]) || null;
}

/** The later of several files' last commits, as a plain date. */
function latest(files) {
  const found = files.map(lastCommitIso).filter(Boolean);
  if (found.length === 0) return null;
  return found.sort().at(-1).slice(0, 10);
}

const previous = existsSync(OUT)
  ? JSON.parse(readFileSync(OUT, "utf8"))
  : { pages: {}, articles: {} };

// What git says, before any fallback, so the checks below are judging
// git's answer and not the committed copy.
const fromGit = { pages: {}, articles: {} };
for (const [route, files] of Object.entries(PAGES)) {
  const date = latest(files);
  if (date) fromGit.pages[route] = date;
}
for (const [kind, files] of Object.entries(ARTICLE_SOURCES)) {
  for (const file of files) {
    const date = lastCommitIso(file)?.slice(0, 10) ?? null;
    if (!date) continue;
    // Every slug defined in this file shares its date.
    const text = readFileSync(path.join(ROOT, file), "utf8");
    for (const m of text.matchAll(/slug:\s*"([a-z0-9-]+)"/g)) {
      fromGit.articles[`${kind}:${m[1]}`] = date;
    }
  }
}

/**
 * Whether this checkout's history can answer "when did this file last
 * change".
 *
 * On a build host it usually cannot. Vercel clones in under half a
 * second, and in that clone `git log -1 -- <file>` answers with the head
 * commit for every path it is asked about, because the history that
 * would say otherwise was never fetched. The answer is not empty, so the
 * old guard never fired: the first production build wrote the same date
 * onto all thirty-five URLs, which is the one thing an accurate lastmod
 * was meant to stop.
 *
 * So the plausibility of the answer is checked, not the shape of the
 * repository. Forty-odd files spread across legal text, article content
 * and page components do not all change in one commit. If they all come
 * back as the head commit's date, git has told us nothing and the
 * committed copy from the last full-history run is the better answer.
 */
const headDate = git(["log", "-1", "--format=%cI"]).slice(0, 10);
const answers = [...Object.values(fromGit.pages), ...Object.values(fromGit.articles)];
const shallow = git(["rev-parse", "--is-shallow-repository"]) === "true";
const commits = Number(git(["rev-list", "--count", "HEAD"]) || "0");
const allHead = answers.length > 1 && headDate !== "" && answers.every((d) => d === headDate);

let reason = null;
if (shallow) reason = "the clone is shallow";
else if (commits < 2) reason = "the clone has one commit";
else if (allHead) reason = `every file came back as ${headDate}`;

const trusted = reason === null ? fromGit : { pages: {}, articles: {} };

const pages = {};
for (const route of Object.keys(PAGES)) {
  const date = trusted.pages[route] ?? previous.pages?.[route] ?? null;
  if (date) pages[route] = date;
}

const articles = { ...(previous.articles ?? {}), ...trusted.articles };

mkdirSync(path.dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify({ pages, articles }, null, 2) + "\n");

const counts = `${Object.keys(pages).length} pages, ${Object.keys(articles).length} articles`;
if (reason) {
  console.log(`[content-dates] ${counts}, kept from the committed copy: ${reason}`);
} else if (Object.keys(pages).length + Object.keys(articles).length === 0) {
  console.log("[content-dates] nothing resolved, CONTENT_DATE will be used");
} else {
  console.log(`[content-dates] ${counts}, read from git`);
}
