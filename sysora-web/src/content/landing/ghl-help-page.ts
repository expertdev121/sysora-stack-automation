/**
 * Copy for /gohighlevel-help, from the 2 December 2026 brief.
 *
 * Final word for word. Nothing here may be reworded or shortened: the
 * guarantee paragraph is the Terms' own section 7, the HighLevel
 * sentences quote the vendor's help centre and carry its source link,
 * and the reviews are clients' own words about the founder's Upwork
 * work. An edit to any of the three changes what the business is
 * promising or misrepresents someone.
 *
 * Prices are not restated here. The pack rail reads `packs` in ./sales,
 * so this page, /pricing and the checkout cannot disagree.
 *
 * "Genuinely" in the second review is the client's word, which is why
 * the banned-word check exempts quoted text.
 */

export const ghlHelpMeta = {
  title: "GoHighLevel Help for Local Businesses",
  description:
    "GoHighLevel help for local businesses. Send us the broken workflow, calendar or follow-up, get it scoped for free, and approve the scope before we fix it.",
} as const;

export const hero = {
  eyebrow: "For local businesses on GoHighLevel",
  /** Split only so the design can accent the second half. The sentence is unchanged. */
  headline: "GoHighLevel help when ",
  headlineAccent: "something in your account is stuck",
  lead: "A workflow stopped firing, missed calls never get a text back, or the calendar isn't connected to your forms. Send us the task in plain words. We scope it for free, you approve the scope, and our team fixes it, tests it and hands it over.",
  cta: "Choose my hours",
  secondary: "Send a task for a free scope",
  noteBefore:
    "One-time packs from $95 for 5 hours, USD, tax excluded. Hours are valid 60 days from purchase, and third-party costs are not included. Full terms: ",
  noteLink: "pricing",
  noteAfter: ".",
  agencyBefore: "Agency owners: we also work white-label, under your brand. ",
  agencyLink: "See how it works for agencies",
} as const;

/**
 * The vendor's own description of what its support does, so a reader can
 * tell the two teams apart before they pay us for anything. The quoted
 * phrase and the source link go together: a platform fact needs a vendor
 * source on the page.
 */
export const support = {
  heading: "What HighLevel support covers, and where we come in",
  paras: [
    'HighLevel has its own support team, and for a question about how a feature works, it\'s the right place to start. Their help center describes support as "product questions, technical troubleshooting, and help determining your next step," through live chat, Zoom and support tickets, and in your first 90 days their Customer Success team helps with building and configuring your tools.',
    "We come in when you'd rather hand the work over. Someone from our team goes into your account, builds or fixes what's on your list, tests it and shows you what changed.",
    "HighLevel support is open to agency admins and agency users. If a marketing agency set up your account for you, they are your first call.",
  ],
  sourceLabel: "HighLevel Support Journey, HighLevel help center",
  sourceUrl:
    "https://help.gohighlevel.com/support/solutions/articles/155000008995-highlevel-support-journey-what-to-expect-at-every-stage",
} as const;

/**
 * Each line names the guide or service page that does the same job, so a
 * reader who would rather fix it themselves has somewhere to go.
 */
export const send = {
  heading: "What local businesses send us",
  lead: "Most of these have a guide if you'd like to fix it yourself. If you'd rather hand it over, send it to us.",
  items: [
    {
      text: "A workflow that stopped firing.",
      links: [
        {
          label: "Workflow not triggering: a diagnostic path",
          href: "/guides/gohighlevel-workflow-not-triggering",
        },
      ],
    },
    {
      text: "Missed calls that never get a text back.",
      links: [
        {
          label: "Missed call text back setup",
          href: "/guides/gohighlevel-missed-call-text-back",
        },
      ],
    },
    {
      text: "A booking calendar that isn't connected to your forms and pipeline.",
      links: [
        {
          label: "GoHighLevel setup and rebuilds",
          href: "/services/gohighlevel-setup-and-rebuild",
        },
      ],
    },
    {
      text: "A2P 10DLC registration for your texting. Carriers decide approval and timing, so we never promise either.",
      links: [
        {
          label: "A2P 10DLC registration, step by step",
          href: "/guides/a2p-10dlc-registration-gohighlevel",
        },
      ],
    },
    {
      text: "Contacts and pipelines moving over from HubSpot, Keap, ActiveCampaign or Pipedrive.",
      links: [{ label: "CRM migration", href: "/services/crm-migration" }],
    },
    {
      text: "GoHighLevel connected to your other tools through n8n or the API.",
      links: [
        {
          label: "n8n and GoHighLevel integration",
          href: "/guides/n8n-gohighlevel-integration",
        },
        { label: "the GoHighLevel API", href: "/guides/gohighlevel-api" },
      ],
    },
    {
      text: "An account someone else set up that nobody finished.",
      links: [
        {
          label: "GoHighLevel setup and rebuilds",
          href: "/services/gohighlevel-setup-and-rebuild",
        },
      ],
    },
  ],
} as const;

export const scope = {
  heading: "How it works",
  steps: [
    {
      n: 1,
      title: "Choose your hours.",
      detail: "Pick a pack below. It's a one-time purchase, valid for 60 days, with no contract.",
    },
    {
      n: 2,
      title: "Send your task.",
      detail:
        "Write it in plain words. Sending a task and getting it scoped costs no hours. We ask for delegated, role-based access to your account and never for shared passwords.",
    },
    {
      n: 3,
      title: "Approve the scope, and we build.",
      detail:
        "Nothing starts until you approve the scope. We build, test and hand over, and we never work past your balance and bill you later.",
    },
  ],
  after:
    "Every request gets 24/7 human triage: a person reads, acknowledges and routes it. Fixes are scoped and billed against your hours, and we don't bill for our own mistakes or the rework they cause.",
} as const;

/**
 * `rows` carries only the hours and the label. Price, rate and the
 * checkout link are read from `packs`, so this rail cannot quote a stale
 * figure. The 5-hour card has no label in the brief and gets none here.
 */
export const packsSection = {
  heading: "Three packs to start with",
  rows: [
    { hours: 5, who: "" },
    { hours: 10, who: "Local businesses fixing follow-up or one workflow" },
    { hours: 25, who: "Local business setup or rebuild" },
  ],
  fineBefore:
    "USD, tax excluded. One-time purchase only, and hours are valid 60 days from purchase. Unused hours do not carry forward after 60 days. Each order is priced at the tier it falls in, and the lower rate applies to that order only, not past or future orders. Not included (you pay these directly): third-party subscriptions, SMS, email and telephony usage, AI model fees, hosting, domains, platform licensing and taxes. Packs run from 5 to 150 hours: ",
  fineLink: "see all seven packs",
  fineAfter: ".",
} as const;

/** The quotation is Terms section 7, as written. It is not paraphrased. */
export const refund = {
  heading: "If you're not happy with our work",
  intro: "Our unused-hours refund guarantee, from our Terms, section 7:",
  quote:
    "If you are dissatisfied, you may request a refund of prepaid hours you have not used. Refund = unused hours × (actual price paid ÷ hours purchased). The request must be made before your one-time pack reaches its 60-day expiry. Hours already worked and logged are not refundable under this guarantee. Third-party subscriptions, usage fees, taxes and independently billed expenses are not refundable. Refunds are returned to the original payment method. This is an unused-hours guarantee. It is not a full money-back guarantee and it does not refund completed work. To request a refund, contact support@sysorastack.com.",
  link: "Read the full guarantee",
} as const;

export const limits = {
  heading: "What your hours don't cover",
  items: [
    {
      lead: "Outcomes we don't control.",
      rest: "We don't promise leads, conversions, revenue, uptime, deliverability, search ranking, or A2P approval or timing.",
    },
    {
      lead: "Services we don't sell.",
      rest: "Paid ads, SEO, copywriting, social media, logos, video editing, cold callers, native mobile apps and ongoing VA admin work. You provide the copy, and we build it into your funnels, pages and workflows.",
    },
    {
      lead: "Timing promises.",
      rest: "We don't promise a response time or a resolution window, and we don't guarantee a task finishes inside a set number of hours unless the scope was reviewed in writing.",
    },
  ],
} as const;

/**
 * Client reviews, in the clients' own words, about the founder's Upwork
 * work from before the company existed. No star ratings and no Review or
 * AggregateRating markup: see the note at the top of src/lib/schema.ts.
 */
export const proof = {
  heading: "Client reviews of our founder's work",
  lead: "Nikhil did these jobs on Upwork as a freelancer, before Sysora Stack existed. Each review is copied word for word.",
  quotes: [
    {
      quote:
        '"He was so good, I hired him again. He is now my official guy for all my CRM/Tech and web needs."',
      name: "Jodi T., Process to Profit",
      detail: "Managing client GHL accounts, automations and funnels",
      big: true,
    },
    {
      quote: '"Genuinely top notch work from Nikhil! I recommend 10 out of 10."',
      name: "Randy B.",
      detail: "Funnel layout design in GoHighLevel",
    },
    {
      quote:
        '"Excellent Technical skills, Speed of delivery, Prompt and clear communications, flexible and co-operative. Recommended"',
      name: "Anjana R.",
      detail: "WhatsApp API integration",
    },
  ],
} as const;

export const faq = {
  heading: "FAQ",
  items: [
    {
      q: "Is Sysora Stack part of HighLevel?",
      a: "No. We are an independent team that builds in GoHighLevel. We aren't HighLevel's support team, and we aren't a HighLevel partner or certified provider.",
    },
    {
      q: "Should I contact HighLevel support first?",
      a: "For a question about how a feature works, yes. When you want someone to do the work inside your account, send it to us. If an agency set up your account, start with them.",
    },
    {
      q: "How fast will you fix it?",
      a: "We don't promise a response or resolution time. Every request gets 24/7 human triage, and nothing starts until you approve the scope.",
    },
    {
      q: "Can you fix an account someone else built?",
      a: "Yes. GoHighLevel setup and account rebuilds are part of what your hours cover. We look at the account, scope the fixes and send them for your approval first.",
    },
    {
      q: "Do you need my password?",
      a: "No. We ask for delegated, role-based access to your account and never for shared passwords.",
    },
    {
      q: "Do my hours expire?",
      a: "Yes. Hours are valid 60 days from purchase, and unused hours do not carry forward after that. If you want a refund for unused hours, ask before the 60 days end.",
    },
  ],
} as const;

export const closing = {
  heading: "Send us the task that's been stuck",
  lead: "Pick your hours and send the first task from your account. Nothing starts until you approve the scope, and if you're not happy with our work, you can ask for your unused hours back before the pack expires.",
  cta: "Choose my hours",
  noteBefore:
    "One-time packs from $95 for 5 hours, USD, tax excluded. Hours are valid 60 days from purchase. No contract. Unused hours refundable under our ",
  noteLink1: "unused-hours refund guarantee",
  noteMiddle: ". Full terms: ",
  noteLink2: "pricing",
  noteAfter: ".",
  unsureBefore: "Prefer to talk first: ",
  unsureLink: "book a free 15-minute call",
} as const;
