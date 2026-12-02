# Where we are

Last reviewed 2 December 2026.

## v1, live

The public site, the checkout, the client portal and the admin console
are all in production on `www.sysorastack.com`.

- One offer: prepaid hour packs, seven sizes, $19 an hour to $13.
- **Checkout with Stripe Payment Element, one-time only.** The monthly
  plan was withdrawn on 1 December 2026.
- Which Stripe account the site charges is a setting, flipped by the
  owner at **Admin, Settings, Payments** rather than by a deploy.
- Client portal: balance, hours ledger, tasks, invoices, build
  requests, support tickets, in-portal purchasing, password change.
- Admin console: operations overview, clients and health, time logging,
  tickets, build requests, orders, contacts, settings.
- Abandoned-cart webhook to GoHighLevel, swept every five minutes.
- Payment-confirmation webhook, which also provisions the portal
  account and carries its six-digit code, plus a Resend button on a
  paid order for when one does not arrive.
- The homepage and eight inner pages, rebuilt from the December design.
- Terms, privacy policy, contact, book a call with the GHL calendar.
- SEO: one canonical domain, sitemap, robots with AI-crawler rules. The
  November 2026 audit's page set, schema and `llms.txt` are written up in
  [seo.md](seo.md), along with what still needs the business to act.

## Known gaps in v1

Deliberate, with a reason. Do not treat these as bugs to fix without
checking the reason still holds.

### Stripe is still in test mode
**Reduced to a toggle as of 2 December 2026.** Going live is no longer
a deploy. Add the three `_LIVE` variables in Vercel, redeploy, and
switch at **Admin, Settings, Payments**. The toggle refuses to switch
into a mode missing any of the three, so the webhook secret can no
longer be forgotten on the way.

Until it is switched, the only thing that marks an order paid in the
live account is the buyer landing on the confirmation page. A customer
who pays and closes the tab gets no hours, no portal account and no
email, and the abandoned-cart sequence will chase them. The stopgap is
manual: payers are removed from the GHL sequence by hand.

The runbook is in
[operations.md](operations.md#switching-stripe-between-test-and-live).

### The repeat-purchase webhook has no URL
**Now the highest-value thing to finish.** The `hours_topped_up` hook
is built, registered and testable, but no GoHighLevel trigger has been
created for it, so a returning client who buys more hours **is never
told**. First-time buyers are unaffected.

This stopped being theoretical on 1 December 2026, when `SYS-001016`
paid and heard nothing. The send is recorded as a miss on the webhooks
row and counted at **Admin, Settings**, so it is visible, but no email
goes out and no ordinary path retries it. Recovery is the Resend button
on the order, which refuses until the URL exists.

Create the trigger in GHL, then test and save it at **Admin,
Settings**.

### Nothing on the site sends email directly
Every email is GoHighLevel's, driven by the webhooks. There is no
transactional mail from the application, by design. It does mean the
copy on the homepage and checkout promises account access by email, and
that promise is only as good as the webhook chain above it.

### The portal has no forgot-password flow
A client who loses their password needs a staff member to reset it.
`password_resets` exists as a table but no route uses it.

### `contact_messages` has no admin UI
The contact form writes to the table and nothing reads it in the
console. Query it directly until someone builds the page.

**`/admin/contacts` is not it.** That page exists and lists
`customers`. The name makes it look as though this gap is already
closed, and it is not.

### A `bde` signing in lands on a 404
`homePathFor` in `src/lib/admin/roles.ts` returns `/admin/today` for
that role, and no such route exists in this application. Every admin
guard uses it as the bounce target, so a `bde` is sent there from
`/admin` and from anything they cannot see.

The end-of-day report belongs to the EMS now, see the root `README.md`,
so the fix is probably to point `bde` at the EMS or to drop the role
from this app rather than to build `/admin/today`. Worth deciding
rather than leaving.

### Twenty files under `src/` render nowhere
Seventeen of them are the sales sections the December rebuild replaced,
kept because the copy in them is the only record of some of it. They
typecheck, lint, pass the tests and deploy, so nothing warns you.

Not a bug, and it costs an afternoon the first time somebody edits
`SalesHero` and cannot see the change. [dead-code.md](dead-code.md) has
the list, which exports of `sales.ts` are live, and
`scripts/unreferenced.mjs` to check. Decide whether to delete it or
keep it, but do not let the next person discover it by accident.

### One heading on the site is in a typeface used nowhere else
`/checkout/hours` renders `<h1>Confirm your hours</h1>` in **Lato**.
It is the only heading on the public site with no font utility class,
so it falls through the base `h1,h2 { var(--font-heading) }` rule
instead of being set like the rest of the funnel. The `.font-heading`
utility that would pick Lato on purpose is used zero times across all
sixteen public pages.

Measured on the live site, not inferred, on 2 December 2026. Every
other page uses Plus Jakarta Sans or Space Grotesk for headings. See
[operations.md](operations.md#which-font-renders-where).

Almost certainly a class missed during the December rebuild. One line
to fix, and it changes what a customer sees at the top of the
checkout, so it wants the owner rather than a drive-by edit.

### The build fetches seven font families
`src/app/layout.tsx` loads seven through `next/font/google`, so every
build depends on seven network fetches and Turbopack's font loader.
That is the one step that fails on a commit that is fine, see
[operations.md](operations.md#the-build-step-is-the-fragile-one).

All seven do render somewhere, so none can simply be dropped.
Self-hosting them would take the network out of the build, which is a
performance and licensing decision rather than a tidy-up.

### The GoHighLevel read API is unwired
`src/lib/sales/ghl-api.ts` works and nothing imports it, because the
Private Integration Token answers 401 "Invalid Private Integration
token". Reissue the token with the scopes in `.env.example`, confirm
`isGhlApiConfigured()` and a real call, then wire it to whatever needed
it. Until then the app cannot see which GHL templates or workflows
exist.

### Two unbuilt designs
`Sysora GoHighLevel Services.dc.html` and `Sysora Order Complete.dc.html`
exist in the design project with no implementation. `Sysora Blog.dc.html`
is designed and also unbuilt. The `/services` and `/guides` pages added in
November 2026 were built from the site's existing styles, not from those
design files, and may want reconciling with them.

### The deploy gate is built but switched off
A push to `main` runs typecheck, lint, 255 tests and a build in GitHub
Actions, and `deploy.yml` has a deploy job behind them. The job is gated
on a repository variable that does not exist yet, so Vercel is still the
thing that deploys. Three settings and one commit finish it, written up
in [operations.md](operations.md#turning-on-the-gate). Until then CI
tells you a commit is bad, it does not stop it.

`deploy.yml`'s own header comment says Vercel's auto-deploy "is turned
off in `vercel.json`". There is no `vercel.json` in the repository, so
that line describes the finished state rather than the current one.

## v2, planned

- Create and wire the repeat-purchase GoHighLevel trigger. Do this
  first.
- Flip Stripe to live keys and switch the mode.
- Forgot-password for the portal.
- An inbox for `contact_messages` in the console.
- Decide what happens to the `bde` role in this app.
- Delete or keep the twenty unrendered files.
- Blog.

## Things that are done and should not be redone

Each of these was a deliberate removal. Re-adding them would be a
regression.

- **The monthly plan.** Withdrawn 1 December 2026. No customer-facing
  copy outside `/terms` may describe a plan that renews, a cycle that
  resets or a subscription to cancel, and `tests/offer.test.ts` fails
  the build if one does. `?billing=monthly` is accepted and ignored on
  purpose, so do not "fix" it by rejecting it or by honouring it.
  `grantHoursFor` not reading `billing` is also deliberate: reading it
  is what once granted hours that never expired.
- **The 24-hour cancellation notice.** It was required in four places
  while a plan renewed. Nothing renews, so it was removed and the test
  that demanded it now demands the opposite.
- **The case studies.** `/case-studies` and its four pages 302 to
  `/about`. The copy stays in `src/content/articles/case-studies.ts`
  and out of `allArticles`, which is what keeps it out of the sitemap
  and `llms.txt`. If they come back, the 302 is why that is still
  possible, so do not make it a 308.
- The priced `/services` catalogue and the $49 Business Systems Review.
  `/services` exists again as of November 2026, but only as a description
  of the work, sold by the hour. Do not bring back fixed prices or the
  "approved or a full refund" promise. See [seo.md](seo.md).
- The worked-example refund table on the homepage. Removed from the
  design, so removed from the build.
- The badges floating off the audience illustrations. In no version of
  the design, and they clipped the viewport on mobile.
- Em-dashes and semicolons in customer-facing copy. See
  [content-rules.md](content-rules.md).
