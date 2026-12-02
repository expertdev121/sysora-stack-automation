# Decisions

Why the code is the way it is. Newest first. If something looks wrong,
check here before changing it.

---

## Which Stripe account the site charges is a setting
**2 December 2026**

Going live is a toggle in **Settings, Payments** rather than a deploy.
The keys stay in the environment and only the choice between them is in
the database, because a secret key in a row is a secret key in every
backup, every query log and every replica.

A runtime toggle needs no rebuild, which an earlier note in this thread
said it would. That note was wrong. Nothing client-side reads a Stripe
key already: the publishable key reaches the card form through
`PaymentSession`, built per request on the server. The only
`NEXT_PUBLIC_` reference left in the bundle is a string in an error
message naming the variable to set.

The three rules that matter, all pinned by nine tests in
`tests/stripe-mode.test.ts`:

- **The unsuffixed fallback is all or nothing.** A mode with neither a
  secret nor a publishable key of its own falls back to all three old
  names together. Mixing them could back a live publishable key with a
  test secret key, which shows a real card form and charges nothing.
- **A key whose prefix contradicts its mode is refused, not used.** The
  site then reports payments as unconfigured. A visible failure beats
  charging the wrong account.
- **The Stripe client is cached per mode, not per process.** One cached
  client would go on charging whichever account was active when the
  server started.

The webhook verifies against the active mode's signing secret first and
the other mode's second. Both are real signature checks, so this is not
a weakening, and it is what stops an event already in flight going
unrecorded when the mode flips. The client that verified is the one
used to retrieve the charge, which would otherwise look up an id its
account has never seen.

Switching is owner-only rather than finance. A manager can read every
payment the business has taken, and turning real charges on and off is
the same class of decision as setting a price. It confirms in both
directions, because going live starts billing real cards and going back
to test silently stops the site taking money.

## A paid order can have its confirmation resent
**2 December 2026**

Neither ordinary path could do this, which is why a lost confirmation
used to need a script against the production database. That is how
`SYS-001016` was recovered on 2 December 2026.

`reconcilePayment` returns early on anything that already has
`paid_at`, so reopening the confirmation page does nothing, and the
Stripe webhook fires once. There was no page to reload and no button to
press.

The Resend button is on the Payments card of
`/admin/requests/<reference>`, on a paid order only, behind
`canSeeFinances`, and the action re-checks with `requireFinance`. It
reads the two states differently on purpose: no
`confirmation_notified_at` means the customer paid and was never told,
so it is the primary action, and one already set means a deliberate
duplicate, so it asks first.

**It clears `confirmation_notified_at`, and it is the only place
allowed to clear a claim whose send succeeded.** Everywhere else that
column is the lock that stops a customer being thanked twice for one
payment. Here it is an explicit instruction from somebody looking at
the order, and it is in the audit log. The one other place that clears
it is `sendPaymentConfirmation` releasing its own claim when a send
fails, so a later call can retry.

The payload, the hook and the claim all come from
`sendPaymentConfirmation`, so a resent email is the same email and
nothing is reimplemented. Before sending, the action reads whether the
customer has a portal account and refuses early when the hook that
implies has no URL. That was the actual cause of `SYS-001016`, and it
now names the hook to fix instead of failing vaguely.

## The app reads GoHighLevel as well as posting into it
**2 December 2026**

`src/lib/sales/ghl-api.ts` GETs the v2 location API. Everything else in
that folder posts to an inbound-webhook trigger and waits for a 2xx,
which is one-way: it cannot say which email templates exist, which
workflows are live, or whether a contact was created.

`server-only`, no retry, no cache. Callers pass a path rather than a
URL so the token cannot be redirected elsewhere.

`/emails/builder` returns its array under `builders`, whatever the
endpoint name suggests, and `total` comes back as an array of counts.
Typing it as `templates` meant a caller would have read undefined and
concluded the location had none. Found by running the real request once
the token worked: 200 with `builders=[5]`, `workflows=[9]`.

It is **not wired to anything** and `isGhlApiConfigured()` guards it,
because the Private Integration Token it needs returns 401 "Invalid
Private Integration token". `GHL_LOCATION_PIT_TOKEN` and
`GHL_LOCATION_ID` are in `.env.example` with the scopes they need.

## Only a one-time pack is sold
**1 December 2026**

Four changes the owner approved on 1 December. The monthly plan is
withdrawn.

The toggle is gone from step 1 of checkout and `billing` is a constant,
so the picker cannot ask for anything else. **`?billing=monthly` is
still accepted and ignored**, so an old link, a bookmark or a
hand-typed URL buys the same 60-day pack as everyone else. The server
type allows only `"once"`, and `grantHoursFor` no longer reads
`billing` at all.

That last one was the actual defect. Stripe was always a PaymentIntent
and never a Subscription, so no recurring charge was ever possible, but
`billing=monthly` granted an entitlement with `expires_at` null and
`source` `"monthly"`: hours that never expired, at the one-time price.
One paid order already has one, `SYS-001012`, and its row was left
untouched.

The portal was selling the same plan at `/portal/plans`, and the
dashboard promised a "Next invoice" that nothing would ever send. Both
are gone.

`Packages.tsx` and `Calculator.tsx` are deleted. Nothing had rendered
them since the December rebuild and they stopped compiling once the
copy they read was withdrawn.

**`tests/offer.test.ts` now proves the opposite of what it used to.**
It used to assert that the 24-hour cancellation notice appeared in all
four places that described cancelling. It now asserts that nothing
outside the terms describes a plan that renews, a cycle that resets or
a subscription to cancel. If you are reading older guidance about
aligning cancellation copy, that guidance is retired.

## The case studies are off the site, as a 302
**1 December 2026**

`/case-studies` and its four write-ups redirect to `/about`.

**302 and not 308, because the pages can come back.** A permanent
redirect would tell search engines they had moved to `/about` for good.

The copy stays in `src/content/articles/case-studies.ts` and is held
out of `allArticles`, which is what keeps it out of the sitemap,
`/llms.txt` and related-reading blocks while leaving it exported and
ready. There is no route for it at all.

`tests/routes.test.ts` has a **separate guard** for this, because a
link to a redirected page still resolves and the broken-link test
cannot see one. That guard reads every file under `src` whole rather
than looking at `href` attributes, since these were linked from
markdown prose and from related-reading arrays, neither of which is an
href. `case-studies.ts`, `types.ts` and `schema.ts` are exempted: the
first is the copy itself and the other two have to keep describing it
for that copy to typecheck.

## Portal accounts are created at payment, with a six-digit code
**19 October 2026**

A paid order provisions the client's portal login and the confirmation
webhook carries the credentials, so GoHighLevel can email them.

The code is six digits because it gets read out on calls. That is below
the site's own ten-character minimum, so it cannot be where a client
stays: new accounts are flagged `must_change_password`, every portal
page shows a banner until it is replaced, and `/portal/password` is the
route off it. Changing it requires the current password, so an open
session on a shared machine cannot lock the owner out.

The clear password exists for the length of one function call, comes
from the CSPRNG, and is never stored or logged.

**Repeat buyers are never reset.** A second order routes to the
`hours_topped_up` webhook with `account_created: false` and an empty
password, so the email is a top-up note. The lookup checks customer and
email in two separate queries rather than one PostgREST `.or()`, because
that filter is a string grammar where a comma starts a new condition and
an email address should not be handed to a parser unescaped.

## Webhook URLs are tested before they are saved
**18 October 2026**

The admin pastes a URL and the only button sends a real payload first.
Nothing is written until GoHighLevel answers 2xx.

A stored URL that has never worked is worse than no URL, because the
cart sweeper reports success while posting into a void. A failed test
records the failure and leaves whatever is already saved alone.

The test payloads are built by the **same functions the live sends use**,
so they cannot drift. Only the inputs are invented, and the contact is
the signed-in staff member, so the test exercises the workflow and the
email rather than proving a URL returns 200.

URLs live in `sales.webhooks`, not `settings`, because `settings` has an
`is_public` flag and a UI that can flip it. A credential should not be
one checkbox away from the public API. The input rejects anything that
is not public https, loopback, link-local, `.internal` and bare IPs
included, so a pasted address cannot turn the settings page into a way
to probe the deployment's own network.

## Portal orders are excluded from the abandoned-cart sweeper
**15 October 2026**

Buying hours inside the portal creates an ordinary `requests` row, so the
sweeper picked it up like any other cart. A signed-in client who changed
their mind on the plans page would receive lead-nurture copy written for
a stranger. The sweeper now excludes `metadata->>source = 'portal'`.

## The dashboards use mint borders and the ink scale
**15 October 2026**

The dashboard designs use `--line-mint` (#D4EDD9) and `--line-mint-2`
(#EDF2EE) for every border, and `--ink-900` / `--ink-600` for text, not
the marketing site's `--line-slate` and `--text-heading`. Measured off
the design: 60 mint borders, 8 faint mint, zero slate.

## Checkout creates the order before the card form
**15 October 2026**

Step 2 writes the customer and the order and opens the PaymentIntent.
This is what makes the abandoned-cart sequence possible: a customer who
closes the tab at the card step has already left a complete row. The
resume link uses the published `/checkout/hours?hours=&billing=` shape
rather than the per-order URL.

## The sweeper is pg_cron, not Vercel Cron
**15 October 2026**

Vercel's Hobby plan runs cron once a day, and a nudge a day late is not
a nudge. pg_cron in Supabase posts to `/api/cron/abandoned-carts` every
five minutes with a bearer secret.

Why a sweeper and not a timer at checkout: the request that would hold
the timer is the one that ends when the customer leaves. State in the
database outlives the visit, a `setTimeout` in a serverless function
does not.

## The hour balance is a view
**15 October 2026**

`hour_entitlements` and `time_entries` are both append-only and
`customer_hour_balance` subtracts one from the other. No stored total
means no drift between the number and its own ledger, and the terms
promise the client can audit every entry.

## Authentication is hand-rolled, not Supabase Auth
**earlier**

Staff and clients are one `users` table separated by `role`, and the
roles drive server-side redirects. scrypt for hashes, SHA-256 of a
random token for sessions. `requireClient` sends staff to `/admin`
rather than letting a staff session read a client portal.

## RLS on, zero policies
**earlier**

Every table in the `sales` schema has RLS enabled and no policies at
all, with grants to `service_role` only. Nothing is reachable from a
browser even if an anon key leaks. All access goes through the server.

## One offer, and the old catalogue is gone
**15 October 2026**

`/services` and its nine children, `/about`, `/systems-review`,
`/systems-team` and `/build-request` sold a different business at
different prices. They 308 to `/` or `/request-estimate` and the source
is deleted. Canonicals previously pointed at `sysora.com`, a parked
domain that is for sale, which handed any ranking to someone else.

**Revised November 2026.** `/services` and `/about` are real pages again,
at the owner's request after a search audit, because a site with two
rankable URLs cannot rank. The offer has not changed: the service pages
describe work sold by the hour, and the fixed prices stay retired. See
[seo.md](seo.md).
