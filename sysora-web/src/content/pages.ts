/**
 * Copy for /guides.
 *
 * This file used to hold hub and entity copy for /services,
 * /case-studies, /pricing, /about and /for/local-business too. No page
 * ever imported any of it. Each of those routes renders its own meta and
 * body copy from src/content/landing, and /case-studies has no route at
 * all because it is a 308 to /about in next.config.ts. The SEO test was
 * reading those objects, so five of the site's main pages were having
 * copy no visitor sees length checked for them. The dead objects are
 * gone and the test reads what each page renders.
 *
 * What is left is rendered by src/app/guides/page.tsx. Prices are not
 * written here.
 */

export const guidesHub = {
  meta: {
    title: "GoHighLevel Guides",
    description:
      "Plain guides to GoHighLevel: A2P 10DLC, setup costs, snapshots, SaaS mode, n8n, the API, CRM migrations and hiring. Checked against vendor documentation.",
  },
  eyebrow: "Guides",
  title: "GoHighLevel guides, checked against the documentation",
  answer:
    "These guides cover the GoHighLevel problems we are asked about most, including A2P registration, setup costs, snapshots, SaaS mode, integrations and migrations. Platform facts are checked against vendor documentation, each page lists its sources and shows the date it was checked, and we say so when the sources disagree.",
} as const;
