/**
 * Copy around the estimate form, from the December inner-pages design.
 *
 * The form itself is untouched: it keeps the live handler, where it
 * sends, and the field options it already has. Only what surrounds it
 * changed, which is what the brief asked for.
 *
 * The preview's "this form doesn't send anything" line was a note to a
 * reviewer and never existed on the live page, so there was nothing to
 * remove. The preview also pre-filled the description box with an
 * example; the live box starts empty with that hint as its placeholder,
 * which is the form the brief asked for.
 */

export const estimatePage = {
  eyebrow: "Request an estimate",
  headline: "Send us the task. ",
  headlineAccent: "We scope it for free.",
  lead: "Sending a task and getting it scoped costs no hours. For larger work you get a written estimate and a milestone plan, and nothing starts until you approve the scope.",
  facts: [
    { label: "Cost to scope", value: "Free" },
    { label: "Larger work", value: "Written estimate and milestone plan" },
    { label: "Who reads it", value: "A person, 24/7 human triage" },
    { label: "Work starts", value: "Only after you approve" },
  ],
  formHeading: "Tell us what needs doing",

  nextHeading: "What happens next",
  next: [
    {
      lead: "A person reads it.",
      rest: "Every request gets 24/7 human triage: a person reads, acknowledges and routes every request.",
    },
    {
      lead: "We scope it.",
      rest: "For larger work you get a written estimate and a milestone plan, covering the work and the tech we'll use.",
    },
    {
      lead: "You decide.",
      rest: "Nothing starts until you approve the scope. To go ahead, you choose a pack of hours.",
    },
  ],
  nextNote: "Orders above 150 hours are quoted on request. We don't promise a response time.",

  knowHeading: "Already know what you need?",
  knowBody:
    "Choose your hours and send the task from your account. You still approve the scope before any work starts.",
  knowLink: "Choose my hours",

  callHeading: "Easier to explain it out loud?",
  callBody:
    "Book a free 15-minute video call, and you get a written proposal afterwards. There's no obligation to hire.",
  callLink: "Book a free 15-minute call",
} as const;
