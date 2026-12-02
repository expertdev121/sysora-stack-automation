# Operations

## Environment variables

Set in Vercel, production target. `.env.local` mirrors them for local
development and is gitignored.

| Variable | Purpose | State |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project | set |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | unused in practice, RLS blocks everything | set |
| `SUPABASE_SERVICE_ROLE_KEY` | every server read and write | set |
| `CRON_SECRET` | bearer for the sweeper endpoint | set, pg_cron holds the match |
| `ABANDONED_CART_GRACE_MINUTES` | minutes before a cart counts abandoned | 30 |
| `NEXT_PUBLIC_SITE_URL` | canonical origin for server-built links | set |
| `ALLOW_SIMULATED_PAYMENTS` | completes checkout without charging | local only. **Never true in production** |
| `GHL_ABANDONED_CART_WEBHOOK_URL` | legacy fallback for the cart hook | set, superseded by the database |
| `GHL_LOCATION_PIT_TOKEN` | reading the GHL location over the v2 API | set, but answers 401. Nothing imports the module yet |
| `GHL_LOCATION_ID` | the location to read. Not secret | set |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console verification tag | **not set** |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster verification tag | **not set** |
| `NEXT_PUBLIC_GA_ID` | Google Analytics, nothing loads without it | **not set**. Update the privacy policy first, it says the site runs no analytics |

### Stripe keys, per mode

**Which account the site charges is not an environment variable.** It
is `sales.settings.stripe_mode`, flipped at **Admin, Settings,
Payments**. The environment only holds the keys. See
[architecture.md](architecture.md#which-stripe-account-the-site-charges).

| Variable | Purpose |
| --- | --- |
| `STRIPE_SECRET_KEY_TEST` / `_LIVE` | PaymentIntents for that mode |
| `STRIPE_PUBLISHABLE_KEY_TEST` / `_LIVE` | Payment Element for that mode |
| `STRIPE_WEBHOOK_SECRET_TEST` / `_LIVE` | verifies Stripe's callback for that mode |

And the three original names, read as a fallback for whichever mode has
neither a secret nor a publishable key of its own:

| Variable | Note |
| --- | --- |
| `STRIPE_SECRET_KEY` | |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | the `NEXT_PUBLIC_` prefix is on the fallback name only, not on the suffixed ones |
| `STRIPE_WEBHOOK_SECRET` | |

Three things to know before editing any of them:

- The fallback is **all or nothing**, so never set only some of a
  mode's three and expect the rest to fall through.
- A key whose prefix contradicts its mode is refused, and the site then
  reports payments as unconfigured rather than charging.
- Adding keys needs a redeploy before the mode can be switched to, so
  add the variables in Vercel first and toggle afterwards. The toggle
  itself takes effect on the next page load.

Local development needs `SUPABASE_SERVICE_ROLE_KEY` filled in or every
page that touches data throws. It ships empty. With no Stripe keys at
all, checkout runs in simulation mode via `ALLOW_SIMULATED_PAYMENTS`,
so the rest of the flow stays testable.

## Line endings

There is **no `.gitattributes`**, so what is on disk is a property of
the machine rather than of the repository.

- Every committed blob is LF. All 360 text files, confirmed with
  `git ls-files --eol`.
- This checkout has `core.autocrlf=true`, the Windows default, so every
  one of those 360 files is **CRLF on disk**.
- A clone with `core.autocrlf=false` or `input` has LF on disk instead.

Nothing is mixed within a file and nothing is mixed across the tree.
The hazard is that the answer differs per machine, so a patch script, a
codemod or a sed expression that hard-codes `\n` or `\r\n` matches
nothing, exits 0 and reports success. Check before you write one:

```powershell
git ls-files --eol | Group-Object { ($_ -split '\s+')[1] } | Select-Object Count, Name
```

Prefer tools that do not care. The Edit tool, an editor, and anything
reading with `utf8` and writing back whole are all fine. If you must
match a line ending, read the file first and use what is in it.

## Webhooks

Configured at **Admin, Settings, Outbound webhooks**. Paste a
GoHighLevel inbound-webhook URL and press **Send test and save**. The
URL is stored only if GoHighLevel accepts the payload.

| Key | Status |
| --- | --- |
| `abandoned_cart` | live |
| `payment_confirmation` | live |
| `hours_topped_up` | **no URL**. Every repeat buyer's confirmation is lost until one is added, see below |

`hours_topped_up` having no URL is not harmless. A returning client who
buys more hours is routed to it, the send has nowhere to go, and they
are never told. That is what happened to `SYS-001016` on 1 December
2026. First-time buyers are unaffected.

### If a test says it sent but nothing appears in GoHighLevel

A 200 from GHL means the request was accepted, not that you will see it.
Check, in this order:

1. **Arm the trigger.** In the workflow, open the Inbound Webhook
   trigger and press *Fetch Sample Request*, then send the test again.
   Requests that arrive when it is not listening still run the workflow
   but never show up as mappable sample data.
2. **Is the workflow published?** A draft accepts the webhook, returns
   the same 200, and runs nothing.
3. **Execution logs**, not the trigger panel. GHL returns an execution
   id in its response body.

### Fields the confirmation payload carries

30 in all. `tests/webhooks.test.ts` pins the exact list as
`PAID_FIELDS` and fails if one is added or removed, so that list is the
authoritative one rather than this paragraph.

`event`, `account_created`, `portal_email`, `portal_password`,
`portal_login_url`, plus contact fields, `reference`, `package`,
`hours`, `billing`, `amount`, `amount_formatted`, `amount_cents`,
`currency`, `rate_per_hour`, `rate_per_hour_formatted`, `card_brand`,
`card_last4`, `receipt_url`, `hours_expire_at`,
`hours_expire_at_formatted`, `paid_at`, `portal_url`, `order_url`.

`portal_password` is filled only when `account_created` is true. In a
**test** payload it is always `000000`, which is deliberately not a
working password.

### A hook with no URL loses the email, and says so

`sendWebhook` does not throw when a hook has no URL. It increments
`missed_count` on the `webhooks` row, records `last_missed_at` and the
order reference, and returns a failure. That failure makes
`sendPaymentConfirmation` release its claim, so the order is left paid,
with hours granted, with `confirmation_notified_at` null, and nothing
emailed.

The count is shown at **Admin, Settings** beside the hook that is
missing a URL, so this is visible rather than silent. It is not
retried, and the ordinary paths will not pick it up again, because
`reconcilePayment` returns early on anything already paid.

### Recovering a confirmation that never went out

Symptom: a paid order, hours granted, no email. Check the order at
`/admin/requests/<reference>`.

1. **Look at the Payments card.** It is visible to manager and owner.
   An order that was never told shows Resend as the primary action.
2. **If Resend refuses, it names the hook to fix.** The usual cause is
   that the hook has no URL. A returning client routes to
   `hours_topped_up`, which is still unconfigured, see
   [roadmap.md](roadmap.md#the-repeat-purchase-webhook-has-no-url).
   Add the URL at **Admin, Settings** with **Send test and save**, then
   Resend.
3. **Resending over a confirmation that already sent asks first.** That
   is a deliberate duplicate and it is recorded in the audit log as
   `confirmation.resent` with `resent_over_existing`.

Do not clear `confirmation_notified_at` by hand to make this work. The
Resend action is the one supported way to undo that claim, and it keeps
the audit trail.

## The abandoned-cart sweeper

pg_cron job 1, `*/5 * * * *`, posts to `/api/cron/abandoned-carts` with
the bearer secret. A healthy run answers:

```json
{"ok":true,"grace_minutes":30,"candidates":0,"sent":0,"failed":0,"skipped":0}
```

Check recent runs:

```sql
select to_char(created,'Mon DD HH24:MI') as at, status_code, left(content,120)
from net._http_response order by created desc limit 10;
```

It only picks rows that are `kind = 'hour_pack'`, `status =
'awaiting_payment'`, unpaid, never notified, under 5 attempts, older
than the grace period, and not `source = 'portal'`.

**While the active mode has no signing secret:** a customer who pays
but never reaches the confirmation page stays `awaiting_payment` and
will be nudged. Remove payers from the GHL sequence by hand. The toggle
refuses to switch into a mode whose `STRIPE_WEBHOOK_SECRET_<MODE>` is
missing, so this only applies to a mode reached through the unsuffixed
fallback.

## Switching Stripe between test and live

The mode is `sales.settings.stripe_mode`, and the only supported way to
change it is **Admin, Settings, Payments**, which is owner-only. The
`stripe_mode` row is filtered out of the generic settings editor on the
same page on purpose, so do not go looking for it there and do not
update the row by hand.

That page reports, per mode, whether the keys and the signing secret
are present, the last five characters of the publishable key, whether
the keys came from the unsuffixed fallback, and any prefix mismatch.

To go live:

1. Add `STRIPE_SECRET_KEY_LIVE`, `STRIPE_PUBLISHABLE_KEY_LIVE` and
   `STRIPE_WEBHOOK_SECRET_LIVE` in Vercel, then **redeploy**. The
   process reads these from its environment, so the toggle cannot see
   keys added since the last deploy.
2. Point a Stripe live webhook endpoint at `/api/stripe/webhook` and
   use its signing secret for the variable above.
3. Toggle to live at **Admin, Settings, Payments**. It confirms, and it
   refuses if any of the three is missing or if a key's prefix
   contradicts the mode.
4. Check the next real payment grants hours and sends the
   confirmation.

Going back to test is the quiet direction: the site stops taking money
and no page says so, which is why it confirms too. Events already in
flight are still recorded either way, because the webhook tries both
modes' signing secrets.

## Accounts

Staff and clients share `sales.users`, separated by `role`. Roles in
increasing reach: `bde`, `admin`, `manager`, `owner`, plus `client` for
the portal.

Passwords are not in this repository. To set one, generate the hash
with the application's own `hashPassword` rather than by hand, so the
scrypt parameters and the stored format cannot drift, then update
`password_hash` and clear `failed_attempts` and `locked_until`.

## Verifying a change

```bash
npm run verify     # typecheck, lint, test, build. All four must pass.
npm run test       # just the tests
npm run test:watch # while working
```

GitHub Actions runs the same four commands, as four steps rather than
through `verify`, and the trigger is split across two workflows:

- `.github/workflows/ci.yml`, on every push to **any branch except
  `main`** and on every pull request into `main`.
- `.github/workflows/deploy.yml`, on pushes to `main`. It runs the same
  four steps and then has the deploy job behind them.

So pushes to `main` are checked by `deploy.yml`, not `ci.yml`, which is
why neither runs twice. A red run means the commit is not fit to go
live. Both pin Node 22 and run with the Supabase and Stripe keys
deliberately absent, so anything that starts needing them at build time
fails there.

### The build step is the fragile one

`npm run typecheck`, `lint` and `test` are deterministic and need
nothing unusual. The build is the step that fails for reasons that have
nothing to do with the commit, and all of them come back to the same
place: `src/app/layout.tsx` loads **seven** families through
`next/font/google`, Geist, Geist Mono, Space Grotesk, Lato, Roboto,
Plus Jakarta Sans and Inter, so every build fetches all seven over the
network and compiles them through Turbopack's font loader. Seven
families is seven chances for the build to fail at something no commit
controls. All seven do render somewhere, so none is simply removable,
see [Which font renders where](#which-font-renders-where).

On a locked-down Windows machine, two of them:

- **Application Control blocks `next-swc.win32-x64-msvc.node`.** Next
  falls back to the WASM bindings and then stops, because Turbopack
  needs the native ones: "Turbopack is not supported on this platform".
  Allow that binary, or build with `next build --webpack`.
- **`next/font/google` cannot parse the font URL it is given.** The
  loader runs `/\.(woff|woff2|eot|ttf|otf)$/.exec(url)[1]` on a URL out
  of the fetched CSS, so anything that rewrites that URL, a proxy or an
  inspecting middlebox, produces `Cannot read properties of null
  (reading '1')` from `@next/font/dist/google/loader.js`. Reaching
  `fonts.googleapis.com` at all is not enough. The response has to come
  back unaltered.

If the build is the only step you cannot run locally, say so rather
than reporting `verify` as green, and let the Actions run be the check.

**CI is not immune, and the build step is not deterministic there
either.** On `ubuntu-latest`, with the native bindings and a direct
network path, the same commit can fail one run and pass the next:

```
Error: Module not found: Can't resolve
  '@vercel/turbopack-next/internal/font/google/font'
```

repeated sixteen times, once per weight, followed by unresolved
`[next]/internal/font/google/*.module.css` imports from
`src/app/layout.tsx`.

Measured on `claude/interesting-stonebraker-bd62ae`, where every commit
gets two runs of the same four steps, one from `ci.yml` on the
`pull_request` and one from `deploy.yml` on the `push`:

| Commit | `push` run | `pull_request` run |
| --- | --- | --- |
| `38f7865` | **failed** | passed |
| `ac31610` | passed | **failed** |
| `605a966` | passed | passed |

Two failures in six runs, on commits that differ only in markdown, and
**the failing side swapped**. So it is not one workflow, one event type
or one runner image. Do not go looking for a difference between
`ci.yml` and `deploy.yml`, because there is not one that matters here.

So **a red build on CI is not by itself evidence of a bad commit.**
Before you go looking for a cause, check whether another run of the
same SHA passed, and if the build was the only failing step, re-run it:

```powershell
gh run rerun <run-id> --failed
```

Treat it as real once it fails twice on the same SHA, or once a step
other than Build fails.

### Which font renders where

All seven render. Measured on the live site on 2 December 2026, by
comparing each heading's rendered width against the same string forced
into each candidate family, so this is observation rather than
inference.

`next/font/google` registers each family under its **plain name**, so
`--font-geist-sans` holds `"Geist", "Geist Fallback"` and a stylesheet
asking for `font-family: "Geist", system-ui` resolves to the real font.
Asking by bare name is fine and is what most of `globals.css` does.

Which font you get depends on which generation of page you are on,
because the two share `globals.css` and set headings differently.

| Page group | Body | Headings |
| --- | --- | --- |
| The December pages: `/`, `/about`, `/pricing`, `/services`, `/refund-guarantee`, `/for/*`, `/book-a-call`, `/request-estimate` | Geist | Plus Jakarta Sans, via `.font-jakarta`, plus Inter on body copy via `.font-inter` |
| Articles and legal: `/terms`, `/privacy-policy`, `/guides`, `/guides/*`, `/services/*`, `/contact` | Geist | Space Grotesk on `h1`/`h2` via `.font-display`, Roboto on `h3` to `h6` from the base rule |
| `/checkout/hours` | Geist | **Lato** |

Geist Mono appears on all of them, from `--font-mono`.

The base rules in `globals.css` are `h1,h2 { var(--font-heading) }`,
which is Lato, and `h3,h4,h5,h6 { var(--font-subheading) }`, which is
Roboto. The December components override the first with `.font-jakarta`
and the article pages override it with `.font-display`, which is why
Lato almost never wins.

**`/checkout/hours` is the exception, and it looks like an oversight.**
Its `<h1>Confirm your hours</h1>` is the only heading on the public
site with no font utility class, so it falls through to the base rule
and renders in Lato, a typeface used nowhere else. `.font-heading`,
the utility that would select Lato deliberately, appears **zero** times
across all sixteen public pages. Measured: that h1 renders 299.64px
wide, exactly matching the string forced into Lato, against 333.52px
for Geist and 328.92px for `system-ui`.

So this is a one-line visual inconsistency rather than a dead font.
Deciding whether that heading should be Jakarta like the rest of the
funnel is the owner's call, so it is not changed here.

Two warnings if you re-measure this:

- **`document.fonts.check()` lies here.** `next/font` splits each
  family into subsets with `unicode-range`, and `check()` with no text
  argument tests a space character, which can fall outside a loaded
  subset. It reported Lato absent on a page that demonstrably renders
  it. Compare widths, or call `document.fonts.load()` first.
- **Probing loads fonts.** Measuring a family on a canvas or calling
  `check()` can trigger its download, so read the loaded state before
  doing anything else, on a fresh page load.


### What the tests cover

They are in `sysora-web/tests/`. **255 tests in 7 files**, about a
second, with no database and no secrets.

| Suite | Tests |
| --- | --- |
| `seo` | 122 |
| `content-rules` | 79 |
| `webhooks` | 22 |
| `offer` | 15 |
| `stripe-mode` | 9 |
| `routes` | 7 |
| `generated-columns` | 1 |

- **content-rules** enforces the house style on `src/content`: no
  em-dashes, no semicolons in prose, no banned words. Client quotations
  are detected by their surrounding quote marks and exempted. It walks
  the **whole** of `src/content`, including copy no page renders, so a
  violation in a dead content file still fails the build. See
  [dead-code.md](dead-code.md#dead-copy-is-still-enforced).
- **offer** checks the pack table prices itself correctly, that rates
  only fall as packs grow, and that the FAQ has no empty or duplicate
  entries. It then asserts that **nothing outside the terms describes a
  plan that renews**, a cycle that resets or a subscription to cancel,
  across the hero, the checkout summary, the FAQ and the refund rules.
  It also forbids a response-time or business-day promise anywhere in
  `src/content/landing`. This is the suite that used to require the
  24-hour cancellation notice in four places, and it now requires the
  opposite, so do not restore the old assertion.
- **routes** builds the route list from the app directory and asserts
  every internal `href` in `src` resolves to one, that checkout links
  use only the published shape, and that nothing links to a deleted
  page. It has a separate guard that **nothing links at the case
  studies**, because a link to a redirected page still resolves and the
  broken-link test cannot see one. Migrations must carry a timestamp
  prefix.
- **webhooks** pins the payload field lists for both hooks, asserts the
  payloads stay flat because GoHighLevel will not read nested objects,
  checks the password is sent only on the order that creates the
  account, and covers the URL validator including the loopback,
  link-local and metadata hosts it has to refuse.
- **seo** fails the build on an over-long title, a broken internal
  link, a retired price or a headcount claim. It is the largest suite
  because it runs per page.
- **stripe-mode** pins the pairing and mismatch rules: the all-or-
  nothing fallback, and the refusal of a key whose prefix contradicts
  its mode. This is the only logic on the site where being wrong means
  money moves from the wrong account, or does not move while the page
  says it did.
- **generated-columns** asserts no `.insert()` anywhere in `src`
  supplies a generated column. Read the next section before changing
  it.

The suite was mutation-checked when written: breaking the cancellation
copy, adding an em-dash, linking a deleted page and mis-pricing a pack
each produced a failure.

### Why `generated-columns` exists, and why it is one test

Postgres computes a generated column and rejects any insert that
supplies one, with `428C9`. In a Supabase client **that failure is
quiet**: the error comes back in the result rather than thrown, so code
that only logs it carries on and the row is never written.

This has happened twice. `requests.reference` failed loudly in a seed
script. `users.email_normalized` broke every portal account for two
days without anybody noticing, because the webhook that followed still
reported success, so provisioning had never once created an account.

The generated columns are `email_normalized` and `reference`, and
**the list in that test is maintained by hand**. A new generated column
belongs in it the day it is added. The query that produced it:

```sql
select table_name, column_name from information_schema.columns
 where table_schema = 'sales' and is_generated = 'ALWAYS';
```

### Finding code nothing renders

```powershell
node scripts/unreferenced.mjs
```

Not part of `verify`, on purpose, because the dead copy is kept
deliberately and a failing check would block every commit over a
settled decision. Run it before editing a component you have not seen
render. [dead-code.md](dead-code.md) has the current list and what each
file is for.

### Still true, and not covered by tests

- `npx tsc --noEmit` then `npm run build` before every push.
- **Measure, do not eyeball.** When matching a design, compare computed
  styles and section heights rather than screenshots. Screenshots have
  been misleading more than once. A 48px container difference and a
  wrong border colour both survived visual review and were caught by
  measurement.
- For copy sweeps, check the **rendered HTML of the live page**, not the
  source. Source greps hit code comments and miss template-generated
  text.
- Race conditions and locks are testable directly in SQL with a `do`
  block, which is how the confirmation claim was verified.

## Deployment

Today: push to `main`, Vercel builds and promotes to production. CI runs
the same checks in parallel but **does not block the deploy yet**.

Migrations are applied to Supabase separately and committed to
`supabase/migrations/` with a matching filename, so the directory is the
history even though it is not the mechanism.

### Turning on the gate

`.github/workflows/deploy.yml` already runs the checks on every push to
`main` and has a deploy job behind them. That job is switched off, so
there is never a window where neither Vercel nor Actions is deploying.
Three settings and one commit turn it on.

1. **Create a Vercel token.** Vercel, Account Settings, Tokens. Scope it
   to the team that owns the project.
2. **Add three repository secrets** at GitHub, Settings, Secrets and
   variables, Actions:

   | Secret | Value |
   | --- | --- |
   | `VERCEL_TOKEN` | the token from step 1 |
   | `VERCEL_ORG_ID` | `team_OeiME6VcOi2sMXmVuu5tRI71` |
   | `VERCEL_PROJECT_ID` | `prj_I3PzPZ7ajkQDpuKt0HbbUIlHS5dw` |

3. **Add a repository variable** on the same page, Variables tab:
   `DEPLOY_VIA_ACTIONS` = `true`. This is what un-skips the deploy job.
4. **Stop Vercel deploying on its own**, or every push deploys twice.
   Add `vercel.json` at the repository root:

   ```json
   { "git": { "deploymentEnabled": { "main": false } } }
   ```

Do step 4 last. Between steps 3 and 4 both deploy, which is wasteful but
harmless. Doing 4 first stops deploys entirely until the rest is done.

To undo any of it, delete `vercel.json` and Vercel resumes.

### After it is on

A push to `main` runs typecheck, lint, tests and build. If any fail, the
deploy job never starts and production keeps running the previous
version. If they pass, Actions pulls the Vercel project's own
environment, builds, deploys, then checks the homepage answers 200.

Secrets stay where they are. `vercel pull` fetches the project's
environment variables at deploy time, so the Supabase and Stripe keys
never pass through GitHub. The only new credential is the Vercel token.

### Known warning

The runner reports that `actions/checkout@v4` and `actions/setup-node@v4`
target Node 20, which is deprecated, and runs them on Node 24 anyway.
Runs succeed. Bump both to `@v5` when convenient.
