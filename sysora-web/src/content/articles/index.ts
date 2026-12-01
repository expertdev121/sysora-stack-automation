import { caseStudies } from "./case-studies";
import { guidesA } from "./guides-a";
import { guidesB } from "./guides-b";
import { services } from "./services";
import { articlePath, type Article, type ArticleKind } from "./types";

export { caseStudies, services };
export * from "./types";

export const guides: readonly Article[] = [...guidesA, ...guidesB];

/**
 * Everything the site publishes. The case studies are deliberately
 * absent: /case-studies and its four pages are 302'd to /about in
 * next.config.ts, so they must not reach the sitemap, llms.txt or a
 * related-reading block. The copy is still exported above, ready for
 * the day they go back up.
 */
export const allArticles: readonly Article[] = [...services, ...guides];

export function findArticle(kind: ArticleKind, slug: string): Article | undefined {
  return allArticles.find((a) => a.kind === kind && a.slug === slug);
}

export function findByPath(path: string): Article | undefined {
  return allArticles.find((a) => articlePath(a) === path);
}
