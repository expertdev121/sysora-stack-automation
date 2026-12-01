"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { SysoraLogo } from "@/components/ui/Logo";
import { nav } from "@/content/landing/sales";
import { cn } from "@/lib/cn";

/**
 * The sales page carries its own header: in-page anchors to the parts of
 * the offer, and one CTA. Below 960px the links collapse into a drawer
 * rather than disappearing, which is what the source design did.
 */
/**
 * @param anchorBase prefix for the in-page anchors. Empty on the home page,
 * where the sections are on the same document; "/" on an inner page, where
 * they are not.
 */
type NavItem = { readonly label: string; readonly href: string };

/**
 * An item whose href is already a path stands alone; an anchor gets the
 * base prefixed so it resolves against the home document. Without this,
 * the legal pages' "/terms" would come out as "//terms".
 */
function resolve(href: string, anchorBase: string): string {
  return href.startsWith("/") ? href : `${anchorBase}${href}`;
}

export function SalesHeader({
  anchorBase = "",
  items = nav,
  ctaLabel = "Choose my hours",
  ctaHref,
}: {
  anchorBase?: string;
  items?: readonly NavItem[];
  /** The landing pages sell the same hours under a different framing. */
  ctaLabel?: string;
  ctaHref?: string;
}) {
  // Most pages have no packs of their own, so the default sends the
  // reader to the ones on /pricing. Pages that do carry packs pass
  // their own anchor instead.
  const cta = ctaHref ?? "/pricing#packages";
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 backdrop-blur-[20px] saturate-[140%] border-b-[1.5px] border-[var(--border-faint)]",
        "transition-[box-shadow,background] duration-[250ms] ease-out",
        stuck
          ? "bg-white/95 shadow-[0_1px_0_var(--border-faint),0_14px_34px_rgba(0,80,50,0.08)]"
          : "bg-white/[0.88]",
      )}
    >
      <div className="max-w-[1160px] mx-auto px-6 py-[15px] flex items-center justify-between gap-7">
        <Link href="/" className="flex items-center flex-none" aria-label="Sysora home">
          <SysoraLogo className="h-[34px] w-auto block" />
        </Link>

        <nav className="flex items-center gap-[26px] to-980:hidden">
          {items.map((item) => (
            <a
              key={item.href}
              href={resolve(item.href, anchorBase)}
              className="relative py-2 px-[2px] text-[14px] font-medium text-[var(--text-muted)] transition-colors duration-[180ms] hover:text-[var(--ink-900)] after:content-[''] after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:rounded-[2px] after:bg-[var(--accent)] after:origin-left after:scale-x-0 after:transition-transform after:duration-[220ms] hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 flex-none">
          {/* Sits beside the CTA rather than in the nav: the nav is the
              offer's own sections, and this leaves the page. */}
          <Link
            href="/book-a-call"
            className="px-[2px] py-2 text-[14px] font-semibold text-[var(--text-body)] transition-colors duration-[180ms] hover:text-[var(--ink-900)] to-980:hidden"
          >
            Book a call
          </Link>
          <Button size="sm" arrow href={cta} className="to-520:hidden">
            {ctaLabel}
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="sales-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="hidden to-980:inline-flex items-center justify-center w-[38px] h-[38px] rounded-[10px] border-[1.5px] border-[var(--border-default)] bg-white text-[var(--ink-800)] transition-colors duration-150 hover:bg-[var(--mint-50)] hover:border-[var(--accent)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M3 6h18" />
                  <path d="M3 12h18" />
                  <path d="M3 18h18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="sales-nav"
          className="hidden to-980:block border-t-[1.5px] border-[var(--border-faint)] bg-white/95 backdrop-blur-[20px]"
        >
          <nav className="max-w-[1160px] mx-auto px-6 py-4 flex flex-col gap-1">
            {items.map((item) => (
              <a
                key={item.href}
                href={resolve(item.href, anchorBase)}
                onClick={() => setOpen(false)}
                className="py-3 px-2 rounded-[10px] text-[15px] font-semibold text-[var(--ink-800)] hover:bg-[var(--mint-50)] hover:text-[var(--accent-strong)] transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
            {/* The desktop header's "Book a call" is hidden at this width,
                so the drawer has to carry it or it is unreachable. */}
            <Link
              href="/book-a-call"
              onClick={() => setOpen(false)}
              className="py-3 px-2 rounded-[10px] text-[15px] font-semibold text-[var(--ink-800)] hover:bg-[var(--mint-50)] hover:text-[var(--accent-strong)] transition-colors duration-150"
            >
              Book a call
            </Link>
            <Button
              size="md"
              arrow
              fullWidth
              href={cta}
              className="mt-3"
              onClick={() => setOpen(false)}
            >
              {ctaLabel}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
