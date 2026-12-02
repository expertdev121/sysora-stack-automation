/**
 * Copy for /about, from the December inner-pages design.
 *
 * Final word for word. The preview's "Check this" box, holding a space
 * for the founder's Upwork record, is deliberately absent: the brief
 * says to delete it and put nothing in its place. "Top Rated" and the
 * Job Success Score, which the live page shows today, are not here
 * either.
 *
 * The "7 people" figure is allowed because this page names all seven.
 * The content rules only bar a headcount that nothing on the page backs.
 */

export const aboutMeta = {
  title: "About Sysora Stack: The GoHighLevel and Automation Team",
  description:
    "A GoHighLevel and automation team that works under your brand. Hours bought one time, no contract, and the scope approved before anything starts.",
} as const;

export const hero = {
  eyebrow: "About",
  headline: "A new company, ",
  headlineAccent: "run by the people who do the work",
  lead: "Sysora Stack sells GoHighLevel, automation and development hours, bought one time, with no contract. We work for US local businesses on GoHighLevel, and for US marketing agencies white-label, under their brand.",
  facts: [
    { label: "Based in", value: "Jagadhri, Haryana, India" },
    { label: "Team", value: "7 people" },
    { label: "Director", value: "Nikhil" },
    { label: "Contact", value: "support@sysorastack.com" },
  ],
} as const;

export const why = {
  eyebrow: "Why we exist",
  heading: "A GoHighLevel and automation team that works on your brand",
  mission:
    "Our mission is to give agencies and growing businesses a GoHighLevel and automation team that works on their brand, for their brand, so they save the time, money and headache of hiring full-time VAs and developers, and pay only for the hours they use.",
  body: "Sysora Stack is a new company. Before it had a name, Nikhil did GoHighLevel, CRM and web work for clients as a freelancer on Upwork.",
} as const;

export const team = {
  eyebrow: "The team",
  heading: "Who does the work",
  lead: "Nikhil signs off every scope, and each person owns one part of the work.",
  people: [
    {
      name: "Nikhil",
      role: "Director",
      owns: "Owns the company, client relationships, sales calls and final sign-off on scope.",
    },
    {
      name: "Vishal",
      role: "GHL Specialist",
      owns: "Owns GoHighLevel builds, workflows and account setup.",
    },
    {
      name: "Moksh",
      role: "GHL and n8n Expert",
      owns: "Owns GoHighLevel and n8n automations and integrations.",
    },
    { name: "Himanshu", role: "CRM Expert", owns: "Owns CRM setup, cleanup and migrations." },
    {
      name: "Rutuja",
      role: "Full Stack Developer",
      owns: "Owns custom code, APIs, integrations and web app work.",
    },
    {
      name: "Ajay",
      role: "Frontend Developer and Funnel Builder",
      owns: "Owns funnels, landing pages and website builds.",
    },
    {
      name: "Rupali",
      role: "Frontend Developer and Funnel Builder",
      owns: "Owns funnels, landing pages and website builds.",
    },
  ],
} as const;

export const proof = {
  eyebrow: "Proof",
  heading: "Client reviews of our founder's work",
  lead: "These are from jobs Nikhil did on Upwork as a freelancer, before Sysora Stack existed. Each review is copied word for word.",
  quotes: [
    {
      quote:
        '"Nikhil has been one of the best freelancers I have found on UpWork. He goes above and beyond, I don\'t have to hold his hand through every little thing, he brings strategy, makes decisions, and his work ethic is unmatched. I will be using him for all my future projects."',
      name: "Jodi T., Process to Profit",
      detail: "Tech operations work, Jul 2025 to Jan 2026",
      big: true,
    },
    {
      quote:
        '"He did the work exactly as I wanted. Very good and very knowledgeable. Excellent freelancer. Will be using again."',
      name: "Andrea G.",
      detail: "Feature changes on a PHP website, Sep 2024",
    },
    {
      quote: '"I loved working with him again."',
      name: "Ali R.",
      detail: "PHP website build, Aug 2024",
    },
  ],
} as const;

export const values = {
  eyebrow: "How we work",
  heading: "The rules we keep on every job",
  rules: [
    { lead: "Scope before work.", rest: "Nothing starts until you approve it." },
    {
      lead: "Unused hours come back.",
      rest: "Refunded at the rate paid, within the window, under our unused-hours refund guarantee.",
      linkLabel: "unused-hours refund guarantee",
      linkHref: "/refund-guarantee",
    },
    {
      lead: "We pay for our mistakes.",
      rest: "No billing for our own errors or the rework they cause.",
    },
    {
      lead: "No overpromising.",
      rest: "We never sell outcomes we don't control, like leads, revenue or approvals.",
    },
    { lead: "Least access.", rest: "No shared passwords, and only the permissions a task needs." },
    {
      lead: "Honesty with clients.",
      rest: "We tell you the truth, even when it costs us the sale.",
    },
  ],
  dontHeading: "What we don't do",
  dont: [
    "Promise lead volume, conversion rates, revenue, uptime, deliverability, search ranking, or A2P or carrier approval",
    "Offer a full money-back guarantee. Unused hours are refundable at the rate paid, before the hours expire at 60 days. Worked hours are not.",
    "Publish client names, logos or case studies without written permission",
  ],
  disclaimer:
    "Sysora Stack is not an official HighLevel employee team, partner or certified provider. We build in GoHighLevel.",
} as const;

export const closing = {
  heading: "Send the first task to the team",
  lead: "Choose your hours and send the first task from your account. Nikhil signs off the scope, you approve it, and then the team builds, tests and hands it over.",
  cta: "Choose my hours",
  note: "One-time packs from $95 for 5 hours. No contract. Unused hours refundable under our unused-hours refund guarantee.",
  unsureBefore: "Not sure yet? ",
  unsureLink: "Book a free 15-minute call",
} as const;
