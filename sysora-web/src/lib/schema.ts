import { entity, siteConfig } from "@/config/site";
import { articlePath, type Article, type Faq } from "@/content/articles/types";
import { pageUpdated } from "@/content/dates";
import { faq as homepageFaq, homeMeta } from "@/content/landing/home";
import { packs, type Pack } from "@/content/landing/sales";
import { ogImage, type OgKind } from "@/lib/seo";

/**
 * Every JSON-LD node on the site, built from the constants the pages
 * render, so the marked-up price, quote and answer cannot disagree with
 * the visible ones. Markup that contradicts the page is worse than none.
 *
 * Fields are left out rather than guessed. A founding date, a surname, a
 * phone number or a profile that does not exist yet is simply absent
 * until it is added to `entity` in config/site.ts.
 *
 * No Review and no AggregateRating, anywhere. Google has not shown
 * review snippets for a business's reviews of itself since 2019, so the
 * markup earned nothing, and self-serving review markup is the kind it
 * acts against. The reviews stay on the page, where a reader can see
 * whose work they describe: the founder's, on Upwork, before the company
 * existed. Marking them up as reviews of Sysora Stack asserted something
 * the page is careful not to.
 */

const url = siteConfig.url;
const absolute = (path: string) => (path.startsWith("http") ? path : `${url}${path}`);

export const ORG_ID = `${url}/#org`;
export const FOUNDER_ID = `${url}/about#nikhil`;
const WEBSITE_ID = `${url}/#website`;

/** Empty strings and empty lists never reach the output. */
function compact<T extends Record<string, unknown>>(node: T): T {
  return Object.fromEntries(
    Object.entries(node).filter(
      ([, value]) => value !== "" && value != null && !(Array.isArray(value) && value.length === 0),
    ),
  ) as T;
}

const orgRef = { "@id": ORG_ID };

// TODO(Nikhil): LinkedIn company page, Facebook page, https://www.instagram.com/sysora_stack/
//
// Deliberately empty rather than listing the Upwork profile. sameAs says
// "this is the same entity elsewhere", and that profile is the founder's
// freelance account from before the company existed, not the company's
// own page. Claiming otherwise is the kind of thing an entity check
// catches.
const sameAs = (): string[] => [...entity.companyProfiles];

export function organization() {
  return compact({
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: "Sysora",
    url,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: entity.telephone,
    logo: {
      "@type": "ImageObject",
      url: `${url}/android-chrome-512x512.png`,
      width: 512,
      height: 512,
    },
    image: absolute(ogImage()),
    foundingDate: entity.foundingDate,
    founder: { "@id": FOUNDER_ID },
    address: compact({
      "@type": "PostalAddress",
      streetAddress: entity.streetAddress,
      addressLocality: entity.locality,
      addressRegion: entity.region,
      postalCode: entity.postalCode,
      addressCountry: entity.country,
    }),
    areaServed: [{ "@type": "Country", name: "United States" }],
    knowsAbout: [
      "GoHighLevel",
      "GoHighLevel SaaS Mode",
      "A2P 10DLC registration",
      "Marketing automation",
      "n8n",
      "Zapier",
      "Make.com",
      "CRM migration",
      "REST API integration",
      "Next.js",
      "Laravel",
    ],
    contactPoint: [
      compact({
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.email,
        telephone: entity.telephone,
        availableLanguage: ["English"],
        // Intake only. This says when a person receives a message, which
        // the site already states, and nothing about how fast work happens.
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      }),
    ],
    sameAs: sameAs(),
  });
}

/** A named reference, for pages that do not carry the full node. */
function orgStub() {
  return { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name, url };
}

export function founder() {
  return compact({
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: entity.founderName,
    givenName: entity.founderGivenName,
    jobTitle: entity.founderTitle,
    worksFor: orgRef,
    url: `${url}/about`,
    image: absolute(entity.founderPhoto),
    // No Upwork figures. They are the founder's freelance record rather
    // than the company's, and markup is the worst place to blur that: a
    // reader can see the distinction on the page, a parser cannot.
    description: "Founder of Sysora Stack.",
    knowsAbout: [
      "GoHighLevel",
      "GoHighLevel SaaS Mode",
      "A2P 10DLC",
      "n8n",
      "Zapier",
      "Make.com",
      "React",
      "Node.js",
      "Next.js",
      "Laravel",
    ],
    sameAs: [siteConfig.upwork, entity.founderLinkedIn].filter(Boolean),
  });
}

function website() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url,
    name: siteConfig.name,
    publisher: orgRef,
  };
}

function webPage({
  path,
  name,
  description,
  type = "WebPage",
  og = "default",
  modified,
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  og?: OgKind;
  /** Defaults to the date this route's own files last changed. */
  modified?: string;
}) {
  const pageUrl = path === "/" ? url : absolute(path);
  return {
    "@type": type,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: orgRef,
    primaryImageOfPage: absolute(ogImage(og)),
    dateModified: modified ?? pageUpdated(path),
    inLanguage: "en-US",
  };
}

export function faqNode(items: readonly Faq[], path: string) {
  const pageUrl = path === "/" ? url : absolute(path);
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbs(trail: readonly { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: crumb.path === "/" ? url : absolute(crumb.path),
    })),
  };
}

/**
 * The Offer nodes for a set of packs, read from `packs`.
 *
 * One builder, so a Service node that quotes three packs and the one
 * that quotes all seven cannot describe the same pack differently. Pass
 * a subset to quote fewer.
 */
export function packOffers(list: readonly Pack[] = packs) {
  return list.map((pack) => ({
    "@type": "Offer",
    name: `${pack.hours} prepaid hours`,
    price: pack.price.toFixed(2),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${url}/pricing`,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: pack.rate.toFixed(2),
      priceCurrency: "USD",
      unitCode: "HUR",
      description: `$${pack.rate} an hour at ${pack.hours} hours`,
    },
  }));
}

function hoursService() {
  return {
    "@type": "Service",
    "@id": `${url}/#service`,
    name: "GoHighLevel, automation and development hours",
    serviceType: "GoHighLevel, automation and software development",
    provider: orgRef,
    areaServed: { "@type": "Country", name: "United States" },
    description:
      "Prepaid hours of GoHighLevel, automation and development work. No contract, unused hours refundable.",
    offers: packOffers(),
  };
}

const graph = (nodes: unknown[]) => ({ "@context": "https://schema.org", "@graph": nodes });

const HOME_CRUMB = { name: "Home", path: "/" };

/**
 * The homepage graph describes the homepage, so it is built from the
 * homepage content rather than from ./sales.
 *
 * The FAQ node used to carry the old questions, two of which described
 * monthly plans the page no longer sells, and Google asks that FAQ
 * structured data match what a reader can actually see.
 */
export function homeGraph() {
  return graph([
    organization(),
    founder(),
    website(),
    webPage({
      path: "/",
      name: `${homeMeta.title} | ${siteConfig.name}`,
      description: homeMeta.description,
    }),
    hoursService(),
    faqNode(homepageFaq.items, "/"),
  ]);
}

/** A plain page: its own node, a breadcrumb trail, and optionally an FAQ. */
export function pageGraph({
  path,
  name,
  description,
  type,
  og,
  crumbs,
  faq,
  extra = [],
  modified,
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  og?: OgKind;
  /** The trail after Home. */
  crumbs: readonly { name: string; path: string }[];
  faq?: readonly Faq[];
  extra?: unknown[];
  modified?: string;
}) {
  return graph([
    orgStub(),
    website(),
    webPage({ path, name, description, type, og, modified }),
    breadcrumbs([HOME_CRUMB, ...crumbs]),
    ...(faq && faq.length > 0 ? [faqNode(faq, path)] : []),
    ...extra,
  ]);
}

export function aboutGraph(name: string, description: string) {
  return graph([
    organization(),
    founder(),
    website(),
    webPage({ path: "/about", name, description, type: "AboutPage", og: "about" }),
    breadcrumbs([HOME_CRUMB, { name: "About", path: "/about" }]),
  ]);
}

export function pricingExtra() {
  return [hoursService()];
}

/**
 * The Service node for /gohighlevel-help.
 *
 * Narrower than the one on /pricing: it describes the troubleshooting
 * and fix work this page asks for, and it quotes only the three packs
 * the page shows, through the same offer builder, so the markup and the
 * rail cannot disagree. No FAQPage node, because the page carries no
 * claim that needs one and Google shows those for few sites now.
 */
export function ghlHelpExtra(path: string) {
  const pageUrl = absolute(path);
  const shown = new Set([5, 10, 25]);

  return [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "GoHighLevel help for local businesses",
      serviceType: "GoHighLevel troubleshooting, fixes and setup",
      provider: orgRef,
      areaServed: { "@type": "Country", name: "United States" },
      audience: { "@type": "BusinessAudience", name: "US local businesses on GoHighLevel" },
      url: pageUrl,
      offers: packOffers(packs.filter((pack) => shown.has(pack.hours))),
    },
  ];
}

/** A hub's list of what it links to, in display order. */
export function itemList(items: readonly Article[]) {
  return {
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.title,
      url: absolute(articlePath(item)),
    })),
  };
}

const CRUMB: Record<Article["kind"], { name: string; path: string }> = {
  service: { name: "Services", path: "/services" },
  guide: { name: "Guides", path: "/guides" },
  "case-study": { name: "Case studies", path: "/case-studies" },
};

const OG: Record<Article["kind"], OgKind> = {
  service: "services",
  guide: "guides",
  "case-study": "case-studies",
};

export const articleOg = (article: Article) => OG[article.kind];

export function articleCrumbs(article: Article) {
  return [CRUMB[article.kind], { name: article.metaTitle, path: articlePath(article) }];
}

export function articleGraph(article: Article) {
  const path = articlePath(article);
  const pageUrl = absolute(path);

  const main =
    article.kind === "service"
      ? compact({
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          name: article.title,
          serviceType: article.title,
          description: article.description,
          url: pageUrl,
          provider: orgRef,
          areaServed: { "@type": "Country", name: "United States" },
          offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: "95.00", highPrice: "1950.00", offerCount: packs.length, url: `${url}/pricing` },
        })
      : {
          "@type": "Article",
          "@id": `${pageUrl}#article`,
          headline: article.title,
          description: article.description,
          url: pageUrl,
          mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
          image: absolute(ogImage(OG[article.kind])),
          datePublished: article.published,
          dateModified: article.modified,
          author: { "@id": FOUNDER_ID },
          publisher: orgRef,
          inLanguage: "en-US",
        };

  return pageGraph({
    path,
    name: `${article.metaTitle} | ${siteConfig.name}`,
    description: article.description,
    og: OG[article.kind],
    crumbs: articleCrumbs(article),
    faq: article.faq,
    modified: article.modified,
    extra: [
      ...(article.kind === "service"
        ? []
        : [{ "@type": "Person", "@id": FOUNDER_ID, name: entity.founderName, url: `${url}/about` }]),
      main,
    ],
  });
}
