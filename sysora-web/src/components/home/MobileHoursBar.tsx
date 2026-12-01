"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { mobileBar } from "@/content/landing/home";

/**
 * The sticky buy bar on phones.
 *
 * It appears once the hero is behind you and hides again while the packs
 * are on screen, because a sticky "Choose my hours" covering the packs
 * is a button that hides what it points at.
 *
 * Visibility is driven by an IntersectionObserver on the packs plus a
 * scroll threshold, and it renders hidden on the server so the first
 * paint never flashes a bar over the hero.
 */
export function MobileHoursBar({
  href = "/pricing#packages",
  packsId = "packages",
}: {
  /** Where the bar sends people. Pages with their own packs use an anchor. */
  href?: string;
  /** The section to hide behind. Absent on pages with no packs, and then
      the bar simply stays visible once the hero is past. */
  packsId?: string;
} = {}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const packs = document.getElementById(packsId);
    let packsOnScreen = false;

    const update = () => setShow(window.scrollY > 500 && !packsOnScreen);

    const observer = packs
      ? new IntersectionObserver(
          (entries) => {
            packsOnScreen = entries.some((e) => e.isIntersecting);
            update();
          },
          { threshold: 0 },
        )
      : null;
    if (packs && observer) observer.observe(packs);

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [packsId]);

  return (
    <div
      aria-hidden={!show}
      className={
        "fixed inset-x-0 bottom-0 z-40 hidden border-t border-home-rule bg-home-paper/95 " +
        "px-4 pb-[calc(10px+env(safe-area-inset-bottom,0px))] pt-[10px] backdrop-blur " +
        "transition-transform duration-300 to-700:flex " +
        (show ? "translate-y-0" : "translate-y-[110%]")
      }
    >
      <Link
        href={href}
        tabIndex={show ? undefined : -1}
        className="group inline-flex w-full items-center justify-center gap-3 rounded-[12px] bg-home-btn px-[26px] py-[17px] font-jakarta text-[1.02rem] font-extrabold tracking-[-0.005em] text-white no-underline transition-colors duration-200 hover:bg-home-btn-hover"
      >
        {mobileBar.cta}
        <span
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        >
          →
        </span>
      </Link>
    </div>
  );
}
