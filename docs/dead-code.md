# What nothing renders

Read this before you edit anything under `src/components/sales/` or
`src/content/landing/sales.ts`. Twenty files under `src/` are not
reached from any route, and most of them are the old sales page. They
typecheck, they lint, they pass the tests and they deploy, so nothing
in the normal workflow tells you that the file you just edited renders
nowhere.

Verified 2 December 2026 against commit `6dda83f`.

## Why this exists at all

The homepage was rebuilt from the December design in `4598b0e`, and the
eight inner pages in `2df169c`. The new pages live in
`src/components/home/` and `src/components/pages/`, with their copy in
`src/content/landing/home.ts` and one file per page. The sections they
replaced were never deleted.

That was a reasonable call at the time, because the copy in them is the
only written record of some of it and the pages could come back. It
stops being reasonable the moment somebody spends an afternoon
rewording `SalesHero` and cannot work out why the site looks the same.

## How to check

```powershell
node scripts/unreferenced.mjs
```

It walks the import graph from the files Next actually treats as entry
points and prints everything under `src/` it never reached. Run it
before you edit a component you have not seen render, and again after
you delete one, because deleting a component usually orphans its copy.

For a single file, a grep is enough:

```powershell
rg "components/sales/SalesHero" src
```

No hit outside the file itself means nothing imports it. The script
reads imports as text, so confirm with a grep before deleting
anything.

## The components nothing renders

All seventeen are in `src/components/sales/`. Zero importers each.

`AgencyBanner`, `Audiences`, `BookCall`, `Costs`, `FinalCta`,
`HowItRuns`, `MoreReviews`, `PortalPromise`, `RefundGuarantee`,
`Reviews`, `Safeguards`, `SalesFaq`, `SalesHero`, `Support`,
`TrackRecord`, `WhoBuilt`, `Work`.

Some of those names also exist as live things elsewhere, which is the
trap. `/refund-guarantee` is a real page built from
`src/content/landing/refund-page.ts` and `src/components/pages/`, not
from `RefundGuarantee.tsx`. `/book-a-call` is a real page and does not
use `BookCall.tsx`. The homepage has an agency strip, and it is
`HomeAgencyStrip` in `src/components/home/HomeSections.tsx`, not
`AgencyBanner.tsx`.

### The six in that folder that are live

`ContactForm`, `EstimateForm`, `HoursCheckout`, `SalesFooter`,
`SalesHeader`, `SalesProvider`.

`SalesProvider.tsx` is the one to be careful with. The file is
imported, but only for `money` and its re-export of `packs`, both of
which `HoursCheckout` uses. The `SalesProvider` component itself,
`useSales`, `checkoutHref` and `rateBar` have no consumers, and the
`Billing` type still has a `"monthly"` member that nothing can produce.
The context existed to share the once/monthly toggle between the
packages grid and the calculator. Both of those components were deleted
in `6f6c0ff` and the toggle went with them, so what is left is a
utility module wearing a provider's name.

## The three other files

| File | Why it is there |
| --- | --- |
| `src/lib/sales/ghl-api.ts` | Deliberate and not a mistake. Reads the GoHighLevel location over the v2 API, and is unwired because the Private Integration Token it needs answers 401. See [architecture.md](architecture.md#reading-gohighlevel). |
| `src/content/landing/ghl-team.ts` | Copy for `/on-demand-ghl-team`, which now redirects to `/for/agencies`. The live page has its own copy in `agencies-page.ts`. **Do not delete it:** `tests/seo.test.ts` reads `ghlTeam.meta` as the agencies page's title and description. |
| `src/components/layout/ScrollReveal.tsx` | A scroll animation the December pages do not use. No reader at all, in `src` or in `tests`. |

`scripts/unreferenced.mjs` walks only the import graph under `src`, so
it cannot see that the test suite reads a file. Two of the twenty have
test readers: `ghl-team.ts`, above, and `case-studies.ts`, which the
content-rules sweep walks and which `tests/routes.test.ts` names
explicitly in its exemption list. Check `tests/` before deleting
anything the script prints.

## `src/content/landing/sales.ts`

This one is worse than a dead file, because the same file holds live
copy, copy that only the tests read, copy read only by a function
nothing calls, and copy with no reader at all. Editing the wrong export
is silent in every direction.

Thirty-one exports, in four groups: 8 rendered, 4 read only by tests,
3 read only by a function nothing calls, and 16 with no reader at all.

**Rendered on a page**, eight of them. Change these and the site
changes.

`packs`, `DEFAULT_PACK`, `checkout`, `paid`, `nav`, `footer`,
`legalNav`, `contactNav`.

`packs` is the important one. Nine files read it, including
`/checkout/hours`, both audience pages, `/refund-guarantee`,
`/portal/plans`, `/llms.txt` and the homepage grid, so it is the single
source of the price table and a price edit here moves every one of
them.

**Imported by `src/lib/schema.ts` and not used by it.** Read this one
carefully, because `schema.ts` is live and looks like a reader, so
these five appear to feed the structured data and do not.

`calculator`, `faq`, `meta`, `moreReviews`, `reviews`.

`faq` and `meta` are imported there and never referenced at all, and
both are read by the tests instead, below. `calculator`, `moreReviews`
and `reviews` are referenced only inside `reviewNodes()`, **and nothing
calls `reviewNodes()`**, so those three have no reader anywhere. Either
way, none of the five reaches the structured data on any page.

That was deliberate. The homepage graph was switched to build from
`./home` rather than `./sales` during the rebuild, for two reasons
given in the comment above `homeGraph()`: the `sales` FAQ node carried
questions describing monthly plans the page no longer sells, and Google
asks that FAQ structured data match what a reader can see; and
`reviewNodes()` included a quote rewritten to say "Sysora Stack", which
presents a review of one freelancer as a review of the company. Do not
reconnect `reviewNodes()` without re-reading that comment.

The homepage's visible FAQ is `faq` in `src/content/landing/home.ts`.
There are two exports called `faq`, and `schema.ts` imports both side
by side as `homepageFaq`, which it uses, and `homeFaq`, which it does
not.

**Read only by the tests.** Nothing renders these, and the suite still
asserts on their contents, so they can fail a build they cannot change
the appearance of.

| Export | Read by |
| --- | --- |
| `hero`, `refund` | `tests/offer.test.ts` |
| `faq` | `tests/offer.test.ts` |
| `meta` | `tests/seo.test.ts`, as the homepage title and description |

**No reader at all**, sixteen of them. Only the style sweep walks
these.

`agencyBanner`, `audiences`, `bookCall`, `costs`, `finalCta`,
`howItRuns`, `packages`, `portalPromise`, `safeguards`, `support`,
`trackRecord`, `whoBuilt`, `work`, and the `Pack`, `Review` and
`StartPill` types.

`packages` is the only one with no importer whatsoever, live or dead.
Its component was deleted in `6f6c0ff`.

### `npm run lint` already half-knows

Several of these show up as `no-unused-vars` warnings: `homeFaq`,
`meta` and `reviewNodes` in `schema.ts`, `faq` in `seo.test.ts`, and
unused imports in `refund-guarantee/page.tsx`, `ContactForm.tsx`,
`portal/access.ts` and `sales/ghl.ts`. There are 17 such warnings and
none of them fails the build.

Reading them is the cheapest way to spot a leftover, and clearing one
is often how you find out a whole export is unreachable. That is how
the `reviewNodes()` entry above was found.

## Dead copy is still enforced

`tests/content-rules.test.ts` walks the whole of `src/content`, not the
files a route reaches. So every dead copy object above is still checked
for em-dashes, semicolons in prose and banned words, and an em-dash
pasted into `whoBuilt` fails `npm run verify` on a page no customer can
load. The same is true of `src/content/articles/case-studies.ts`, which
is out of `allArticles` but still swept.

This is the right behaviour, because copy that is kept in order to be
restored should be restorable without a cleanup pass first. It is worth
knowing before you spend twenty minutes on a test failure in a file
nothing renders.

## Before deleting any of it

Deleting is the obvious fix and it is not free.

- The copy is the only record of some of this wording. Check with the
  owner before removing a content object, not just a component.
- A component and its copy go together. Deleting `Costs.tsx` and
  leaving `costs` behind swaps one dead file for another.
- **The tests are the hidden dependency, not `schema.ts`.**
  `tests/offer.test.ts` reads `hero`, `refund` and `faq`,
  `tests/seo.test.ts` reads `meta` and `ghlTeam.meta`. Removing any of
  those breaks the suite. `offer.test.ts` in particular is what holds
  the one-time-pack promise in place, so it has to be edited
  deliberately rather than made to pass.
- `schema.ts` imports five of them and uses none, so deleting those
  five changes no structured data. Delete the now-unused imports with
  them, and `reviewNodes()` as well, rather than leaving a function
  referring to exports that are gone.

The sequence that works is: run `scripts/unreferenced.mjs`, delete a
component, run it again to see what copy that orphaned, then decide
about the copy separately.
