# Architecture

Next.js 16 App Router on Vercel, Supabase Postgres behind it, Stripe for
payment, GoHighLevel for everything that gets emailed. One deployment
serves three audiences: the public site, the client portal, the staff
console.

## Routes

### Public
| Route | Notes |
| --- | --- |
| `/` | The sales page. Everything is sections of `src/components/sales/`. |
| `/checkout/hours` | The pack picker, three steps. Indexable, self-canonical. |
| `/checkout/[reference]` | One order's payment page. Reopens an existing order. `noindex`. |
| `/checkout/[reference]/complete` | Confirmation. Reconciles against Stripe on load, see below. |
| `/book-a-call` | GoHighLevel booking widget in an iframe. |
| `/contact` | Form, writes to `contact_messages`. |
| `/request-estimate`, `/request/[reference]` | For work too large for a pack. |
| `/terms`, `/privacy-policy` | Content from `src/content/legal/`. |
| `/services`, `/services/[slug]` | Hub and eight service pages. Data in `src/content/articles/`. |
| `/guides`, `/guides/[slug]` | Hub and fourteen guides, same data shape. |
| `/refund-guarantee` | The refund rules. Copy in `src/content/landing/refund-page.ts`, not in `RefundGuarantee.tsx`, which renders nowhere. |
| `/pricing`, `/about` | Built from `packs` and `entity`, so they cannot disagree with checkout or the schema. |
| `/for/agencies`, `/for/local-business` | The audience pages. `/on-demand-ghl-team` redirects to the first. |
| `/llms.txt` | A static route, so its prices come from `packs`. |

The homepage and the eight inner pages are built from
`src/components/home/` and `src/components/pages/`. The older
`src/components/sales/` sections they replaced are still in the tree
and almost all of them render nowhere, which is its own document:
[dead-code.md](dead-code.md).

See [seo.md](seo.md) for how metadata and schema are built.

### Redirects, in `next.config.ts`

Permanent unless noted. These are routes that do not exist, so a link
to one resolves and then bounces, which is why `tests/routes.test.ts`
has a separate guard for the case studies: the broken-link test cannot
see a link to a redirected page.

| From | To |
| --- | --- |
| seven old `/services/*` slugs | their renamed equivalents |
| `/on-demand-ghl-team` | `/for/agencies` |
| `/hire-ghl-developer` | `/guides/hire-gohighlevel-developer` |
| `/systems-review`, `/systems-team` | `/` |
| `/build-request` | `/request-estimate` |
| `/case-studies`, `/case-studies/:slug` | `/about`, **302 not 308** |

The case studies are a 302 because the copy is still in
`src/content/articles/case-studies.ts` and the pages may come back. It
is held out of `allArticles`, so it reaches neither the sitemap, nor
`/llms.txt`, nor a related-reading block, while staying exported and
ready. It is still swept by the content-rules test like every other
file under `src/content`.

### Client portal, `/portal`
`/portal` overview, `/hours`, `/plans`, `/invoices`, `/billing`,
`/build-requests`, `/support`, `/password`, `/login`. Session cookie,
role `client`.

`/portal/plans` buys another pack. It sold the monthly plan until
`6f6c0ff`, and `/portal/billing` promised a next invoice that nothing
would ever send. Both now describe the pack they actually sell.

### Staff console, `/admin`
`/admin` overview, `/console`, `/clients`, `/clients/[customerId]`,
`/tickets`, `/builds`, `/requests`, `/requests/[reference]`,
`/contacts`, `/services`, `/plans`, `/surveys`, `/staff`, `/settings`,
plus `/login`, `/set-password` and `/no-access`. Role is one of `bde`,
`admin`, `manager`, `owner`.

Two names to watch:

- **`/admin/contacts` is not the contact-form inbox.** It lists
  `customers`. Nothing anywhere reads `contact_messages`, which is the
  table the contact form writes to. See
  [roadmap.md](roadmap.md#contact_messages-has-no-admin-ui).
- **`/admin/requests` is the order list.** An order and an estimate
  request are both rows in `requests`, separated by `kind`.

`homePathFor` in `src/lib/admin/roles.ts` sends a `bde` to
`/admin/today`, and no such route exists in this application. A `bde`
who signs in, or who is bounced off a page they cannot see, lands on a
404. The end-of-day report belongs to the EMS now, see the root
`README.md`, so this is a redirect target left behind rather than a
page that is missing.

### API
| Route | Caller |
| --- | --- |
| `/api/stripe/webhook` | Stripe. Verifies against the active mode's signing secret first and the other mode's second, see below. |
| `/api/cron/abandoned-carts` | pg_cron in Supabase, every 5 minutes, bearer `CRON_SECRET`. |

## Data model

Everything lives in the `sales` schema. RLS is on with **zero policies**
and grants to `service_role` only, so nothing is reachable from a
browser. All reads and writes go through `salesDb()` on the server.

### Tables the current product uses

**Selling**: `offers`, `requests` (an order or an estimate request),
`payments`, `customers`.

`subscriptions` exists and the product never writes to it. Stripe was
always a PaymentIntent and never a Subscription, even while a monthly
plan was on sale, so the table has never held a live row.

**Delivery**: `hour_entitlements` (hours bought), `time_entries` (hours
spent), `tasks`, `support_tickets`, `ticket_messages`.

**Accounts**: `users` (staff and clients in one table, separated by
`role`), `sessions`, `password_resets`.

**Plumbing**: `webhooks`, `webhook_events`, `settings`, `audit_log`,
`events`, `contact_messages`, `surveys` and friends, `services`,
`service_faqs`.

### Tables that are legacy

The schema also holds an older internal sales-operations system:
`bid_sessions`, `connect_purchases`, `upwork_accounts`, `proposals`,
`revenue_targets`, `activity_targets`, `expenses`, `manual_revenue`,
`other_income`, `recurring_costs`, `spend_categories`,
`allocation_rules`, `client_settings`, and most of the 30-odd finance
views. **The hour-pack product does not read or write them.** Leave
them alone unless you are working on that system.

### The balance is derived, never stored

There is no stored `hours_remaining` anywhere. `hour_entitlements` is
append-only and so is `time_entries`, and `customer_hour_balance` is a
view that subtracts one from the other. A balance that is computed
cannot drift from its own ledger, and "where did my hour go" is always
answerable from rows.

`hours_remaining` does exist as a **column of that view**, computed as
`hours_purchased - hours_used`, counting only `time_entries` where
`billable`. Reading it is correct and is what both dashboards do. The
rule is that nothing writes a total back. The view carries its own
reminder:

```
comment on view sales.customer_hour_balance is
  'Derived balance. Never store this — the ledger is the source of truth.';
```

**`resets_at` and `next_reset` are vestigial.** The entitlements table
still has a `resets_at` column, with a check constraint that it and
`expires_at` cannot both be set, and the view still surfaces
`next_reset`. The admin and the portal still read and display it.
Nothing sets it any more, because `grantHoursFor` always writes
`expires_at`, so it is null on every order placed since `6f6c0ff`. One
pre-existing row has the old shape: order `SYS-001012` was granted with
`expires_at` null and `source` `"monthly"` under the withdrawn plan,
and it was deliberately left untouched. Do not "tidy" that row, and do
not assume `next_reset` is always null when writing a query.

## How money becomes hours

1. **Step 2 of checkout** calls `startHourPackCheckout`. This creates
   the `customers` row and the `requests` row and opens a Stripe
   PaymentIntent, **before** the card form is shown. The order exists
   from this moment, which is what makes the abandoned-cart sweeper
   possible at all.
2. **Payment succeeds.** `markRequestPaid` runs, from either the Stripe
   webhook or the confirmation page, see the next section.
3. It marks the request paid, retires any other live PaymentIntent for
   that request, then calls `grantHoursFor`, which inserts the
   `hour_entitlements` row. **Every pack expires 60 days from
   `paid_at`.** `grantHoursFor` does not read `billing` at all, by
   design, so an order that arrived with `?billing=monthly` still buys
   the 60-day pack. See
   [decisions.md](decisions.md#only-a-one-time-pack-is-sold).
4. Then `sendPaymentConfirmation` provisions the portal account and
   fires the webhook. See `src/lib/sales/confirmation.ts`.

### Two paths reach `markRequestPaid`, and both must be safe

This is the part of the site most likely to be broken by a
well-meaning edit. Read it before touching `payments.ts` or
`confirmation.ts`.

The Stripe webhook is authoritative but asynchronous, and absent
entirely in local development. The confirmation page therefore also
reconciles against Stripe on load. Either can win the race, so:

- the `requests` update is conditional on the status still being unpaid,
- `hour_entitlements` has a unique index on `request_id`, so a second
  grant hits 23505 and is swallowed,
- the confirmation send **claims the row first** with a conditional
  update on `confirmation_notified_at`, and only the winner sends.

Changing any of those three will produce duplicate hours or duplicate
emails. They are tested, see `decisions.md`.

**`reconcilePayment` returns early on anything that already has
`paid_at`.** That is the second guard, and it is also the answer to a
question that comes up often: reopening `/checkout/[reference]/complete`
on a paid order sends nothing and grants nothing. It returns
`{ paid: true }` and stops before it reaches Stripe. So when a
confirmation email does not arrive, there is no page a customer or a
staff member can reload to retry it, which is why the Resend button
exists.

### `confirmation_notified_at` is a lock, not a timestamp to display

It looks like an audit field and it is not. It is the claim that
decides which of the two paid paths sends the email, taken with a
conditional update on `.is(null)`. The loser of the race updates no
rows, gets nothing back, and sends nothing.

Two places clear it, and they are not the same thing:

1. `sendPaymentConfirmation` clears its **own** claim when the send
   fails, so a later paid-path call can retry. A receipt that arrives
   twice beats one that never arrives.
2. `resendConfirmation` in `src/lib/admin/confirmation-actions.ts` is
   the only place allowed to clear a claim whose send **succeeded**.
   That is a deliberate duplicate, ordered by a person looking at the
   order, and it is written to the audit log.

Anything else that clears it is a bug, and it will thank a customer
twice for one payment. Do not read it as "when we emailed them" in a UI
beyond the Resend button, which uses it only to tell "never sent" from
"sending again on purpose".

## Authentication

Hand-rolled, not Supabase Auth, because staff and clients share one
`users` table and the roles drive server-side redirects.

- scrypt, N=16384 r=8 p=1, 64-byte key, stored `scrypt$N$r$p$salt$hash`.
- Session token is random, stored as a SHA-256 hash in `sessions`, sent
  as an httpOnly sameSite=lax cookie.
- Lockout after repeated failures, counters on the `users` row.
- `requireStaff`, `requirePipeline`, `requireFinance` gate the admin.
  `requireClient` gates the portal, and sends staff to `/admin` so a
  staff session can never read a client's portal.

## Which Stripe account the site charges

A setting, not an environment variable, and not a deploy.
`sales.settings.stripe_mode` holds `test` or `live`, and
`src/lib/sales/stripe-mode.ts` turns that into a key pair.

The keys stay in the environment. Only the choice between them is in
the database, because a secret key in a row is a secret key in every
backup, every query log and every replica.

- Each mode reads `STRIPE_SECRET_KEY_<MODE>`,
  `STRIPE_PUBLISHABLE_KEY_<MODE>` and `STRIPE_WEBHOOK_SECRET_<MODE>`.
- With neither suffixed key present for that mode it falls back to the
  **unsuffixed** names, which are `STRIPE_SECRET_KEY`,
  `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` and `STRIPE_WEBHOOK_SECRET`.
  Note the `NEXT_PUBLIC_` on the publishable one. That is the original
  name and it is kept so a deployment predating the toggle still works.
- The fallback is **all or nothing**. It is one `if`, taken only when
  that mode has neither a secret nor a publishable key of its own, so a
  live publishable key can never end up backed by a test secret key,
  which would show a real card form and charge nothing.
- A key whose own prefix contradicts its mode, `sk_test_` filed under
  live, is **refused** rather than used. `activeStripeKeys` then returns
  no keys and the site reports payments as unconfigured. A visible
  failure beats charging the wrong account.
- Anything unreadable, missing or unrecognised reads as `test`,
  including a settings table that cannot be reached.

This needs no rebuild, which is not obvious and was once written down
the other way. Nothing in the browser bundle reads a Stripe key: the
publishable key reaches the card form through `PaymentSession`, built
on the server per request. The Stripe client is cached **per mode**
rather than per process, because one cached client would go on charging
whichever account was active when the server started.

The toggle is at **Admin, Settings, Payments** and is owner-only via
`canManagePricing`, not finance. A manager can read every payment, and
turning real charges on and off is the same class of decision as
setting a price. It refuses to switch into a mode whose secret,
publishable key or signing secret is missing, since switching to live
with no live keys takes the checkout down and switching back to test
stops the site taking money with nothing on the page to say so. The
`stripe_mode` row is also filtered out of the generic settings editor
on that page, so it cannot be changed by anyone who can edit settings.

**The webhook accepts either account's signature.** It verifies against
the active mode's signing secret first and the other mode's second.
Both are real cryptographic checks, so this is not a weakening: it is
what stops a payment going unrecorded when an event is already in
flight as the mode is flipped. An event signed by neither is still
rejected with a 400, and a mismatch is logged as a warning. The client
that verified the event is the one used to retrieve the charge, which
would otherwise look up an id its account has never seen.

## GoHighLevel

Every email the product sends is GoHighLevel's. The application sends
no transactional mail of its own.

### Outbound webhooks

Three, all configured in **Admin, Settings**, all stored in
`sales.webhooks`, all posting flat JSON to GoHighLevel.

| Key | Fires |
| --- | --- |
| `abandoned_cart` | A checkout left unpaid past the grace period. One send per order. |
| `payment_confirmation` | A client's **first** paid order. Carries `portal_email` and the six-digit `portal_password`. |
| `hours_topped_up` | A paid order from a client who already has an account. No password. |

The payloads are flat and all strings and numbers because GoHighLevel
maps inbound JSON key by key and does not reach into nested objects.
Arrays are joined into sentences for the same reason.

A GHL inbound-trigger URL is authenticated by the id in its path and
nothing else, so it is a credential: never logged, never returned to a
browser, and kept out of `settings` because that table has a public flag.

### Which confirmation hook fires

`provisionPortalAccount` runs first and its `reason` decides, not a
simple "does this customer have an account" test. There are four
outcomes and only one of them routes to the top-up email.

| `reason` | Hook | Password |
| --- | --- | --- |
| `created` | `payment_confirmation` | the new six-digit code |
| `existing_client` | `hours_topped_up` | empty |
| `email_in_use` | `payment_confirmation` | empty |
| `no_email` | `payment_confirmation` | empty |

`email_in_use` means the address already belongs to somebody who is not
this customer, a staff login most often, so no portal account can be
made. They are still a paying customer who needs telling, and routing
that to the top-up email would tell a first-time buyer their hours had
been topped up. Only `existing_client`, an ordinary repeat purchase, is
a top-up.

The Resend action reads the `users` table directly to predict the hook
and name it in an error message. That read is advisory only, so that it
can report a missing URL without the account-creating side effect. The
real choice is always made inside `sendPaymentConfirmation`.

### A hook with no URL is recorded, not sent

`sendWebhook` with no configured URL does not throw and does not send.
It increments `missed_count` on the `webhooks` row, stores
`last_missed_at` and a label, and returns a failure. The label is the
order reference rather than the payload, because the payload carries a
password on a first order.

That failure then makes `sendPaymentConfirmation` release its claim, so
the order is left paid, with hours granted, with
`confirmation_notified_at` null and nothing emailed. This is exactly
what happened to `SYS-001016` on 1 December 2026: `hours_topped_up` has
no URL, so a returning client's confirmation had nowhere to go. The
count is surfaced at **Admin, Settings**, next to the hook that is
missing a URL.

### Reading GoHighLevel

`src/lib/sales/ghl-api.ts` is the only thing here that reads rather
than writes. Everything else is one-way outbound webhooks, which cannot
answer which email templates exist or whether a workflow is live.

It GETs the location API at `services.leadconnectorhq.com` with
`Version: 2021-07-28`, using `GHL_LOCATION_PIT_TOKEN` and
`GHL_LOCATION_ID`. The token is a Private Integration Token scoped to
one location, so it is a credential: `server-only`, never in a log line
or an error message, and callers pass a **path rather than a URL** so
that none of them can be talked into sending the token elsewhere. No
retry and no cache, because a stale answer about what is configured is
worse than a slow one.

`ghlEmailTemplates` hits `/emails/builder`, whose array comes back
under **`builders`**, not `templates`, and whose `total` comes back as
an array of counts. Typing that as `templates` makes a caller read
undefined and conclude the location has none.

**Nothing imports this module yet.** `isGhlApiConfigured()` guards it,
and it is unwired because the token it needs currently answers 401
"Invalid Private Integration token". It is in
[dead-code.md](dead-code.md) as a deliberate case rather than an
oversight.
