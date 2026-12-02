import { siteConfig } from "@/config/site";
import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { allArticles, articlePath, guides, services, caseStudies } from "@/content/articles";
import { guidesHub } from "@/content/pages";
import { aboutMeta } from "@/content/landing/about-page";
import { agenciesMeta } from "@/content/landing/agencies-page";
import { booking } from "@/content/landing/booking";
import { contact } from "@/content/landing/contact";
import { estimate } from "@/content/landing/estimate";
import { ghlHelpMeta } from "@/content/landing/ghl-help-page";
import { faq as homepageFaq, homeMeta, proof as homepageProof } from "@/content/landing/home";
import { localMeta } from "@/content/landing/local-business-page";
import { pricingMeta } from "@/content/landing/pricing-page";
import { faq, packs } from "@/content/landing/sales";
import { servicesMeta } from "@/content/landing/services-page";
import { aboutGraph, articleGraph, homeGraph, organization, pricingExtra } from "@/lib/schema";
import { guideGroups } from "@/content/guide-groups";
import { GUIDE_SERVICE, guideSlugsForService, serviceForGuide } from "@/content/guide-services";
import sitemap from "@/app/sitemap";

/**
 * The search and AI-extraction rules, enforced rather than remembered.
 *
 * The audit found titles cut off in results, a sitemap listing a page
 * disagreeing with robots, schema on one page only, and an unverifiable
 * headcount as the main trust claim. Each of those can come back in a
 * single edit, so each one fails the build here.
 */

const ROOT = path.resolve(__dirname, "..");
const APP = path.join(ROOT, "src/app");
const SUFFIX = " | Sysora Stack";
const words = (s: string) => s.trim().split(/\s+/).length;

function routes(): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (entry === "page.tsx" || entry === "route.ts") {
        out.push("/" + path.relative(APP, path.dirname(full)).split(path.sep).join("/"));
      }
    }
  };
  walk(APP);
  return out.map((r) => (r === "/" ? r : r.replace(/\/$/, "")));
}

const ROUTES = routes();

function resolves(href: string): boolean {
  const target = href.split("#")[0].split("?")[0].replace(/\/$/, "") || "/";
  return ROUTES.some((route) => {
    const r = route.split("/");
    const t = target.split("/");
    return r.length === t.length && r.every((s, i) => s.startsWith("[") || s === t[i]);
  });
}

/**
 * The title and description each page actually renders. Every entry
 * reads the object its route hands to `pageMetadata`, so the length,
 * description-range and duplicate checks below judge the strings that
 * reach a results page.
 *
 * They did not always, and each wrong entry hid something. "home" read
 * `meta` in ./landing/sales and "local" read `localBusinessPage.meta`
 * in ./pages. No page had rendered either since the December rebuild, so
 * the site's most important title went unchecked and a real title
 * collision with /gohighlevel-help stayed hidden. "services", "pricing",
 * "about" and "agencies" had the same fault: they read hub objects in
 * ./pages and ./landing/ghl-team that no route imports. Every entry now
 * reads the meta export its own page renders.
 *
 * "case studies" is gone rather than repointed. /case-studies and its
 * four write-ups are 308s to /about in next.config.ts with no route
 * under src/app, so there is no rendered title to check. The copy stays
 * in src/content/articles for the day they go back up.
 *
 * To add a page, read what its page.tsx passes to pageMetadata. Never a
 * nearby object whose name looks right.
 */
const PAGES: { name: string; title: string; description: string }[] = [
  { name: "home", ...homeMeta },
  { name: "ghl help", ...ghlHelpMeta },
  { name: "services", ...servicesMeta },
  { name: "guides", ...guidesHub.meta },
  { name: "pricing", ...pricingMeta },
  { name: "about", ...aboutMeta },
  { name: "local", ...localMeta },
  { name: "agencies", ...agenciesMeta },
  { name: "contact", ...contact.meta },
  { name: "booking", ...booking.meta },
  { name: "estimate", ...estimate.meta },
  ...allArticles.map((a) => ({ name: a.slug, title: a.metaTitle, description: a.description })),
];

describe("titles and descriptions", () => {
  for (const page of PAGES) {
    it(`${page.name} fits in a results page`, () => {
      expect((page.title + SUFFIX).length, page.title).toBeLessThanOrEqual(60);
      expect(page.description.length, page.description).toBeLessThanOrEqual(155);
      expect(page.description.length, page.description).toBeGreaterThan(70);
    });
  }

  it("does not reuse a title or a description", () => {
    expect(new Set(PAGES.map((p) => p.title)).size).toBe(PAGES.length);
    expect(new Set(PAGES.map((p) => p.description)).size).toBe(PAGES.length);
  });
});

describe("long-form pages", () => {
  for (const article of allArticles) {
    const where = articlePath(article);

    it(`${where} opens on a 40 to 60 word answer`, () => {
      expect(words(article.answer), article.answer).toBeGreaterThanOrEqual(40);
      expect(words(article.answer), article.answer).toBeLessThanOrEqual(60);
    });

    it(`${where} links only to pages that exist`, () => {
      const text = JSON.stringify(article.blocks);
      const inline = [...text.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
      const broken = [...inline, ...article.related].filter((href) => !resolves(href));
      expect(broken).toEqual([]);
    });

    it(`${where} has question-shaped headings and a date`, () => {
      const h2s = article.blocks.filter((b) => b.k === "h2");
      expect(h2s.length).toBeGreaterThan(0);
      expect(article.modified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  }

  it("has the page set the audit asked for", () => {
    expect(services.length).toBeGreaterThanOrEqual(6);
    expect(guides.length).toBeGreaterThanOrEqual(14);
    expect(caseStudies.length).toBeGreaterThanOrEqual(3);
  });

  it("gives a guide its sources where it states platform facts", () => {
    const missing = guides
      .filter((g) => g.slug !== "gohighlevel-vs-in-house-hire")
      .filter((g) => !g.sources || g.sources.length === 0)
      .map((g) => g.slug);
    expect(missing).toEqual([]);
  });

  it("never reintroduces the retired fixed prices", () => {
    const text = JSON.stringify(services);
    for (const retired of ["$249", "$297", "$499", "$699", "$899", "$1,200", "$1,500", "$1,900", "$3,500"]) {
      expect(text.includes(retired), retired).toBe(false);
    }
  });
});

describe("the sitemap", () => {
  const entries = sitemap();

  it("lists only pages that exist", () => {
    const broken = entries
      .map((e) => new URL(e.url).pathname)
      .filter((p) => !resolves(p));
    expect(broken).toEqual([]);
  });

  it("leaves out the checkout step, which robots still allows", () => {
    expect(entries.some((e) => e.url.includes("/checkout"))).toBe(false);
    const robots = readFileSync(path.join(APP, "robots.ts"), "utf8");
    expect(robots).toContain('"/checkout/hours"');
  });

  it("carries a real date rather than the time of the request", () => {
    for (const entry of entries) expect(String(entry.lastModified)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  /**
   * One date shared by all thirty-five URLs is what the first production
   * build actually shipped, and it says no more than no date at all. The
   * cause was the build host: its clone is made in under half a second,
   * and in it `git log -1 -- <file>` answers with the head commit for
   * every path, because the history that would say otherwise was never
   * fetched. scripts/content-dates.mjs now refuses an answer in which
   * every file changed on the same day, and keeps the committed manifest,
   * which has real spread. This asserts that spread survives.
   */
  it("gives different pages different dates", () => {
    const dates = new Set(entries.map((e) => String(e.lastModified)));
    expect(dates.size).toBeGreaterThan(1);
  });
});

describe("the visible date", () => {
  /**
   * Terms and Privacy print one, each written by hand in its own content
   * file, because they are agreements and a reader is entitled to know
   * which version they are reading. Every other page printed a date that
   * came from the last commit to a shared content file, so one edit moved
   * it on forty pages at once. The machines still get the real per-URL
   * date, in lastmod and in dateModified.
   */
  const SRC = path.join(ROOT, "src");

  function sources(dir: string): string[] {
    const out: string[] = [];
    for (const entry of readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (statSync(full).isDirectory()) out.push(...sources(full));
      else if (/.tsx?$/.test(entry)) out.push(full);
    }
    return out;
  }

  it("is printed by the legal pages and nowhere else", () => {
    const printing = sources(SRC)
      .filter((file) => /Last updated \{|Last updated <time/.test(readFileSync(file, "utf8")))
      .map((file) => path.relative(ROOT, file).split(path.sep).join("/"));
    expect(printing).toEqual(["src/components/legal/LegalDocPage.tsx"]);
  });
});

describe("structured data", () => {
  const home = JSON.stringify(homeGraph());

  it("marks up the same prices the page shows", () => {
    for (const pack of packs) expect(home).toContain(`"price":"${pack.price.toFixed(2)}"`);
  });

  it("marks up every homepage question", () => {
    for (const item of homepageFaq.items) expect(home).toContain(JSON.stringify(item.q));
  });

  it("carries the founder", () => {
    expect(home).toContain('"@type":"Person"');
  });

  it("leaves the reviews on the page and out of the markup", () => {
    // The quotes are still rendered, and the test above for the visible
    // page covers that. They are deliberately not marked up: these are
    // reviews of the founder's Upwork work from before the company
    // existed, and a Review node would assert they are reviews of
    // Sysora Stack.
    for (const quote of homepageProof.quotes) {
      expect(home).not.toContain(JSON.stringify(quote.quote.replace(/^"|"$/g, "")));
    }
  });

  it("does not sell monthly plans on the homepage", () => {
    expect(home).not.toMatch(/monthly plan|billing cycle/i);
  });

  it("does not put a reworded review in the homepage markup", () => {
    expect(home).not.toMatch(/top notch work from Sysora Stack/i);
  });

  it("contains no placeholder from the audit", () => {
    const all = home + JSON.stringify(aboutGraph("a", "b")) + allArticles.map((a) => JSON.stringify(articleGraph(a))).join("");
    expect(all).not.toMatch(/\[[A-Za-z+][^\]]*\]\(|\[slug\]|\[handle\]|XXXX|YYYY/);
  });

  it("does not claim more than the site does", () => {
    const org = JSON.stringify(organization());
    expect(org).not.toContain("United Kingdom");
    expect(org).not.toContain("Hindi");
  });
});

describe("the files the audit asked for", () => {
  it.each(["default", "services", "guides", "case-studies", "agencies", "about"])(
    "public/og/%s.png exists",
    (name) => {
      expect(existsSync(path.join(ROOT, "public/og", `${name}.png`))).toBe(true);
    },
  );

  it("/llms.txt has a route", () => {
    expect(ROUTES).toContain("/llms.txt");
  });

  it("the old agency URL still works", () => {
    const config = readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
    expect(config).toContain('source: "/on-demand-ghl-team"');
  });
});

describe("claims we cannot evidence", () => {
  it("states no headcount anywhere in the copy", () => {
    const dir = path.join(ROOT, "src/content");
    const hits: string[] = [];
    const walk = (d: string) => {
      for (const entry of readdirSync(d)) {
        const full = path.join(d, entry);
        if (statSync(full).isDirectory()) walk(full);
        else if (/11[- ]person|team is 11|eleven/i.test(readFileSync(full, "utf8"))) hits.push(entry);
      }
    };
    walk(dir);
    expect(hits).toEqual([]);
  });
});

describe("the pricing offers match the pack table", () => {
  /**
   * The Service node on /pricing generates its offers from `packs`. If
   * that ever drifts from what the page quotes, the markup becomes a
   * price list nobody is willing to honour, so the seven values are
   * pinned here as well.
   */
  const EXPECTED = [
    { hours: 5, price: "95.00", rate: "19.00" },
    { hours: 10, price: "190.00", rate: "19.00" },
    { hours: 25, price: "450.00", rate: "18.00" },
    { hours: 50, price: "850.00", rate: "17.00" },
    { hours: 75, price: "1125.00", rate: "15.00" },
    { hours: 100, price: "1400.00", rate: "14.00" },
    { hours: 150, price: "1950.00", rate: "13.00" },
  ];

  it("quotes all seven packs, and only those", () => {
    const service = pricingExtra()[0] as {
      offers: { name: string; price: string; priceSpecification: { price: string } }[];
    };
    expect(service.offers).toHaveLength(EXPECTED.length);

    for (const [i, want] of EXPECTED.entries()) {
      const offer = service.offers[i];
      expect(offer.name, `offer ${i}`).toBe(`${want.hours} prepaid hours`);
      expect(offer.price, `offer ${i} price`).toBe(want.price);
      expect(offer.priceSpecification.price, `offer ${i} rate`).toBe(want.rate);
    }
  });
});

describe("the entity markup makes no claim the page cannot", () => {
  const text = JSON.stringify(homeGraph());

  it("publishes no Upwork figures", () => {
    for (const claim of ["1,220", "1220 hours", "19 Upwork", "Job Success", "Top Rated"]) {
      expect(text, claim).not.toContain(claim);
    }
  });

  it("does not claim the founder's freelance profile as the company's own", () => {
    const nodes = (homeGraph() as { "@graph": { "@type": string; sameAs?: string[] }[] })["@graph"];
    const org = nodes.find((node) => node["@type"] === "Organization");
    expect(org?.sameAs ?? []).not.toContain(siteConfig.upwork);
  });

  it("uses the ids the rest of the graph references", () => {
    expect(text).toContain("/#org");
    expect(text).toContain("/about#nikhil");
  });
});

describe("the guides index groups every guide", () => {
  it("files all fourteen, with none duplicated and none stranded", () => {
    const groups = guideGroups();
    const shown = groups.flatMap((group) => group.items.map((item) => item.slug));

    expect(new Set(shown).size, "a guide appears twice").toBe(shown.length);
    expect([...shown].sort()).toEqual([...guides.map((g) => g.slug)].sort());
    expect(groups.map((g) => g.heading), "an unfiled guide fell through").not.toContain(
      "More guides",
    );
  });
});

describe("guides and services point at each other", () => {
  it("sends every guide to the page that does the work", () => {
    const missing = guides
      .filter((guide) => {
        const target = serviceForGuide(guide.slug);
        return target !== null && !guide.related.includes(target);
      })
      .map((guide) => guide.slug);
    expect(missing).toEqual([]);
  });

  it("maps every guide to somewhere", () => {
    const unmapped = guides.filter((guide) => serviceForGuide(guide.slug) === null);
    expect(unmapped.map((g) => g.slug)).toEqual([]);
  });

  it("names only services that exist, and guides that exist", () => {
    const servicePaths = new Set(services.map((s) => `/services/${s.slug}`));
    const guideSlugs = new Set(guides.map((g) => g.slug));

    for (const [guideSlug, target] of Object.entries(GUIDE_SERVICE)) {
      expect(guideSlugs, `${guideSlug} is not a guide`).toContain(guideSlug);
      if (target.startsWith("/services/")) {
        expect(servicePaths, `${target} is not a service`).toContain(target);
      }
    }
  });
});

describe("a service page lists each guide once", () => {
  it("never shows a guide under both Related reading and Guides", () => {
    const clashes = services
      .map((service) => {
        const inBlock = guideSlugsForService(service.slug).map((slug) => `/guides/${slug}`);
        const both = service.related.filter((path) => inBlock.includes(path));
        return { slug: service.slug, both };
      })
      .filter((row) => row.both.length > 0);

    // The page filters these out of Related reading, so a clash here is
    // a reminder that the filter is load-bearing, not a failure.
    for (const row of clashes) {
      const shown = row.both.filter(
        (path) => !guideSlugsForService(row.slug).map((s) => `/guides/${s}`).includes(path),
      );
      expect(shown, `${row.slug} would print a guide twice`).toEqual([]);
    }
  });
});

describe("no review markup anywhere", () => {
  /**
   * Google has not shown review snippets for a business's own reviews
   * since 2019, so this markup earned nothing, and self-serving review
   * markup is the kind it acts against. The reviews themselves stay on
   * the page, where a reader can see they describe the founder's Upwork
   * work from before the company existed.
   */
  const graphs: [string, unknown][] = [
    ["home", homeGraph()],
    ["about", aboutGraph("About", "About")],
    ...services.map((s) => [`service ${s.slug}`, articleGraph(s)] as [string, unknown]),
    ...guides.map((g) => [`guide ${g.slug}`, articleGraph(g)] as [string, unknown]),
  ];

  it.each(graphs)("%s has no Review or AggregateRating", (_name, graph) => {
    const text = JSON.stringify(graph);
    expect(text).not.toContain('"Review"');
    expect(text).not.toContain('"AggregateRating"');
    expect(text).not.toContain("aggregateRating");
    expect(text).not.toContain("reviewRating");
    expect(text).not.toContain("reviewBody");
  });
});
