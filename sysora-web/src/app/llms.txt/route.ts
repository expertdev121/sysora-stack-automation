import { siteConfig } from "@/config/site";
import { articlePath, guides } from "@/content/articles";
import { packs } from "@/content/landing/sales";

/**
 * /llms.txt, a plain map of the offer for AI systems.
 *
 * A route rather than a file in public/, so the prices come from the same
 * `packs` the pricing page renders and this cannot quote a stale rate.
 * The guide list is generated from the same content as /guides for the
 * same reason. Static, generated once per build.
 *
 * The text is the 2 December 2026 brief, word for word, except where a
 * line is derived. What it leaves out is deliberate: no Upwork figures,
 * no monthly plan, and no claim about how time is logged.
 */
export const dynamic = "force-static";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

function guideList() {
  return guides.map((guide) => `- ${guide.title}: ${siteConfig.url}${articlePath(guide)}`).join("\n");
}

export function GET() {
  const body = `# ${siteConfig.name}

> ${siteConfig.name} sells prepaid GoHighLevel, automation and development hours, bought one time with no contract. US marketing agencies use us white-label, under their brand. US local businesses use us to get their GoHighLevel, lead follow-up and CRM working without hiring full-time VAs or developers.

## Pricing
USD, prices exclude tax. One-time purchase only. Hours valid 60 days from purchase. No monthly plans.
${packs.map((p) => `- ${p.hours} hours: ${money(p.price)} ($${p.rate}/hr)`).join("\n")}
- Orders above ${packs[packs.length - 1].hours} hours: quoted on request
- Each order is priced at the tier it falls in. The lower rate applies to that order only, not past or future orders.
- Unused hours do not carry forward after 60 days.
- Not included (client pays directly): third-party subscriptions, SMS/email/telephony usage, AI model fees, hosting, domains, platform licensing, taxes.

## Unused-hours refund guarantee
"If you are dissatisfied, you may request a refund of prepaid hours you have not used." "Refund = unused hours × (actual price paid ÷ hours purchased)" "The request must be made before your one-time pack reaches its 60-day expiry" "Hours already worked and logged are not refundable under this guarantee." "Third-party subscriptions, usage fees, taxes and independently billed expenses are not refundable." "Refunds are returned to the original payment method." "It is not a full money-back guarantee and it does not refund completed work." Full terms: ${siteConfig.url}/refund-guarantee

## What the hours cover
- GoHighLevel setup and account rebuilds
- A2P 10DLC registration
- Funnels, websites and checkouts
- Workflow automation (n8n, Make, Zapier, GoHighLevel)
- API and custom integrations
- CRM migration to GoHighLevel
- AI agents and AI-assisted workflows
- Web app and portal development (React, Next.js, Node.js, Laravel)

## How we work
- Free scoping: sending a task and getting it scoped costs no hours.
- Nothing starts until the client approves the scope.
- No work past the client's balance, and no billing for our own mistakes or the rework they cause.
- 24/7 human triage: a person reads, acknowledges and routes every request.
- White-label delivery under the client's brand.

## What we do not do
Paid ads, SEO, copywriting (the client provides the copy and we build it into their funnels, pages and workflows), social media management, logos, video editing, callers or appointment setters, native mobile apps, ongoing VA admin work. We do not promise leads, conversions, revenue, uptime, deliverability, search ranking, or A2P or carrier approval or timing.

## Reviews
Reviews on this site are client reviews of our founder's work on Upwork, from before ${siteConfig.name} existed.

## Key pages
- Pricing: ${siteConfig.url}/pricing
- GoHighLevel help for local businesses: ${siteConfig.url}/gohighlevel-help
- For local businesses: ${siteConfig.url}/for/local-business
- For agencies: ${siteConfig.url}/for/agencies
- Services: ${siteConfig.url}/services
- Refund guarantee: ${siteConfig.url}/refund-guarantee
- Request an estimate: ${siteConfig.url}/request-estimate
- Free 15-minute call: ${siteConfig.url}/book-a-call
- About: ${siteConfig.url}/about
- Guides: ${siteConfig.url}/guides

## Guides
${guideList()}

## Contact
${siteConfig.email}
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
