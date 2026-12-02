import { articleUpdated } from "@/content/dates";
import { serviceForGuide } from "@/content/guide-services";

import { caseStudies } from "./case-studies";
import { guidesA } from "./guides-a";
import { guidesB } from "./guides-b";
import { services } from "./services";
import { articlePath, type Article, type ArticleKind } from "./types";

export { caseStudies, services };
export * from "./types";

/**
 * The real last-changed date, rather than the one constant every article
 * used to share. Applied here so every consumer gets it: the sitemap,
 * the article header, the Article schema and the OG article tags.
 */
function dated(articles: readonly Article[]): readonly Article[] {
  return articles.map((article) => ({
    ...article,
    modified: articleUpdated(article.kind, article.slug),
  }));
}

/**
 * Every guide ends by pointing at the service that does the work it
 * describes. Appended from the map rather than written into each
 * article, so the guide-to-service and service-to-guide directions
 * cannot disagree. Left alone where the article already links it.
 */
function withServiceLink(articles: readonly Article[]): readonly Article[] {
  return articles.map((article) => {
    const service = serviceForGuide(article.slug);
    if (!service || article.related.includes(service)) return article;
    return { ...article, related: [...article.related, service] };
  });
}

export const guides: readonly Article[] = withServiceLink(dated([...guidesA, ...guidesB]));

/**
 * Everything the site publishes. The case studies are deliberately
 * absent: /case-studies and its four pages are 302'd to /about in
 * next.config.ts, so they must not reach the sitemap, llms.txt or a
 * related-reading block. The copy is still exported above, ready for
 * the day they go back up.
 */
export const allArticles: readonly Article[] = [...dated(services), ...guides];

export function findArticle(kind: ArticleKind, slug: string): Article | undefined {
  return allArticles.find((a) => a.kind === kind && a.slug === slug);
}

export function findByPath(path: string): Article | undefined {
  return allArticles.find((a) => articlePath(a) === path);
}
