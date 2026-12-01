/**
 * Copy for /pricing, from the December inner-pages design.
 *
 * Final word for word. The "Check this" box in the preview, about how
 * time is logged, is deliberately absent: it was a note to Nikhil, not
 * copy, and the brief says to delete it without putting anything in its
 * place. Prices come from `packs` in ./sales, never restated here.
 */

export const pricingMeta = {
  title: "Pricing: GoHighLevel Hours From $13/hr",
  description:
    "One-time hour packs from $95 for 5 hours down to $13 an hour at 150. Hours valid 60 days, no contract, and unused hours are refundable.",
} as const;

export const hero = {
  eyebrow: "Pricing · USD, tax excluded",
  headline: "Pick your hours once. ",
  headlineAccent: "Send tasks for the next 60 days.",
  lead: "Every pack covers GoHighLevel, automation and development work. The more hours you buy in one order, the lower the rate, from $19 an hour on 5 hours down to $13 an hour on 150, and you approve the scope of each task before any work starts.",
  cta: "See the packs",
  note: "One-time purchase only. Hours valid 60 days from purchase. No contract.",
  facts: [
    { label: "Smallest pack", value: "5 hours · $95" },
    { label: "Largest pack", value: "150 hours · $1,950" },
    { label: "Hourly rate", value: "$19 down to $13" },
    { label: "Hours valid for", value: "60 days from purchase" },
    { label: "Scoping a task", value: "0 hours" },
    { label: "Contract", value: "None" },
  ],
} as const;

export const included = {
  eyebrow: "Every pack",
  heading: "What your hours include, and what they don't",
  inHeading: "Included in every pack",
  inItems: [
    "Work across GoHighLevel setup and account rebuilds, A2P 10DLC registration, funnels, websites and checkouts, workflow automation (n8n, Make, Zapier, GoHighLevel), API and custom integrations, CRM migration to GoHighLevel, AI agents and AI-assisted workflows, and web app and portal development (React, Next.js, Node.js, Laravel)",
    "White-label delivery under your brand",
    "Free scoping: sending a task and getting it scoped costs no hours",
    "A written estimate and milestone plan for larger work. Nothing starts until you approve the scope.",
    "No work past your balance, and no billing for our own mistakes or the rework they cause",
    "24/7 human triage: a person reads, acknowledges and routes every request",
    "No contract",
  ],
  outHeading: "Not included, you pay these directly",
  outItems: [
    "Third-party subscriptions and platform licensing",
    "SMS, email and telephony usage, and AI model fees",
    "Hosting, domains and taxes",
  ],
  rateHeading: "How the rate works",
  rateBody:
    "Each order is priced at the tier it falls in, and the lower rate applies to that order only, not past or future orders. When you need more hours, you buy another pack at the tier of the new order. Orders above 150 hours are quoted on request.",
  rateLink: "Request an estimate for a larger order",
} as const;

export const safe = {
  eyebrow: "Why your hours are safe",
  heading: "The rules we work by on every pack",
  rules: [
    "Nothing starts until you approve the scope.",
    "We stop at your balance. We never keep working and send a bill afterwards.",
    "We don't bill for our own mistakes, or for the rework they cause.",
    "We ask for delegated, role-based access to your account and never for shared passwords.",
  ],
  cta: "Choose my hours",
  vaultEyebrow: "Unused-hours refund guarantee",
  vaultHeading: '"Not happy with our work?" "Get a refund for your unused hours."',
  vaultTerms:
    '"If you are dissatisfied, you may request a refund of prepaid hours you have not used." "Refund = unused hours × (actual price paid ÷ hours purchased)." The request must be made before your one-time pack reaches its 60-day expiry. "Hours already worked and logged are not refundable under this guarantee." "Third-party subscriptions, usage fees, taxes and independently billed expenses are not refundable." "Refunds are returned to the original payment method." "This is an unused-hours guarantee." "It is not a full money-back guarantee and it does not refund completed work." "To request a refund, contact support@sysorastack.com."',
  vaultLink: "How the refund works",
} as const;

export const faq = {
  eyebrow: "FAQ",
  heading: "Questions about the packs",
  items: [
    {
      q: "Can I buy more hours later?",
      a: "Yes. When you need more, you buy another pack, priced at the tier of the new order. Each pack is valid 60 days from purchase.",
    },
    {
      q: "Do my hours expire?",
      a: "Yes. Hours are valid 60 days from purchase, and unused hours do not carry forward after that. If you want a refund for unused hours, ask before the 60 days end.",
    },
    {
      q: "Does getting a task scoped use my hours?",
      a: "No. Sending a task and getting it scoped costs no hours. For larger work you get a written estimate and a milestone plan first.",
    },
    {
      q: "What if a task needs more hours than I have left?",
      a: "We stop at your balance and tell you. You can buy more hours, priced at the tier of the new order.",
    },
    {
      q: "Can I get my unused hours back?",
      a: "Yes, under our unused-hours refund guarantee. Ask before your pack reaches its 60-day expiry, and unused hours are refunded at the rate you paid. Hours already worked are not refundable, and this is not a full money-back guarantee.",
      linkLabel: "How the refund works",
      linkHref: "/refund-guarantee",
    },
    {
      q: "Do I have to use GoHighLevel?",
      a: "If you need a CRM, we only work in GoHighLevel. Standalone automation in n8n, Make and Zapier, integrations and web app work without GoHighLevel are still in scope.",
    },
    {
      q: "Which pack should I start with?",
      a: "Each pack lists who it suits. If you're still unsure, book a free 15-minute call and you get a written proposal afterwards, with no obligation to hire.",
      linkLabel: "Book a free 15-minute call",
      linkHref: "/book-a-call",
    },
  ],
} as const;

export const closing = {
  heading: "Your first task can go in today",
  lead: "Choose the pack that fits your list and send the first task from your account. We scope it and you approve it, and only then does any work start on your hours.",
  cta: "Choose my hours",
  note: "One-time packs from $95 for 5 hours. No contract. Unused hours refundable under our unused-hours refund guarantee.",
  unsureBefore: "Not sure yet? ",
  unsureLink: "Book a free 15-minute call",
} as const;
