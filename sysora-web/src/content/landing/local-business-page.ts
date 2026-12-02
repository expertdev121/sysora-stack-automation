/**
 * Copy for /for/local-business, from the December inner-pages design.
 *
 * Final word for word. The reviews stay in the client's own words, about
 * Nikhil, and "Genuinely" in the second one is the client's word, which
 * is why the banned-word check exempts quoted text.
 *
 * The design's note is worth keeping in view: we hold no local owner's
 * own words, so this page quotes none and builds on the approved
 * homepage scene instead. Interviews would let us replace it.
 */

/**
 * Retitled on 3 December 2026. The brief of 2 December gave
 * /gohighlevel-help the title this page used to carry, and two pages
 * cannot compete on one title. This page is read by someone deciding
 * what to build, so it is named for what it builds, and the word help
 * goes to the page for an account that broke today.
 */
export const localMeta = {
  title: "GoHighLevel Follow-Up for Local Businesses",
  description:
    "Your GoHighLevel account doing the follow-up you pay for. Missed-call text-back, lead follow-up and booking calendars, from $190 for 10 hours.",
} as const;

export const hero = {
  eyebrow: "For local businesses on GoHighLevel",
  headline: "Your GoHighLevel account, ",
  headlineAccent: "finally doing the follow-up you pay it for",
  lead: "You bought the software so new leads would hear back fast and bookings would land on the calendar. If the account is half set up, you send us the list and approve the scope, and our team builds, fixes and hands it over, without you hiring full-time VAs or developers.",
  cta: "Choose my hours",
  note: "The 10 and 25 hour packs are the ones set out for local businesses: $190 and $450. One-time purchase, no contract.",
  flowTitle: "What we build in your account",
  flow: [
    { n: 1, title: "Missed-call text-back", detail: "So a missed call isn't a dead end" },
    {
      n: 2,
      title: "Lead follow-up",
      detail: "Texts and emails you write, sent by your workflows",
    },
    { n: 3, title: "Booking calendar", detail: "Connected to your forms and pipeline" },
    { n: 4, title: "You approve each scope", detail: "Nothing starts before this", gate: true },
  ],
} as const;

export const problem = {
  eyebrow: "The problem",
  heading: "Paying for GoHighLevel every month, using a corner of it",
  sceneBefore:
    "You signed up because it put leads, texts, calls and bookings in one place. Months later the account is ",
  sceneBold: "half built",
  sceneAfter:
    ". The missed-call text-back was never switched on, the pipeline has contacts nobody has touched in weeks, and every time you open the workflow builder you lose an evening to triggers and settings.",
  after:
    "Hiring someone full-time to sort it out means a salary every month, whether there's work that month or not. Hours let you pay for the fixes on your list, and you approve each one before it starts.",
  /**
   * Added 2 December 2026. This page is for a reader deciding what to
   * build. Someone whose account broke today wants /gohighlevel-help.
   */
  helpBefore: "If something is broken today, start with ",
  helpLink: "GoHighLevel help",
  helpAfter: ".",
} as const;

export const work = {
  eyebrow: "What your hours fix",
  heading: "What local businesses send us",
  items: [
    {
      title: "Lead follow-up and missed-call text-back",
      detail: "So new leads hear from you while they're still looking",
    },
    { title: "Booking calendars", detail: "Connected to your forms and pipeline" },
    { title: "CRM cleanup, and migration to GoHighLevel", detail: "From the tool you use today" },
    {
      title: "A2P 10DLC registration",
      detail: "For your texting. Carriers decide approval and timing, so we never promise either.",
    },
    {
      title: "Funnels, websites and checkouts",
      detail: "You provide the copy, and we build it into your pages and workflows.",
    },
    {
      title: "API and custom integrations",
      detail: "Between GoHighLevel and the rest of your tools",
    },
  ],
  link: "See every service",
} as const;

export const scope = {
  eyebrow: "How it works",
  heading: "You don't need to learn GoHighLevel to fix it",
  lead: "Send each task in plain words. We turn it into a scope you can read, and you say yes before any work starts.",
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
        "Sending a task and getting it scoped costs no hours. We ask for delegated, role-based access to your account and never for shared passwords.",
    },
    {
      n: 3,
      title: "Approve it, and we build.",
      detail:
        "Nothing starts until you approve the scope. We build, test and hand over, and we never work past your balance and bill you later.",
    },
  ],
} as const;

export const proof = {
  eyebrow: "Proof",
  heading: "Client reviews of our founder's work",
  lead: "Nikhil did these jobs on Upwork as a freelancer, before Sysora Stack existed. Each review is copied word for word.",
  quotes: [
    {
      quote:
        '"He was THE BEST to work with. Super efficient, communicated well and came to the table with ideas to make my website even better. I love when I don\'t have to hand hold people through everything and he took the lead and crushed what I wanted."',
      name: "Jodi T., Process to Profit",
      detail: "GHL UI updates, automations and checkout integration",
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

export const packsSection = {
  eyebrow: "The packs · USD, tax excluded",
  heading: "Two packs set out for local businesses",
  rows: [
    { hours: 10, tag: "For local businesses", who: "Local businesses fixing follow-up or one workflow" },
    { hours: 25, tag: "For local businesses", who: "Local business setup or rebuild" },
  ],
  fineBefore:
    "USD, tax excluded. One-time purchase only, and hours are valid 60 days from purchase. Unused hours do not carry forward after 60 days. Not included (you pay these directly): third-party subscriptions, SMS, email and telephony usage, AI model fees, hosting, domains, platform licensing and taxes. Unused hours are refundable under our ",
  fineLink1: "unused-hours refund guarantee",
  fineMiddle: ". Packs run from 5 to 150 hours: ",
  fineLink2: "see all seven packs",
  fineAfter: ".",
  unsureHeading: "Not sure what to fix first?",
  unsure:
    "Book a free 15-minute video call. We learn your business, your tools, your problems and what you want automated, and you get a written proposal afterwards. There's no obligation to hire.",
  unsureLink: "Book a free 15-minute call",
} as const;

export const faq = {
  eyebrow: "FAQ",
  heading: "Questions local business owners ask first",
  items: [
    {
      q: "Do I need to know how GoHighLevel works?",
      a: "No. You send the task in plain words, we scope it, and you approve the scope before any work starts.",
    },
    {
      q: "Will this get me more leads?",
      a: "We don't promise leads, conversions or revenue. We build and fix the systems that handle your leads, like follow-up, missed-call text-back and booking.",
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
      q: "Do you write my texts and emails?",
      a: "No. You provide the copy, and we build it into your funnels, pages and workflows.",
    },
    {
      q: "Do my hours expire?",
      a: "Yes. Hours are valid 60 days from purchase, and unused hours do not carry forward after that. If you want a refund for unused hours, ask before the 60 days end.",
    },
  ],
} as const;

export const closing = {
  heading: "Send us the fix you've been putting off",
  lead: "Pick 10 or 25 hours and send the first task from your account. Nothing starts until you approve the scope, and if you're not happy with our work, you can ask for your unused hours back before the pack expires.",
  cta: "Choose my hours",
  note: "One-time packs from $95 for 5 hours. No contract. Unused hours refundable under our unused-hours refund guarantee.",
  unsureBefore: "Not sure yet? ",
  unsureLink: "Book a free 15-minute call",
} as const;
