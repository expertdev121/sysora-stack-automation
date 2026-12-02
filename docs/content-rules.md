# Content rules

House style for anything a customer reads: body copy, headings, meta
descriptions, alt text, button labels, page titles, email payloads.
These are the client's rules, not preferences, and the last sweep
brought the live site to zero violations.

## Punctuation

- **No em-dashes.** Use a comma, a full stop, or a line break.
- **No double dashes.**
- **No semicolons** in prose. In code they are syntax and fine.
- Titles join with a pipe: `Page Name | Sysora Stack`. This is set by
  the template in `src/app/layout.tsx`, so it reaches every page.

## Banned words

genuinely, honestly, actually, really, truly, delve, robust, seamless,
holistic, nuanced, resonate, journey, foster, comprehensive,
meticulous, furthermore, moreover, synergy, leverage as a verb,
ecosystem, revolutionary, game-changing, cutting-edge, best-in-class,
digital transformation, unpack, deep dive, utilize.

**Text inside client quotation marks is exempt.** One Upwork review on
the homepage contains "Genuinely" and stays as written, because editing
a quotation would misrepresent it.

## Claims

- **Never state a response time, a minutes figure as a promise, or a
  business-day window.** The FAQ says plainly that no response-time
  commitment is published, because none has been operationalised. The
  15-minute billing increment is not a response time and is fine.
  `tests/offer.test.ts` greps `src/content/landing` for this.
- Prices do not change without being asked for. **Every pack is 60
  days.** Unused hours do not carry forward.
- **Say "No contract", never a cancellation window.** There is nothing
  to cancel. The hero and the checkout summary both have to contain
  "No contract", and the test asserts both.

> Until 1 December 2026 these rules were the other way round. A monthly
> plan was on sale, and the requirement was that "at least 24 hours
> before renewal" appeared in all four places that described
> cancelling, because they had contradicted each other once. If you are
> reading that instruction anywhere, it is retired. The replacement is
> the rule below.

## Naming

- The client portal is **"your account"**. Never name the product and
  never show its URL in customer-facing copy.
- One email address, **support@sysorastack.com**. It was split three
  ways across the site once.

## Checkout URLs

Only ever `/checkout/hours?hours={5,10,25,50,75,100,150}&billing=once`.

There is no monthly plan. Nothing a customer reads may describe a plan
that renews, a cycle that resets or a subscription to cancel, outside
the terms. `tests/offer.test.ts` enforces it, matching on
`monthly plan`, `billing cycle`, `cycle resets`, `renewal`, `renews`
and `rolls over each`.
This includes the resume link in the abandoned-cart payload.

`?billing=monthly` still works as a URL and is ignored by the server,
so an old link buys the same pack. That is deliberate and it is not a
licence to write one: no link in the codebase may carry it, and
`tests/routes.test.ts` checks the shape of every checkout href.

Two exemptions that look like violations and are not. **`/terms`** may
describe renewals, and is not read by this test. **A third party's own
billing** is theirs to describe: GoHighLevel's $97/$297/$497 plans,
carrier fees, and the API guide's "token renewal" row, which is an
access token being rotated rather than a billing cycle.

## Long-form pages

Services, guides and case studies live in `src/content/articles/`.

The case studies are **off the site** as of 1 December 2026, 302'd to
`/about`, and `case-studies.ts` is held out of `allArticles`. The rules
below still apply to that file, because these rules are enforced by a
test that walks all of `src/content` whatever a route reaches. Keeping
it compliant is what makes putting the pages back a decision rather
than a project.

- Open on a direct answer of 40 to 60 words. The test fails otherwise.
- Full title of 60 characters at most, description of 155 at most.
- Headings are questions where a reader would ask one.
- Answers in an FAQ state one fact per sentence.
- A platform fact needs a vendor source listed on the page. Change a
  page's `modified` date only when it has been re-checked.
- Never claim first-hand timing or volume data. The task ledger has none
  to report yet.
- Case studies use only the public Upwork record. Clients are not named
  and nothing is added about their business, because the FAQ promises
  not to publish a client's project without written permission.
- No headcount. "11-person team" was removed because nothing could back
  it. Put a number back only alongside a page that names the people.

## Sweeping

Check the **rendered HTML of the live pages**, not the source. Source
greps hit code comments and miss anything a template generates, such as
the title suffix. The script used for the last sweep pulls every public
page, strips script and style, and checks visible text, every meta tag
and every `alt`, exempting text inside quotation marks.
