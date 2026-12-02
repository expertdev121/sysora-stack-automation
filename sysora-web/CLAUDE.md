@AGENTS.md

# Sysora Stack

**Read `../docs/README.md` before changing anything.** It indexes seven
files that carry the context this repository does not make obvious:

- `docs/architecture.md`, how it fits together and which tables are
  legacy
- `docs/decisions.md`, why the non-obvious code is the way it is
- `docs/operations.md`, environment, webhooks, the cron sweeper, how to
  verify
- `docs/dead-code.md`, the twenty files nothing renders
- `docs/roadmap.md`, what is live, what is knowingly unfinished, what
  is v2 and must not be "fixed" by accident
- `docs/content-rules.md`, the house style for anything a customer
  reads
- `docs/seo.md`, the search work, and what only the business can do

## The short version

Prepaid GoHighLevel and automation hours, sold on a one-page site, with
a client portal and a staff console in the same Next.js application.
Supabase Postgres, Stripe, and GoHighLevel for every email.

**One thing is sold: a one-time 60-day pack.** The monthly plan was
withdrawn on 1 December 2026, and `tests/offer.test.ts` now fails the
build if any copy outside `/terms` describes a plan that renews.

## Seven things that will bite you

1. **Customer copy lives in `src/content/`, not in components.** It is
   pulled from a design file and changes constantly.
2. **Most of `src/components/sales/` renders nowhere.** Seventeen of
   its twenty-three files have no importer, left over from the December
   rebuild, and so do parts of `src/content/landing/sales.ts`. They
   compile, lint, pass the tests and deploy. Run
   `node scripts/unreferenced.mjs` before editing a component you have
   not watched render, and read `docs/dead-code.md`.
3. **The hour balance is a view over two append-only tables.** Never
   add a stored total. `hours_remaining` is a column of the view, and
   reading it is fine.
4. **Two code paths mark an order paid** and both must stay idempotent.
   `reconcilePayment` returns early on anything that already has
   `paid_at`, which is why reopening a confirmation page resends
   nothing. The locks are deliberate, see `docs/decisions.md`.
5. **`confirmation_notified_at` is a claim lock, not a timestamp for
   display.** Exactly one place may clear a claim whose send succeeded,
   the Resend action in `src/lib/admin/confirmation-actions.ts`.
   Anything else that clears it thanks a customer twice.
6. **Line endings are per-machine.** No `.gitattributes`, every
   committed blob LF, and CRLF on disk wherever `core.autocrlf=true`. A
   patch script that assumes one will match nothing and exit 0.
7. **Customer-facing copy has hard style rules**, including no
   em-dashes and a banned-word list, enforced across all of
   `src/content` whether a route reaches it or not. See
   `docs/content-rules.md`.

## Before you push

```bash
npm run verify
```

Typecheck, lint, test, build, in that order. 255 tests. GitHub Actions
runs the same four commands, in `ci.yml` for every branch except `main`
and in `deploy.yml` for `main`, and a red run means the commit is not
fit to go live.

For what the tests do not cover, measure rather than eyeball: computed
styles for design work, rendered HTML for copy sweeps, SQL for anything
concurrent.
