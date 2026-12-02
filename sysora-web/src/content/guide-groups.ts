import { guides } from "@/content/articles";
import type { Article } from "@/content/articles";

/**
 * How /guides is grouped.
 *
 * Fourteen cards in one undifferentiated grid asked the reader to scan
 * every title to find the one about migrations. The groups are the
 * reasons somebody arrives: working out a cost, getting phone numbers
 * approved, a workflow that will not fire, moving off another CRM, or
 * deciding whether to hire.
 *
 * Slugs rather than titles, because a title is copy and will be edited.
 * A slug that stops resolving is caught by the test below rather than
 * silently dropping a guide off the page.
 */

export const GUIDE_GROUPS: readonly { heading: string; slugs: readonly string[] }[] = [
  {
    heading: "Setup and costs",
    slugs: ["gohighlevel-setup-cost", "gohighlevel-snapshots", "gohighlevel-saas-mode-setup"],
  },
  {
    heading: "A2P and phone",
    slugs: ["a2p-10dlc-registration-gohighlevel", "gohighlevel-missed-call-text-back"],
  },
  {
    heading: "Workflows and automation",
    slugs: [
      "gohighlevel-workflow-not-triggering",
      "n8n-gohighlevel-integration",
      "gohighlevel-api",
    ],
  },
  {
    heading: "Migrations to GoHighLevel",
    slugs: [
      "migrate-hubspot-to-gohighlevel",
      "migrate-activecampaign-to-gohighlevel",
      "migrate-keap-to-gohighlevel",
      "migrate-pipedrive-to-gohighlevel",
    ],
  },
  {
    heading: "Hiring help",
    slugs: ["gohighlevel-vs-in-house-hire", "hire-gohighlevel-developer"],
  },
];

export type GuideGroup = { heading: string; items: Article[] };

/**
 * The groups, resolved to articles.
 *
 * Anything not named in a group is appended under "More guides" rather
 * than dropped, so adding a guide and forgetting to file it leaves it
 * visible and findable instead of invisible.
 */
export function guideGroups(): GuideGroup[] {
  const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));
  const filed = new Set<string>();

  const groups = GUIDE_GROUPS.map((group) => {
    const items = group.slugs
      .map((slug) => {
        const guide = bySlug.get(slug);
        if (guide) filed.add(slug);
        return guide;
      })
      .filter((guide): guide is Article => Boolean(guide));
    return { heading: group.heading, items };
  }).filter((group) => group.items.length > 0);

  const unfiled = guides.filter((guide) => !filed.has(guide.slug));
  return unfiled.length > 0 ? [...groups, { heading: "More guides", items: [...unfiled] }] : groups;
}
