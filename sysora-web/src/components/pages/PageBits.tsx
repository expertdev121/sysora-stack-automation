import Link from "next/link";
import type { ReactNode } from "react";

/**
 * The pieces the eight inner pages are assembled from.
 *
 * They carry the homepage's tokens and type scale, so a page here and
 * the homepage read as one site. Anything used by exactly one page stays
 * in that page's own file rather than landing here.
 *
 * Copy is never hardcoded in this file. Every string arrives as a prop
 * from src/content/, which is where a wording change belongs.
 */

export const SECTION = "px-5 py-[clamp(72px,10vw,128px)]";
export const WRAP = "mx-auto max-w-[1160px]";
export const TINT = "bg-home-paper-2";

const UNDERLINE =
  "font-jakarta font-bold no-underline [background:linear-gradient(var(--home-emerald),var(--home-emerald))_0_100%/100%_2px_no-repeat] pb-[2px] transition-[background-size] duration-[250ms] hover:[background-size:0_2px] hover:[background-position:100%_100%]";

/** The one link style the design uses for secondary actions. */
export function QuietLink({
  href,
  children,
  onForest = false,
}: {
  href: string;
  children: ReactNode;
  onForest?: boolean;
}) {
  return (
    <Link href={href} className={`${UNDERLINE} ${onForest ? "text-home-on-forest" : "text-home-ink"}`}>
      {children}
    </Link>
  );
}

/** The one button, matching the homepage exactly. */
export function HoursButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={
        "group inline-flex items-center gap-3 rounded-[12px] bg-home-btn px-[26px] py-[17px] " +
        "font-jakarta text-[1.02rem] font-extrabold tracking-[-0.005em] text-white no-underline " +
        "shadow-[0_10px_24px_-12px_rgba(11,125,87,0.8)] transition-[background,transform,box-shadow] " +
        "duration-200 hover:bg-home-btn-hover hover:-translate-y-[2px] " +
        "hover:shadow-[0_16px_30px_-14px_rgba(11,125,87,0.9)] " +
        className
      }
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

/** An outbound reference, for a vendor page a platform fact comes from. */
export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow noopener"
      className="text-home-btn underline"
    >
      {children}
    </a>
  );
}

export function Eyebrow({ children, onForest = false }: { children: string; onForest?: boolean }) {
  return (
    <span
      className={
        "font-jakarta text-[0.78rem] font-bold uppercase tracking-[0.14em] " +
        (onForest ? "text-home-emerald" : "text-home-btn")
      }
    >
      {children}
    </span>
  );
}

export function Heading({
  id,
  children,
  onForest = false,
  small = false,
}: {
  id?: string;
  children: ReactNode;
  onForest?: boolean;
  small?: boolean;
}) {
  return (
    <h2
      id={id}
      className={
        "font-jakarta font-extrabold leading-[1.1] tracking-[-0.025em] " +
        (small
          ? "text-[clamp(1.5rem,2.6vw,2rem)] "
          : "text-[clamp(1.85rem,3.6vw,2.75rem)] ") +
        (onForest ? "text-home-on-forest" : "text-home-ink")
      }
      style={{ textWrap: "balance" }}
    >
      {children}
    </h2>
  );
}

export function Intro({
  eyebrow,
  heading,
  id,
  lead,
  onForest = false,
}: {
  /** Absent where the brief gives a section a heading and no label. */
  eyebrow?: string;
  heading: string;
  id?: string;
  lead?: string;
  onForest?: boolean;
}) {
  return (
    <div className="flex max-w-[720px] flex-col gap-[18px]">
      {eyebrow && <Eyebrow onForest={onForest}>{eyebrow}</Eyebrow>}
      <Heading id={id} onForest={onForest}>
        {heading}
      </Heading>
      {lead && (
        <p
          className={
            "max-w-[60ch] text-[1.15rem] leading-[1.65] " +
            (onForest ? "text-home-on-forest-2" : "text-home-ink-2")
          }
        >
          {lead}
        </p>
      )}
    </div>
  );
}

/**
 * The inner-page hero: copy on the left, a short facts panel on the
 * right. The facts are the page's own numbers, so a reader who scrolls
 * no further still leaves with the shape of the offer.
 */
export function PageHero({
  eyebrow,
  headline,
  headlineAccent,
  lead,
  afterLead,
  cta,
  secondary,
  note,
  below,
  facts,
  factsLabel = "At a glance",
  children,
}: {
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  lead: string;
  /** A sentence that closes the intro, where it carries a link. */
  afterLead?: ReactNode;
  cta?: { label: string; href: string };
  /** The second way in, beside the button rather than instead of it. */
  secondary?: { label: string; href: string };
  /** A node rather than a string, because the small print carries links. */
  note?: ReactNode;
  /** One quieter line under the hero copy, for a reader this page is not for. */
  below?: ReactNode;
  facts?: readonly { label: string; value: string }[];
  factsLabel?: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="page-h1"
      className="border-b border-home-rule bg-[radial-gradient(1100px_460px_at_12%_-10%,var(--home-mint),transparent_60%),linear-gradient(180deg,var(--home-paper-2),var(--home-paper))]"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-end gap-12 px-5 py-[clamp(48px,7vw,96px)] to-900:grid-cols-1 to-900:items-start">
        <div className="flex min-w-0 flex-col gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1
            id="page-h1"
            className="font-jakarta text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-home-ink"
            style={{ textWrap: "balance" }}
          >
            {headline}
            {headlineAccent && <em className="not-italic text-home-btn">{headlineAccent}</em>}
          </h1>
          <p className="max-w-[60ch] text-[1.15rem] leading-[1.65] text-home-ink-2">{lead}</p>
          {afterLead && (
            <p className="max-w-[60ch] text-[1.15rem] leading-[1.65] text-home-ink-2">
              {afterLead}
            </p>
          )}
          {cta && (
            <div className="flex flex-col items-start gap-[10px]">
              <HoursButton href={cta.href}>{cta.label}</HoursButton>
              {secondary && (
                <p className="text-[0.95rem] leading-[1.65]">
                  <QuietLink href={secondary.href}>{secondary.label} →</QuietLink>
                </p>
              )}
              {note && (
                <p className="max-w-[50ch] text-[0.9rem] leading-[1.65] text-home-ink-3">{note}</p>
              )}
            </div>
          )}
          {!cta && note && (
            <p className="max-w-[50ch] text-[0.9rem] leading-[1.65] text-home-ink-3">{note}</p>
          )}
          {below && (
            <p className="max-w-[60ch] border-t border-home-rule pt-5 text-[0.88rem] leading-[1.65] text-home-ink-3">
              {below}
            </p>
          )}
        </div>

        <aside className="min-w-0" aria-label={factsLabel}>
          {facts && <Facts rows={facts} />}
          {children}
        </aside>
      </div>
    </section>
  );
}

export function Facts({ rows }: { rows: readonly { label: string; value: string }[] }) {
  return (
    <dl className="m-0 flex flex-col rounded-[18px] border border-home-rule bg-home-paper px-6 py-[22px] shadow-[0_24px_60px_-32px_rgba(15,58,44,0.45)]">
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={
            "flex justify-between gap-4 py-3 text-[0.95rem] " +
            (i === rows.length - 1 ? "" : "border-b border-home-rule")
          }
        >
          <dt className="text-home-ink-3">{row.label}</dt>
          <dd className="m-0 text-right font-jakarta font-bold tabular-nums text-home-ink">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={
        "flex min-w-0 flex-col gap-4 rounded-[18px] border border-home-rule bg-home-paper p-7 " +
        className
      }
    >
      {children}
    </div>
  );
}

export function PanelTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-jakarta text-[1.12rem] font-bold leading-[1.3] tracking-[-0.01em] text-home-ink">
      {children}
    </h3>
  );
}

export function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={"text-[1rem] leading-[1.65] text-home-ink-2 " + className}>{children}</p>;
}

/** The "+" and "×" lists. The mark carries the meaning, so it is aria-hidden. */
export function PlusList({
  items,
  cross = false,
}: {
  items: readonly (string | { lead: string; rest: string })[];
  cross?: boolean;
}) {
  return (
    <ul className="m-0 flex list-none flex-col gap-[14px] p-0">
      {items.map((item) => {
        const key = typeof item === "string" ? item : item.lead;
        return (
          <li key={key} className="grid grid-cols-[22px_minmax(0,1fr)] gap-[10px] text-home-ink-2">
            <span
              aria-hidden="true"
              className={
                "font-jakarta font-extrabold " + (cross ? "text-[#c2410c]" : "text-home-btn")
              }
            >
              {cross ? "×" : "+"}
            </span>
            <span>
              {typeof item === "string" ? (
                item
              ) : (
                <>
                  <b className="text-home-ink">{item.lead}</b> {item.rest}
                </>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** The ruled list of promises, as on the homepage. */
export function Rules({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 list-none border-t border-home-rule p-0">
      {items.map((rule) => (
        <li
          key={rule}
          className="border-b border-home-rule py-5 text-[1.05rem] font-medium leading-[1.65] text-home-ink"
        >
          {rule}
        </li>
      ))}
    </ul>
  );
}

/** The mint refund panel. The quotation marks are in the approved copy. */
export function Vault({
  eyebrow,
  heading,
  terms,
  quoted = false,
  linkLabel,
  linkHref,
}: {
  /** Absent where the page introduces the panel in its own prose. */
  eyebrow?: string;
  /** Absent where the page already carries the promise in its own H2. */
  heading?: string;
  terms: string;
  /**
   * Marks the text as a quotation rather than our own wording. Set where
   * the panel reproduces the Terms verbatim, so the markup says so too.
   */
  quoted?: boolean;
  linkLabel: string;
  linkHref: string;
}) {
  const body = "text-[0.93rem] leading-[1.7] text-home-ink-2";

  return (
    <div className="flex flex-col gap-[18px] rounded-[22px] border border-home-rule border-l-4 border-l-home-btn bg-home-mint p-[clamp(28px,4vw,44px)]">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {heading && (
        <h3 className="font-jakarta text-[clamp(1.4rem,2.4vw,1.8rem)] font-bold leading-[1.2] tracking-[-0.01em] text-home-forest">
          {heading}
        </h3>
      )}
      {quoted ? (
        <blockquote className={`m-0 ${body}`}>{terms}</blockquote>
      ) : (
        <p className={body}>{terms}</p>
      )}
      <p>
        <QuietLink href={linkHref}>{linkLabel} →</QuietLink>
      </p>
    </div>
  );
}

export type FaqItem = {
  q: string;
  a: string;
  linkLabel?: string;
  linkHref?: string;
};

/**
 * Native <details>: it opens without JavaScript, it is keyboard-operable
 * for free, and find-in-page can reach a closed answer.
 */
export function FaqBlock({
  eyebrow,
  heading,
  id = "faq",
  items,
  tinted = false,
}: {
  eyebrow?: string;
  heading: string;
  id?: string;
  items: readonly FaqItem[];
  tinted?: boolean;
}) {
  return (
    <section className={`${SECTION} ${tinted ? TINT : ""}`} id={id} aria-labelledby="h-faq">
      <div className="mx-auto grid max-w-[1160px] grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1">
        <Intro eyebrow={eyebrow} heading={heading} id="h-faq" />
        <div>
          {items.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group border-t border-home-rule last:border-b last:border-home-rule"
            >
              <summary className="flex cursor-pointer list-none justify-between gap-5 py-[22px] font-jakarta text-[1.06rem] font-bold text-home-ink transition-colors duration-150 marker:content-none hover:text-home-btn [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="mt-[6px] size-3 flex-none rotate-45 border-b-2 border-r-2 border-current transition-transform duration-[250ms] group-open:mt-[10px] group-open:-rotate-[135deg]"
                />
              </summary>
              <p className="max-w-[62ch] pb-[22px] text-[1rem] leading-[1.65] text-home-ink-2">
                {item.a}
                {item.linkHref && (
                  <>
                    {" "}
                    <Link href={item.linkHref} className="text-home-btn underline">
                      {item.linkLabel} →
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The forest band that closes a page. */
export function ClosingBand({
  heading,
  lead,
  cta,
  note,
  unsureBefore,
  unsureLabel,
  unsureHref,
}: {
  heading: string;
  lead: string;
  cta: { label: string; href: string };
  /** A node rather than a string, because the small print carries links. */
  note?: ReactNode;
  unsureBefore?: string;
  unsureLabel?: string;
  unsureHref?: string;
}) {
  return (
    <section className={`${SECTION} bg-home-forest`} aria-labelledby="h-close">
      <div className="mx-auto grid max-w-[1160px] grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-end gap-[clamp(32px,6vw,88px)] to-860:grid-cols-1">
        <div>
          <h2
            id="h-close"
            className="font-jakarta text-[clamp(2rem,4.4vw,3.3rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-home-on-forest"
            style={{ textWrap: "balance" }}
          >
            {heading}
          </h2>
          <p className="mt-5 max-w-[56ch] text-[1.12rem] leading-[1.65] text-home-on-forest-2">
            {lead}
          </p>
        </div>
        <div className="flex flex-col items-start gap-[14px]">
          <HoursButton href={cta.href}>{cta.label}</HoursButton>
          {note && (
            <p className="max-w-[50ch] text-[0.9rem] leading-[1.65] text-home-on-forest-2">{note}</p>
          )}
          {unsureHref && (
            <p className="text-[0.9rem] leading-[1.65] text-home-on-forest-2">
              {unsureBefore}
              <QuietLink href={unsureHref} onForest>
                {unsureLabel} →
              </QuietLink>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Quote cards on forest, as the homepage proof band has them. */
export function QuoteCards({
  quotes,
  twoUp = false,
}: {
  quotes: readonly { quote: string | readonly string[]; name: string; detail: string; big?: boolean }[];
  twoUp?: boolean;
}) {
  return (
    <div
      className={
        "mt-12 grid gap-4 to-900:grid-cols-1 " +
        (twoUp
          ? "grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
          : "grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)]")
      }
    >
      {quotes.map((q) => (
        <figure
          key={q.name}
          className="m-0 flex min-w-0 flex-col justify-between gap-5 rounded-[16px] border border-[rgba(238,247,242,0.18)] bg-[rgba(238,247,242,0.04)] p-[26px] transition-[background,transform] duration-[250ms] hover:bg-[rgba(238,247,242,0.08)] hover:-translate-y-[3px]"
        >
          <blockquote
            className={
              "m-0 font-jakarta leading-[1.5] text-home-on-forest " +
              (Array.isArray(q.quote)
                ? "text-[1.02rem] font-medium leading-[1.6]"
                : q.big
                  ? "text-[1.4rem] font-semibold leading-[1.4]"
                  : "text-[1.08rem] font-semibold")
            }
          >
            {Array.isArray(q.quote)
              ? q.quote.map((para, i) => (
                  <p key={para.slice(0, 30)} className={i === 0 ? "" : "mt-3"}>
                    {para}
                  </p>
                ))
              : (q.quote as string)}
          </blockquote>
          <cite className="text-[0.88rem] not-italic text-home-on-forest-2">
            <b className="block font-semibold text-home-on-forest">{q.name}</b>
            {q.detail}
          </cite>
        </figure>
      ))}
    </div>
  );
}

/** The two-column index used for services and "what we build". */
export function IndexList({
  items,
}: {
  items: readonly { title: string; detail: string; who?: string }[];
}) {
  return (
    <div className="mt-12 grid grid-cols-2 border-t border-home-rule gap-x-[clamp(32px,6vw,80px)] to-700:grid-cols-1">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex min-w-0 flex-col gap-[6px] border-b border-home-rule py-[26px]"
        >
          <h3 className="font-jakarta text-[1.12rem] font-bold leading-[1.3] tracking-[-0.01em] text-home-ink">
            {item.title}
          </h3>
          <p className="text-[1rem] leading-[1.65] text-home-ink-2">{item.detail}</p>
          {item.who && (
            <p className="text-[0.86rem] leading-[1.6] text-home-ink-3">
              <b className="font-jakarta font-bold text-home-btn">{item.who}</b>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * The card beside an inner-page hero, same shape as the homepage's task
 * flow. `cost` is optional: the local-business page lists what gets
 * built rather than what each step costs, and an empty column there
 * would read as a missing number rather than a column that does not apply.
 */
export function FlowCard({
  title,
  balance,
  steps,
}: {
  title: string;
  balance?: string;
  steps: readonly { n: number; title: string; detail: string; cost?: string; gate?: boolean }[];
}) {
  return (
    <div
      className="flex min-w-0 flex-col gap-3 rounded-[18px] border border-home-rule bg-home-paper p-[22px] shadow-[0_24px_60px_-32px_rgba(15,58,44,0.45)]"
      aria-label={title}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-jakarta text-[0.7rem] font-bold uppercase tracking-[0.1em] text-home-ink-3">
          {title}
        </span>
        {balance && (
          <span className="font-jakarta text-[0.7rem] font-bold uppercase tracking-[0.1em] text-home-ink-3">
            {balance}
          </span>
        )}
      </div>

      {steps.map((step) => (
        <div
          key={step.n}
          className={
            "grid items-center gap-3 rounded-[12px] border p-[12px_14px] " +
            (step.cost ? "grid-cols-[34px_1fr_auto]" : "grid-cols-[34px_1fr]") +
            (step.gate
              ? " border-home-forest bg-home-forest"
              : " border-home-rule bg-home-paper-2")
          }
        >
          <span
            className={
              "grid size-[34px] place-items-center rounded-full border-[1.5px] border-home-btn font-jakarta text-[0.85rem] font-bold " +
              (step.gate ? "bg-home-btn text-white" : "bg-home-paper text-home-btn")
            }
          >
            {step.n}
          </span>
          <span className="min-w-0">
            <b
              className={
                "block font-jakarta text-[0.95rem] " +
                (step.gate ? "text-home-on-forest" : "text-home-ink")
              }
            >
              {step.title}
            </b>
            <small
              className={
                "text-[0.82rem] " + (step.gate ? "text-home-on-forest-2" : "text-home-ink-3")
              }
            >
              {step.detail}
            </small>
          </span>
          {step.cost && (
            <span
              className={
                "whitespace-nowrap font-jakarta text-[0.8rem] font-bold " +
                (step.gate ? "text-home-on-forest" : "text-home-btn")
              }
            >
              {step.cost}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * A rail of some of the packs, for a page that points at the two or
 * three that suit its reader. Price and rate still come from `packs`,
 * so these cannot drift from /pricing or the checkout.
 */
export function PackSubset({
  rows,
  columns,
}: {
  rows: readonly { hours: number; price: number; rate: number; tag?: string; who: string; local?: boolean }[];
  columns: number;
}) {
  return (
    <div
      role="list"
      className="mt-12 grid overflow-hidden rounded-[20px] border border-home-rule bg-home-paper to-980:!grid-cols-1"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0,1fr))` }}
    >
      {rows.map((row, i) => {
        const muted = row.local ? "text-home-on-forest-2" : "text-home-ink-3";
        return (
          <div
            key={row.hours}
            role="listitem"
            className={
              "flex min-w-0 flex-col gap-[10px] px-[18px] py-[26px] to-980:px-5 to-980:py-5 " +
              (i === 0 ? "" : "border-l to-980:border-l-0 to-980:border-t ") +
              (row.local
                ? "border-home-forest-2 bg-home-forest text-home-on-forest"
                : "border-home-rule")
            }
          >
            {row.tag && (
              <span className="font-jakarta text-[0.68rem] font-bold uppercase leading-[1.3] tracking-[0.1em] text-home-emerald">
                {row.tag}
              </span>
            )}
            <div className="flex flex-col gap-[10px] to-980:flex-row to-980:items-center to-980:justify-between to-980:gap-4">
              <div className="flex flex-col gap-[10px] to-980:gap-[2px]">
                <span className="font-jakarta text-[2.4rem] font-extrabold leading-none tracking-[-0.03em] to-980:text-[1.8rem]">
                  {row.hours}{" "}
                  <small className={"text-[0.85rem] font-semibold tracking-normal " + muted}>
                    hours
                  </small>
                </span>
                <span className="font-jakarta text-[1.2rem] font-bold tabular-nums">
                  ${row.price.toLocaleString("en-US")}
                </span>
                <span className={"text-[0.85rem] " + muted}>${row.rate}/hr</span>
              </div>
              <Link
                href={`/checkout/hours?hours=${row.hours}&billing=once`}
                className={
                  "order-last rounded-[10px] border-[1.5px] px-[10px] py-[11px] text-center font-jakarta text-[0.9rem] font-bold text-white no-underline transition-colors duration-200 to-980:order-none to-980:shrink-0 to-980:px-4 " +
                  (row.local
                    ? "border-home-btn bg-home-btn hover:border-home-btn-hover hover:bg-home-btn-hover"
                    : "border-home-forest bg-home-forest hover:border-home-forest-2 hover:bg-home-forest-2")
                }
              >
                Get {row.hours} hours
              </Link>
            </div>
            <span
              className={
                "flex-1 text-[0.84rem] leading-[1.5] " +
                (row.local ? "text-home-on-forest-2" : "text-home-ink-2")
              }
            >
              {row.who}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** The "not sure?" row that follows a pack rail. */
export function UnsureRow({
  heading,
  body,
  linkLabel,
  linkHref,
}: {
  heading: string;
  body: string;
  linkLabel: string;
  linkHref: string;
}) {
  return (
    <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-t border-home-rule pt-8 to-700:grid-cols-1">
      <p className="max-w-[70ch] text-[1rem] leading-[1.65] text-home-ink-2">
        <b className="mb-[6px] block font-jakarta text-[1.15rem] text-home-ink">{heading}</b>
        {body}
      </p>
      <QuietLink href={linkHref}>{linkLabel} →</QuietLink>
    </div>
  );
}

/**
 * The numbered Scope First steps. The rule behind the numbers runs
 * horizontally on desktop and turns vertical once they stack, so it
 * never crosses empty space. The last step is filled because approval
 * is where the sequence stops being ours and becomes the reader's.
 */
export function ScopeSteps({
  steps,
}: {
  steps: readonly { n: number; title: string; detail: string }[];
}) {
  return (
    <div className="relative mt-14 grid grid-cols-3 gap-[clamp(24px,4vw,56px)] before:absolute before:left-0 before:right-0 before:top-[28px] before:h-[2px] before:bg-home-rule before:content-[''] to-860:grid-cols-1 to-860:before:bottom-0 to-860:before:left-[27px] to-860:before:right-auto to-860:before:top-0 to-860:before:h-auto to-860:before:w-[2px]">
      {steps.map((step, i) => (
        <div key={step.n} className="relative flex min-w-0 flex-col gap-3 to-860:pl-[76px]">
          <span
            className={
              "grid size-[56px] place-items-center rounded-full border-2 border-home-forest font-jakarta text-[1.3rem] font-extrabold to-860:absolute to-860:left-0 to-860:top-0 " +
              (i === steps.length - 1
                ? "bg-home-forest text-home-on-forest"
                : "bg-home-paper text-home-forest")
            }
          >
            {step.n}
          </span>
          <h3 className="font-jakarta text-[1.12rem] font-bold leading-[1.3] tracking-[-0.01em] text-home-ink">
            {step.title}
          </h3>
          <p className="text-[1rem] leading-[1.65] text-home-ink-2">{step.detail}</p>
        </div>
      ))}
    </div>
  );
}

/** The bordered aside used for the "what we never promise" note. */
export function NeverNote({ lead, body }: { lead: string; body: string }) {
  return (
    <p className="mt-6 border-l-2 border-home-rule pl-5 text-[0.95rem] leading-[1.65] text-home-ink-2">
      <b className="text-home-ink">{lead}</b> {body}
    </p>
  );
}

/**
 * The team grid. Initials stand in until headshots exist, in the same
 * circles a photo would use, so dropping photos in later changes no
 * layout. The initial is decorative, because the name is right beside it.
 */
export function PeopleGrid({
  people,
}: {
  people: readonly { name: string; role: string; owns: string }[];
}) {
  return (
    <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
      {people.map((person) => (
        <div
          key={person.name}
          /* Anchored so the Person node in the About graph has
             something to point at. Derived from the name rather than
             hard-coded for the founder, so a new person gets one too. */
          id={person.name.toLowerCase()}
          className="flex min-w-0 scroll-mt-24 flex-col gap-[6px] rounded-[16px] border border-home-rule bg-home-paper p-[22px]"
        >
          <span
            aria-hidden="true"
            className="mb-2 grid size-11 place-items-center rounded-full bg-home-mint font-jakarta font-extrabold text-home-btn"
          >
            {person.name.charAt(0)}
          </span>
          <h3 className="font-jakarta text-[1.12rem] font-bold leading-[1.3] tracking-[-0.01em] text-home-ink">
            {person.name}
          </h3>
          <small className="font-jakarta text-[0.82rem] font-bold text-home-btn">
            {person.role}
          </small>
          <p className="text-[0.95rem] leading-[1.6] text-home-ink-2">{person.owns}</p>
        </div>
      ))}
    </div>
  );
}
