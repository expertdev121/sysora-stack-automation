/**
 * Copy around the booking calendar, from the December inner-pages design.
 *
 * The calendar itself is the live GoHighLevel embed, unchanged. The
 * preview showed a dashed box with a "Build note" tag in its place; that
 * tag was an instruction to the website team, not copy, so the embed
 * goes straight in and the tag does not appear.
 */

export const bookCallPage = {
  eyebrow: "Free 15-minute call",
  headline: "Not sure what you need yet? ",
  headlineAccent: "Talk it through for 15 minutes.",
  lead: "A short video call where we learn your business, your tools, your problems and what you want automated. After the call, we send a written proposal with a written estimate and a milestone plan covering the work and the tech we'll use. There's no obligation to hire.",
  facts: [
    { label: "Length", value: "15 minutes" },
    { label: "Format", value: "Video call" },
    { label: "Price", value: "Free" },
    { label: "After the call", value: "Written proposal" },
    { label: "Obligation to hire", value: "None" },
  ],

  bookHeading: "Pick a time",

  coversHeading: "What the call covers",
  covers: [
    "Your business, the tools you use now, what's broken and what you want automated",
    "A written proposal after the call: a written estimate and milestone plan, with the work and tech stack needed",
    "No obligation to hire",
  ],

  isntHeading: "What the call isn't",
  isnt: [
    "A price or timeline on the call itself. Those come in the written proposal.",
    "A sales pitch",
    "Free implementation or quick fixes on the call",
  ],

  skipLead: "Already know what needs fixing?",
  skipBody:
    "You don't need the call. Choose your hours and send the first task, and you still approve the scope before any work starts.",
  skipCta: "Choose my hours",
} as const;
