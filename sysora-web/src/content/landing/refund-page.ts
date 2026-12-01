/**
 * Copy for /refund-guarantee, a new page in the December design.
 *
 * Final word for word. The quoted lines are lifted from Terms section 7,
 * and the quotation marks are part of the approved copy: they mark what
 * is the contract's wording rather than ours, so the page and the terms
 * cannot drift apart without one of them visibly changing.
 *
 * The monthly-plan sentences in section 7 are left out, because no
 * monthly plan is sold.
 *
 * The worked examples carry only the hours used. Everything else is
 * computed from `packs`, so an example cannot contradict a price.
 */

export const refundMeta = {
  title: "Unused-Hours Refund Guarantee",
  description:
    "Not happy with our work? Ask before your pack's 60-day expiry and unused hours are refunded at the rate you paid, to your original payment method.",
} as const;

export const hero = {
  eyebrow: "Unused-hours refund guarantee",
  headline: "Not happy with our work? ",
  headlineAccent: "Get a refund for your unused hours.",
  lead: '"If you are dissatisfied, you may request a refund of prepaid hours you have not used." This page shows how the refund is worked out, what it covers and how to ask for it.',
  cta: "Choose my hours",
  noteBefore: "Full terms: ",
  noteLink: "Terms, section 7",
  facts: [
    { label: "Refunded", value: "Unused hours, at the rate you paid" },
    { label: "Ask before", value: "Your pack's 60-day expiry" },
    { label: "Worked hours", value: "Not refundable" },
    { label: "Paid back to", value: "Original payment method" },
    { label: "Ask at", value: "support@sysorastack.com" },
  ],
} as const;

export const formula = {
  eyebrow: "The formula",
  heading: "How the refund is worked out",
  line: '"Refund = unused hours × (actual price paid ÷ hours purchased)"',
  body: "So you get back the rate you paid for each hour you didn't use. Three examples from our Terms:",
  columns: { pack: "Pack", used: "Hours used", refund: "Refund" },
  /** Only the hours used. The pack, its price and the refund are derived. */
  examples: [
    { hours: 10, used: 3 },
    { hours: 50, used: 12 },
    { hours: 150, used: 40 },
  ],
} as const;

export const terms = {
  eyebrow: "The conditions",
  heading: "What the guarantee covers, word for word",
  neverLead: "What we never promise.",
  never:
    "We don't promise leads, conversions, revenue, uptime, deliverability, search rankings, or A2P or carrier approval or timing. We build and fix the systems, and we tell you plainly which parts are in our control.",
  vaultEyebrow: "From our Terms, section 7",
  vaultTerms:
    '"If you are dissatisfied, you may request a refund of prepaid hours you have not used." "Refund = unused hours × (actual price paid ÷ hours purchased)." The request must be made before your one-time pack reaches its 60-day expiry. "Hours already worked and logged are not refundable under this guarantee." "Third-party subscriptions, usage fees, taxes and independently billed expenses are not refundable." "Refunds are returned to the original payment method." "This is an unused-hours guarantee." "It is not a full money-back guarantee and it does not refund completed work." "To request a refund, contact support@sysorastack.com." "We do not deduct additional time from a balance after a refund request has been made."',
  vaultLink: "Full refund policy",
} as const;

export const howToAsk = {
  eyebrow: "How to ask",
  heading: "Asking for your unused hours back",
  steps: [
    {
      n: 1,
      title: "Email us before day 60.",
      detail:
        "Write to support@sysorastack.com before your pack reaches its 60-day expiry.",
    },
    {
      n: 2,
      title: "Your balance stops moving.",
      detail:
        "We do not deduct additional time from a balance after a refund request has been made.",
    },
    {
      n: 3,
      title: "The refund goes back to you.",
      detail: "Unused hours are refunded at the rate you paid, to the original payment method.",
    },
  ],
} as const;

export const closing = {
  heading: "Buy the hours knowing what happens to the ones you don't use",
  lead: "Pick a pack and send the first task. Nothing starts until you approve the scope, and if you're not happy with our work, you can ask for your unused hours back before the pack expires.",
  cta: "Choose my hours",
  note: "One-time packs from $95 for 5 hours. No contract.",
  unsureBefore: "Not sure yet? ",
  unsureLink: "Book a free 15-minute call",
} as const;
