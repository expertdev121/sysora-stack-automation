/**
 * Copy for /services, from the December inner-pages design.
 *
 * Final word for word.
 *
 * This page no longer lists the eight /services/<slug> articles. They
 * stay reachable from the Services column in the footer, which is on
 * every page, so replacing the hub does not orphan them.
 */

export const servicesMeta = {
  title: "Services: GoHighLevel, Automation and Development",
  description:
    "Eight kinds of work paid from the same hours: GoHighLevel setup, A2P 10DLC, funnels, automation, integrations, CRM migration, AI agents and web apps.",
} as const;

export const hero = {
  eyebrow: "Services",
  headline: "Eight kinds of work, ",
  headlineAccent: "all paid from the same hours",
  lead: "You buy hours once and spend them on whatever your list needs, from a missed-call text-back to a full move into GoHighLevel. Every task is scoped first, and nothing starts until you approve it.",
  cta: "Choose my hours",
  /**
   * Added 2 December 2026. This hub is a catalogue, and a reader with
   * one broken thing should not have to pick a category first.
   */
  helpBefore: "If something is stuck in your account, start with ",
  helpLink: "GoHighLevel help",
  helpAfter: ".",
  note: "One-time packs from $95 for 5 hours. No contract.",
  facts: [
    { label: "Scoping a task", value: "Free" },
    { label: "Work starts", value: "After you approve the scope" },
    { label: "Account access", value: "Delegated, no shared passwords" },
    { label: "Page and email copy", value: "You provide it" },
  ],
} as const;

export const work = {
  eyebrow: "What we build and fix",
  heading: "What your hours can go toward",
  items: [
    {
      title: "GoHighLevel setup and account rebuilds",
      detail:
        "A new account set up from the start, or one someone else built, looked over and rebuilt. We scope the fixes and send them for your approval first.",
    },
    {
      title: "A2P 10DLC registration",
      detail:
        "Registration for your business texting. Carriers decide approval and timing, so we never promise either.",
    },
    {
      title: "Funnels, websites and checkouts",
      detail:
        "You provide the copy, and we build it into your pages. Page and funnel layout is included in builds.",
    },
    { title: "Workflow automation", detail: "In GoHighLevel, n8n, Make and Zapier." },
    {
      title: "API and custom integrations",
      detail: "Between GoHighLevel and the rest of your tools.",
    },
    { title: "CRM migration to GoHighLevel", detail: "From the tool you use today." },
    {
      title: "AI agents and AI-assisted workflows",
      detail: "Built into your account. AI model fees are paid by you directly.",
    },
    {
      title: "Web app and portal development",
      detail: "In React, Next.js, Node.js and Laravel.",
    },
  ],
} as const;

export const scope = {
  eyebrow: "How it works",
  heading: "Scope First: how your hours get spent",
  steps: [
    {
      n: 1,
      title: "Choose your hours.",
      detail: "Pick a pack. It's a one-time purchase, valid for 60 days, with no contract.",
    },
    {
      n: 2,
      title: "Send your tasks.",
      detail:
        "Sending a task and getting it scoped costs no hours. For larger work, you get a written estimate and a milestone plan. We ask for delegated, role-based access to your account and never for shared passwords.",
    },
    {
      n: 3,
      title: "Approve it, and we build.",
      detail:
        "Nothing starts until you approve the scope. We build, test and hand over, and we never work past your balance and bill you later.",
    },
  ],
  cta: "Choose my hours",
} as const;

export const limits = {
  eyebrow: "Where we stop",
  heading: "What we don't sell, and work we turn down",
  lead: "If your task falls on one of these lists, we tell you before you spend any hours on it.",
  dontSellHeading: "Services we don't sell",
  dontSell: [
    "Paid ads (Facebook or Google ad management), SEO or ranking work, and social media management",
    "Copywriting for blogs, emails or sales pages. You provide the copy, and we build it into your funnels, pages and workflows.",
    "Logos or brand kits, and video editing",
    "Cold callers, appointment setters or sales reps",
    "Native mobile apps for iOS or Android",
    "Ongoing VA admin work, like inbox management or data entry",
  ],
  turnDownHeading: "Work we turn down",
  turnDown: [
    "A business that needs a CRM but won't use GoHighLevel. Standalone automation in n8n, Make and Zapier, integrations and web app work without GoHighLevel are still in scope.",
    "Spam or cold SMS and email blasting, bought lists, or anything that puts A2P or compliance at risk",
    "Anything unethical or illegal, including scraping personal data or fake reviews",
  ],
  neverLead: "What we never promise.",
  never:
    "We don't promise leads, conversions, revenue, uptime, deliverability, search rankings, or A2P or carrier approval or timing. We build and fix the systems.",
} as const;

export const closing = {
  heading: "Start with the task at the top of your list",
  lead: "Choose your hours and send that first task from your account. We scope it, you approve it, and our team builds, fixes and hands it over.",
  cta: "Choose my hours",
  note: "One-time packs from $95 for 5 hours. No contract. Unused hours refundable under our unused-hours refund guarantee.",
  unsureBefore: "Not sure yet? ",
  unsureLink: "Book a free 15-minute call",
} as const;
