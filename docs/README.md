# Sysora Stack, developer documentation

Start here. These seven files are the context a new person, or a new
Claude session, needs before touching anything.

| File | What it answers |
| --- | --- |
| [architecture.md](architecture.md) | How the site fits together. Routes, data model, auth, how money becomes hours. |
| [decisions.md](decisions.md) | Why it is built this way. Every non-obvious choice, with the reason. |
| [operations.md](operations.md) | Running it. Environment variables, webhooks, the cron sweeper, how to verify a change. |
| [dead-code.md](dead-code.md) | The twenty files nothing renders, and which exports of `sales.ts` are live. Read before editing `src/components/sales/`. |
| [roadmap.md](roadmap.md) | Where we are. What is live, what is knowingly unfinished, what is v2. |
| [content-rules.md](content-rules.md) | House style for anything a customer reads. |
| [seo.md](seo.md) | The search and AI-visibility work, what is done, and what only the business can do. |

## The product in three sentences

Sysora Stack sells prepaid blocks of GoHighLevel, automation and
development hours, $19 an hour down to $13 at 150 hours. A customer
buys one 60-day pack on the public site, gets a client portal account,
sends tasks into it, and watches the balance go down as work is logged
against it. Staff run delivery from an admin console in the same
application.

**One thing is sold: a one-time pack.** The monthly plan was withdrawn
on 1 December 2026. Nothing outside `/terms` may describe a plan that
renews, and `tests/offer.test.ts` fails the build if anything does. See
[decisions.md](decisions.md#only-a-one-time-pack-is-sold).

## The shape of the repository

```
<repository root>/
  docs/                    this documentation
  supabase/migrations/     every schema change, in order
  sysora-web/              the Next.js application, port 3000
    src/app/               routes: public, /portal, /admin, /api
    src/components/        home/, pages/, sales/, portal/, admin/,
                           checkout/, legal/, content/, seo/, survey/,
                           layout/, ui/
    src/content/           all customer-facing copy, as data
    src/config/            site.ts: the entity facts and route table
    src/lib/               sales/, portal/, admin/, auth/, supabase/
    tests/                 vitest, no database, no secrets
    scripts/               og/generate.sh, unreferenced.mjs
  sysora-sales/            the money app, port 3100, separate from this
```

The root `README.md` covers how `sysora-web` and `sysora-sales` divide
the work and why the schema sits above both. Everything in `docs/` is
about `sysora-web` unless it says otherwise.

`src/components/home/` and `src/components/pages/` are the live
December pages. `src/components/sales/` is mostly the sales page they
replaced, and most of it renders nowhere. See
[dead-code.md](dead-code.md) before editing anything in there.

## Three conventions worth knowing immediately

**Copy lives in `src/content/`, not in components.** Headlines, FAQ
entries, legal text and checkout labels are exported objects. A copy
change is a content edit, and the component renders whatever it is
given. This exists because the copy is pulled from a design file and
changes far more often than the markup.

**Comments explain why, not what.** The code carries the reasoning for
anything surprising, in place. If a line looks wrong and has a comment,
read the comment before changing it, because several of them are
load-bearing. `decisions.md` holds the larger choices.

**Line endings are not what you assume.** There is no `.gitattributes`,
so what is on disk depends on the machine rather than the repository.
Every committed blob is LF, and a clone with `core.autocrlf=true`, the
Windows default, has CRLF in all 360 text files. A patch or codemod
that hard-codes one of them matches nothing and reports success. See
[operations.md](operations.md#line-endings).
