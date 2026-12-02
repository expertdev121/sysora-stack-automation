/**
 * Copy for the homepage, rebuilt from the December design.
 *
 * Approved word for word on 1 Dec 2026. Nothing here may be reworded,
 * shortened or tightened: the guarantee sentences and the review quotes
 * are the two places where an edit would change what the business is
 * promising or misrepresent a client, and the rest was signed off as a
 * whole. A copy change is a change to this file and an approval, not a
 * component edit.
 *
 * Prices are not restated here. They come from `packs` in ./sales, so
 * the homepage, the calculator and the checkout cannot disagree.
 */

export const homeMeta = {
  title: "GoHighLevel Expert Help, Hours From $13/hr",
  description:
    "You already pay for GoHighLevel. We make it do the follow-up. One-time hour packs from $95, no contract, and unused hours are refundable.",
} as const;

export const hero = {
  eyebrow: "GoHighLevel, automation and development hours",
  headline: "You already pay for GoHighLevel. ",
  headlineAccent: "Let's get it doing the follow-up.",
  lead: "Missed calls with no text back, new leads sitting untouched in the pipeline, a calendar that never got connected. You send us the tasks and approve the scope, and our team builds, fixes and hands it over, without you hiring full-time VAs or developers.",
  cta: "Choose my hours",
  note: "One-time packs from $95 for 5 hours. No contract. Unused hours refundable under our unused-hours refund guarantee.",
  quote: "He was so good, I hired him again.",
  quoteAttribution: "Jodi T., Process to Profit. From client reviews of our founder's work.",
} as const;

/**
 * The hero's right-hand card. The fourth row is deliberately the only
 * one marked `gate`: the design makes approval the visual stop in the
 * sequence, because that is the promise the section exists to make.
 */
export const flow = {
  title: "How one task moves",
  balance: "Your balance",
  steps: [
    { n: 1, title: "You send a task", detail: "From your account", cost: "0 h", gate: false },
    {
      n: 2,
      title: "We scope it",
      detail: "Written estimate for larger work",
      cost: "0 h",
      gate: false,
    },
    {
      n: 3,
      title: "You approve the scope",
      detail: "Nothing starts before this",
      cost: "gate",
      gate: true,
    },
    {
      n: 4,
      title: "We build, test and hand over",
      detail: "Never past your balance",
      cost: "billed",
      gate: false,
    },
  ],
} as const;

export const problem = {
  eyebrow: "The problem",
  heading: "Where GoHighLevel stalls for a busy local business",
  /** Split so the design can bold the hour without a dangerouslySet string. */
  sceneBefore: "A lead fills in your website form at ",
  sceneBold: "8 PM",
  sceneAfter:
    ". Nobody texts back, and by the time someone at the front desk sees it the next afternoon, that lead has gone cold. Calls go to voicemail with no text-back, the pipeline has contacts nobody has touched in weeks, and the booking calendar still isn't connected to anything.",
  after:
    "You know the software can do all of it. You don't have the evenings to learn workflows and triggers, and a full-time hire means a salary every month, whether there's work that month or not.",
  /**
   * Added 2 December 2026. This section describes the slow version of
   * the problem, and some readers arrive with the fast one, so it ends
   * with the way to /gohighlevel-help.
   */
  helpLink: "Something in your account broken right now: see GoHighLevel help",
} as const;

export const work = {
  eyebrow: "What your hours fix",
  heading: "What your hours go toward",
  items: [
    {
      title: "Lead follow-up and missed-call text-back",
      detail: "So new leads hear from you while they're still looking",
    },
    { title: "Booking calendars", detail: "Connected to your forms and pipeline" },
    { title: "CRM cleanup, and migration to GoHighLevel", detail: "From the tool you use today" },
    { title: "A2P 10DLC registration", detail: "For your texting" },
    {
      title: "Funnels, websites and checkouts",
      detail: "You provide the copy, and we build it into your pages and workflows.",
    },
    { title: "Workflow automation", detail: "In GoHighLevel, n8n, Make and Zapier" },
    {
      title: "API and custom integrations",
      detail: "Between GoHighLevel and the rest of your tools",
    },
    { title: "AI agents and AI-assisted workflows", detail: "Built into your account" },
  ],
  link: "See every service",
} as const;

export const scope = {
  eyebrow: "How it works",
  heading: "Scope First: how your hours get spent",
  steps: [
    {
      n: 1,
      title: "Choose your hours.",
      detail: "Pick a pack below. It's a one-time purchase, valid for 60 days, with no contract.",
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

/**
 * Reviews stay exactly as the client wrote them, in the first person,
 * about Nikhil. Rewriting them to say "Sysora Stack" or "they" would
 * misrepresent a review of one freelancer as a review of a company, and
 * the content rules exempt quoted text from the banned-word list for the
 * same reason: "Genuinely" in the second quote is the client's word.
 */
export const proof = {
  eyebrow: "Proof",
  heading: "Client reviews of our founder's work",
  lead: "Nikhil did these jobs on Upwork as a freelancer, before Sysora Stack existed. Each review is copied word for word.",
  quotes: [
    {
      quote:
        '"He was so good, I hired him again. He is now my official guy for all my CRM/Tech and web needs."',
      name: "Jodi T., Process to Profit",
      detail: "GoHighLevel accounts, automations and funnels",
      big: true,
    },
    {
      quote: '"Genuinely top notch work from Nikhil! I recommend 10 out of 10."',
      name: "Randy B.",
      detail: "Funnel layout design in GoHighLevel",
      big: false,
    },
    {
      quote:
        '"Excellent Technical skills, Speed of delivery, Prompt and clear communications, flexible and co-operative. Recommended"',
      name: "Anjana R.",
      detail: "WhatsApp API integration",
      big: false,
    },
  ],
  teamLead: "Who does the work.",
  team: "Nikhil (Director) signs off every scope. Vishal (GHL Specialist) and Moksh (GHL and n8n Expert) handle GoHighLevel builds and automations, Himanshu (CRM Expert) handles CRM setup, cleanup and migrations, Rutuja (Full Stack Developer) handles custom code and integrations, and Ajay and Rupali (Frontend Developers and Funnel Builders) build your funnels and pages.",
} as const;

export const safe = {
  eyebrow: "Why your hours are safe",
  heading: "If you've bought hours before and watched them disappear",
  lead: "Hourly help has burned plenty of business owners, so here is how we run things:",
  rules: [
    "Nothing starts until you approve the scope.",
    "We stop at your balance. We never keep working and send a bill afterwards.",
    "We don't bill for our own mistakes, or for the rework they cause.",
    "Every request gets 24/7 human triage: a person reads, acknowledges and routes every request.",
  ],
  cta: "Choose my hours",
  vaultEyebrow: "Unused-hours refund guarantee",
  /**
   * The quotation marks are in the approved copy. They mark the lines
   * lifted verbatim from the refund policy, so the page and the terms
   * cannot drift apart without one of them visibly changing.
   */
  vaultHeading: '"Not happy with our work?" "Get a refund for your unused hours."',
  vaultTerms:
    '"If you are dissatisfied, you may request a refund of prepaid hours you have not used." "Refund = unused hours × (actual price paid ÷ hours purchased)." The request must be made before your one-time pack reaches its 60-day expiry. "Hours already worked and logged are not refundable under this guarantee." "Third-party subscriptions, usage fees, taxes and independently billed expenses are not refundable." "Refunds are returned to the original payment method." "This is an unused-hours guarantee." "It is not a full money-back guarantee and it does not refund completed work." "To request a refund, contact support@sysorastack.com."',
  vaultLink: "How the refund works",
  neverLead: "What we never promise.",
  never:
    "We don't promise leads, conversions, revenue, uptime, deliverability, search rankings, or A2P or carrier approval or timing. We build and fix the systems, and we tell you plainly which parts are in our control. Sysora Stack is not an official HighLevel employee team, partner or certified provider. We build in GoHighLevel.",
} as const;

export const fit = {
  yesHeading: "This is for you if",
  yes: [
    "You run your business on GoHighLevel, or you're moving to it",
    "You have a list of fixes and no time to learn the software",
    "You'd rather pay for the hours you use than for a full-time salary",
  ],
  noHeading: "This isn't for you if",
  no: [
    "You need a CRM but won't use GoHighLevel. (Standalone n8n, Make, Zapier and web app work is still in scope.)",
    "You're looking for ads, SEO, copywriting, social media, logos or video. We don't sell those.",
    "You want cold SMS or email blasts, or texting to bought lists",
  ],
} as const;

/**
 * Keyed by hours so the price and rate come from `packs` and only the
 * words live here. `tag` is empty for the packs the design leaves
 * unlabelled, and `local` paints the two tiles the design fills forest.
 */
export const packCopy: Record<number, { tag: string; who: string; local: boolean }> = {
  5: { tag: "", who: "Agencies trying us on one small task first", local: false },
  10: {
    tag: "For local businesses",
    who: "Local businesses fixing follow-up or one workflow · agencies with a few small fixes",
    local: true,
  },
  25: {
    tag: "For local businesses",
    who: "Local business setup or rebuild · agencies with a handful of client tasks",
    local: true,
  },
  50: { tag: "", who: "Agencies with ongoing client work across several sub-accounts", local: false },
  75: { tag: "", who: "White-label agencies with 15+ accounts and a steady backlog", local: false },
  100: {
    tag: "",
    who: "White-label agencies building a product (snapshot + SaaS mode + A2P)",
    local: false,
  },
  150: { tag: "", who: "Larger white-label agencies using us as their full GHL team", local: false },
};

export const packsSection = {
  eyebrow: "The packs · USD, tax excluded",
  heading: "Choose your hours",
  buttonPrefix: "Get",
  fineBefore:
    "USD, tax excluded. One-time purchase only, and hours are valid 60 days from purchase. Unused hours do not carry forward after 60 days. Each order is priced at the tier it falls in, and the lower rate applies to that order only, not past or future orders. Not included (you pay these directly): third-party subscriptions, SMS, email and telephony usage, AI model fees, hosting, domains, platform licensing and taxes. Orders above 150 hours are quoted on request: ",
  fineLink: "request an estimate",
  fineAfter: ".",
  unsureHeading: "Not sure which pack, or what you need?",
  unsure:
    "Book a free 15-minute video call. We learn your business, your tools, your problems and what you want automated. After the call you get a written proposal, with a written estimate and a milestone plan covering the work and the tech we'll use. There's no obligation to hire.",
  unsureLink: "Book a free 15-minute call",
} as const;

export const agencyStrip = {
  lead: "Running a GoHighLevel agency?",
  detail: "We work white-label, under your brand, so your clients stay yours.",
  link: "See how agency support works",
} as const;

export const faq = {
  eyebrow: "FAQ",
  heading: "Questions before you buy",
  items: [
    {
      q: "What happens right after I buy?",
      a: "Your hours show in your account, and that's where you send your first task. We ask for delegated access to your GoHighLevel account, then you get the scope to approve before any work starts.",
    },
    {
      q: "Do my hours expire?",
      a: "Yes. Hours are valid 60 days from purchase, and unused hours do not carry forward after that. If you want a refund for unused hours, ask before the 60 days end.",
    },
    {
      q: "What if a task needs more hours than I have left?",
      a: "We stop at your balance and tell you. You can buy more hours, priced at the tier of the new order.",
    },
    {
      q: "How fast will you reply?",
      a: "We don't promise a response time. Every request gets 24/7 human triage: a person reads, acknowledges and routes every request. Fixes are scoped and billed against your hours.",
    },
    {
      q: "Can you fix an account someone else built?",
      a: "Yes. GoHighLevel setup and account rebuilds are part of what your hours cover. We look at the account, scope the fixes and send them for your approval first.",
    },
    {
      q: "Are these reviews from Sysora Stack clients?",
      a: "No. They're client reviews of our founder's work, from jobs Nikhil did on Upwork before Sysora Stack existed. Each one is copied word for word.",
    },
    {
      q: "Do you write the copy for my pages and emails?",
      a: "No. You provide the copy, and we build it into your funnels, pages and workflows.",
    },
    {
      q: "What isn't included in the price?",
      a: "Third-party subscriptions, SMS, email and telephony usage, AI model fees, hosting, domains, platform licensing and taxes. You pay those directly.",
    },
    {
      q: "How do I ask for a refund?",
      a: "Email support@sysorastack.com before your pack reaches its 60-day expiry. Unused hours are refunded at the rate you paid. Hours already worked are not refundable, and this is not a full money-back guarantee.",
      linkLabel: "Full refund policy",
      linkHref: "/terms#s-7",
    },
    {
      q: "I'm still not sure this fits.",
      a: "Book a free 15-minute call. You get a written proposal afterwards, and there's no obligation to hire.",
      linkLabel: "Book a free 15-minute call",
      linkHref: "/book-a-call",
    },
  ],
} as const;

export const closing = {
  heading: "Send us the first task this week",
  lead: "Pick the pack that fits your list and send the first task from your account. Nothing starts until you approve the scope, and if you're not happy with our work, you can ask for your unused hours back before the pack expires.",
  cta: "Choose my hours",
  note: "One-time packs from $95 for 5 hours. No contract. Unused hours refundable under our unused-hours refund guarantee.",
  unsureBefore: "Not sure yet? ",
  unsureLink: "Book a free 15-minute call",
} as const;

/** The sticky bar that appears once the hero is past and hides over the packs. */
export const mobileBar = { cta: "Choose my hours" } as const;
