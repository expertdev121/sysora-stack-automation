/**
 * Copy for /for/agencies, from the December inner-pages design.
 *
 * Final word for word. Two things the live page had are deliberately
 * absent: the delivery-queue mockup naming "Bright Dental" and "Peak
 * HVAC", which read as real clients the page has no permission to name,
 * and the phrases "on-demand team" and "technical delivery", which are
 * on the words-to-avoid list.
 *
 * The Yann F. review runs in full, as four paragraphs. It is the only
 * review about a long GoHighLevel funnel build, which is what an agency
 * owner is trying to judge, and cutting it would change what it says.
 */

export const agenciesMeta = {
  title: "White-Label GoHighLevel Team for Agencies",
  description:
    "We build, fix and onboard your client GoHighLevel accounts white-label, under your brand. Hours from $19 down to $13, no contract, scope approved first.",
} as const;

export const hero = {
  eyebrow: "For GoHighLevel agencies",
  headline: "Your GHL team, ",
  headlineAccent: "working under your brand",
  lead: "We take the builds, fixes and onboarding tasks for your client accounts and do them white-label, so your clients stay yours. You send the tasks and approve the scope, we build, fix and hand over, and you pay only for the hours you use.",
  cta: "Choose my hours",
  note: "Packs from 5 hours ($95) to 150 hours ($1,950). One-time purchase only. Hours valid 60 days from purchase.",
  facts: [
    { label: "Delivery", value: "White-label, under your brand" },
    { label: "Scoping a task", value: "Free" },
    { label: "Work starts", value: "After you approve the scope" },
    { label: "Account access", value: "Delegated, no shared passwords" },
    { label: "Your client names", value: "Never published without written permission" },
  ],
} as const;

export const problem = {
  eyebrow: "The problem",
  heading: "Every new client adds onboarding that lands on you",
  sceneBefore:
    "You're good at selling and at your niche. Then a client signs, and the build lands on your desk: ",
  sceneBold: "A2P 10DLC registration",
  sceneAfter:
    " before their texting can go live, a webhook into a tool you've never touched, and three other client accounts still waiting on fixes.",
  after:
    "A full-time developer is a salary every month, whether the work comes in or not. A white-label vendor that bills hours you can't follow is worse, because your name is on the work your clients see.",
} as const;

export const safe = {
  eyebrow: "Why your hours are safe",
  heading: "If a white-label vendor has burned you on hours before",
  lead: "These are the rules on every task we take for your clients:",
  rules: [
    "Nothing starts until you approve the scope.",
    "We stop at your balance and tell you. We never keep working and send a bill afterwards.",
    "We don't bill for our own mistakes, or for the rework they cause.",
    "Every request gets 24/7 human triage: a person reads, acknowledges and routes every request.",
  ],
  cta: "Choose my hours",
  vaultEyebrow: "Unused-hours refund guarantee",
  vaultHeading: '"Not happy with our work?" "Get a refund for your unused hours."',
  vaultTerms:
    '"If you are dissatisfied, you may request a refund of prepaid hours you have not used." "Refund = unused hours × (actual price paid ÷ hours purchased)." The request must be made before your one-time pack reaches its 60-day expiry. "Hours already worked and logged are not refundable under this guarantee." "Third-party subscriptions, usage fees, taxes and independently billed expenses are not refundable." "Refunds are returned to the original payment method." "This is an unused-hours guarantee." "It is not a full money-back guarantee and it does not refund completed work." "To request a refund, contact support@sysorastack.com."',
  vaultLink: "How the refund works",
  neverLead: "What we never promise.",
  never:
    "We don't promise leads, conversions, revenue, uptime, deliverability, search rankings, or A2P or carrier approval or timing, for you or for your clients. Sysora Stack is not an official HighLevel employee team, partner or certified provider. We build in GoHighLevel.",
} as const;

export const work = {
  eyebrow: "What agency hours go toward",
  heading: "The work your clients are waiting on",
  items: [
    {
      title: "GoHighLevel setup and account rebuilds",
      detail:
        "New client accounts set up, and accounts someone else built, scoped and rebuilt.",
    },
    {
      title: "A2P 10DLC registration",
      detail:
        "For your clients' texting. Carriers decide approval and timing, so we never promise either.",
    },
    {
      title: "Funnels, websites and checkouts",
      detail:
        "Your client provides the copy, and we build it in. Page and funnel layout is included in builds.",
    },
    { title: "Workflow automation", detail: "In GoHighLevel, n8n, Make and Zapier." },
    {
      title: "API and custom integrations",
      detail: "Between GoHighLevel and the other tools your clients use.",
    },
    {
      title: "CRM migration to GoHighLevel",
      detail: "When a new client is moving in from another CRM.",
    },
    {
      title: "AI agents and AI-assisted workflows",
      detail: "Built into client accounts. AI model fees are paid directly.",
    },
    {
      title: "Web app and portal development",
      detail: "In React, Next.js, Node.js and Laravel.",
    },
  ],
} as const;

export const proof = {
  eyebrow: "Proof",
  heading: "Client reviews of our founder's work",
  lead: "Sysora Stack is a new company. Nikhil did these jobs on Upwork as a freelancer, before Sysora Stack existed, and each review is copied word for word.",
  quotes: [
    {
      quote: [
        '"Working with Nikhil has been a great experience. What originally started as a one-week project ended up turning into almost two months, but for all the right reasons. We\'re both obsessed with getting things right, so instead of rushing to finish, we kept testing, looking for anything that could go wrong, and fixing it before moving forward.',
        "Nikhil was patient, responsive, detail-oriented, and never complained when I wanted to go back and improve something. He cared about the quality of the funnel just as much as I did, which is hard to find.",
        "He started as someone I hired for a project and has since become a great addition to my team. I'm still working with him today, and that probably says more than anything else I could put in this review.",
        'Highly recommend Nikhil if you want someone who actually cares about the finished product and isn\'t just trying to get the job done and move on."',
      ],
      name: "Yann F., Founder, Build A Second Paycheck",
      detail: "Webinar funnel build in GoHighLevel, Jun to Aug 2026",
    },
    {
      quote:
        '"Nikhil has been one of the best freelancers I have found on UpWork. He goes above and beyond, I don\'t have to hold his hand through every little thing, he brings strategy, makes decisions, and his work ethic is unmatched. I will be using him for all my future projects."',
      name: "Jodi T., Process to Profit",
      detail: "Tech operations work, Jul 2025 to Jan 2026",
      big: true,
    },
  ],
} as const;

export const packsSection = {
  eyebrow: "The packs · USD, tax excluded",
  heading: "Pick the size of your backlog",
  rows: [
    {
      hours: 5,
      tag: "Try us first",
      who: "Agencies trying us on one small task first",
      local: false,
    },
    {
      hours: 50,
      who: "Agencies with ongoing client work across several sub-accounts",
      local: false,
    },
    {
      hours: 75,
      tag: "White-label",
      who: "White-label agencies with 15+ accounts and a steady backlog",
      local: true,
    },
    {
      hours: 100,
      tag: "White-label",
      who: "White-label agencies building a product (snapshot + SaaS mode + A2P)",
      local: true,
    },
    {
      hours: 150,
      tag: "White-label",
      who: "Larger white-label agencies using us as their full GHL team",
      local: true,
    },
  ],
  fineBefore:
    "USD, tax excluded. One-time purchase only, and hours are valid 60 days from purchase. Unused hours do not carry forward after 60 days. Each order is priced at the tier it falls in, and the lower rate applies to that order only, not past or future orders. Not included (you pay these directly): third-party subscriptions, SMS, email and telephony usage, AI model fees, hosting, domains, platform licensing and taxes. Orders above 150 hours are quoted on request: ",
  fineLink1: "request an estimate",
  fineMiddle: ". The 10 and 25 hour packs are on the ",
  fineLink2: "pricing page",
  fineAfter: ".",
  unsureHeading: "Want a total cost before you commit?",
  unsure:
    "Send us the client task. Getting it scoped costs no hours, and for larger work you get a written estimate and a milestone plan before anything starts.",
  unsureLink: "Send a task for a free scope",
} as const;

export const faq = {
  eyebrow: "FAQ",
  heading: "Questions agency owners ask before they hand over a client",
  items: [
    {
      q: "Do you work under my agency's brand?",
      a: "Yes. We work white-label, under your brand, so your clients stay yours.",
    },
    {
      q: "Will you publish my clients' names or use their work as a case study?",
      a: "No. We never publish client names, logos or case studies without written permission.",
    },
    {
      q: "Can you handle A2P for my clients?",
      a: "A2P 10DLC registration is part of what your hours cover. Carriers decide approval and timing, so we never promise either.",
    },
    {
      q: "What happens when we need more hours?",
      a: "You buy another pack, priced at the tier of the new order. Hours are bought one time and are valid 60 days from purchase.",
    },
    {
      q: "How do you get into client accounts?",
      a: "We ask for delegated, role-based access with the minimum permissions the task needs, and never for shared passwords.",
    },
    {
      q: "Are these reviews from Sysora Stack clients?",
      a: "No. They're client reviews of our founder's work, from jobs Nikhil did on Upwork before Sysora Stack existed. Each one is copied word for word.",
    },
  ],
} as const;

export const closing = {
  heading: "Send us the client task that's waited longest",
  lead: "Pick the pack that fits your backlog, send the first task and approve the scope. We build it under your brand and hand it back to you, and your client keeps dealing with your agency.",
  cta: "Choose my hours",
  note: "One-time packs from $95 for 5 hours. No contract. Unused hours refundable under our unused-hours refund guarantee.",
  unsureBefore: "Not sure yet? ",
  unsureLink: "Book a free 15-minute call",
} as const;
